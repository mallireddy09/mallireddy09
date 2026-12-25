const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Particle-D7nyg2-g.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/framework-D93ZC8-8.js"])))=>i.map(i=>d[i]);
import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{a as t,c as n,d as r,f as i,i as a,l as o,n as s,o as c,p as l,r as u,s as d,t as f,u as p}from"./framework-D93ZC8-8.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var m=`-ms-`,h=`-moz-`,g=`-webkit-`,_=`comm`,v=`rule`,y=`decl`,b=`@import`,x=`@namespace`,S=`@keyframes`,C=`@layer`,w=Math.abs,T=String.fromCharCode,ee=Object.assign;function te(e,t){return O(e,0)^45?(((t<<2^O(e,0))<<2^O(e,1))<<2^O(e,2))<<2^O(e,3):0}function ne(e){return e.trim()}function E(e,t){return(e=t.exec(e))?e[0]:e}function D(e,t,n){return e.replace(t,n)}function re(e,t,n){return e.indexOf(t,n)}function O(e,t){return e.charCodeAt(t)|0}function k(e,t,n){return e.slice(t,n)}function A(e){return e.length}function ie(e){return e.length}function j(e,t){return t.push(e),e}function ae(e,t){return e.map(t).join(``)}function M(e,t){return e.filter(function(e){return!E(e,t)})}var oe=1,N=1,se=0,P=0,F=0,ce=``;function le(e,t,n,r,i,a,o,s){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:oe,column:N,length:o,return:``,siblings:s}}function I(e,t){return ee(le(``,null,null,``,null,null,0,e.siblings),e,{length:-e.length},t)}function ue(e){for(;e.root;)e=I(e.root,{children:[e]});j(e,e.siblings)}function de(){return F=P>0?O(ce,--P):0,N--,F===10&&(N=1,oe--),F}function L(){return F=P<se?O(ce,P++):0,N++,F===10&&(N=1,oe++),F}function R(){return O(ce,P)}function fe(){return P}function pe(e,t){return k(ce,e,t)}function me(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function he(e){return ne(pe(P-1,et(e===91?e+2:e===40?e+1:e)))}function ge(e){for(;(F=R())&&F<33;)L();return me(e)>2||me(F)>3?``:` `}function _e(e,t){for(;--t&&L()&&!(F<48||F>102||F>57&&F<65||F>70&&F<97););return pe(e,fe()+(t<6&&R()==32&&L()==32))}function et(e){for(;L();)switch(F){case e:return P;case 34:case 39:e!==34&&e!==39&&et(F);break;case 40:e===41&&et(e);break;case 92:L()}return P}function tt(e,t){for(;L()&&e+F!==57&&(e+F!==84||R()!==47););return`/*`+pe(t,P-1)+`*`+T(e===47?e:L())}function nt(e){for(;!me(R());)L();return pe(e,P)}function rt(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,y=``,b=i,x=a,S=r,C=y;g;)switch(m=v,v=L()){case 40:if(m!=108&&O(C,d-1)==58){re(C+=D(he(v),`&`,`&\f`),`&\f`,w(l?s[l-1]:0))!=-1&&(_=-1);break}case 34:case 39:case 91:C+=he(v);break;case 9:case 10:case 13:case 32:C+=ge(m);break;case 92:C+=_e(fe()-1,7);continue;case 47:switch(R()){case 42:case 47:j(at(tt(L(),fe()),t,n,c),c),(me(m||1)==5||me(R()||1)==5)&&A(C)&&k(C,-1,void 0)!==` `&&(C+=` `);break;default:C+=`/`}break;case 123*h:s[l++]=A(C)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(C=D(C,/\f/g,``)),p>0&&(A(C)-d||h===0&&m===47)&&j(p>32?ot(C+`;`,r,n,d-1,c):ot(D(C,` `,``)+`;`,r,n,d-2,c),c);break;case 59:C+=`;`;default:if(j(S=it(C,t,n,l,u,i,s,y,b=[],x=[],d,a),a),v===123){if(u===0)rt(C,t,S,S,b,a,d,s,x);else{switch(f){case 99:if(O(C,3)===110)break;case 108:if(O(C,2)===97)break;default:u=0;case 100:case 109:case 115:}u?rt(e,S,S,r&&j(it(e,S,S,0,0,i,s,y,i,b=[],d,x),x),i,x,d,s,r?b:x):rt(C,S,S,S,[``],x,0,s,x)}}}l=u=p=0,h=_=1,y=C=``,d=o;break;case 58:d=1+A(C),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&de()==125)continue}switch(C+=T(v),v*h){case 38:_=u>0?1:(C+=`\f`,-1);break;case 44:s[l++]=(A(C)-1)*_,_=1;break;case 64:R()===45&&(C+=he(L())),f=R(),u=d=A(y=C+=nt(fe())),v++;break;case 45:m===45&&A(C)==2&&(h=0)}}return a}function it(e,t,n,r,i,a,o,s,c,l,u,d){for(var f=i-1,p=i===0?a:[``],m=ie(p),h=0,g=0,_=0;h<r;++h)for(var y=0,b=k(e,f+1,f=w(g=o[h])),x=e;y<m;++y)(x=ne(g>0?p[y]+` `+b:D(b,/&\f/g,p[y])))&&(c[_++]=x);return le(e,t,n,i===0?v:s,c,l,u,d)}function at(e,t,n,r){return le(e,t,n,_,T(F),k(e,2,-2),0,r)}function ot(e,t,n,r,i){return le(e,t,n,y,k(e,0,r),k(e,r+1,-1),r,i)}function st(e,t,n){switch(te(e,t)){case 5103:return g+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return g+e+e;case 4855:return g+e.replace(`add`,`source-over`).replace(`substract`,`source-out`).replace(`intersect`,`source-in`).replace(`exclude`,`xor`)+e;case 4789:return h+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return g+e+h+e+m+e+e;case 5936:switch(O(e,t+11)){case 114:return g+e+m+D(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return g+e+m+D(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return g+e+m+D(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}case 6828:case 4268:case 2903:return g+e+m+e+e;case 6165:return g+e+m+`flex-`+e+e;case 5187:return g+e+D(e,/(\w+).+(:[^]+)/,g+`box-$1$2`+m+`flex-$1$2`)+e;case 5443:return g+e+m+`flex-item-`+D(e,/flex-|-self/g,``)+(E(e,/flex-|baseline/)?``:m+`grid-row-`+D(e,/flex-|-self/g,``))+e;case 4675:return g+e+m+`flex-line-pack`+D(e,/align-content|flex-|-self/g,``)+e;case 5548:return g+e+m+D(e,`shrink`,`negative`)+e;case 5292:return g+e+m+D(e,`basis`,`preferred-size`)+e;case 6060:return g+`box-`+D(e,`-grow`,``)+g+e+m+D(e,`grow`,`positive`)+e;case 4554:return g+D(e,/([^-])(transform)/g,`$1`+g+`$2`)+e;case 6187:return D(D(D(e,/(zoom-|grab)/,g+`$1`),/(image-set)/,g+`$1`),e,``)+e;case 5495:case 3959:return D(e,/(image-set\([^]*)/,g+"$1$`$1");case 4968:return D(D(e,/(.+:)(flex-)?(.*)/,g+`box-pack:$3`+m+`flex-pack:$3`),/space-between/,`justify`)+g+e+e;case 4200:if(!E(e,/flex-|baseline/))return m+`grid-column-align`+k(e,t)+e;break;case 2592:case 3360:return m+D(e,`template-`,``)+e;case 4384:case 3616:return n&&n.some(function(e,n){return t=n,E(e.props,/grid-\w+-end/)})?~re(e+(n=n[t].value),`span`,0)?e:m+D(e,`-start`,``)+e+m+`grid-row-span:`+(~re(n,`span`,0)?E(n,/\d+/):+E(n,/\d+/)-E(e,/\d+/))+`;`:m+D(e,`-start`,``)+e;case 4896:case 4128:return n&&n.some(function(e){return E(e.props,/grid-\w+-start/)})?e:m+D(D(e,`-end`,`-span`),`span `,``)+e;case 4095:case 3583:case 4068:case 2532:return D(e,/(.+)-inline(.+)/,g+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(A(e)-1-t>6)switch(O(e,t+1)){case 109:if(O(e,t+4)!==45)break;case 102:return D(e,/(.+:)(.+)-([^]+)/,`$1`+g+`$2-$3$1`+h+(O(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~re(e,`stretch`,0)?st(D(e,`stretch`,`fill-available`),t,n)+e:e}break;case 5152:case 5920:return D(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(t,n,r,i,a,o,s){return m+n+`:`+r+s+(i?m+n+`-span:`+(a?o:+o-r)+s:``)+e});case 4949:if(O(e,t+6)===121)return D(e,`:`,`:`+g)+e;break;case 6444:switch(O(e,O(e,14)===45?18:11)){case 120:return D(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,`$1`+g+(O(e,14)===45?`inline-`:``)+`box$3$1`+g+`$2$3$1`+m+`$2box$3`)+e;case 100:return D(e,`:`,`:`+m)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return D(e,`scroll-`,`scroll-snap-`)+e}return e}function ct(e,t){for(var n=``,r=0;r<e.length;r++)n+=t(e[r],r,e,t)||``;return n}function lt(e,t,n,r){switch(e.type){case C:if(e.children.length)break;case b:case x:case y:return e.return=e.return||e.value;case _:return``;case S:return e.return=e.value+`{`+ct(e.children,r)+`}`;case v:if(!A(e.value=e.props.join(`,`)))return``}return A(n=ct(e.children,r))?e.return=e.value+`{`+n+`}`:``}function ut(e){var t=ie(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function dt(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case y:e.return=st(e.value,e.length,n);return;case S:return ct([I(e,{value:D(e.value,`@`,`@`+g)})],r);case v:if(e.length)return ae(n=e.props,function(t){switch(E(t,r=/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:ue(I(e,{props:[D(t,/:(read-\w+)/,`:`+h+`$1`)]})),ue(I(e,{props:[t]})),ee(e,{props:M(n,r)});break;case`::placeholder`:ue(I(e,{props:[D(t,/:(plac\w+)/,`:`+g+`input-$1`)]})),ue(I(e,{props:[D(t,/:(plac\w+)/,`:`+h+`$1`)]})),ue(I(e,{props:[D(t,/:(plac\w+)/,m+`input-$1`)]})),ue(I(e,{props:[t]})),ee(e,{props:M(n,r)})}return``})}}var ft=e(r(),1),z=e(l()),B=e(l(),1);function pt(e,...t){return Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(`, `)}`:``}`)}var V=typeof process<`u`&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||`data-styled`,mt=`active`,ht=`data-styled-version`,gt=`6.6.0`,_t=`/*!sc*/
`,en=typeof window<`u`&&typeof document<`u`;if(!z.createContext)throw pt(19);function tn(e){if(typeof process<`u`){let t={}[e];if(t!==void 0&&t!==``)return t!==`false`}}var nn=!!(typeof SC_DISABLE_SPEEDY==`boolean`?SC_DISABLE_SPEEDY:tn(`REACT_APP_SC_DISABLE_SPEEDY`)??tn(`SC_DISABLE_SPEEDY`)??(typeof process<`u`&&!1)),rn=`sc-keyframes-`,an={},on=new Map,sn=new Map,cn=1,ln=e=>{if(on.has(e))return on.get(e);for(;sn.has(cn);)cn++;let t=cn++;return on.set(e,t),sn.set(t,e),t},un=e=>sn.get(e),dn=(e,t)=>{cn=t+1,on.set(e,t),sn.set(t,e)},fn=Object.freeze([]),pn=Object.freeze({});function mn(e,t,n=pn){return e.theme!==n.theme&&e.theme||t||n.theme}var hn=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,gn=/(^-|-$)/g;function _n(e){return e.replace(hn,`-`).replace(gn,``)}var er=/(a)(d)/gi,tr=e=>String.fromCharCode(e+(e>25?39:97));function nr(e){let t,n=``;for(t=Math.abs(e);t>52;t=t/52|0)n=tr(t%52)+n;return(tr(t%52)+n).replace(er,`$1-$2`)}var rr=5381,H=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},ir=e=>H(rr,e);function ar(e){return nr(ir(e)>>>0)}function or(e){return typeof e==`string`&&!0}var sr=Symbol.for(`react.memo`),cr=Symbol.for(`react.forward_ref`),lr={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},ur={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},dr={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},fr={[cr]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[sr]:dr};function pr(e){return(`type`in(t=e)&&t.type.$$typeof)===sr?dr:`$$typeof`in e?fr[e.$$typeof]:lr;var t}var mr=Object.defineProperty,hr=Object.getOwnPropertyNames,gr=Object.getOwnPropertySymbols,_r=Object.getOwnPropertyDescriptor,ei=Object.getPrototypeOf,ti=Object.prototype;function ni(e,t,n){if(typeof t!=`string`){let r=ei(t);r&&r!==ti&&ni(e,r,n);let i=hr(t).concat(gr(t)),a=pr(e),o=pr(t);for(let r=0;r<i.length;++r){let s=i[r];if(!(s in ur||n&&n[s]||o&&s in o||a&&s in a)){let n=_r(t,s);try{mr(e,s,n)}catch{}}}}return e}function ri(e){return typeof e==`function`}var ii=Symbol.for(`react.forward_ref`);function ai(e){return e!=null&&(typeof e==`object`||typeof e==`function`)&&e.$$typeof===ii&&`styledComponentId`in e}function oi(e,t){return e&&t?e+` `+t:e||t||``}function si(e,t){return e.join(t||``)}function ci(e){return typeof e==`object`&&!!e&&e.constructor.name===Object.name&&!(`props`in e&&e.$$typeof)}function li(e,t,n=!1){if(!n&&!ci(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let n=0;n<t.length;n++)e[n]=li(e[n],t[n]);else if(ci(t))for(let n in t)e[n]=li(e[n],t[n]);return e}function ui(e,t){Object.defineProperty(e,"toString",{value:t})}var di=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){let t=this.groupSizes,n=t.length,r=n;for(;e>=r;)if((r<<=1)<0)throw pt(16,`${e}`);this.groupSizes=new Uint32Array(r),this.groupSizes.set(t),this.length=r;for(let e=n;e<r;e++)this.groupSizes[e]=0}let n=this.indexOfGroup(e+1),r=0;for(let i=0,a=t.length;i<a;i++)this.tag.insertRule(n,t[i])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){let t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let e=n;e<r;e++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t=``;if(e>=this.length||this.groupSizes[e]===0)return t;let n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n;for(let e=r;e<i;e++)t+=this.tag.getRule(e)+_t;return t}},fi=`style[${V}][${ht}="${gt}"]`,pi=RegExp(`^${V}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),mi=e=>typeof ShadowRoot<`u`&&e instanceof ShadowRoot||`host`in e&&e.nodeType===11,hi=e=>{if(!e)return document;if(mi(e))return e;if(`getRootNode`in e){let t=e.getRootNode();if(mi(t))return t}return document},gi=(e,t,n)=>{let r=n.split(`,`),i;for(let n=0,a=r.length;n<a;n++)(i=r[n])&&e.registerName(t,i)},_i=(e,t)=>{let n=(t.textContent??``).split(_t),r=[];for(let t=0,i=n.length;t<i;t++){let i=n[t].trim();if(!i)continue;let a=i.match(pi);if(a){let t=0|parseInt(a[1],10),n=a[2];t!==0&&(dn(n,t),gi(e,n,a[3]),e.getTag().insertRules(t,r)),r.length=0}else r.push(i)}},ea=e=>{let t=hi(e.options.target).querySelectorAll(fi);for(let n=0,r=t.length;n<r;n++){let r=t[n];r&&r.getAttribute(V)!==mt&&(_i(e,r),r.parentNode&&r.parentNode.removeChild(r))}},ta=!1;function na(){if(!1!==ta)return ta;if(typeof document<`u`){let e=document.head.querySelector(`meta[property="csp-nonce"]`);if(e)return ta=e.nonce||e.getAttribute(`content`)||void 0;let t=document.head.querySelector(`meta[name="sc-nonce"]`);if(t)return ta=t.getAttribute(`content`)||void 0}return ta=typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0}var ra=(e,t)=>{if(typeof document>`u`)throw pt(20);let n=document.head,r=e||n,i=document.createElement(`style`),a=(e=>{let t=Array.from(e.querySelectorAll(`style[${V}]`));return t[t.length-1]})(r),o=a===void 0?null:a.nextSibling;i.setAttribute(V,mt),i.setAttribute(ht,gt);let s=t||na();return s&&i.setAttribute(`nonce`,s),r.insertBefore(i,o),i},ia=class{constructor(e,t){this.element=ra(e,t),this.element.appendChild(document.createTextNode(``)),this.sheet=(e=>{if(e.sheet)return e.sheet;let t=e.getRootNode().styleSheets??document.styleSheets;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(r.ownerNode===e)return r}throw pt(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){let t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:``}},aa=class{constructor(e,t){this.element=ra(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){let n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:``}},oa=en,sa={isServer:!en,useCSSOMInjection:!nn},ca=class e{static registerId(e){return ln(e)}constructor(e=pn,t={},n){this.options=Object.assign(Object.assign({},sa),e),this.gs=t,this.keyframeIds=new Set,this.names=new Map(n),this.server=!!e.isServer,!this.server&&en&&oa&&(oa=!1,ea(this)),ui(this,()=>(e=>{let t=e.getTag(),{length:n}=t,r=``;for(let i=0;i<n;i++){let n=un(i);if(n===void 0)continue;let a=e.names.get(n);if(a===void 0||!a.size)continue;let o=t.getGroup(i);if(o.length===0)continue;let s=V+`.g`+i+`[id="`+n+`"]`,c=``;for(let e of a)e.length>0&&(c+=e+`,`);r+=o+s+`{content:"`+c+`"}/*!sc*/
`}return r})(this))}rehydrate(){!this.server&&en&&ea(this)}reconstructWithOptions(t,n=!0){let r=new e(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&en&&t.target!==this.options.target&&hi(this.options.target)!==hi(t.target)&&ea(r),r}allocateGSInstance(e){return this.gs[e]=(this.gs[e]||0)+1}getTag(){return this.tag||=(e=(({useCSSOMInjection:e,target:t,nonce:n})=>e?new ia(t,n):new aa(t,n))(this.options),new di(e));var e}hasNameForId(e,t){var n;return(n=this.names.get(e)?.has(t))!=null&&n}registerName(e,t){ln(e),e.startsWith(rn)&&this.keyframeIds.add(e);let n=this.names.get(e);n?n.add(t):this.names.set(e,new Set([t]))}insertRules(e,t,n){this.registerName(e,t),this.getTag().insertRules(ln(e),n)}clearNames(e){this.names.has(e)&&this.names.get(e).clear()}clearRules(e){this.getTag().clearGroup(ln(e)),this.clearNames(e)}clearTag(){this.tag=void 0}},la=new WeakSet,ua={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function da(e,t){return t==null||typeof t==`boolean`||t===``?``:typeof t!=`number`||t===0||e in ua||e.startsWith(`--`)?String(t).trim():t+`px`}var U=47;function fa(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t+=r>=65&&r<=90?`-`+String.fromCharCode(r+32):e[n]}return t.startsWith(`ms-`)?`-`+t:t}var pa=Symbol.for(`sc-keyframes`);function ma(e){return ri(e)&&!(e.prototype&&e.prototype.isReactComponent)}var ha=e=>e==null||!1===e||e===``,ga=Symbol.for(`react.client.reference`);function _a(e){return e.$$typeof===ga}function eo(e,t){for(let n in e){let r=e[n];e.hasOwnProperty(n)&&!ha(r)&&(Array.isArray(r)&&la.has(r)||ri(r)?t.push(fa(n)+`:`,r,`;`):ci(r)?(t.push(n+` {`),eo(r,t),t.push(`}`)):t.push(fa(n)+`: `+da(n,r)+`;`))}}function W(e,t,n,r,i=[]){if(ha(e))return i;let a=typeof e;if(a===`string`)return i.push(e),i;if(a===`function`)return _a(e)?i:ma(e)&&t?W(e(t),t,n,r,i):(i.push(e),i);if(Array.isArray(e)){for(let a=0;a<e.length;a++)W(e[a],t,n,r,i);return i}return ai(e)?(i.push(`.${e.styledComponentId}`),i):typeof e==`object`&&e&&pa in e?(n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i):_a(e)?i:ci(e)&&e.toString===Object.prototype.toString?(eo(e,i),i):(i.push(e.toString()),i)}var to=ir(gt),no=class{constructor(e,t,n){this.rules=e,this.componentId=t,this.baseHash=H(to,t),this.baseStyle=n,ca.registerId(t)}generateAndInjectStyles(e,t,n){let r=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,t,n):``;{let i=``;for(let r=0;r<this.rules.length;r++){let a=this.rules[r];if(typeof a==`string`)i+=a;else if(a){if(ma(a)){let r=a(e);typeof r==`string`?i+=r:r!=null&&!1!==r&&(i+=si(W(r,e,t,n)))}else i+=si(W(a,e,t,n))}}if(i){this.dynamicNameCache||=new Map;let e=n.hash?n.hash+i:i,a=this.dynamicNameCache.get(e);if(!a){if(a=nr(H(H(this.baseHash,n.hash),i)>>>0),this.dynamicNameCache.size>=200){let e=this.dynamicNameCache.keys().next().value;e!==void 0&&this.dynamicNameCache.delete(e)}this.dynamicNameCache.set(e,a)}if(!t.hasNameForId(this.componentId,a)){let e=n(i,`.`+a,void 0,this.componentId);t.insertRules(this.componentId,a,e)}r=oi(r,a)}}return r}},ro=/&/g;function io(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function ao(e){let t=e.length,n=``,r=0,i=0,a=0,o=!1,s=!1;for(let c=0;c<t;c++){let l=e.charCodeAt(c);if(a!==0||o||l!==U||e.charCodeAt(c+1)!==42){if(o)l===42&&e.charCodeAt(c+1)===U&&(o=!1,c++);else if(l!==34&&l!==39||io(e,c)){if(a===0){if(l===123)i++;else if(l===125){if(--i<0){s=!0;let n=c+1;for(;n<t;){let t=e.charCodeAt(n);if(t===59||t===10)break;n++}n<t&&e.charCodeAt(n)===59&&n++,i=0,c=n-1,r=n;continue}i===0&&(n+=e.substring(r,c+1),r=c+1)}else l===59&&i===0&&(n+=e.substring(r,c+1),r=c+1)}}else a===0?a=l:a===l&&(a=0)}else o=!0,c++}return s||i!==0||a!==0?(r<t&&i===0&&a===0&&(n+=e.substring(r)),n):e}function oo(e,t){let n=t+` `,r=`,`+n;for(let i=0;i<e.length;i++){let a=e[i];if(a.type===`rule`){a.value=(n+a.value).replaceAll(`,`,r);let e=a.props,t=[];for(let r=0;r<e.length;r++)t[r]=n+e[r];a.props=t}Array.isArray(a.children)&&a.type!==`@keyframes`&&oo(a.children,t)}return e}var so=new ca,co=function({options:e=pn,plugins:t=fn}=pn){let n,r,i,a=(e,t,i)=>i.startsWith(r)&&i.endsWith(r)&&i.replaceAll(r,``).length>0?`.${n}`:e,o=t.slice();o.push(e=>{e.type===`rule`&&e.value.includes(`&`)&&(i||=RegExp(`\\${r}\\b`,`g`),e.props[0]=e.props[0].replace(ro,r).replace(i,a))}),e.prefix&&o.push(dt),o.push(lt);let s=[],c=ut(o.concat(function(e){return function(t){t.root||(t=t.return)&&e(t)}}(e=>s.push(e)))),l=(t,a=``,o=``,l=`&`)=>{n=l,r=a,i=void 0;let u=function(e){let t=e.indexOf(`//`)!==-1,n=e.indexOf(`}`)!==-1;if(!t&&!n)return e;if(!t)return ao(e);let r=e.length,i=``,a=0,o=0,s=0,c=0,l=0,u=!1;for(;o<r;){let t=e.charCodeAt(o);if(t!==34&&t!==39||io(e,o)){if(s===0){if(t===U&&o+1<r&&e.charCodeAt(o+1)===42){for(o+=2;o+1<r&&(e.charCodeAt(o)!==42||e.charCodeAt(o+1)!==U);)o++;o+=2}else if(t!==40){if(t!==41){if(c>0)o++;else if(t===42&&o+1<r&&e.charCodeAt(o+1)===U)i+=e.substring(a,o),a=o+=2,u=!0;else if(t===U&&o+1<r&&e.charCodeAt(o+1)===U){for(i+=e.substring(a,o);o<r&&e.charCodeAt(o)!==10;)o++;a=o,u=!0}else t===123?l++:t===125&&l--,o++}else c>0&&c--,o++}else c++,o++}else o++}else s===0?s=t:s===t&&(s=0),o++}return u?(a<r&&(i+=e.substring(a)),l===0?i:ao(i)):l===0?e:ao(e)}(t),d=function(e){return function(e){return ce=``,e}(rt(``,null,null,null,[``],e=function(e){return oe=N=1,se=A(ce=e),P=0,[]}(e),0,[0],e))}(o||a?o+` `+a+` { `+u+` }`:u);return e.namespace&&(d=oo(d,e.namespace)),s=[],ct(d,c),s},u=e,d=rr;for(let e=0;e<t.length;e++)t[e].name||pt(15),d=H(d,t[e].name);return u!=null&&u.namespace&&(d=H(d,u.namespace)),u!=null&&u.prefix&&(d=H(d,`p`)),l.hash=d===rr?``:d.toString(),l}(),lo=z.createContext({shouldForwardProp:void 0,styleSheet:so,stylis:co,stylisPlugins:void 0});lo.Consumer;function uo(){return z.useContext(lo)}var fo=z.createContext(void 0);fo.Consumer;var po={};function mo(e,t){let n=typeof e==`string`?_n(e):`sc`;po[n]=(po[n]||0)+1;let r=n+`-`+ar(gt+n+po[n]);return t?t+`-`+r:r}function ho(e,t,n){let r=ai(e),i=e,a=!or(e),{attrs:o=fn,componentId:s=mo(t.displayName,t.parentComponentId),displayName:c=or(e)?`styled.${e}`:`Styled(${e.displayName||e.name||`Component`})`}=t,l=t.displayName&&t.componentId?_n(t.displayName)+`-`+t.componentId:t.componentId||s,u=r&&i.attrs?i.attrs.concat(o).filter(Boolean):o,{shouldForwardProp:d}=t;if(r&&i.shouldForwardProp){let e=i.shouldForwardProp;if(t.shouldForwardProp){let n=t.shouldForwardProp;d=(t,r)=>e(t,r)&&n(t,r)}else d=e}let f=new no(n,l,r?i.componentStyle:void 0);function p(e,t){return function(e,t,n){let{attrs:r,componentStyle:i,defaultProps:a,foldedComponentIds:o,styledComponentId:s,target:c}=e,l=z.useContext(fo),u=uo(),d=e.shouldForwardProp||u.shouldForwardProp,f=mn(t,l,a)||pn,[p,m]=function(e,t,n){let r=Object.assign(Object.assign({},t),{className:void 0,theme:n}),i=null,a=e.length>1;for(let t=0;t<e.length;t++){let n=e[t],o=ri(n)?n(a?Object.assign({},r):r):n;for(let e in o)e===`className`?r.className=oi(r.className,o[e]):e===`style`?r.style=Object.assign(Object.assign({},r.style),o[e]):o[e]===void 0?e in r&&(r[e]!==void 0&&(i||=[]).push(e),r[e]=void 0):r[e]=o[e]}return`className`in t&&typeof t.className==`string`&&(r.className=oi(r.className,t.className)),[r,i]}(r,t,f),h=i.generateAndInjectStyles(p,u.styleSheet,u.stylis),g=p.as||c,_=or(g),v=function(e,t,n,r,i,a){let o={};for(let s in e)s[0]===`$`||s===`as`||s===`theme`&&e.theme===n||(s===`forwardedAs`?e.forwardedAs!==void 0&&(o.as=e.forwardedAs):e[s]===void 0?s===`className`||i||a!==null&&a.indexOf(s)!==-1||r&&!r(s,t)||(o[s]=void 0):r&&!r(s,t)||(o[s]=e[s]));return o}(p,g,f,d,_,m),y=oi(o,s);return h&&(y+=` `+h),p.className&&(y+=` `+p.className),v[_&&g.includes(`-`)?`class`:`className`]=y,n&&(v.ref=n),z.createElement(g,v)}(m,e,t)}p.displayName=c;let m=z.forwardRef(p);return m.attrs=u,m.componentStyle=f,m.displayName=c,m.shouldForwardProp=d,m.foldedComponentIds=r?oi(i.foldedComponentIds,i.styledComponentId):``,m.styledComponentId=l,m.target=r?i.target:e,Object.defineProperty(m,"defaultProps",{get(){return this._foldedDefaultProps},set(e){this._foldedDefaultProps=r?function(e,...t){for(let n of t)li(e,n,!0);return e}({},i.defaultProps,e):e}}),ui(m,()=>`.${m.styledComponentId}`),a&&ni(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),m}var go=new Set(`a.abbr.address.area.article.aside.audio.b.bdi.bdo.blockquote.body.button.br.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.main.map.mark.menu.meter.nav.object.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.slot.small.span.strong.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.filter.foreignObject.g.image.line.linearGradient.marker.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.switch.symbol.text.textPath.tspan.use`.split(`.`));function _o(e,t){let n=[e[0]];for(let r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}var es=e=>(la.add(e),e);function G(e,...t){if(ri(e)||ci(e))return es(W(_o(fn,[e,...t])));let n=e;return t.length===0&&n.length===1&&typeof n[0]==`string`?W(n):es(W(_o(n,t)))}function ts(e,t,n=pn){if(!t)throw pt(1,t);let r=(r,...i)=>e(t,n,G(r,...i));return r.attrs=r=>ts(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,r).filter(Boolean)})),r.withConfig=r=>ts(e,t,Object.assign(Object.assign({},n),r)),r}var ns=e=>ts(ho,e),K=ns;go.forEach(e=>{K[e]=ns(e)});var rs=class{constructor(e,t){this.instanceRules=new Map,this.rules=e,this.componentId=t,this.isStatic=function(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(ri(n)&&!ai(n))return!1}return!0}(e),ca.registerId(this.componentId)}removeStyles(e,t){this.instanceRules.delete(e),this.rebuildGroup(t)}renderStyles(e,t,n,r){let i=this.componentId;if(this.isStatic){if(n.hasNameForId(i,i+e))this.instanceRules.has(e)||this.computeRules(e,t,n,r);else{let a=this.computeRules(e,t,n,r);n.insertRules(i,a.name,a.rules)}return}let a=this.instanceRules.get(e);if(this.computeRules(e,t,n,r),!n.server&&a){let t=a.rules,n=this.instanceRules.get(e).rules;if(t.length===n.length){let e=!0;for(let r=0;r<t.length;r++)if(t[r]!==n[r]){e=!1;break}if(e)return}}this.rebuildGroup(n)}computeRules(e,t,n,r){let i=si(W(this.rules,t,n,r)),a={name:this.componentId+e,rules:r(i,``)};return this.instanceRules.set(e,a),a}rebuildGroup(e){let t=this.componentId;e.clearRules(t);for(let n of this.instanceRules.values())e.insertRules(t,n.name,n.rules)}};`${V}`,`${V}`,`${V}`;var is=[{id:`home`,label:`Home`},{id:`about`,label:`About`},{id:`experience`,label:`Experience`},{id:`skills`,label:`Skills`},{id:`projects`,label:`Projects`},{id:`credentials`,label:`Credentials`},{id:`contact`,label:`Contact`}],as=is.filter(e=>e.id!==`home`),os=new Map(is.map(e=>[e.id,e.id]));os.set(`certification`,`credentials`),os.set(`certifications`,`credentials`),os.set(`education`,`credentials`);function ss(e){return os.get(e)}function cs(e,t){let n=document.getElementById(e);if(!n)return!1;let r=!!window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches;return n.scrollIntoView({behavior:r?`instant`:t,block:`start`}),!0}function ls(e,{updateHash:t=!0,behavior:n=`smooth`}={}){let r=ss(e);return!r||!cs(r,n)?!1:(t&&window.history.replaceState(window.history.state,``,`#${r}`),!0)}var us=B.createContext(null);function ds({children:e}){let t=B.useRef(null);return B.createElement(us.Provider,{value:t},e)}function fs(){let e=n(),t=o(),r=B.useContext(us),i=B.useRef(null),a=r??i;return{alignment:a,location:e,replaceAlignedSection:B.useCallback(n=>{let r={pathname:`/`,search:e.search,hash:`#${n}`};a.current={sourceKey:e.key,destination:c(r)},t(r,{replace:!0,state:e.state})},[a,e,t])}}function ps(){let{replaceAlignedSection:e}=fs();return(t,n=`smooth`)=>{let r=ss(t);return!r||!cs(r,n)?!1:(e(r),!0)}}function q(e){return`/mallireddy09/${e.replace(/^\/+/,``)}`}function ms(e,t={}){let{defaultMatches:n=!1}=t,[r,i]=B.useState(()=>typeof window<`u`&&typeof window.matchMedia==`function`?window.matchMedia(e).matches:n);return B.useEffect(()=>{if(typeof window>`u`||typeof window.matchMedia!=`function`)return;let t=window.matchMedia(e),n=e=>i(typeof e?.matches==`boolean`?e.matches:t.matches);return n(),typeof t.addEventListener==`function`?(t.addEventListener(`change`,n),()=>t.removeEventListener(`change`,n)):(t.addListener?.(n),()=>t.removeListener?.(n))},[e]),r}function hs(){return ms(`(prefers-reduced-motion: reduce)`,{defaultMatches:!0})}var J=f(),gs={about:[1,0],experience:[2,0],projects:[0,1],skills:[1,1],credentials:[2,1],contact:[2,2]},_s={about:`0 10.8 100 100`,experience:`-4.5 9.7 100 100`,skills:`-0.4 4.8 100 100`,projects:`3.9 4.9 100 100`,credentials:`-4.1 8.7 100 100`,contact:`-4.1 -4.9 100 100`},ec={experience:`M8 39H89V60L59 70H40L9 61Z`,projects:`M38 19H72L84 33V85H38Z`,credentials:`M55 47H92V98H55Z`,contact:`M7 20H90L49 61Z`};function tc({id:e,reacting:t}){let n=B.useId().replace(/:/g,``),[r,i]=gs[e],a=t?ec[e]:void 0,o=J.jsx(`g`,{clipPath:`url(#${n}-tile)`,children:J.jsx(`image`,{href:q(`/images/3d/navigation-v3-3d.webp`),x:-r*100,y:-i*100,width:`300`,height:`300`})});return J.jsxs(ic,{viewBox:_s[e],width:`48`,height:`48`,"aria-hidden":`true`,className:`nav-icon${t?` is-reacting`:``}`,"data-icon":e,children:[J.jsxs(`defs`,{children:[J.jsx(`clipPath`,{id:`${n}-tile`,children:J.jsx(`rect`,{width:`100`,height:`100`})}),a&&J.jsxs(J.Fragment,{children:[J.jsx(`clipPath`,{id:`${n}-panel`,children:J.jsx(`path`,{d:a})}),J.jsxs(`mask`,{id:`${n}-body`,maskUnits:`userSpaceOnUse`,x:`0`,y:`0`,width:`100`,height:`100`,children:[J.jsx(`rect`,{width:`100`,height:`100`,fill:`white`}),J.jsx(`path`,{d:a,fill:`black`})]})]})]}),t&&J.jsxs(J.Fragment,{children:[e===`experience`&&J.jsx(`path`,{d:a,fill:`#112548`,stroke:`#69a1db`,strokeWidth:`1`}),e===`projects`&&J.jsx(`path`,{d:a,fill:`#1966cb`}),e===`contact`&&J.jsx(`path`,{d:`M7 20H90L49 64Z`,fill:`#0d3c8b`})]}),J.jsx(`g`,{className:`icon-body`,mask:a?`url(#${n}-body)`:void 0,children:o}),t&&e===`contact`&&J.jsxs(`g`,{className:`letter reaction-part`,children:[J.jsx(`rect`,{x:`24`,y:`32`,width:`51`,height:`37`,rx:`3`,fill:`#f2f7ff`,stroke:`#91b9e6`}),J.jsx(`path`,{d:`M32 42h34m-34 8h34m-34 8h22`,stroke:`#4086ce`,strokeWidth:`3`,strokeLinecap:`round`})]}),a&&J.jsx(`g`,{className:`moving-panel reaction-part`,children:J.jsx(`g`,{clipPath:`url(#${n}-panel)`,children:o})}),t&&e===`skills`&&J.jsx(`g`,{className:`bulb-rays reaction-part`,stroke:`#b2e7ff`,strokeWidth:`3`,strokeLinecap:`round`,children:J.jsx(`path`,{d:`M12 28 4 23m83 5 8-5M22 10l-3-8m59 8 3-8M8 47H1m90 0h8`})}),t&&e===`credentials`&&J.jsx(`path`,{className:`award-spark reaction-part`,d:`m82 33 2 5 5 2-5 2-2 5-2-5-5-2 5-2z`,fill:`#c7eeff`})]})}function nc({active:e,onClick:t}){return J.jsx(ac,{href:`#home`,"aria-label":`Mallikarjun Reddy home`,"aria-current":e?`location`:void 0,className:`brand-mark-link${e?` active-class`:``}`,onClick:t,children:J.jsx(`img`,{src:q(`favicon-mr.svg`),alt:``,width:`44`,height:`44`,decoding:`async`})})}function rc({onClose:e,isOpen:t=!0,orientation:r=`vertical`,trailingControls:i}){let a=ps(),o=hs(),{hash:s}=n(),[c,l]=B.useState(`home`),[u,d]=B.useState({id:null,count:0}),f=B.useRef(void 0),p=B.useRef(null);B.useEffect(()=>(t||clearTimeout(f.current),()=>clearTimeout(f.current)),[t,e]),B.useEffect(()=>{if(!u.id)return;let e=setTimeout(()=>d(e=>({...e,id:null})),950);return()=>clearTimeout(e)},[u]),B.useEffect(()=>{p.current&&s!==`#${p.current.id}`&&(p.current=null)},[s]),B.useEffect(()=>{let e=0,t=()=>{let e=p.current,t=document.documentElement.scrollHeight-window.innerHeight-window.scrollY;if(e&&t<=1&&Math.abs(window.scrollY-e.position)<=1)return;p.current=null;let n=is.map(({id:e})=>{let t=document.getElementById(e);return t?{id:e,element:t}:null}).filter(e=>e!==null);if(!n.length)return;let r=Math.min(window.innerHeight*.2,120),i=n[0].id;for(let{id:e,element:t}of n){let n=t.getBoundingClientRect().top;if(n>r+1&&n>(parseFloat(getComputedStyle(t).scrollMarginTop)||0)+1)break;i=e}t<=24&&(i=n[n.length-1].id),l(e=>e===i?e:i)},n=()=>{cancelAnimationFrame(e),e=requestAnimationFrame(t)};return t(),window.addEventListener(`scroll`,n,{passive:!0}),window.addEventListener(`resize`,n),()=>{cancelAnimationFrame(e),window.removeEventListener(`scroll`,n),window.removeEventListener(`resize`,n)}},[]);let m=t=>n=>{n.preventDefault(),d(e=>({id:o?null:t,count:e.count+1})),a(t,`instant`)&&(p.current=window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-1?{id:t,position:window.scrollY}:null,l(t)),clearTimeout(f.current),e&&(o?e():f.current=setTimeout(e,780))},h=r===`horizontal`;return J.jsxs(oc,{$horizontal:h,"aria-label":`Portfolio sections`,children:[J.jsx(`div`,{className:`avatar`,children:J.jsx(nc,{active:c===`home`,onClick:m(`home`)})}),J.jsx(`ul`,{className:`nav-items`,children:as.map(e=>J.jsx(`li`,{className:`nav-item`,children:J.jsxs(`a`,{href:`#${e.id}`,className:`${c===e.id?`active-class`:``} ${u.id===e.id?`is-clicked`:``}`.trim(),"aria-current":c===e.id?`location`:void 0,onClick:m(e.id),children:[J.jsx(`span`,{"aria-hidden":`true`,className:`nav-sheen`},`sheen-${u.id===e.id?u.count:0}`),J.jsx(tc,{id:e.id,reacting:u.id===e.id},`icon-${u.id===e.id?u.count:0}`),J.jsx(`span`,{className:`nav-label`,children:e.label})]})},e.id))}),h?J.jsx(`div`,{className:`nav-actions`,children:i}):J.jsx(`footer`,{className:`footer`,children:J.jsx(`p`,{children:J.jsxs(`b`,{children:[`© `,new Date().getFullYear(),` Mallikarjun Reddy`]})})})]})}var ic=K.svg`
  display: inline-block; width: 40px; height: 40px; flex-shrink: 0; margin-right: 12px; vertical-align: middle; overflow: visible; isolation: isolate;
  .moving-panel, .icon-body, .letter { transform-box: view-box; }
  &[data-icon="experience"] .moving-panel { transform-origin: 50px 39px; animation: bag-open .75s ease-in-out; }
  &[data-icon="projects"] .moving-panel { transform-origin: 38px 52px; animation: project-fan .75s ease-in-out; }
  &[data-icon="contact"] .moving-panel { transform-origin: 49px 20px; animation: envelope-open .75s ease-in-out; }
  &[data-icon="credentials"] .moving-panel { transform-origin: 73px 68px; animation: award-pop .75s ease-in-out; }
  &[data-icon="about"].is-reacting .icon-body { transform-origin: 50px 50px; animation: info-spin .75s ease-in-out; }
  &[data-icon="skills"].is-reacting .icon-body { transform-origin: 50px 50px; animation: bulb-light .75s ease-in-out; }
  .letter { animation: letter-rise .75s ease-in-out; } .bulb-rays, .award-spark { animation: sparkle .75s ease-in-out; opacity: 0; }
  @keyframes bag-open { 0%, 100% { transform: perspective(160px) rotateX(0); } 40%, 65% { transform: perspective(160px) rotateX(115deg); } }
  @keyframes project-fan { 0%, 100% { transform: rotate(0) translateY(0); } 45%, 65% { transform: rotate(13deg) translateY(-7px); } }
  @keyframes envelope-open { 0%, 100% { transform: perspective(160px) rotateX(0); } 35%, 70% { transform: perspective(160px) rotateX(160deg); } }
  @keyframes letter-rise { 0%, 15%, 100% { transform: translateY(0); opacity: 0; } 45%, 65% { transform: translateY(-15px); opacity: 1; } }
  @keyframes award-pop { 0%, 100% { transform: scale(1); } 45% { transform: scale(1.2) rotate(-10deg); } 65% { transform: scale(1.1) rotate(6deg); } }
  @keyframes info-spin { 0%, 100% { transform: perspective(180px) rotateY(0); } 65% { transform: perspective(180px) rotateY(360deg); } }
  @keyframes bulb-light { 0%, 100% { opacity: 1; } 45%, 65% { opacity: 0.78; } }
  @keyframes sparkle { 0%, 100% { opacity: 0; } 35%, 65% { opacity: 1; } }
  @media (prefers-reduced-motion: reduce) { &, & * { animation: none !important; transition: none !important; } }
`,ac=K.a`
  --brand-size: 68px;
  --brand-radius: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--brand-size);
  height: var(--brand-size);
  border-radius: var(--brand-radius);
  border: 1px solid var(--border-subtle);
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  transition: transform 0.2s var(--ease-out), border-color 0.2s var(--ease-out), box-shadow 0.2s var(--ease-out);
  img { display: block; width: 100%; height: 100%; object-fit: cover; }
  &.active-class { border-color: var(--accent-border); }
  &:hover, &:focus-visible { border-color: var(--accent-border); transform: translateY(-1px) scale(1.04); }
  &:active { transform: scale(0.97); }
  &:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; }
  @media (prefers-reduced-motion: reduce) { transition: none; &:hover, &:focus-visible, &:active { transform: none; } }
`,oc=K.nav`
  display: flex;
  justify-content: space-between;
  flex-direction: ${({$horizontal:e})=>e?`row`:`column`};
  align-items: center;
  height: 100%;
  width: 100%;
  ${({$horizontal:e})=>e?`
    max-width: var(--content-max-width);
    margin-inline: auto;
    padding-inline: clamp(1rem, 2.5vw, 2.5rem);
    gap: 12px;
    .avatar {
      flex: none;
      display: flex;
      align-items: center;
      padding: 0;
      border: 0;
    }
    .brand-mark-link { --brand-size: 44px; --brand-radius: 11px; }
    .nav-items {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      padding: 0;
      overflow-x: auto;
      scrollbar-width: none;
      &::-webkit-scrollbar { display: none; }
      li { flex: none; display: block; }
    }
    .nav-items a {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 44px;
      padding: 6px 10px;
      white-space: nowrap;
      font-size: 0.875rem;
      font-weight: 600;
    }
    .nav-icon { width: 22px; height: 22px; margin-right: 0; }
    .nav-actions {
      flex: none;
      display: flex;
      align-items: center;
      gap: 10px;
    }
  `:`
    .avatar { width: 100%; border-bottom: 1px solid var(--border-subtle); text-align: center; padding: 24px 0; }
    .nav-items { width: 100%; padding: 16px 12px; flex: 1; display: grid; align-content: start; gap: 4px; li { display: block; min-width: 0; } }
    .nav-items a {
      display: flex; align-items: center; min-height: 48px; padding: 8px 12px;
      font-size: 15px; font-weight: 600;
    }
  `}
  .nav-items a {
    position: relative; isolation: isolate; overflow: hidden;
    border: 1px solid transparent; border-radius: var(--radius-md); color: var(--ink-secondary);
    transition: background-color 0.2s var(--ease-out), border-color 0.2s var(--ease-out), color 0.2s var(--ease-out), transform 0.15s var(--ease-out);
    -webkit-tap-highlight-color: transparent;
    &:hover { background-color: var(--surface-raised); color: var(--ink-primary); }
    &:active { transform: scale(0.98); }
  }
  .nav-label { color: inherit; line-height: 1; }
  .nav-items a.active-class {
    color: var(--accent-ink);
    background-color: var(--accent-soft);
    border-color: var(--accent-border);
  }
  .nav-sheen { position: absolute; inset: -50% auto -50% 0; width: 35%; pointer-events: none; z-index: -1; opacity: 0; background: linear-gradient(90deg, transparent, rgba(var(--accent-rgb), 0.18), transparent); transform: translateX(-160%) skewX(-20deg); }
  .nav-items a.is-clicked .nav-sheen { animation: nav-liquid-sweep .65s var(--ease-out) 1; }
  @keyframes nav-liquid-sweep { 0% { transform: translateX(-160%) skewX(-20deg); opacity: 0; } 25% { opacity: 1; } 100% { transform: translateX(420%) skewX(-20deg); opacity: 0; } }
  @media(prefers-reduced-motion: reduce) { .nav-items a, .nav-icon { transition: none; } .nav-items a.is-clicked .nav-sheen { animation: none; } }
  footer {
    border-top: 1px solid var(--border-subtle); width: 100%; text-align: center; font-size: 0.875rem;
    p { padding: 16px 0; }
  }
`,sc=`.about-narrative > p, .highlights-card, .grid-item, .gallery-item, .resume-content > *, .pipeline, .contact-banner, .skills-heading-row`;function cc(e){let t=hs();B.useEffect(()=>{let n=e.current;if(!n||!window.IntersectionObserver||!Element.prototype.animate)return;let r=new WeakSet,i=new Set,a=(e,n)=>{if(e.classList.remove(`scroll-reveal-pending`),e.setAttribute(`data-scroll-revealed`,`true`),o.unobserve(e),!n||t)return;let r=e.animate([{opacity:0,translate:`0 18px`},{opacity:1,translate:`0 0`}],{duration:600,easing:`cubic-bezier(.2,.7,.2,1)`});i.add(r),r.onfinish=()=>i.delete(r)},o=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&t.target.classList.contains(`scroll-reveal-pending`)&&a(t.target,!0)},{threshold:0,rootMargin:`0px 0px -24px 0px`}),s=()=>{n.querySelectorAll(sc).forEach(e=>{if(r.has(e))return;r.add(e);let n=e.getBoundingClientRect();t||n.top<innerHeight&&n.bottom>0?a(e,!1):(e.classList.add(`scroll-reveal-pending`),o.observe(e))})},c=e=>{let t=e.target instanceof Element?e.target.closest(`.scroll-reveal-pending`):null;t&&a(t,!1)};s();let l=new MutationObserver(e=>{e.some(e=>[...e.addedNodes].some(e=>e instanceof Element))&&s()});return l.observe(n,{childList:!0,subtree:!0}),n.addEventListener(`focusin`,c),()=>{o.disconnect(),l.disconnect(),i.forEach(e=>e.cancel()),n.querySelectorAll(`.scroll-reveal-pending`).forEach(e=>e.classList.remove(`scroll-reveal-pending`)),n.removeEventListener(`focusin`,c)}},[e,t])}var lc={nvidia:{name:`NVIDIA`,url:`https://www.nvidia.com/`,logo:q(`/images/3d/nvidia-brand-render.webp`)},homeDepot:{name:`The Home Depot`,url:`https://www.homedepot.com/`,logo:q(`/images/3d/home-depot-brand-render.webp`)},microsoft:{name:`Microsoft`,url:`https://www.microsoft.com/`,logo:q(`/images/3d/microsoft-brand-render.webp`)},buffalo:{name:`University at Buffalo`,url:`https://www.buffalo.edu/`,logo:q(`/images/3d/buffalo-brand-render.webp`)},nineleaps:{name:`Nineleaps`,url:`https://www.nineleaps.com/`,logo:q(`/images/3d/nineleaps-brand-render.webp`)},uber:{name:`Uber`,url:`https://www.uber.com/`,logo:q(`/images/3d/uber-brand-render.webp`)},gitam:{name:`GITAM University`,url:`https://www.gitam.edu/`,logo:q(`images/3d/gitam-brand-clear.webp`)}},Y={name:`Mallikarjun Reddy`,email:`mallireddy0612@gmail.com`,github:`https://github.com/mallireddy09`,linkedin:`https://www.linkedin.com/in/mallireddy09/`,twitter:`https://x.com/mallireddy09`,resume:`/resume/`},uc=q(`/images/3d/resume-clear-3d.webp`),dc=[{key:`github`,href:Y.github,label:`GitHub`,image:q(`/images/3d/github-clear-3d.webp`),className:`icon i-github`,preview:{kind:`github`,handle:`mallireddy09`}},{key:`linkedin`,href:Y.linkedin,label:`LinkedIn`,image:q(`/images/3d/linkedin-brand-3d.webp`),className:`icon i-linkedin`,preview:{kind:`linkedin`,handle:`mallireddy09`}},{key:`twitter`,href:Y.twitter,label:`X (Twitter)`,image:q(`/images/3d/x-brand-3d.webp`),className:`icon`,preview:{kind:`x`,handle:`@MalliReddy09`}}],fc=`Data & AI Engineer`,pc=`I build streaming pipelines for analytics and machine learning at NVIDIA.`,mc=[lc.nvidia,lc.microsoft,lc.homeDepot,lc.uber],hc=`Building data infrastructure that runs without drama`,gc=`High-scale streaming and ML-ready data platforms`,_c=[{text:`I design and optimize `,accent:!1},{text:`high-throughput systems`,accent:!0},{text:` that turn chaotic distributed data into `,accent:!1},{text:`trusted, production-ready infrastructure.`,accent:!0}],el=[`I focus on self-healing stream processing, platform observability, and the unglamorous engineering discipline that keeps pipelines predictable when things go wrong.`],tl={label:`View my work`,href:`#projects`},nl=`The engineer behind the pipelines`,rl=[{icon:`shield`,title:`Trust before throughput`,text:`Fast data means little if people can’t trust it.`},{icon:`resilience`,title:`Design for the bad day`,text:`Retries and failures belong in the design, not the postmortem.`},{icon:`pulse`,title:`Make the invisible visible`,text:`A system should tell you what happened, where, and why.`},{icon:`interface`,title:`Keep complexity behind the interface`,text:`Using the platform shouldn’t be hard.`}],X=B.forwardRef(function({children:e,...t},n){return J.jsx(`a`,{...t,ref:n,target:`_blank`,rel:`noopener noreferrer`,children:e})});function Z({children:e,...t}){return J.jsx(`svg`,{viewBox:`0 0 24 24`,width:`20`,height:`20`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.75`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,focusable:`false`,...t,children:e})}function il(e){return J.jsxs(Z,{...e,children:[J.jsx(`circle`,{cx:`12`,cy:`12`,r:`4`}),J.jsx(`path`,{d:`M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41`})]})}function al(e){return J.jsx(Z,{...e,children:J.jsx(`path`,{d:`M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z`})})}function ol(e){return J.jsx(Z,{...e,children:J.jsx(`path`,{d:`M4 7h16M4 12h16M4 17h16`})})}function sl(e){return J.jsx(Z,{...e,children:J.jsx(`path`,{d:`M6 6l12 12M18 6 6 18`})})}function cl(e){return J.jsx(Z,{...e,children:J.jsx(`path`,{d:`M12 3v12m0 0-4-4m4 4 4-4M4 19h16`})})}function ll(e){return J.jsx(Z,{...e,children:J.jsx(`path`,{d:`M19 12H5m0 0 6 6m-6-6 6-6`})})}function ul(e){return J.jsx(Z,{...e,children:J.jsx(`path`,{d:`M5 12h14m0 0-5-5m5 5-5 5`})})}function dl(e){return J.jsx(Z,{...e,children:J.jsx(`path`,{d:`M7 17 17 7m0 0H9m8 0v8`})})}function fl(e){return J.jsxs(Z,{...e,children:[J.jsx(`rect`,{x:`9`,y:`9`,width:`11`,height:`11`,rx:`2`}),J.jsx(`path`,{d:`M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1`})]})}function pl(e){return J.jsx(Z,{...e,children:J.jsx(`path`,{d:`M5 13l4 4L19 7`})})}function ml(e){return J.jsxs(Z,{...e,children:[J.jsx(`circle`,{cx:`12`,cy:`12`,r:`9`}),J.jsx(`path`,{d:`M12 7v5l3 2`})]})}function hl(e){return J.jsxs(Z,{...e,children:[J.jsx(`path`,{d:`M12 3 4.5 6.2v5.4c0 4.6 3.2 8.4 7.5 9.4 4.3-1 7.5-4.8 7.5-9.4V6.2L12 3Z`}),J.jsx(`path`,{d:`m9.25 12 1.85 1.85 3.65-3.85`})]})}function gl(e){return J.jsx(Z,{...e,children:J.jsx(`path`,{d:`M3 12h4l2.5-7 5 14 2.5-7h4`})})}var _l={code:`m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18`,stream:`M2 7q5-4 10 0t10 0M2 12q5-4 10 0t10 0M2 17q5-4 10 0t10 0`,workflow:`M3 3h6v6H3zM15 3h6v6h-6zM15 15h6v6h-6zM9 6h6M6 9v6q0 3 3 3h6`,database:`M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0v12a9 3 0 0 0 18 0V6M3 12a9 3 0 0 0 18 0`,cloud:`M7 19a5 5 0 0 1-1-10 7 7 0 0 1 13 2 4 4 0 0 1-1 8Z`,quality:`M20 12v8H4V4h11M9 11l3 3 9-10`};function eu({name:e,...t}){return e===`pulse`?J.jsx(gl,{strokeWidth:`1.7`,...t}):e===`governance`?J.jsx(hl,{strokeWidth:`1.7`,...t}):J.jsx(Z,{strokeWidth:`1.7`,...t,children:J.jsx(`path`,{d:_l[e]})})}var tu=e(i(),1),nu=`a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])`;function ru(e,t=nu){return[...e.querySelectorAll(t)].filter(e=>{if(e.closest(`[hidden], [inert]`))return!1;let t=getComputedStyle(e);return t.display!==`none`&&t.visibility!==`hidden`})}function iu({active:e,getItems:t,onEscape:n,fallbackFocus:r,capture:i=!1}){let a=B.useRef(t),o=B.useRef(n),s=B.useRef(r);a.current=t,o.current=n,s.current=r,B.useEffect(()=>{if(!e)return;let t=e=>{if(e.defaultPrevented)return;if(e.key===`Escape`){e.preventDefault(),e.stopPropagation(),o.current();return}if(e.key!==`Tab`)return;let t=a.current();if(!t.length){e.preventDefault(),s.current?.()?.focus();return}let n=t.indexOf(document.activeElement),r=n<0?e.shiftKey?t.length-1:0:(n+(e.shiftKey?-1:1)+t.length)%t.length;e.preventDefault(),t[r]?.focus()},n=i?document:window;return n.addEventListener(`keydown`,t,i),()=>n.removeEventListener(`keydown`,t,i)},[e,i])}function au(e,t,n){let r=n instanceof WheelEvent&&Math.abs(n.deltaX)>Math.abs(n.deltaY),i=e;for(;i&&i!==t;){if(i instanceof HTMLElement){let e=i.scrollHeight>i.clientHeight,t=i.scrollWidth>i.clientWidth;if(r?t:e||n.type===`touchmove`&&t)return!0}i=i.parentElement}return!1}function ou({open:e,onClose:t,ariaLabelledBy:n,ariaDescribedBy:r,maxWidth:i=`sm`,className:a,children:o}){let s=B.useRef(null),c=B.useRef(null),l=B.useRef(!1);return iu({active:e,getItems:B.useCallback(()=>c.current?ru(c.current):[],[]),onEscape:t,fallbackFocus:B.useCallback(()=>c.current,[]),capture:!0}),B.useEffect(()=>{if(!e)return;let t=document.activeElement instanceof HTMLElement||document.activeElement instanceof SVGElement?document.activeElement:null,n=document.documentElement,r=document.body,i=n.style.overflow,a=r.style.overflow,o=r.style.paddingRight,l=Math.max(0,window.innerWidth-n.clientWidth);if(l>0){let e=parseFloat(getComputedStyle(r).paddingRight)||0;r.style.paddingRight=`${e+l}px`}n.style.overflow=`hidden`,r.style.overflow=`hidden`;let u=[];for(let e of Array.from(r.children))e instanceof HTMLElement&&e!==s.current&&!e.inert&&(e.inert=!0,u.push(e));(c.current?.querySelector(`[data-autofocus], [autofocus]`)??c.current?.querySelector(`a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])`)??c.current)?.focus({preventScroll:!0});let d=e=>{let t=e.target instanceof Element?e.target:null;t&&c.current?.contains(t)&&au(t,c.current,e)||e.preventDefault()};return document.addEventListener(`wheel`,d,{passive:!1}),document.addEventListener(`touchmove`,d,{passive:!1}),()=>{document.removeEventListener(`wheel`,d),document.removeEventListener(`touchmove`,d);for(let e of u)e.inert=!1;n.style.overflow=i,r.style.overflow=a,r.style.paddingRight=o,t&&t.isConnected&&typeof t.focus==`function`&&t.focus({preventScroll:!0})}},[e]),e?tu.createPortal(J.jsx(cu,{ref:s,"data-modal-dialog":``,"data-modal-backdrop":``,className:a,onMouseDown:e=>{l.current=e.target===e.currentTarget},onClick:e=>{l.current&&e.target===e.currentTarget&&t(),l.current=!1},children:J.jsx(lu,{ref:c,role:`dialog`,"aria-modal":`true`,"aria-labelledby":n,"aria-describedby":r,tabIndex:-1,$maxWidth:i,children:o})}),document.body):null}var su=K.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 20px 12px;
  border-bottom: 1px solid var(--border-subtle);
  h2 { font-size: 1.125rem; line-height: 1.3; font-weight: 700; color: var(--ink-primary); margin: 0; }
  .close-btn {
    flex: none;
    width: 44px; height: 44px;
    display: inline-flex; align-items: center; justify-content: center;
    border: 1px solid transparent; border-radius: var(--radius-pill);
    background: transparent; color: var(--ink-secondary); cursor: pointer;
    &:hover { background-color: var(--surface-raised); color: var(--ink-primary); }
  }
`,cu=K.div`
  position: fixed;
  inset: 0;
  z-index: 1300;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  background-color: var(--surface-overlay);
  touch-action: none;
`,lu=K.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: ${({$maxWidth:e})=>e===`xs`?`400px`:`600px`};
  max-height: calc(100dvh - 32px);
  overflow: hidden;
  border-radius: var(--radius-xl);
  border: 1px solid var(--border-subtle);
  background-color: var(--surface-canvas);
  color: var(--ink-primary);
  box-shadow: var(--shadow-modal);
  touch-action: auto;

  &:focus { outline: none; }
`,Q=16,uu=8;function du(e,t,n){let r=e.left+e.width/2-t.width/2,i=Math.max(Q,n.width-t.width-Q),a=Math.min(Math.max(Q,r),i),o=Math.max(Q,n.height-t.height-Q),s=e.top-t.height-uu;if(s<Q){let r=e.bottom+uu;s=r+t.height<=n.height-Q?r:o}return s=Math.min(Math.max(Q,s),o),{left:Math.round(a),top:Math.round(s)}}function fu({id:e,open:t,role:n=`tooltip`,ariaLabelledBy:r,ariaDescribedBy:i,region:a,anchorEl:o,placement:s=`top`,zIndex:c=10,onPointerEnter:l,onPointerLeave:u,onClose:d,clickAwayIgnoreRef:f,children:p}){let m=B.useRef(null),[h,g]=B.useState(null),[_,v]=B.useState(()=>({width:window.innerWidth,height:window.innerHeight})),y=B.useRef(d);y.current=d;let b=!!d,x;if(B.useEffect(()=>{if(!t||!b)return;let e=e=>{e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),y.current?.(`escape`))},n=e=>{let t=e.target instanceof Node?e.target:null;t&&(m.current?.contains(t)||f?.current?.contains(t)||y.current?.(`clickaway`))};return document.addEventListener(`keydown`,e,!0),f&&document.addEventListener(`pointerdown`,n),()=>{document.removeEventListener(`keydown`,e,!0),f&&document.removeEventListener(`pointerdown`,n)}},[t,b,f]),B.useLayoutEffect(()=>{if(!t||!a)return;let e=()=>v(e=>e.width===window.innerWidth&&e.height===window.innerHeight?e:{width:window.innerWidth,height:window.innerHeight});return e(),window.addEventListener(`resize`,e),()=>window.removeEventListener(`resize`,e)},[t,a]),B.useLayoutEffect(()=>{if(!t||a||!o){g(null);return}let e=()=>{let e=m.current;if(!e)return;let t=o.getBoundingClientRect(),n=e.getBoundingClientRect(),r=du(t,{width:n.width||e.offsetWidth,height:n.height||e.offsetHeight},{width:window.innerWidth,height:window.innerHeight});g(e=>e&&e.left===r.left&&e.top===r.top?e:r)};e();let n=typeof ResizeObserver>`u`?void 0:new ResizeObserver(e);return m.current&&n?.observe(m.current),window.addEventListener(`resize`,e),window.addEventListener(`scroll`,e,!0),()=>{n?.disconnect(),window.removeEventListener(`resize`,e),window.removeEventListener(`scroll`,e,!0)}},[t,a,o]),!t)return null;if(a){let e=Math.max(Q,_.height-(a.top+a.height));x=s===`top-end`?{position:`fixed`,right:Math.max(Q,_.width-(a.left+a.width)),bottom:e,maxWidth:a.width,maxHeight:a.height,zIndex:c}:{position:`fixed`,left:a.left,bottom:e,maxWidth:a.width,maxHeight:a.height,zIndex:c}}else x={position:`fixed`,left:h?.left??Q,top:h?.top??Q,zIndex:c,visibility:h?`visible`:`hidden`};return tu.createPortal(J.jsx(`div`,{ref:m,id:e,role:n,"aria-labelledby":r,"aria-describedby":i,style:x,onPointerEnter:l,onPointerLeave:u,children:p}),document.body)}var pu=`/mallireddy09/assets/arjun_image-Czdvv0dk.jpg`,mu=`/mallireddy09/assets/Mallikarjun_Resume_Preview-C8v-HWLC.webp`,$=16,hu=12,gu=24,_u=20,ed=180,td=100,nd=140;function rd(e,t,n,r={}){let{width:i,height:a}=e,o=r.headerBottom===void 0?$:Math.max($,r.headerBottom+hu),s=r.sidebarRight===void 0?$:r.sidebarRight+$,c=Math.max($,t.left,s),l=r.diagramLeft!==void 0&&r.diagramLeft>t.left+100?r.diagramLeft-_u:i-$,u=Math.min(i-$,t.right,l),d=Math.min(a-$,n.top-gu),f=Math.max(o,n.bottom+gu,(r.impactBottom??n.bottom)+gu),p=d-o>=nd,m=p?o:f,h=p?d:a-$,g=null;if(u-c>=ed&&h-m>=td?g={left:c,top:m,width:u-c,height:h-m}:i-32>=ed&&a-o-$>=td&&(g={left:$,top:o,width:i-32,height:a-o-$}),g&&r.trigger){let e=r.trigger;if(e.bottom<=o||e.top>=a-$||e.right<=g.left||e.left>=i-$)g=null;else if(g.left<e.right+hu&&g.left+g.width>e.left-hu&&g.top<e.bottom+hu&&g.top+g.height>e.top-hu){let t={left:g.left,top:o,width:g.width,height:Math.min(a-$,e.top-hu)-o},n=Math.max(o,e.bottom+hu),r={left:g.left,top:n,width:g.width,height:a-$-n};((g=t.height>=r.height?t:r).width<ed||g.height<td)&&(g=null)}}return g}function id(e,t){let[n,r]=B.useState(null);return B.useLayoutEffect(()=>{if(!e)return;let n=document.querySelector(`.hero-intro`),i=document.querySelector(`.hero-intro .social`);if(!n||!i){r(null);return}let a=()=>{let e=document.getElementById(`site-nav`),a=e?.getAttribute(`aria-hidden`)===`false`,o=a?e.getBoundingClientRect():void 0,s=!!(a&&e.classList.contains(`site-topbar`)),c=rd({width:innerWidth,height:innerHeight},n.getBoundingClientRect(),i.getBoundingClientRect(),{diagramLeft:document.querySelector(`.hero-art`)?.getBoundingClientRect().left,impactBottom:document.querySelector(`.impact-bar`)?.getBoundingClientRect().bottom,headerBottom:s&&o?o.bottom:void 0,sidebarRight:!s&&o?o.right:void 0,trigger:t?.getBoundingClientRect()});r(e=>e?.left===c?.left&&e?.top===c?.top&&e?.width===c?.width&&e?.height===c?.height?e:c)};a();let o=new ResizeObserver(a);return o.observe(n),o.observe(i),window.addEventListener(`resize`,a),window.addEventListener(`scroll`,a,!0),()=>{o.disconnect(),window.removeEventListener(`resize`,a),window.removeEventListener(`scroll`,a,!0)}},[e,t]),e?n:null}var ad=`(min-width: 1201px) and (pointer: fine)`,od=`(hover: hover) and (pointer: fine)`;function sd({openDelay:e=180,closeDelay:t=150,disabled:n=!1}={}){let[r,i]=B.useState(!1),a=ms(od),o=B.useRef(void 0),s=B.useRef(void 0),c=B.useCallback(()=>{window.clearTimeout(o.current),window.clearTimeout(s.current)},[]);return B.useEffect(()=>c,[c]),{open:r,setOpen:i,canHover:a,clearTimers:c,cancelLeave:B.useCallback(()=>{window.clearTimeout(s.current)},[]),scheduleOpen:B.useCallback(()=>{!n&&a&&(c(),o.current=window.setTimeout(()=>i(!0),e))},[a,c,n,e]),scheduleClose:B.useCallback(()=>{a&&(c(),s.current=window.setTimeout(()=>i(!1),t))},[a,c,t])}}function cd({platform:e}){return e===`x`?J.jsxs(`svg`,{className:`profile-cover`,viewBox:`0 0 360 105`,"aria-hidden":`true`,children:[J.jsx(`defs`,{children:J.jsxs(`linearGradient`,{id:`profile-sunset`,x2:`0`,y2:`1`,children:[J.jsx(`stop`,{stopColor:`#536c8e`}),J.jsx(`stop`,{offset:`.58`,stopColor:`#d0bc9c`}),J.jsx(`stop`,{offset:`.8`,stopColor:`#e8ad66`}),J.jsx(`stop`,{offset:`1`,stopColor:`#5c6879`})]})}),J.jsx(`path`,{fill:`url(#profile-sunset)`,d:`M0 0h360v105H0z`}),J.jsx(`path`,{fill:`#15242d`,d:`M0 79l43-8 36 5 25 10 35 4-32 15H0zm360-13-61 4-52 12-56 8 53 15h116z`}),J.jsx(`path`,{stroke:`#e4b878`,opacity:`.6`,d:`m125 91 91-3m-103 10 107-3m-89-58 140 4M33 24l116 12`})]}):J.jsxs(`svg`,{className:`profile-cover`,viewBox:`0 0 360 105`,"aria-hidden":`true`,children:[J.jsx(`path`,{fill:`#e7e4df`,d:`M0 0h360v105H0z`}),J.jsx(`path`,{fill:`#faf9f6`,d:`m0 76 360-11v40H0z`}),J.jsx(`path`,{fill:`#cecac2`,d:`m118 17 79 2 3 62-76 1z`}),J.jsx(`path`,{fill:`#efeeeb`,d:`m120 15 77 2 2 61-75 1z`}),J.jsx(`path`,{fill:`#c6c2bb`,d:`m105 84 108-3-11 6H94z`}),J.jsx(`path`,{stroke:`#b69558`,strokeWidth:`3`,fill:`none`,d:`m317 80 13-72-27 3`}),J.jsx(`path`,{fill:`#b69558`,d:`m303 7-17 24 31 5z`}),J.jsx(`path`,{fill:`#f5f4ef`,d:`m58 58 23 1-4 24H61z`}),J.jsx(`path`,{stroke:`#706856`,strokeWidth:`2`,d:`m64 61-4-26m10 26 3-32m2 33 10-24`})]})}function ld({kind:e,handle:t,displayUrl:n,touch:r=!1}){let i=J.jsx(`img`,{className:`preview-portrait`,src:pu,alt:``,width:`84`,height:`84`});return J.jsxs(md,{className:`native-preview native-${e}`,"data-platform":e,children:[e===`github`?J.jsxs(J.Fragment,{children:[J.jsxs(`div`,{className:`github-bar`,children:[J.jsx(`img`,{src:q(`/images/3d/github-clear-3d.webp`),alt:``}),` GitHub `,J.jsx(`span`,{children:`Public profile`})]}),J.jsxs(`div`,{className:`github-body`,children:[i,J.jsx(`h3`,{children:Y.name}),J.jsxs(`div`,{className:`account-handle`,children:[t,` `,J.jsx(`span`,{children:`he/him`})]}),J.jsxs(`p`,{children:[`Building data systems `,J.jsx(`b`,{children:`@NVIDIA`}),` | Previously `,J.jsx(`b`,{children:`@microsoft`}),` & `,J.jsx(`b`,{children:`@uber`})]}),J.jsxs(`div`,{className:`github-overview`,children:[`Overview `,J.jsx(`span`,{children:`Repositories`})]})]})]}):e===`linkedin`?J.jsxs(J.Fragment,{children:[J.jsx(cd,{platform:`linkedin`}),J.jsxs(`div`,{className:`linkedin-body`,children:[i,J.jsx(`span`,{className:`linkedin-brand`,"aria-hidden":`true`,children:`in`}),J.jsx(`h3`,{children:Y.name}),J.jsx(`p`,{className:`linkedin-headline`,children:`Data Engineer @NVIDIA | Previously @Microsoft & @Uber | Data & AI`}),J.jsx(`div`,{className:`linkedin-location`,children:`Austin, Texas, United States`}),J.jsxs(`div`,{className:`linkedin-organizations`,children:[J.jsxs(`span`,{children:[J.jsx(`img`,{src:q(`/images/3d/nvidia-brand-render.webp`),alt:``}),` NVIDIA`]}),J.jsxs(`span`,{children:[J.jsx(`img`,{src:q(`/images/3d/buffalo-brand-render.webp`),alt:``}),` University at Buffalo`]})]}),J.jsx(`strong`,{className:`linkedin-connections`,children:`500+ connections`})]})]}):J.jsxs(J.Fragment,{children:[J.jsx(cd,{platform:`x`}),J.jsxs(`div`,{className:`x-body`,children:[i,J.jsx(`span`,{className:`x-brand`,"aria-hidden":`true`,children:`X`}),J.jsx(`h3`,{children:Y.name}),J.jsx(`div`,{className:`account-handle`,children:t}),J.jsxs(`p`,{children:[`Building data systems `,J.jsx(`span`,{className:`x-mention`,children:`@NVIDIA`}),` | Previously `,J.jsx(`span`,{className:`x-mention`,children:`@Microsoft`}),` & `,J.jsx(`span`,{className:`x-mention`,children:`@Uber`})]}),J.jsxs(`div`,{className:`x-meta`,children:[`Science & Technology, United States`,J.jsx(`br`,{}),`Joined August 2018`]})]})]}),J.jsxs(`footer`,{children:[J.jsx(`span`,{children:n}),J.jsxs(`small`,{children:[r?`Use the link below to open`:`Click the icon to open`,` my profile.`]})]})]})}function ud(){return J.jsxs(hd,{children:[J.jsxs(`div`,{className:`resume-preview-heading`,children:[J.jsx(`strong`,{children:`Resume`}),J.jsx(`span`,{children:`First page`})]}),J.jsx(`img`,{className:`resume-preview-sheet`,src:mu,alt:`First page of the resume`,width:`540`,height:`764`,decoding:`async`}),J.jsx(`footer`,{children:`Open Resume to view the full document.`})]})}function dd({label:e,href:t,children:n,...r}){let[i,a]=B.useState(!1),{open:o,setOpen:s,canHover:c,clearTimers:l,cancelLeave:u,scheduleOpen:d,scheduleClose:f}=sd({openDelay:200,closeDelay:200,disabled:i}),p=B.useId(),m=B.useId(),h=B.useRef(``),g=B.useRef(null),_=id(o,g.current),v=r.kind===`resume`?null:r,y=new URL(t,window.location.origin),b=`${y.hostname}${y.pathname.replace(/\/$/,``)}`,x=o&&_!==null,S=()=>{!i&&c&&(l(),s(!0))},C=n.props.ref;return J.jsxs(J.Fragment,{children:[B.cloneElement(n,{ref:e=>{g.current=e,function(e,t){typeof e==`function`?e(t):e&&`current`in e&&(e.current=t)}(C,e)},"aria-describedby":x?m:n.props[`aria-describedby`],"aria-haspopup":v&&!c?`dialog`:n.props[`aria-haspopup`],onPointerEnter:e=>{n.props.onPointerEnter?.(e),e.pointerType!==`touch`&&d()},onPointerLeave:e=>{n.props.onPointerLeave?.(e),e.pointerType!==`touch`&&f()},onPointerDown:e=>{n.props.onPointerDown?.(e),h.current=e.pointerType},onPointerCancel:e=>{n.props.onPointerCancel?.(e),h.current=``},onFocus:e=>{n.props.onFocus?.(e),(e.currentTarget.matches(`:focus-visible`)||h.current!==`mouse`)&&S()},onBlur:e=>{n.props.onBlur?.(e),h.current=``,l(),s(!1)},onClick:e=>{n.props.onClick?.(e),v&&(h.current===`touch`||!c)&&(e.preventDefault(),l(),s(!1),a(!0)),h.current=``}}),J.jsx(fu,{id:m,open:x,role:`tooltip`,region:_,placement:`top-start`,zIndex:10,onPointerEnter:u,onPointerLeave:f,onClose:()=>{l(),s(!1)},children:J.jsx(pd,{children:J.jsx(fd,{maxWidth:(_?.width??370)-16,maxHeight:(_?.height??600)-16,children:v?J.jsx(ld,{...v,displayUrl:b}):J.jsx(ud,{})})})}),v&&J.jsxs(ou,{open:i,onClose:()=>a(!1),ariaLabelledBy:p,maxWidth:`xs`,children:[J.jsxs(su,{children:[J.jsxs(`h2`,{id:p,children:[e,` preview`]}),J.jsx(`button`,{type:`button`,className:`close-btn`,"aria-label":`Close preview`,"data-autofocus":!0,onClick:()=>a(!1),children:J.jsx(sl,{})})]}),J.jsxs(gd,{"data-modal-content":``,children:[J.jsx(ld,{...v,displayUrl:b,touch:!0}),J.jsxs(X,{className:`open-profile`,href:t,children:[`Open `,e,J.jsx(dl,{width:`16`,height:`16`})]})]})]})]})}function fd({maxWidth:e,maxHeight:t,children:n}){let r=B.useRef(null),[i,a]=B.useState({width:354,height:550});B.useLayoutEffect(()=>{let e=r.current;if(!e)return;let t=()=>a(t=>t.width===e.offsetWidth&&t.height===e.offsetHeight?t:{width:e.offsetWidth,height:e.offsetHeight});t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]);let o=Math.min(1,e/Math.max(1,i.width),t/Math.max(1,i.height));return J.jsx(`div`,{className:`profile-preview-bounds`,style:{position:`relative`,width:i.width*o,height:i.height*o},children:J.jsx(`div`,{ref:r,style:{position:`absolute`,top:0,left:0,width:`max-content`,transform:`scale(${o})`,transformOrigin:`top left`},children:n})})}var pd=K.div`padding: 8px;`,md=K.div`
  width: min(354px, calc(100vw - 48px)); box-sizing: border-box; position: relative;
  font-family: var(--font-sans); font-weight: 400; font-size: 12px; line-height: 1.45;
  color: var(--preview-gh-ink); background-color: var(--preview-gh-bg);
  border: 1px solid var(--preview-gh-border); border-radius: var(--radius-lg);
  box-shadow: var(--shadow-panel); overflow: hidden;
  h3 { font-family: var(--font-sans); font-size: 20px; line-height: 1.2; font-weight: 700; margin: 10px 0 4px; color: inherit; }
  p { margin: 12px 0; font-size: 12px; line-height: 1.5; color: inherit; }
  .preview-portrait { object-fit: cover; border-radius: 50%; background-color: var(--surface-thumb); border: 4px solid var(--preview-gh-bg); }
  .profile-cover { width: 100%; height: 105px; display: block; }
  .account-handle { font-size: 14px; color: var(--preview-gh-muted); }
  footer {
    margin: 0 16px; padding: 12px 0; border-top: 1px solid var(--preview-gh-border);
    font-size: 11px; overflow-wrap: anywhere; color: var(--preview-gh-muted);
    span { color: var(--preview-gh-link); }
    small { display: block; margin-top: 4px; font-size: 11px; }
  }
  .github-bar {
    display: flex; align-items: center; gap: 8px; background-color: var(--preview-gh-bar);
    padding: 8px 16px; border-bottom: 1px solid var(--preview-gh-border); font-weight: 700;
    img { width: 22px; height: 22px; object-fit: contain; }
    span { margin-left: auto; color: var(--preview-gh-muted); font-size: 11px; font-weight: 400; }
  }
  .github-body {
    padding: 16px 20px 0;
    .preview-portrait { width: 148px; height: 148px; display: block; margin: 0 auto 16px; border: 1px solid var(--preview-gh-border); }
    .account-handle span { font-size: 12px; color: inherit; }
  }
  .github-overview { padding: 10px 0; border-bottom: 2px solid var(--preview-gh-accent); span { margin-left: 16px; color: var(--preview-gh-muted); } }
  &.native-linkedin {
    background-color: var(--preview-li-bg); color: var(--preview-li-ink); border-color: var(--preview-li-border);
    footer { color: var(--preview-li-muted); border-color: var(--preview-li-border); span { color: var(--preview-li-accent); } }
  }
  .linkedin-body, .x-body { padding: 0 16px 16px; position: relative; .preview-portrait { margin-top: -40px; position: relative; } }
  .linkedin-body .preview-portrait { border-color: var(--preview-li-bg); }
  .linkedin-brand { position: absolute; right: 20px; top: 16px; font-size: 18px; background-color: var(--preview-li-accent); color: var(--preview-li-bg); font-weight: 700; padding: 0 4px; border-radius: 4px; }
  .linkedin-headline { margin: 6px 0 !important; }
  .linkedin-location { color: var(--preview-li-muted); font-size: 11px; }
  .linkedin-organizations { display: flex; gap: 12px; flex-wrap: wrap; margin: 12px 0; font-size: 11px; font-weight: 700; span { color: var(--preview-li-ink); display: flex; align-items: center; gap: 6px; } img { width: 24px; height: 24px; object-fit: contain; } }
  .linkedin-connections { color: var(--preview-li-accent); font-size: 12px; }
  &.native-x { background-color: var(--preview-x-bg); border-color: var(--preview-x-border); color: var(--preview-x-ink); footer { border-color: var(--preview-x-border); color: var(--preview-x-muted); } }
  .x-body .preview-portrait { border-color: var(--preview-x-bg); }
  .x-brand { position: absolute; right: 20px; top: 16px; font-size: 22px; font-weight: 700; color: var(--preview-x-ink); }
  .x-mention { color: var(--preview-x-accent); }
  .x-meta { color: var(--preview-x-muted); font-size: 11px; line-height: 1.7; }
`,hd=K(md)`
  width: min(272px, calc(100vw - 48px)); padding: 12px;
  color: var(--ink-primary); background-color: var(--surface-raised); border-color: var(--border-subtle);
  .resume-preview-heading {
    display: flex; align-items: baseline; justify-content: space-between; gap: 8px; padding: 0 2px 8px;
    strong { font-size: 15px; }
    span { color: var(--ink-secondary); }
  }
  .resume-preview-sheet { display: block; width: 100%; height: auto; background-color: var(--surface-thumb); border: 1px solid var(--border-subtle); border-radius: 4px; }
  footer { margin: 0; padding: 8px 2px 0; border: 0; color: var(--ink-secondary); }
`,gd=K.div`
  padding: 12px 16px 20px; overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch;
  .native-preview { width: 100%; box-shadow: none; }
  .open-profile {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    width: 100%; min-height: 44px; margin-top: 16px; padding: 12px 16px; text-align: center;
    border-radius: var(--radius-md); background-color: var(--accent); color: var(--ink-on-accent); font-weight: 700;
  }
`;function _d({href:e,onClick:t,...n}){let r=ps();return J.jsx(`a`,{...n,href:e,onClick:n=>{t?.(n),n.defaultPrevented||(n.preventDefault(),r(e.slice(1)))}})}function ef({title:e,href:t,iconSrc:n,preview:r}){let i=d(),a=t||Y.resume,o=a.startsWith(`#`),s=o||a.startsWith(`/`)&&!a.startsWith(`//`),c=r&&(!s||r.kind===`resume`),l=o&&i?_d:s?`a`:X,f=e=>{e.preventDefault(),ls(a.slice(1))},p=J.jsxs(J.Fragment,{children:[n&&J.jsx(`img`,{src:n,alt:``,width:`24`,height:`24`}),J.jsx(`span`,{children:e})]}),m=t||!i?J.jsx(l,{href:a,onClick:o&&!i?f:void 0,children:p}):J.jsx(u,{to:a,children:p});return J.jsx(tf,{children:c?J.jsx(dd,{label:e,href:a,...r,children:m}):m})}var tf=K.div`
  margin-left: 0; cursor: pointer; display: inline-flex; font-size: 0.9375rem; position: relative; -webkit-tap-highlight-color: transparent;
  img { display: block; width: 24px; height: 24px; object-fit: contain; }
  a {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    min-height: 48px; padding: 10px 20px; white-space: nowrap;
    border: 1px solid var(--accent-border); border-radius: var(--radius-md);
    background-color: var(--accent); color: var(--ink-on-accent); font-weight: 600;
    transition: background-color 0.2s var(--ease-out), border-color 0.2s var(--ease-out), color 0.2s var(--ease-out), transform 0.15s var(--ease-out);
    position: relative; z-index: 1;
    span { color: inherit; }
    &:hover { background-color: var(--accent-hover); }
    &:active { transform: scale(0.98); }
  }
  @media (prefers-reduced-motion: reduce) {
    a { transition: none; &:active { transform: none; } }
  }
`;function nf({src:e,eager:t=!1}){return J.jsx(rf,{"aria-hidden":`true`,"data-wordmark":e.includes(`nineleaps`)||e.includes(`gitam`)||void 0,"data-gitam":e.includes(`gitam`)||void 0,children:J.jsx(`img`,{className:`logo-face`,src:e,alt:``,loading:t?`eager`:`lazy`,decoding:`async`})})}var rf=K.span`
  position: relative; display: inline-block; width: 40px; height: 40px; flex-shrink: 0;
  &[data-wordmark] { width: 96px; } &[data-gitam] { width: 144px; height: 64px; }
  img { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: contain; border-radius: 6px; }
`,af={NVIDIA:{kind:`gpu`,color:`#76b900`,summary:`GPU compute platform`},Microsoft:{kind:`cloud`,color:`#35b6ff`,summary:`Azure cloud platform`},"The Home Depot":{kind:`home`,color:`#ff861c`,summary:`Retail delivery platform`},Uber:{kind:`ride`,color:`#c2e5ef`,summary:`Ride-hailing map platform`}},of=`M35 134H105Q119 134 119 120V88Q119 74 133 74H187Q201 74 201 60V42Q201 28 215 28H260`;function sf({name:e}){let{kind:t,color:n}=af[e],r=B.useId().replace(/:/g,``),i=`${r}-metal`,a=`${r}-glass`,o=`${r}-orange`;return J.jsxs(df,{viewBox:`0 0 300 170`,"aria-hidden":`true`,"data-scene":t,style:{color:n},children:[J.jsxs(`defs`,{children:[J.jsxs(`linearGradient`,{id:i,x1:`0`,y1:`0`,x2:`1`,y2:`1`,children:[J.jsx(`stop`,{stopColor:`#c5d5e3`}),J.jsx(`stop`,{offset:`.28`,stopColor:`#56677a`}),J.jsx(`stop`,{offset:`.55`,stopColor:`#202c3c`}),J.jsx(`stop`,{offset:`1`,stopColor:`#0b111d`})]}),J.jsxs(`linearGradient`,{id:a,x2:`0`,y2:`1`,children:[J.jsx(`stop`,{stopColor:`#c9edff`}),J.jsx(`stop`,{offset:`1`,stopColor:`#3976a0`})]}),J.jsxs(`linearGradient`,{id:o,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[J.jsx(`stop`,{stopColor:`#ffc079`}),J.jsx(`stop`,{offset:`.2`,stopColor:`#ff952d`}),J.jsx(`stop`,{offset:`.6`,stopColor:`#f27719`}),J.jsx(`stop`,{offset:`1`,stopColor:`#ae4911`})]})]}),J.jsx(`ellipse`,{cx:`150`,cy:`145`,rx:`120`,ry:`17`,fill:`currentColor`,opacity:`.09`}),t===`ride`?J.jsxs(`g`,{className:`uber-map`,children:[J.jsx(`rect`,{x:`3`,y:`3`,width:`294`,height:`164`,rx:`12`,fill:`#e9e7df`,stroke:`#ccd1c9`}),J.jsx(`path`,{d:`M258 4h26l-16 36 10 32-15 33 23 61h-25l-23-59 14-34-10-32z`,fill:`#a7d9ed`}),J.jsx(`g`,{fill:`#d8d4ca`,stroke:`#dedbd3`,strokeWidth:`1`,children:J.jsx(`path`,{d:`M13 13h38v37H13zm49 0h44v37H62zm68 0h51v37h-51zm-117 51h38v51H13zm49 0h44v51H62zm68 23h51v28h-51zm0 58h51v13h-51zm64-58h34v29h-34zm0 58h48v13h-48z`})}),J.jsx(`path`,{d:`M14 144h36v14H14zM132 12h48v38h-48zM213 87h25v29h-25z`,fill:`#bcd5a4`}),J.jsx(`g`,{stroke:`#d1cfc6`,strokeWidth:`13`,fill:`none`,children:J.jsx(`path`,{d:`M5 58h240M5 134h239M56 6v157M119 6v157M188 6v157M7 79h234`})}),J.jsx(`g`,{stroke:`#fffdf7`,strokeWidth:`10`,fill:`none`,children:J.jsx(`path`,{d:`M5 58h240M5 134h239M56 6v157M119 6v157M188 6v157M7 79h234`})}),J.jsx(`path`,{d:of,stroke:`#fff`,strokeWidth:`10`,fill:`none`,strokeLinecap:`round`}),J.jsx(`path`,{className:`map-route`,d:of,stroke:`#1688f8`,strokeWidth:`6`,fill:`none`,strokeLinecap:`round`}),J.jsx(`path`,{className:`map-progress scene-motion`,d:of,stroke:`#a4d8ff`,strokeWidth:`2`,strokeDasharray:`5 25`,fill:`none`}),J.jsx(`circle`,{cx:`35`,cy:`134`,r:`6`,fill:`#fff`,stroke:`#1688f8`,strokeWidth:`3`}),J.jsx(`text`,{x:`18`,y:`122`,fill:`#58707b`,fontSize:`6`,children:`Pickup`}),J.jsx(`text`,{x:`135`,y:`30`,fill:`#5e7d4b`,fontSize:`6`,children:`Riverside`}),J.jsx(`text`,{x:`142`,y:`38`,fill:`#5e7d4b`,fontSize:`6`,children:`Park`}),J.jsx(`text`,{x:`67`,y:`66`,fill:`#88877f`,fontSize:`5.5`,children:`Oak Street`}),J.jsx(`text`,{x:`136`,y:`143`,fill:`#88877f`,fontSize:`5.5`,children:`River Road`}),J.jsxs(`g`,{className:`destination scene-motion`,children:[J.jsx(`ellipse`,{cx:`260`,cy:`30`,rx:`9`,ry:`3`,fill:`#5b879b`,opacity:`.25`}),J.jsx(`path`,{d:`M260 30s-10-10-10-17a10 10 0 0 1 20 0c0 7-10 17-10 17`,fill:`#ee514c`,stroke:`#fff`,strokeWidth:`1.5`}),J.jsx(`circle`,{cx:`260`,cy:`13`,r:`3`,fill:`#fff`})]}),J.jsxs(`g`,{transform:`translate(276 137)`,children:[J.jsx(`circle`,{r:`10`,fill:`#fff`,stroke:`#d5d8d7`}),J.jsx(`path`,{d:`m0-7 4 11-4-2-4 2z`,fill:`#ed615a`}),J.jsx(`text`,{x:`0`,y:`21`,textAnchor:`middle`,fontSize:`5`,fill:`#667c86`,children:`N`})]}),J.jsx(`g`,{className:`uber-car scene-motion`,style:{offsetPath:`path("${of}")`},children:J.jsxs(`g`,{transform:`scale(.29) translate(-150 -125)`,children:[J.jsx(`ellipse`,{cx:`150`,cy:`133`,rx:`108`,ry:`10`,fill:`#000`,opacity:`.45`}),J.jsx(`path`,{d:`m35 103 23-10 29-27q5-5 16-5h65q12 0 22 11l22 22 40 9q12 3 14 14l-4 12H39l-8-12z`,fill:`url(#${i})`,stroke:`#8493a4`}),J.jsx(`path`,{d:`m59 94 35-27h72q10 0 18 9l18 18z`,fill:`#101b28`,stroke:`#c4d0db`,strokeWidth:`1.2`}),J.jsx(`path`,{d:`m71 91 27-21h26v21zm60-21h33q8 0 15 8l12 13h-60z`,fill:`url(#${a})`}),J.jsx(`path`,{d:`m95 73 20-1-30 18H74zm45 0h19l19 16h-10z`,fill:`#e5f6ff`,opacity:`.32`}),J.jsx(`path`,{d:`m41 102 61-5h94l52 10M49 120h195`,fill:`none`,stroke:`#d4e0ed`,strokeOpacity:`.6`}),J.jsx(`path`,{d:`m102 98-2 26m90-26 5 26`,stroke:`#0a111b`,fill:`none`}),J.jsx(`path`,{d:`M109 104h12m54 0h10`,stroke:`#c5d3e1`,strokeWidth:`2`,strokeLinecap:`round`}),J.jsx(`path`,{d:`m189 90 12-2 6 7-15 1z`,fill:`#576a7c`,stroke:`#a0b5c5`,strokeWidth:`.7`}),J.jsx(`path`,{d:`m237 105 20 5-1 5-19-3z`,fill:`#e3f6ff`}),J.jsx(`path`,{d:`m35 108 8-3v8l-9 4z`,fill:`#ff605c`}),J.jsx(`path`,{d:`m250 119 12-1-2 7-10 1z`,fill:`#080d13`,stroke:`#8b9aa8`,strokeWidth:`.6`}),J.jsx(`path`,{d:`m258 109 30 6-1 12-29-12z`,fill:`#d9efff`,opacity:`.08`}),J.jsx(`text`,{x:`140`,y:`117`,textAnchor:`middle`,fill:`#e9f3fc`,fontSize:`10`,letterSpacing:`1`,children:`Uber Black`}),[80,218].map(e=>J.jsxs(`g`,{transform:`translate(${e} 125)`,children:[J.jsx(`circle`,{r:`17`,fill:`#080b10`,stroke:`#263240`,strokeWidth:`2`}),J.jsx(`circle`,{r:`12`,fill:`#293747`,stroke:`#b9c8d5`,strokeWidth:`1.5`}),J.jsxs(`g`,{className:`wheel-spokes scene-motion`,children:[J.jsx(`circle`,{r:`10`,fill:`none`,stroke:`#65788a`}),[0,60,120,180,240,300].map(e=>J.jsx(`path`,{d:`M-1-3 0-10 3-10 2-3z`,transform:`rotate(${e})`,fill:`#e2eaf1`},e))]}),J.jsx(`circle`,{r:`3`,fill:`#cbd9e4`}),J.jsx(`circle`,{r:`1`,fill:`#1a2939`})]},e))]})})]}):t===`gpu`?J.jsxs(J.Fragment,{children:[J.jsx(`g`,{stroke:`#76b900`,fill:`none`,opacity:`.6`,children:J.jsx(`path`,{d:`M7 39h53l20 15m220-15h-50l-23 15M7 119h38l19-13m236 13h-40l-16-13`})}),J.jsx(`path`,{className:`processing-flow scene-motion`,d:`M7 39h53l20 15m220-15h-50l-23 15M7 119h38l19-13m236 13h-40l-16-13`,stroke:`#b0ed57`,strokeWidth:`2.5`,strokeDasharray:`3 25`,fill:`none`}),J.jsxs(`g`,{className:`gpu-card`,children:[J.jsx(`ellipse`,{cx:`150`,cy:`125`,rx:`113`,ry:`10`,fill:`#000`,opacity:`.4`}),J.jsx(`path`,{d:`m39 43 211-5 15 15-5 68-215 8-12-14z`,fill:`#10151d`,stroke:`#8b98a5`}),J.jsx(`path`,{d:`m39 43 211-5 15 15-216 6z`,fill:`url(#${i})`}),J.jsx(`path`,{d:`m250 38 15 15-5 68-12-12z`,fill:`#28333c`}),J.jsx(`path`,{d:`m45 59 207-6-4 56-203 7z`,fill:`#222c36`,stroke:`#566472`}),Array.from({length:30},(e,t)=>J.jsx(`path`,{d:`M${48+t*6.5} 61v49`,stroke:`#56616a`,strokeWidth:`1`,opacity:`.5`},t)),J.jsx(`path`,{d:`m39 43 10 16-4 57-12-1z`,fill:`#74838f`}),J.jsx(`path`,{d:`M36 53v17m0 7v17m0 7v8`,stroke:`#222e38`,strokeWidth:`2`}),J.jsx(`path`,{d:`m63 115 169-5v8l-169 6z`,fill:`#142b20`}),Array.from({length:25},(e,t)=>J.jsx(`path`,{d:`m${73+t*5} ${117-t*.17}v6`,stroke:`#c6a34c`,strokeWidth:`3`},t)),J.jsx(`path`,{d:`m48 58 28 1 18 26-18 28-29 2m203-61-28 2-20 27 18 28 28-2`,fill:`#37434e`,stroke:`#84939e`,strokeWidth:`1.5`}),[88,151,214].map(e=>J.jsxs(`g`,{transform:`translate(${e} 85)`,children:[J.jsx(`circle`,{r:`26`,fill:`#070c12`,stroke:`#81909c`,strokeWidth:`1.5`}),J.jsx(`circle`,{r:`23`,fill:`#131e28`,stroke:`#3b4955`}),J.jsxs(`g`,{className:`gpu-fan-rotor scene-motion`,children:[J.jsx(`circle`,{r:`21`,fill:`transparent`}),[0,45,90,135,180,225,270,315].map(e=>J.jsx(`path`,{d:`M3-5C1-13 7-22 16-14 12-13 13-4 6-2z`,transform:`rotate(${e})`,fill:`url(#${i})`,stroke:`#667886`,strokeWidth:`.4`},e))]}),J.jsx(`circle`,{r:`7`,fill:`#283b35`,stroke:`#719e51`}),J.jsx(`circle`,{r:`3`,fill:`#9acd61`})]},e)),J.jsx(`path`,{d:`m60 49 170-5`,stroke:`#a8e354`,strokeWidth:`2`}),J.jsx(`text`,{x:`152`,y:`51`,textAnchor:`middle`,fill:`#dce7e6`,fontSize:`5.5`,letterSpacing:`1.5`,children:`NVIDIA GEFORCE RTX`}),J.jsx(`circle`,{className:`gpu-status scene-motion`,cx:`249`,cy:`112`,r:`2`,fill:`#a9ed53`})]}),J.jsxs(`g`,{transform:`translate(68 141)`,children:[J.jsx(`text`,{x:`0`,y:`0`,fill:`#94b77b`,fontSize:`6`,letterSpacing:`1.2`,children:`PARALLEL WORKLOAD`}),Array.from({length:12},(e,t)=>J.jsx(`rect`,{className:`compute-bar scene-motion`,x:t*14,y:`6`,width:`10`,height:`5`,rx:`1`,fill:`#8dd434`,style:{animationDelay:`${t*.12}s`}},t))]})]}):t===`cloud`?J.jsxs(J.Fragment,{children:[J.jsx(`g`,{className:`cloud-network`,fill:`none`,stroke:`#2782bc`,strokeWidth:`2`,children:J.jsx(`path`,{d:`M150 53v14H67v17m83-17v17m0-17h83v17`})}),J.jsx(`path`,{className:`cloud-data-flow scene-motion`,d:`M150 53v14H67v17m83-17v17m0-17h83v17`,fill:`none`,stroke:`#a3e6ff`,strokeWidth:`2.5`,strokeDasharray:`3 15`}),[34,116,198].map((e,t)=>J.jsxs(`g`,{className:`server-rack`,children:[J.jsx(`path`,{d:`m${e} 78 10-6h59l-10 6z`,fill:`#61778a`}),J.jsx(`path`,{d:`m${e+59} 78 10-6v76l-10 7z`,fill:`#1a2c3e`}),J.jsx(`rect`,{x:e,y:`78`,width:`59`,height:`77`,rx:`3`,fill:`url(#${i})`,stroke:`#8599a8`}),J.jsx(`rect`,{x:e+5,y:`83`,width:`49`,height:`66`,rx:`2`,fill:`#101c29`}),[0,1,2,3,4,5].map(n=>J.jsxs(`g`,{children:[J.jsx(`rect`,{x:e+8,y:86+n*10,width:`43`,height:`8`,rx:`1`,fill:`#2c3e50`,stroke:`#465d71`,strokeWidth:`.4`}),J.jsx(`path`,{d:`M${e+11} ${89+n*10}h20m-20 2h20`,stroke:`#172330`,strokeWidth:`1.2`}),J.jsx(`circle`,{className:`server-light scene-motion`,cx:e+44,cy:90+n*10,r:`1.5`,fill:n%2?`#63bfff`:`#7cf4b8`,style:{animationDelay:`${(n+t)*.19}s`}}),J.jsx(`circle`,{cx:e+38,cy:90+n*10,r:`1`,fill:`#71889c`})]},n)),J.jsx(`path`,{d:`M${e+14} 152h31`,stroke:`#7599b1`}),J.jsx(`circle`,{cx:e+51,cy:`81`,r:`1`,fill:`#bed9e9`})]},e)),J.jsxs(`g`,{className:`azure-cloud scene-motion`,transform:`translate(0 -4)`,children:[J.jsx(`path`,{d:`M107 56c-20 0-24-25-6-32 3-19 28-24 39-10 14-9 31 0 33 13 21-1 27 29 6 29z`,fill:`#096ec1`,transform:`translate(5 6)`}),J.jsx(`path`,{d:`M107 56c-20 0-24-25-6-32 3-19 28-24 39-10 14-9 31 0 33 13 21-1 27 29 6 29z`,fill:`url(#${a})`,stroke:`#d1f1ff`}),J.jsx(`path`,{d:`m133 25-12 22h13l-4-5h-2l8-17zm7 0 14 25h-25l17-5-9-15z`,fill:`#0875c9`})]}),J.jsxs(`g`,{transform:`translate(221 15)`,children:[J.jsx(`rect`,{width:`37`,height:`30`,rx:`4`,fill:`#213a50`,stroke:`#6389a8`}),J.jsx(`rect`,{x:`8`,y:`5`,width:`9`,height:`9`,fill:`#f35325`}),J.jsx(`rect`,{x:`19`,y:`5`,width:`9`,height:`9`,fill:`#81bc06`}),J.jsx(`rect`,{x:`8`,y:`16`,width:`9`,height:`9`,fill:`#05a6f0`}),J.jsx(`rect`,{x:`19`,y:`16`,width:`9`,height:`9`,fill:`#ffba08`})]}),J.jsx(`text`,{x:`42`,y:`167`,fill:`#72adcf`,fontSize:`6`,letterSpacing:`1.4`,children:`APPS`}),J.jsx(`text`,{x:`128`,y:`167`,fill:`#72adcf`,fontSize:`6`,letterSpacing:`1.4`,children:`DATA`}),J.jsx(`text`,{x:`204`,y:`167`,fill:`#72adcf`,fontSize:`6`,letterSpacing:`1.4`,children:`COMPUTE`})]}):J.jsxs(J.Fragment,{children:[J.jsxs(`g`,{className:`depot-store`,children:[J.jsx(`path`,{d:`m14 48 17-10 112 2-14 10z`,fill:`#9a9d9f`}),J.jsx(`path`,{d:`m129 50 14-10v69l-14 8z`,fill:`#9c4015`}),J.jsx(`path`,{d:`M14 49h115v68H14z`,fill:`#db631b`,stroke:`#ffab65`}),J.jsx(`path`,{d:`M14 51h115v29H14z`,fill:`#f77b22`}),J.jsx(`rect`,{x:`43`,y:`45`,width:`49`,height:`36`,fill:`#ed6817`,stroke:`#ffb375`}),J.jsx(`text`,{x:`68`,y:`57`,textAnchor:`middle`,fill:`white`,fontWeight:`bold`,fontSize:`8`,fontFamily:`Georgia`,children:`THE`}),J.jsx(`text`,{x:`68`,y:`67`,textAnchor:`middle`,fill:`white`,fontWeight:`bold`,fontSize:`9`,fontFamily:`Georgia`,children:`HOME`}),J.jsx(`text`,{x:`68`,y:`77`,textAnchor:`middle`,fill:`white`,fontWeight:`bold`,fontSize:`9`,fontFamily:`Georgia`,children:`DEPOT`}),J.jsx(`path`,{d:`M18 86h106v30H18z`,fill:`#253e4b`}),[22,43,84,105].map(e=>J.jsxs(`g`,{children:[J.jsx(`rect`,{x:e,y:`89`,width:`16`,height:`23`,fill:`url(#${a})`}),J.jsx(`path`,{d:`m${e+2} 91 9 0-9 12z`,fill:`#e4f4ff`,opacity:`.4`})]},e)),J.jsx(`path`,{d:`M62 87h18v30H62z`,fill:`#172e3b`,stroke:`#c1ccce`}),J.jsx(`path`,{d:`M71 88v28m-7-14h14`,stroke:`#a6c1cf`,strokeWidth:`.8`}),J.jsx(`path`,{d:`M10 116h125v5H10z`,fill:`#7d8b94`}),J.jsx(`g`,{fill:`#dbaa71`,stroke:`#855b34`,strokeWidth:`.7`,children:J.jsx(`path`,{d:`M20 112h28v4H20zm2-4h24v4H22zm3-4h19v4H25z`})})]}),J.jsxs(`g`,{className:`delivery-home`,children:[J.jsx(`path`,{d:`M222 69h60v51h-60z`,fill:`#d3dbe0`}),J.jsx(`path`,{d:`m212 71 39-33 40 33-7 7-33-28-33 28z`,fill:`#586f85`,stroke:`#a5bac8`}),J.jsx(`path`,{d:`M263 41h10v15l-10-8z`,fill:`#a5b5c3`}),J.jsx(`path`,{d:`M242 93h15v27h-15z`,fill:`#52677b`}),J.jsx(`circle`,{cx:`254`,cy:`107`,r:`1`,fill:`#e8c98b`}),[228,263].map(e=>J.jsxs(`g`,{children:[J.jsx(`rect`,{x:e,y:`82`,width:`12`,height:`16`,fill:`url(#${a})`,stroke:`#f4fafc`}),J.jsx(`path`,{d:`M${e+6} 82v16m-6-8h12`,stroke:`#f4fafc`,strokeWidth:`.7`})]},e)),J.jsx(`path`,{d:`M220 120h64v4h-64z`,fill:`#82919c`}),J.jsx(`path`,{d:`M244 124v11`,stroke:`#b9bdc0`,strokeWidth:`12`}),J.jsxs(`g`,{fill:`#3c7052`,children:[J.jsx(`circle`,{cx:`222`,cy:`115`,r:`6`}),J.jsx(`circle`,{cx:`279`,cy:`115`,r:`7`})]})]}),J.jsx(`path`,{d:`M0 145h300`,stroke:`#374553`,strokeWidth:`26`}),J.jsx(`path`,{className:`delivery-trail`,d:`M-20 152h340`,stroke:`#d7af89`,strokeWidth:`1.5`,strokeDasharray:`10 12`}),J.jsxs(`g`,{className:`delivery-van scene-motion`,children:[J.jsx(`ellipse`,{cx:`161`,cy:`144`,rx:`61`,ry:`6`,fill:`#000`,opacity:`.35`}),J.jsx(`path`,{d:`M107 106q0-11 11-12h58q10 0 16 10l11 16 14 3q7 2 7 8v9H107z`,fill:`url(#${o})`,stroke:`#f9b777`,strokeWidth:`.8`}),J.jsx(`path`,{d:`M112 104q0-7 8-7h53q9 0 14 8`,fill:`none`,stroke:`#ffe1b6`,strokeWidth:`1.2`}),J.jsx(`path`,{d:`M176 102h7l14 19h-21z`,fill:`url(#${a})`,stroke:`#36454b`,strokeWidth:`1.2`}),J.jsx(`path`,{d:`M180 104h3l10 14h-4z`,fill:`#e6f7ff`,opacity:`.5`}),J.jsx(`path`,{d:`M199 117h4l4 5-8 1z`,fill:`#334a55`,stroke:`#95acb7`,strokeWidth:`.5`}),J.jsx(`path`,{d:`M113 108h56v25h-56z`,fill:`#ed7418`,stroke:`#ce6215`,strokeWidth:`.6`}),J.jsx(`path`,{d:`M171 102v33m4-11h24v11m-65-27v25`,stroke:`#a74d15`,fill:`none`,strokeWidth:`.7`}),J.jsx(`path`,{d:`M160 119h5m16 6h6`,stroke:`#fff0da`,strokeWidth:`1.3`,strokeLinecap:`round`}),J.jsx(`path`,{d:`M109 135h111v6H109z`,fill:`#293b47`}),J.jsx(`path`,{d:`M113 133h102`,stroke:`#ffbb75`,strokeWidth:`.7`}),J.jsx(`path`,{d:`m213 125 9 3v4l-9-1z`,fill:`#eaf7ff`}),J.jsx(`path`,{d:`M108 120h3v9h-3z`,fill:`#b52c1e`}),J.jsx(`path`,{d:`M214 134h9v5h-9z`,fill:`#152630`}),J.jsx(`path`,{d:`M216 135h6m-6 2h6`,stroke:`#7c929f`,strokeWidth:`.6`}),J.jsx(`text`,{x:`140`,y:`117`,textAnchor:`middle`,fill:`white`,fontWeight:`bold`,fontSize:`6.5`,fontFamily:`Georgia`,children:`THE HOME DEPOT`}),J.jsx(`text`,{x:`140`,y:`126`,textAnchor:`middle`,fill:`#ffe8cd`,fontSize:`4.5`,letterSpacing:`.6`,children:`PROJECT DELIVERY`}),[126,202].map(e=>J.jsxs(`g`,{transform:`translate(${e} 139)`,children:[J.jsx(`path`,{d:`M-11 1a11 11 0 0 1 22 0`,fill:`#14222d`}),J.jsx(`circle`,{r:`9`,fill:`#0a1118`,stroke:`#445c6c`,strokeWidth:`1.2`}),J.jsxs(`g`,{className:`wheel-spokes scene-motion`,children:[J.jsx(`circle`,{r:`5.7`,fill:`#687e90`,stroke:`#bfced9`}),[0,60,120,180,240,300].map(e=>J.jsx(`path`,{transform:`rotate(${e})`,d:`m-1-2 0-3 2-1 0 4z`,fill:`#e7f1f8`},e))]}),J.jsx(`circle`,{r:`1.6`,fill:`#344858`})]},e))]})]})]})}function cf({company:e}){let{open:t,setOpen:n,canHover:r,clearTimers:i,cancelLeave:a,scheduleOpen:o,scheduleClose:s}=sd({openDelay:180,closeDelay:150}),c=B.useId(),l=B.useRef(null),u=B.useRef(!1),d=B.useRef(`mouse`),f=e.name,p=af[f];return p?J.jsxs(`span`,{className:`company-preview-trigger`,children:[J.jsx(lf,{ref:l,type:`button`,className:`impact-company`,"aria-label":`Preview ${e.name}`,"aria-expanded":t,"aria-describedby":t?c:void 0,onPointerDown:e=>{u.current=!0,d.current=e.pointerType},onPointerCancel:()=>{u.current=!1,d.current=`mouse`},onPointerEnter:e=>{e.pointerType!==`touch`&&o()},onPointerLeave:e=>{e.pointerType!==`touch`&&s()},onFocus:()=>{u.current||(i(),n(!0))},onBlur:()=>{u.current=!1,d.current=`mouse`,i(),n(!1)},onClick:()=>{let e=d.current===`touch`;u.current=!1,d.current=`mouse`,i(),n(t=>r&&!e?!0:!t)},children:J.jsx(nf,{src:e.logo,eager:!0})}),J.jsx(fu,{id:c,open:t,role:`tooltip`,anchorEl:l.current,placement:`top`,zIndex:1400,clickAwayIgnoreRef:l,onPointerEnter:a,onPointerLeave:s,onClose:()=>{i(),n(!1)},children:J.jsxs(uf,{className:`company-preview`,"data-company":f,children:[J.jsxs(`div`,{className:`company-preview-brand`,children:[J.jsx(nf,{src:e.logo,eager:!0}),J.jsx(`strong`,{children:e.name}),J.jsxs(`span`,{className:`visually-hidden`,children:[` — `,p.summary]})]}),J.jsx(sf,{name:f})]})})]}):J.jsxs(`span`,{className:`impact-company`,children:[J.jsx(nf,{src:e.logo,eager:!0}),e.name]})}var lf=K.button`
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 48px; min-height: 48px; padding: 6px; border: 0; background: transparent;
  cursor: pointer; color: var(--accent-ink); font: inherit; border-radius: var(--radius-md);
  transition: color 0.2s var(--ease-out), background-color 0.2s var(--ease-out), transform 0.18s var(--ease-out);
  &:hover { background-color: var(--accent-soft); color: var(--ink-primary); transform: translateY(-2px); }
  &:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) { transition: none; &:hover { transform: none; } }
`,uf=K.div`
  width: min(300px, calc(100vw - 32px)); box-sizing: border-box;
  background-color: var(--surface-canvas); color: var(--ink-primary);
  border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 14px;
  box-shadow: var(--shadow-panel); font: 400 12px/1.5 var(--font-sans);
  .company-preview-brand { display: flex; align-items: center; gap: 8px; font-size: 14px; > span { width: 32px; height: 32px; margin: 0; } }
`,df=K.svg`
  width: 100%; height: auto; display: block; overflow: hidden; border-radius: var(--radius-md); margin: 10px 0 0;
  background-color: var(--surface-raised);
  .uber-car { offset-distance: 0%; offset-rotate: auto; animation: map-drive 10s linear infinite; }
  .wheel-spokes, .gpu-fan-rotor { transform-box: fill-box; transform-origin: center; animation: rotor-spin .7s linear infinite; } .gpu-fan-rotor { animation-duration: 1.15s; }
  .processing-flow, .cloud-data-flow, .map-progress { animation: processing-flow 1.8s linear infinite; }
  .compute-bar { animation: compute-work 1.6s ease-in-out infinite; } .gpu-status { animation: spark 1s ease-in-out infinite; }
  .destination { animation: pin-pulse 2s ease-in-out infinite; transform-origin: 260px 65px; }
  .azure-cloud { animation: gpu-float 4s ease-in-out infinite; } .server-light { animation: spark 1.6s ease-in-out infinite; }
  .delivery-van { animation: delivery 6s ease-in-out infinite; } .delivery-trail { animation: road-flow 2s linear infinite; }
  @keyframes map-drive { 0%, 5% { offset-distance: 0%; opacity: 1; } 88%, 94% { offset-distance: 100%; opacity: 1; } 97% { offset-distance: 100%; opacity: 0; } 98% { offset-distance: 0%; opacity: 0; } 100% { offset-distance: 0%; opacity: 1; } }
  @keyframes rotor-spin { to { transform: rotate(360deg); } } @keyframes processing-flow { to { stroke-dashoffset: -56; } }
  @keyframes compute-work { 0%, 100% { opacity: .2; } 45% { opacity: 1; } } @keyframes road-flow { to { stroke-dashoffset: -30; } }
  @keyframes pin-pulse { 50% { transform: translateY(-4px); } } @keyframes gpu-float { 50% { transform: translateY(-5px); } } @keyframes spark { 50% { opacity: .25; } }
  @keyframes delivery { 0%, 8% { transform: translate(-28px, 0); } 80%, 88% { transform: translate(38px, 0); opacity: 1; } 95% { transform: translate(45px, 0); opacity: 0; } 96% { transform: translate(-28px, 0); opacity: 0; } 100% { transform: translate(-28px, 0); opacity: 1; } }
  @media (prefers-reduced-motion: reduce) { &, & * { animation: none !important; } }
`,ff={events:{title:`Events`,definition:`An event records something that happened at a point in time, such as a click, a purchase, or a sensor reading.`,format:`An activity and its event payload`,example:{kind:`event`,action:`Product added to cart`,time:`14:30:00 UTC`,payload:`{
  "event": "cart.item_added",
  "user_id": "U-204",
  "product_id": "P-301",
  "quantity": 1,
  "at": "2026-10-25T14:30:00Z"
}`}},api:{title:`APIs`,definition:`An API is an interface that lets software request data or actions from another system.`,format:`A weather request and response`,example:{kind:`api`,method:`GET`,endpoint:`/api/weather?city=Austin`,status:`200 OK`,response:`{
  "city": "Austin",
  "temperature_c": 24,
  "condition": "Sunny"
}`}},databases:{title:`Databases`,definition:`A database organizes data in forms such as tables or documents so it can be queried and updated.`,format:`A relational table`,example:{kind:`table`,name:`customers`,columns:[`ID`,`Name`,`City`],rows:[[`C-017`,`Mallikarjun`,`Austin`],[`C-028`,`Reddy`,`New York`],[`C-041`,`Mananth`,`San Francisco`]],query:`SELECT name, city FROM customers;`}},ingestion:{title:`Ingestion`,definition:`Ingestion brings data from sources such as apps, APIs, and files into a platform, in batches or streams.`,format:`Sources flowing into a landing zone`,example:{kind:`ingestion`,sources:[`App events`,`API feeds`,`CSV files`],destination:`Raw landing zone`,path:`raw / incoming /`,status:`1,240 records received`,note:`Collect first; transform in the next stage.`}},processing:{title:`Stream + process`,definition:`Processing cleans, combines, enriches, or calculates results from data, continuously or in batches.`,format:`A transformation, before and after`,example:{kind:`processing`,before:[[`temperature`,`"24.5"`],[`unit`,`"c"`]],after:[[`temperature_c`,`24.5`],[`unit`,`"C"`]],steps:[`Convert text to a number`,`Standardize field names and units`]}},trusted:{title:`Trusted data`,definition:`Trusted data is validated, consistent, documented, and kept current so teams can use it confidently.`,format:`A quality-checked dataset`,example:{kind:`quality`,dataset:`customers_clean`,records:`1,240 rows`,freshness:`Updated 2 minutes ago`,checks:[`Customer IDs are unique`,`Required fields are present`,`Email formats are valid`],owner:`Owner: Customer Data team`}},analytics:{title:`Analytics`,definition:`Analytics explores and interprets data through dashboards, reports, and analysis to understand trends and support decisions.`,format:`A sales dashboard with metrics and a chart`,example:{kind:`analytics`,title:`Sales dashboard`,period:`Last 7 days`,metrics:[{label:`Revenue`,value:`$98,650`},{label:`Orders`,value:`1,240`}],series:[{day:`Mon`,value:120},{day:`Tue`,value:145},{day:`Wed`,value:130},{day:`Thu`,value:180},{day:`Fri`,value:165},{day:`Sat`,value:230},{day:`Sun`,value:270}],insight:`Weekend orders account for about 40% of the week.`}},ai:{title:`AI / ML`,definition:`AI performs tasks such as understanding or generating content; ML learns patterns from data to classify or predict.`,format:`An AI assistant and an ML prediction`,example:{kind:`ai`,prompt:`Summarize these product reviews.`,answer:`Customers like the battery life but want faster charging.`,features:[`120 km distance`,`Ground shipping`,`Warehouse A`],learning:`Past deliveries → trained model`,prediction:`Estimated delivery: 2 days`}}};function pf({example:e}){let t;switch(e.kind){case`event`:t=J.jsxs(J.Fragment,{children:[J.jsxs(`div`,{className:`activity-row`,children:[J.jsx(`span`,{className:`activity-dot`,"aria-hidden":`true`}),J.jsxs(`div`,{children:[J.jsx(`strong`,{children:e.action}),J.jsx(`small`,{children:e.time})]}),J.jsx(`span`,{className:`sample-badge`,children:`Event`})]}),J.jsx(`pre`,{tabIndex:0,children:J.jsx(`code`,{children:e.payload})})]});break;case`api`:t=J.jsxs(J.Fragment,{children:[J.jsx(`div`,{className:`mini-heading`,children:`Request`}),J.jsxs(`div`,{className:`request-line`,children:[J.jsx(`span`,{className:`sample-badge`,children:e.method}),J.jsx(`code`,{children:e.endpoint})]}),J.jsxs(`div`,{className:`mini-heading response-heading`,children:[`Response `,J.jsx(`span`,{className:`success-badge`,children:e.status})]}),J.jsx(`pre`,{tabIndex:0,children:J.jsx(`code`,{children:e.response})})]});break;case`table`:t=J.jsxs(J.Fragment,{children:[J.jsxs(`div`,{className:`mini-heading`,children:[`Table: `,J.jsx(`code`,{children:e.name})]}),J.jsx(`div`,{className:`table-scroll`,tabIndex:0,role:`region`,"aria-label":`Customer records`,children:J.jsxs(`table`,{children:[J.jsx(`caption`,{className:`visually-hidden`,children:`Customer database records`}),J.jsx(`thead`,{children:J.jsx(`tr`,{children:e.columns.map(e=>J.jsx(`th`,{scope:`col`,children:e},e))})}),J.jsx(`tbody`,{children:e.rows.map(e=>J.jsx(`tr`,{children:e.map((e,t)=>J.jsx(`td`,{children:e},t))},e[0]))})]})}),J.jsx(`pre`,{tabIndex:0,children:J.jsx(`code`,{children:e.query})})]});break;case`ingestion`:t=J.jsxs(`div`,{className:`ingestion-example`,children:[J.jsx(`div`,{className:`source-list`,children:e.sources.map(e=>J.jsx(`span`,{children:e},e))}),J.jsx(`div`,{className:`flow-arrow`,"aria-hidden":`true`,children:`↓`}),J.jsxs(`div`,{className:`landing-zone`,children:[J.jsx(`strong`,{children:e.destination}),J.jsx(`code`,{children:e.path}),J.jsx(`span`,{className:`success-badge`,children:e.status})]}),J.jsx(`p`,{className:`sample-note`,children:e.note})]});break;case`processing`:t=J.jsxs(J.Fragment,{children:[J.jsx(`div`,{className:`comparison-grid`,children:[{label:`Before`,fields:e.before},{label:`After`,fields:e.after}].map(({label:e,fields:t})=>J.jsxs(`div`,{className:`record-card`,children:[J.jsx(`div`,{className:`mini-heading`,children:e}),J.jsx(`dl`,{children:t.map(([e,t])=>J.jsxs(`div`,{children:[J.jsx(`dt`,{children:e}),J.jsx(`dd`,{children:J.jsx(`code`,{children:t})})]},e))})]},e))}),J.jsx(`ul`,{className:`transform-steps`,children:e.steps.map(e=>J.jsx(`li`,{children:e},e))})]});break;case`quality`:t=J.jsxs(`div`,{className:`quality-example`,children:[J.jsxs(`div`,{className:`dataset-heading`,children:[J.jsx(`code`,{children:e.dataset}),J.jsx(`span`,{className:`success-badge`,children:`Ready to use`})]}),J.jsxs(`div`,{className:`dataset-meta`,children:[J.jsx(`span`,{children:e.records}),J.jsx(`span`,{children:e.freshness})]}),J.jsx(`div`,{className:`mini-heading`,children:`Quality checks`}),J.jsx(`ul`,{className:`quality-checks`,children:e.checks.map(e=>J.jsxs(`li`,{children:[J.jsx(`span`,{"aria-hidden":`true`,children:`✓`}),e]},e))}),J.jsx(`p`,{className:`sample-note`,children:e.owner})]});break;case`analytics`:{let n=Math.max(1,...e.series.map(e=>e.value));t=J.jsxs(`div`,{className:`dashboard-example`,children:[J.jsxs(`div`,{className:`dashboard-heading`,children:[J.jsx(`strong`,{children:e.title}),J.jsx(`span`,{children:e.period})]}),J.jsx(`dl`,{className:`metric-grid`,children:e.metrics.map(e=>J.jsxs(`div`,{children:[J.jsx(`dt`,{children:e.label}),J.jsx(`dd`,{children:e.value})]},e.label))}),J.jsx(`div`,{className:`mini-heading`,children:`Orders by day`}),J.jsx(`div`,{role:`img`,"aria-label":`Orders by day: ${e.series.map(e=>`${e.day} ${e.value}`).join(`, `)}`,className:`mini-chart`,children:J.jsx(`div`,{className:`chart-columns`,"aria-hidden":`true`,children:e.series.map(e=>J.jsxs(`div`,{className:`chart-column`,children:[J.jsx(`div`,{className:`bar-track`,children:J.jsx(`span`,{className:e.day===`Sat`||e.day===`Sun`?`chart-bar is-highlight`:`chart-bar`,style:{height:`${e.value/n*100}%`},title:`${e.day}: ${e.value} orders`})}),J.jsx(`span`,{children:e.day})]},e.day))})}),J.jsx(`p`,{className:`dashboard-insight`,children:e.insight})]});break}case`ai`:t=J.jsxs(J.Fragment,{children:[J.jsxs(`section`,{className:`ai-assistant`,"aria-label":`AI assistant example`,children:[J.jsxs(`div`,{className:`mini-heading`,children:[`AI assistant `,J.jsx(`span`,{className:`sample-badge`,children:`Generate text`})]}),J.jsxs(`div`,{className:`chat-message user-message`,children:[J.jsx(`small`,{children:`You`}),J.jsx(`p`,{children:e.prompt})]}),J.jsxs(`div`,{className:`chat-message assistant-message`,children:[J.jsx(`small`,{children:`Assistant`}),J.jsx(`p`,{children:e.answer})]})]}),J.jsxs(`section`,{className:`prediction-example`,"aria-label":`Machine learning prediction example`,children:[J.jsx(`div`,{className:`mini-heading`,children:`ML prediction`}),J.jsx(`p`,{className:`learning-path`,children:e.learning}),J.jsx(`div`,{className:`feature-list`,role:`group`,"aria-label":`Model inputs`,children:e.features.map(e=>J.jsx(`span`,{children:e},e))}),J.jsx(`div`,{className:`prediction-result`,children:e.prediction})]})]})}return J.jsx(mf,{"data-example-kind":e.kind,children:t})}var mf=K.div`
  min-width: 0; color: var(--ink-primary);
  strong { font-weight: 700; } small { display: block; font-size: 11px; color: var(--ink-secondary); }
  .mini-heading { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; font-size: 13px; font-weight: 700; }
  .sample-badge, .success-badge { display: inline-flex; align-items: center; border-radius: 6px; padding: 4px 8px; font-size: 11px; font-weight: 600; }
  .sample-badge { color: var(--accent-ink); background-color: var(--accent-soft); }
  .success-badge { color: var(--status-ok); background-color: var(--status-ok-bg); }
  .activity-row { display: flex; align-items: center; gap: 10px; padding: 12px; border: 1px solid var(--border-subtle); border-radius: var(--radius-md); font-size: 12px; }
  .activity-row > div { flex: 1; min-width: 0; }
  .activity-dot { flex: 0 0 8px; height: 8px; border-radius: 50%; background-color: var(--accent); }
  .activity-row small { margin-top: 4px; }
  .request-line { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 12px; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); font-size: 12px; }
  .request-line code { overflow-wrap: anywhere; }
  .response-heading { margin-top: 16px; }
  .table-scroll { max-width: 100%; overflow-x: auto; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); }
  table { width: 100%; border-collapse: collapse; font-size: 12px; text-align: left; }
  th, td { padding: 10px 12px; border-bottom: 1px solid var(--border-subtle); }
  th { background-color: var(--accent-soft); font-weight: 700; }
  tr:last-child td { border-bottom: 0; }
  .source-list, .feature-list { display: flex; flex-wrap: wrap; gap: 8px; }
  .source-list { justify-content: center; }
  .source-list span, .feature-list span { padding: 6px 10px; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); font-size: 11px; color: var(--ink-secondary); }
  .flow-arrow { text-align: center; color: var(--accent); font-size: 24px; line-height: 1.6; }
  .landing-zone { display: flex; align-items: center; flex-direction: column; gap: 8px; padding: 16px 12px; border: 1px solid var(--accent-border); background-color: var(--accent-soft); border-radius: var(--radius-md); font-size: 13px; }
  .landing-zone code { color: var(--ink-secondary); font-size: 12px; }
  .sample-note { margin-top: 12px; font-size: 12px; line-height: 1.6; color: var(--ink-secondary); }
  .comparison-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .record-card { min-width: 0; padding: 12px; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); background-color: var(--surface-raised); }
  .record-card dt { color: var(--ink-secondary); font-size: 11px; overflow-wrap: anywhere; }
  .record-card dd { margin: 4px 0 10px; font-size: 12px; }
  .record-card dl > div:last-child dd { margin-bottom: 0; }
  .transform-steps { display: grid; gap: 6px; margin-top: 12px; font-size: 12px; color: var(--ink-secondary); }
  .transform-steps li { display: flex; align-items: baseline; gap: 8px; }
  .transform-steps li::before { content: ""; flex: 0 0 6px; height: 6px; border-radius: 50%; background-color: var(--accent); transform: translateY(-2px); }
  .dataset-heading { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; justify-content: space-between; font-size: 12px; }
  .dataset-meta { display: flex; flex-wrap: wrap; gap: 6px 16px; margin: 10px 0 20px; font-size: 12px; color: var(--ink-secondary); }
  .quality-checks { display: grid; gap: 10px; font-size: 12px; }
  .quality-checks li { display: flex; align-items: baseline; gap: 8px; }
  .quality-checks span { color: var(--status-ok); }
  .dashboard-heading { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; font-size: 13px; }
  .dashboard-heading > span { font-size: 11px; color: var(--ink-secondary); }
  .metric-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin: 14px 0 20px; }
  .metric-grid > div { padding: 12px; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); background-color: var(--surface-raised); }
  .metric-grid dt { color: var(--ink-secondary); font-size: 11px; }
  .metric-grid dd { margin: 4px 0 0; font-size: clamp(19px, 4vw, 26px); font-weight: 700; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
  .chart-columns { display: flex; gap: 8px; }
  .chart-column { flex: 1; min-width: 0; display: grid; gap: 8px; text-align: center; color: var(--ink-secondary); font-size: 11px; }
  .bar-track { height: 90px; display: flex; align-items: flex-end; border-bottom: 1px solid var(--border-subtle); }
  .chart-bar { display: block; width: 100%; border-radius: 4px 4px 0 0; background-color: var(--chart-bar); }
  .chart-bar.is-highlight { background-color: var(--accent); }
  .dashboard-insight { margin-top: 14px; padding: 12px; border: 1px solid var(--border-subtle); background-color: var(--surface-raised); border-radius: var(--radius-sm); font-size: 12px; line-height: 1.6; color: var(--ink-secondary); }
  .chat-message { padding: 10px 12px; border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); }
  .chat-message p { font-size: 12px; line-height: 1.6; margin-top: 4px; }
  .user-message { margin: 10px 0 8px 18px; background-color: var(--accent-soft); }
  .assistant-message { margin-right: 18px; background-color: var(--surface-raised); }
  .prediction-example { margin-top: 18px; padding-top: 12px; border-top: 1px solid var(--border-subtle); }
  .learning-path { color: var(--ink-secondary); font-size: 12px; margin: 8px 0 10px; }
  .prediction-result { margin-top: 12px; padding: 12px; border-radius: var(--radius-sm); border: 1px solid var(--accent-border); color: var(--accent-ink); background-color: var(--accent-soft); font-size: 14px; font-weight: 700; }
`,hf={events:`hero-events-3d.webp`,api:`hero-api-3d.webp`,database:`pipeline-store-3d.webp`,ingest:`pipeline-ingest-3d.webp`,ai:`hero-ai-3d.webp`};function gf(e,t){return Array.from({length:t*4},(n,r)=>{let i=r/(t*4)*Math.PI*2,a=r%4==1||r%4==2?e:e*.81;return`${r===0?`M`:`L`}${(Math.cos(i)*a).toFixed(2)} ${(Math.sin(i)*a).toFixed(2)}`}).join(` `)+`Z`}var _f=[{x:36,y:41,r:28,d:gf(28,12),small:!1},{x:69,y:67,r:22,d:gf(22,10),small:!0}];function ep({kind:e}){let t=`pipeline-art-${B.useId().replace(/:/g,``)}`,n=`url(#${t}-silver)`,r=`url(#${t}-blue)`;return J.jsxs(tp,{className:`pipeline-artwork`,"data-artwork":e,"aria-hidden":`true`,children:[!(e in hf)&&J.jsxs(`defs`,{children:[J.jsxs(`linearGradient`,{id:`${t}-silver`,x2:`.8`,y2:`1`,children:[J.jsx(`stop`,{stopColor:`#f1faff`}),J.jsx(`stop`,{offset:`.3`,stopColor:`#8aaec8`}),J.jsx(`stop`,{offset:`.52`,stopColor:`#e5f4ff`}),J.jsx(`stop`,{offset:`1`,stopColor:`#536e8c`})]}),J.jsxs(`linearGradient`,{id:`${t}-blue`,x2:`.6`,y2:`1`,children:[J.jsx(`stop`,{stopColor:`#5ccbff`}),J.jsx(`stop`,{offset:`.45`,stopColor:`#0875f0`}),J.jsx(`stop`,{offset:`1`,stopColor:`#00368f`})]})]}),e===`trusted`?J.jsxs(`g`,{className:`trusted-shield art-motion`,children:[J.jsx(`ellipse`,{cx:`51`,cy:`91`,rx:`28`,ry:`5`,fill:`#001d4d`,opacity:`.22`}),J.jsx(`path`,{d:`M52 9 86 22v29Q85 76 52 94 19 76 18 51V22Z`,fill:`#00316e`,stroke:`#588bb6`,strokeWidth:`2`}),J.jsx(`path`,{d:`M47 5 81 18v29Q80 72 47 90 14 72 13 47V18Z`,fill:n,stroke:`#c9efff`,strokeWidth:`1.5`}),J.jsx(`path`,{d:`m47 14 25 10v23Q71 65 47 80 23 65 22 47V24Z`,fill:r,stroke:`#15559d`,strokeWidth:`2`}),J.jsx(`path`,{d:`m25 27 22-9v54Q29 61 25 46Z`,fill:`#8ce4ff`,opacity:`.2`}),J.jsx(`path`,{d:`m32 47 11 12 22-26`,fill:`none`,stroke:`#00346f`,strokeWidth:`10`,strokeLinecap:`round`,strokeLinejoin:`round`,transform:`translate(1 3)`}),J.jsx(`path`,{className:`trusted-check art-motion`,d:`m32 47 11 12 22-26`,fill:`none`,stroke:`#d3fffa`,strokeWidth:`8`,strokeLinecap:`round`,strokeLinejoin:`round`,pathLength:`1`}),J.jsx(`path`,{d:`m77 9 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z`,fill:`#b6faff`})]}):e===`process`?J.jsxs(J.Fragment,{children:[_f.map(e=>J.jsx(`g`,{transform:`translate(${e.x} ${e.y})`,children:J.jsxs(`g`,{className:`gear-wheel art-motion${e.small?` gear-counter`:``}`,children:[J.jsx(`rect`,{x:-e.r-4,y:-e.r-4,width:e.r*2+8,height:e.r*2+8,fill:`transparent`}),J.jsx(`path`,{d:e.d,transform:`translate(2 3)`,fill:`#03449d`,stroke:`#063478`}),J.jsx(`path`,{d:e.d,fill:n,stroke:`#a9ddff`,strokeWidth:`.8`}),J.jsx(`circle`,{r:e.r*.69,fill:r,stroke:`#0e4d9a`,strokeWidth:`2`}),J.jsx(`circle`,{r:e.r*.54,fill:`#102b4f`,stroke:`#9bcbec`,strokeWidth:`1.4`}),[0,120,240].map(t=>J.jsx(`path`,{transform:`rotate(${t})`,d:`M-2 -${e.r*.23} -4 -${e.r*.51} 3 -${e.r*.55} 4 -${e.r*.24}Z`,fill:n},t)),J.jsx(`circle`,{r:e.r*.27,fill:n,stroke:`#1f65a7`}),J.jsx(`circle`,{r:e.r*.15,fill:r})]})},e.x)),[{x:77,y:16},{x:89,y:32},{x:16,y:79}].map(({x:e,y:t},n)=>J.jsxs(`g`,{className:`gear-cube art-motion`,style:{animationDelay:`${n*-.7}s`},children:[J.jsx(`path`,{d:`m${e} ${t-6} 6 3v7l-6 4-6-4v-7z`,fill:r,stroke:`#80ceff`,strokeWidth:`.8`}),J.jsx(`path`,{d:`m${e-6} ${t-3} 6 4 6-4m-6 4v7`,fill:`none`,stroke:`#80ceff`,strokeWidth:`.7`})]},e))]}):e===`observe`?J.jsxs(J.Fragment,{children:[J.jsx(`ellipse`,{cx:`47`,cy:`87`,rx:`31`,ry:`6`,fill:`#001d4d`,opacity:`.2`}),J.jsxs(`g`,{className:`monitor-body`,children:[J.jsx(`path`,{d:`m38 63 15 3-3 15 13 6-7 5-32-10 7-4 7 2z`,fill:n,stroke:`#8db2cc`}),J.jsx(`path`,{d:`m8 18 65 10v45L8 63z`,fill:n,stroke:`#b9dcf5`,strokeWidth:`1.4`}),J.jsx(`path`,{d:`m14 25 53 8v30l-53-8z`,fill:`#103367`,stroke:`#6798c6`}),J.jsx(`path`,{d:`m17 49 9-8 7 4 10-10 9 7 12-3`,fill:`none`,stroke:`#60c4ff`,strokeWidth:`2.2`,strokeLinejoin:`round`}),J.jsx(`path`,{d:`m17 29 20 3-20 15z`,fill:`#e1f5ff`,opacity:`.12`})]}),J.jsxs(`g`,{className:`scan-glass art-motion`,children:[J.jsx(`path`,{d:`m73 58 21 22-6 6-21-22z`,fill:r,stroke:`#94c9ef`,strokeWidth:`1.1`}),J.jsx(`path`,{d:`m77 64 13 14`,stroke:`#d2f0ff`,strokeWidth:`1.5`}),J.jsx(`circle`,{cx:`62`,cy:`46`,r:`20`,fill:`#83d4ff`,fillOpacity:`.12`,stroke:`#004997`,strokeWidth:`2`}),J.jsx(`circle`,{cx:`62`,cy:`46`,r:`17.5`,fill:`none`,stroke:n,strokeWidth:`3`}),J.jsx(`circle`,{cx:`62`,cy:`46`,r:`14.5`,fill:`#83d4ff`,fillOpacity:`.25`,stroke:`#125a9a`,strokeWidth:`1.5`}),J.jsx(`path`,{d:`m52 51 7-9 6 5 8-10`,stroke:`#bcefff`,fill:`none`,strokeWidth:`1.7`}),J.jsx(`path`,{d:`M51 42a12 12 0 0 1 14-7`,stroke:`#fff`,opacity:`.85`,strokeWidth:`2.5`,strokeLinecap:`round`,fill:`none`})]})]}):J.jsx(`image`,{className:`artwork-image ${e===`events`?`event-lift art-motion`:e===`api`?`api-pulse art-motion`:e===`ai`?`brain-pulse art-motion`:``}`,href:q(`/images/3d/${hf[e]}`),width:`100`,height:`100`,preserveAspectRatio:`xMidYMid meet`}),e===`ingest`&&[`M18 19Q50 25 50 50V87`,`M50 10V87`,`M82 19Q50 25 50 50V87`].map((e,t)=>J.jsx(`circle`,{className:`ingestion-packet art-motion`,r:`2.3`,fill:`#a4efff`,style:{offsetPath:`path("${e}")`,animationDelay:`${t*-.65}s`}},e)),e===`events`&&J.jsx(`circle`,{className:`event-ring art-motion`,cx:`77`,cy:`20`,r:`6`,fill:`none`,stroke:`#9de6ff`,strokeWidth:`1.5`}),e===`api`&&J.jsx(`g`,{className:`api-signal art-motion`,fill:`none`,stroke:`#b8f2ff`,strokeWidth:`2`,strokeLinecap:`round`,children:J.jsx(`path`,{d:`m8 43-4 4 4 4m84-8 4 4-4 4`})}),e===`database`&&J.jsx(`g`,{children:[0,1,2].map(e=>J.jsx(`path`,{className:`storage-light art-motion`,d:`m72 ${69+e*7} 11-3`,stroke:`#a5edff`,strokeWidth:`2.5`,strokeLinecap:`round`,style:{animationDelay:`${e*-.45}s`}},e))}),e===`ai`&&J.jsx(`g`,{fill:`#baf5ff`,children:[{x:60,y:26},{x:77,y:48},{x:61,y:72}].map(({x:e,y:t},n)=>J.jsx(`circle`,{className:`neural-signal art-motion`,cx:e,cy:t,r:`2.2`,style:{animationDelay:`${n*-.5}s`}},e+t))})]})}var tp=K.g`
  pointer-events: none;
  .gear-wheel { transform-box: fill-box; transform-origin: center; animation: pipeline-gear-turn 10s linear infinite; filter: drop-shadow(0 2px 1px #001b4866); }
  .gear-counter { animation-direction: reverse; animation-duration: 8.333s; }
  .gear-cube { animation: pipeline-cube-float 3s ease-in-out infinite; }
  .scan-glass { transform-box: view-box; transform-origin: 62px 46px; animation: pipeline-glass-scan 3.6s ease-in-out infinite; }
  .ingestion-packet { animation: pipeline-ingest-drop 2s linear infinite; filter: drop-shadow(0 0 2px #9de9ff); }
  .event-lift { transform-box: view-box; transform-origin: 50px 50px; animation: pipeline-event-lift 2.4s ease-in-out infinite; }
  .event-ring { transform-box: view-box; transform-origin: 77px 20px; animation: pipeline-event-ring 2.4s ease-out infinite; }
  .api-pulse { transform-box: view-box; transform-origin: 50px 50px; animation: pipeline-api-pulse 2.4s ease-in-out infinite; }
  .api-signal, .storage-light, .neural-signal { animation: pipeline-signal 1.8s ease-in-out infinite; }
  .brain-pulse { transform-box: view-box; transform-origin: 50px 50px; animation: pipeline-brain-glow 2.8s ease-in-out infinite; }
  .trusted-check { stroke-dasharray: 1; animation: pipeline-check-draw 3.4s ease-in-out infinite; }
  @keyframes pipeline-gear-turn { to { transform: rotate(360deg); } }
  @keyframes pipeline-glass-scan { 0%, 100% { transform: translate(-4px, 2px) rotate(-4deg); } 50% { transform: translate(4px, -3px) rotate(4deg); } }
  @keyframes pipeline-cube-float { 50% { transform: translateY(-2px); } }
  @keyframes pipeline-ingest-drop { 0% { offset-distance: 0%; opacity: 0; } 15%, 85% { opacity: 1; } 100% { offset-distance: 100%; opacity: 0; } }
  @keyframes pipeline-event-lift { 0%, 100% { transform: translateY(3px) rotate(-6deg); } 50% { transform: translateY(-7px) rotate(6deg); } }
  @keyframes pipeline-event-ring { 0% { opacity: .8; transform: scale(.8); } 100% { opacity: 0; transform: scale(1.8); } }
  @keyframes pipeline-api-pulse { 0%, 100% { transform: translateX(-3px) rotate(-8deg) scale(.96); } 50% { transform: translateX(3px) rotate(8deg) scale(1.08); } }
  @keyframes pipeline-signal { 50% { opacity: .25; } }
  @keyframes pipeline-brain-glow { 0%, 100% { transform: translateY(3px) rotate(-5deg); filter: drop-shadow(0 0 1px #53b5ff55); } 50% { transform: translateY(-6px) rotate(5deg); filter: drop-shadow(0 0 5px #53b5ffcc); } }
  @keyframes pipeline-check-draw { 0%, 12% { stroke-dashoffset: 1; opacity: .3; } 45%, 85% { stroke-dashoffset: 0; opacity: 1; } 100% { stroke-dashoffset: 0; opacity: .3; } }
  @media (prefers-reduced-motion: reduce) { &, & * { animation: none !important; } .ingestion-packet, .event-ring { opacity: 0; } }
`,np=[`M100 70 C100 94 300 82 300 104`,`M300 70 V104`,`M500 70 C500 94 300 82 300 104`,`M300 168 V200`,`M300 264 V296`,`M300 360 C300 382 160 370 160 392`,`M300 360 C300 382 440 370 440 392`],rp=[{id:`events`,x:20,y:6,width:160,label:`EVENTS`,icon:`events`},{id:`api`,x:220,y:6,width:160,label:`APIs`,icon:`api`},{id:`databases`,x:404,y:6,width:192,label:`DATABASES`,icon:`database`},{id:`ingestion`,x:190,y:104,width:220,label:`INGESTION`,icon:`ingest`},{id:`processing`,x:155,y:200,width:290,label:`STREAM + PROCESS`,icon:`process`},{id:`trusted`,x:180,y:296,width:240,label:`TRUSTED DATA`,icon:`trusted`},{id:`analytics`,x:60,y:392,width:200,label:`ANALYTICS`,icon:`observe`},{id:`ai`,x:340,y:392,width:200,label:`AI / ML`,icon:`ai`}];function ip({id:e,prefix:t,onClose:n,autoFocus:r=!1}){let i=ff[e];return J.jsxs(J.Fragment,{children:[J.jsxs(`div`,{id:`${t}-heading`,className:`example-title`,children:[J.jsx(`h2`,{id:`${t}-title`,children:i.title}),J.jsx(`button`,{type:`button`,className:`close-example-btn`,onClick:n,"aria-label":`Close example`,"data-autofocus":r?``:void 0,children:J.jsx(sl,{})})]}),J.jsxs(`div`,{"data-modal-content":``,className:`example-body`,role:`region`,"aria-label":`${i.title} example details`,tabIndex:r?0:void 0,children:[J.jsx(`p`,{id:`${t}-definition`,className:`example-definition`,children:i.definition}),J.jsxs(`h3`,{className:`example-format`,children:[`Example `,J.jsx(`span`,{children:i.format})]}),J.jsx(pf,{example:i.example})]})]})}function ap(){let[e,t]=B.useState(null),[n,r]=B.useState(!1),[i,a]=B.useState(null),o=id(i!==null,i?.element),s=B.useRef(void 0),c=B.useRef(!0);B.useEffect(()=>{let e=()=>r(!1),t=e=>{e.key===`Tab`&&r(!0)},n=()=>{window.clearTimeout(s.current),a(null)};return window.addEventListener(`pointerdown`,e,!0),window.addEventListener(`keydown`,t,!0),window.addEventListener(`resize`,n),()=>{window.clearTimeout(s.current),window.removeEventListener(`pointerdown`,e,!0),window.removeEventListener(`keydown`,t,!0),window.removeEventListener(`resize`,n)}},[]);let l=()=>window.clearTimeout(s.current),u=()=>{l(),s.current=window.setTimeout(()=>a(null),250)},d=(t,n,r=!1)=>{window.matchMedia(`(hover: hover) and (pointer: fine)`).matches&&(l(),r&&(c.current=!0),e===null&&c.current&&a(e=>e?.id===t&&e.element===n?e:{id:t,element:n}))},f=e=>{l(),c.current=!1,a(null),t(e)};return J.jsxs(J.Fragment,{children:[J.jsx(lp,{className:`hero-art`,"data-input":n?`keyboard`:`pointer`,children:J.jsxs(`svg`,{viewBox:`0 0 600 468`,role:`group`,"aria-label":`From raw events to reliable intelligence`,"aria-describedby":`live-pipeline-description`,children:[J.jsx(`desc`,{id:`live-pipeline-description`,children:`Events, APIs, and databases flow into ingestion, stream and process, then trusted data, which powers analytics and AI and machine learning. Hover over a stage for a definition and example, or select it using touch or the keyboard.`}),J.jsxs(`defs`,{children:[J.jsxs(`linearGradient`,{id:`pipeline-node-glass`,x2:`.6`,y2:`1`,children:[J.jsx(`stop`,{stopColor:`var(--diagram-face-top)`}),J.jsx(`stop`,{offset:`.45`,stopColor:`var(--diagram-face-middle)`}),J.jsx(`stop`,{offset:`1`,stopColor:`var(--diagram-face-bottom)`})]}),J.jsxs(`linearGradient`,{id:`pipeline-node-depth`,x2:`0`,y2:`1`,children:[J.jsx(`stop`,{stopColor:`var(--diagram-depth-top)`}),J.jsx(`stop`,{offset:`1`,stopColor:`var(--diagram-depth-bottom)`})]}),J.jsxs(`linearGradient`,{id:`pipeline-node-sheen`,x2:`.2`,y2:`1`,children:[J.jsx(`stop`,{stopColor:`#fff`,stopOpacity:`.2`}),J.jsx(`stop`,{offset:`1`,stopColor:`#fff`,stopOpacity:`0`})]}),J.jsxs(`linearGradient`,{id:`pipeline-node-bevel`,x2:`.8`,y2:`1`,children:[J.jsx(`stop`,{stopColor:`var(--diagram-accent)`,stopOpacity:`.85`}),J.jsx(`stop`,{offset:`.45`,stopColor:`#fff`,stopOpacity:`.08`}),J.jsx(`stop`,{offset:`1`,stopColor:`var(--diagram-accent)`,stopOpacity:`.35`})]})]}),np.map((e,t)=>J.jsxs(`g`,{children:[J.jsx(`path`,{className:`connection-depth`,d:e,fill:`none`}),J.jsx(`path`,{className:`connection`,d:e,fill:`none`}),J.jsx(`path`,{className:`connection-flow`,d:e,fill:`none`,style:{animationDelay:`${t*-.35}s`}}),J.jsx(`circle`,{className:`data-pulse`,r:`4`,children:J.jsx(`animateMotion`,{path:e,dur:t<3?`2.8s`:`2s`,begin:`${t*-.4}s`,repeatCount:`indefinite`})})]},e)),rp.map(({x:e,y:t,width:n,label:i,icon:a,id:o})=>J.jsxs(`g`,{className:`pipeline-node`,transform:`translate(${e} ${t})`,role:`button`,tabIndex:0,"aria-label":ff[o].title,"aria-haspopup":`dialog`,onClick:()=>f(o),onPointerEnter:e=>{e.pointerType===`mouse`&&d(o,e.currentTarget)},onPointerMove:e=>{e.pointerType===`mouse`&&d(o,e.currentTarget,!0)},onPointerLeave:u,onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),r(!0),f(o))},children:[J.jsxs(`g`,{className:`node-visual`,children:[J.jsx(`rect`,{className:`node-depth`,y:`8`,width:n,height:`64`,rx:`15`}),J.jsx(`rect`,{className:`node-face`,width:n,height:`64`,rx:`15`}),J.jsx(`rect`,{className:`node-sheen`,x:`2`,y:`2`,width:n-4,height:`29`,rx:`13`}),J.jsx(`rect`,{className:`node-bevel`,x:`2`,y:`2`,width:n-4,height:`60`,rx:`13`}),J.jsx(`path`,{className:`node-highlight`,d:`M16 1 H${n-16}`}),J.jsx(`g`,{transform:`translate(10 8) scale(.48)`,children:J.jsx(ep,{kind:a})}),J.jsx(`text`,{x:`66`,y:`38`,children:i})]}),J.jsx(`rect`,{className:`node-hit-area`,y:`-6`,width:n,height:`78`})]},o))]})}),J.jsx(fu,{open:i!==null&&o!==null,role:`dialog`,ariaLabelledBy:`pipeline-hover-title`,ariaDescribedBy:`pipeline-hover-definition`,region:o,placement:`top-end`,zIndex:10,onPointerEnter:l,onPointerLeave:u,onClose:()=>{c.current=!1,a(null)},children:i&&J.jsx(cp,{style:o?{"--preview-width":`${Math.min(360,o.width)}px`,"--preview-height":`${o.height}px`}:void 0,children:J.jsx(ip,{id:i.id,prefix:`pipeline-hover`,onClose:()=>a(null)})})}),J.jsx(sp,{open:e!==null,onClose:()=>t(null),ariaLabelledBy:`pipeline-example-title`,ariaDescribedBy:`pipeline-example-definition`,maxWidth:`sm`,children:e!==null&&J.jsx(ip,{id:e,prefix:`pipeline-example`,onClose:()=>t(null),autoFocus:!0})})]})}var op=G`
  .example-title {
    display: flex; align-items: center; justify-content: space-between; gap: 16px;
    padding: 16px 24px; border-bottom: 1px solid var(--border-subtle);
    h2 { font-size: 1.25rem; font-weight: 700; color: var(--ink-primary); line-height: 1.3; }
  }
  .close-example-btn {
    display: inline-flex; align-items: center; justify-content: center;
    min-width: 44px; min-height: 44px; border: 0; border-radius: var(--radius-sm);
    background: transparent; color: var(--ink-primary); cursor: pointer;
    transition: background-color 0.2s var(--ease-out);
    &:hover { background-color: var(--surface-raised); }
  }
  .example-body {
    flex: 1 1 auto; overflow-y: auto; overscroll-behavior: contain; -webkit-overflow-scrolling: touch;
    padding: 20px 24px 24px;
    &:focus-visible { outline-offset: -3px; }
  }
  .example-definition { color: var(--ink-secondary); line-height: 1.65; margin-bottom: 20px; }
  .example-format {
    display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px 16px;
    font-size: 1rem; font-weight: 600; color: var(--ink-primary); margin-bottom: 12px;
    span { font-size: 0.8125rem; font-weight: 500; color: var(--accent-ink); }
  }
  pre {
    max-width: 100%; overflow-x: auto; padding: 16px; margin-bottom: 8px;
    border-radius: var(--radius-md); border: 1px solid var(--border-subtle);
    background-color: var(--surface-raised); color: var(--ink-primary);
    font-size: 0.8125rem; line-height: 1.65; tab-size: 2;
  }
  code { font-family: var(--font-mono); }
  @media (max-width: 480px) { pre { padding: 12px; font-size: 0.75rem; } }
`,sp=K(ou)`
  ${op}
`,cp=K.div`
  width: min(var(--preview-width, 360px), calc(100vw - 32px));
  max-height: min(var(--preview-height, 560px), 560px, calc(100dvh - 32px));
  overflow: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--border-subtle) transparent;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-subtle);
  background-color: var(--surface-canvas);
  color: var(--ink-primary);
  box-shadow: var(--shadow-panel);
  ${op}
  .example-title { padding: 12px 16px; h2 { font-size: 1.125rem; } }
  .example-body { padding: 14px 16px 16px; }
  .example-definition { font-size: 0.875rem; line-height: 1.6; margin-bottom: 16px; }
  pre { white-space: pre-wrap; overflow-wrap: anywhere; }
`,lp=K.div`
  svg { display: block; width: 100%; height: 100%; overflow: visible; }
  .pipeline-node { cursor: pointer; &:focus { outline: none; } }
  .node-visual { transition: transform 0.25s var(--ease-out); }
  .pipeline-node:hover .node-visual, &[data-input="keyboard"] .pipeline-node:focus .node-visual { transform: translateY(-5px); }
  .node-hit-area { fill: transparent; }
  .pipeline-node:hover .node-face, &[data-input="keyboard"] .pipeline-node:focus .node-face { stroke: var(--diagram-accent); }
  &[data-input="keyboard"] .pipeline-node:focus { outline: 2px solid var(--diagram-accent); outline-offset: 4px; }
  .node-depth { filter: drop-shadow(0 6px 8px var(--diagram-shadow)); fill: url(#pipeline-node-depth); stroke: rgba(var(--accent-rgb), 0.65); stroke-width: 1.5; }
  .node-face { fill: url(#pipeline-node-glass); stroke: rgba(var(--accent-rgb), 0.9); stroke-width: 1.8; }
  .node-sheen { fill: url(#pipeline-node-sheen); }
  .node-bevel { fill: none; stroke: url(#pipeline-node-bevel); stroke-width: 1; }
  .node-highlight { stroke: var(--diagram-accent); stroke-opacity: 0.85; stroke-width: 1.5; fill: none; }
  .pipeline-node image { filter: drop-shadow(0 3px 2px var(--diagram-shadow)); }
  text { fill: var(--diagram-label); font: 700 17px var(--font-sans); letter-spacing: 0.2px; }
  .connection-depth { stroke: var(--diagram-rail-shadow); stroke-width: 5; transform: translateY(3px); }
  .connection { stroke: var(--diagram-rail); stroke-width: 2.5; }
  .connection-flow { stroke: var(--diagram-accent); stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 3 22; animation: data-downstream 1.6s linear infinite; }
  .data-pulse { fill: var(--diagram-accent); }
  @keyframes data-downstream { to { stroke-dashoffset: -50; } }
  @media (prefers-reduced-motion: reduce) {
    .node-visual { transition: none; }
    .pipeline-node:hover .node-visual, &[data-input="keyboard"] .pipeline-node:focus .node-visual { transform: none; }
    .connection-flow { animation: none; }
    .data-pulse { display: none; }
  }
`;function up(){return J.jsx(dp,{children:J.jsx(`div`,{className:`hero-content`,children:J.jsxs(`div`,{className:`typography`,children:[J.jsxs(`div`,{className:`hero-main`,children:[J.jsxs(`div`,{className:`hero-intro`,children:[J.jsx(`h1`,{children:Y.name}),J.jsx(`div`,{className:`hero-roles`,children:fc}),J.jsx(`p`,{children:pc}),J.jsxs(`div`,{className:`social`,children:[J.jsx(`div`,{className:`icons`,children:dc.map(({key:e,href:t,label:n,image:r,className:i,preview:a})=>J.jsx(dd,{label:n,href:t,...a,children:J.jsx(X,{href:t,"aria-label":n,className:i,children:J.jsx(`img`,{className:`social-art`,src:r,alt:``,width:`36`,height:`36`})})},e))}),J.jsx(`div`,{className:`hero-actions`,children:J.jsx(ef,{title:`Resume`,iconSrc:uc,preview:{kind:`resume`}})})]})]}),J.jsx(ap,{})]}),J.jsxs(`div`,{className:`impact-bar`,role:`group`,"aria-label":`Engineering impact at`,children:[J.jsx(`span`,{className:`impact-label`,children:`Engineering impact at`}),J.jsx(`ul`,{children:mc.map(e=>J.jsx(`li`,{children:J.jsx(cf,{company:e})},e.name))})]})]})})})}var dp=K.header`
  width: 100%; min-height: 100dvh; display: flex; align-items: center; position: relative; overflow: hidden;
  .hero-main { position: relative; display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr); align-items: stretch; gap: 32px; }
  .hero-intro { min-width: 0; }
  .hero-art { position: absolute; right: 0; top: 0; height: 100%; width: auto; aspect-ratio: 600 / 468; max-width: calc((100% - 32px) * 0.45); }
  .icons .social-art { display: block; width: 32px; height: 32px; object-fit: contain; }
  @media (max-width: 700px) {
    .hero-main { grid-template-columns: minmax(0, 1fr); gap: 24px; }
    .hero-art { position: relative; right: auto; top: auto; width: min(100%, 360px); max-width: 100%; height: auto; aspect-ratio: 600 / 468; justify-self: center; }
  }
  .typography {
    position: relative; min-width: 0; max-width: 100%; margin: 0; line-height: 1.5; z-index: 1;
    h1 { font-size: clamp(2.25rem, 4.2vw, 3.75rem); margin-bottom: 12px; color: var(--ink-primary); }
    .hero-roles {
      font-size: clamp(1.15rem, 2.2vw, 1.5rem); color: var(--accent-ink); font-weight: 500; margin-bottom: 16px;
      overflow-wrap: anywhere;
    }
    p { max-width: min(100%, 52ch); color: var(--ink-secondary); @media screen and (max-width: 502px) { font-size: 0.95rem; } }
    .social {
      display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 24px;
      .hero-actions {
        display: flex; flex-wrap: wrap; gap: 8px;
        a {
          gap: 10px; padding: 8px 18px 8px 12px;
          border-color: var(--border-subtle); background-color: var(--surface-raised); color: var(--ink-primary);
          img { width: 28px; height: 28px; }
          &:hover, &:focus-visible { opacity: 1; border-color: var(--accent-border); background-color: var(--surface-accent-tint); color: var(--accent-ink); }
        }
      }
      a { display: inline-flex; align-items: center; }
      .icons {
        display: flex; align-items: center; gap: 8px;
        .icon {
          border: 1px solid var(--border-subtle); background-color: var(--surface-raised);
          display: flex; align-items: center; justify-content: center;
          width: 48px; height: 48px; border-radius: var(--radius-md);
          transition: border-color 0.2s var(--ease-out), background-color 0.2s var(--ease-out), color 0.2s var(--ease-out);
          cursor: pointer; -webkit-tap-highlight-color: transparent;
          &:hover { border-color: var(--accent-border); background-color: var(--surface-accent-tint); color: var(--accent-ink); }
          &:active { transform: scale(0.96); }
        }
      }
      @media screen and (max-width: 480px) { gap: 8px; }
    }
  }
  .hero-content { width: min(100%, var(--content-max-width)); margin: 0 auto; padding: calc(var(--fixed-chrome) + 1rem) 3rem 2rem; position: relative; z-index: 1; }
  .impact-bar {
    margin-top: 36px; padding-top: 16px; border-top: 1px solid var(--border-subtle);
    .impact-label { display: block; font-size: 0.8125rem; font-weight: 500; color: var(--ink-secondary); }
    ul {
      display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; margin-top: 8px;
      color: var(--ink-primary); font-size: 0.875rem; font-weight: 600;
      li { display: inline-flex; align-items: center; }
    }
  }
  @media screen and (max-width: 1000px) { .hero-content { padding: calc(var(--fixed-chrome) + 1rem) 1.75rem 2.5rem; } }
  @media screen and (max-width: 480px) { .hero-content { padding: calc(var(--fixed-chrome) + 0.75rem) 1rem 2rem; } }
  @media (min-width: 701px) { .hero-content { padding-left: clamp(20px, 3vw, 48px); padding-right: clamp(20px, 3vw, 48px); } }
  @media ${`screen and (max-width: 1200px), screen and (pointer: coarse)`} { height: auto; min-height: 0; }
  @media (prefers-reduced-motion: reduce) {
    .typography .social .icons .icon { transition: none; &:active { transform: none; } }
  }
`;function fp({children:e,className:t=``,delay:n=0,...r}){let i=B.useRef(null),[a,o]=B.useState(!1);return B.useEffect(()=>{let e=i.current;if(!e)return;let t=e.getBoundingClientRect();if(!window.IntersectionObserver||t.top<window.innerHeight&&t.bottom>0){o(!0);return}let n=new IntersectionObserver(([t])=>{t.isIntersecting&&(o(!0),n.unobserve(e))},{threshold:0,rootMargin:`0px 0px -8% 0px`});return n.observe(e),()=>n.disconnect()},[]),J.jsx(`div`,{ref:i,className:`reveal ${a?`visible`:``} ${t}`,style:{transitionDelay:`${n}s`},...r,children:e})}var pp=K.div`
  padding: 2.5rem 3rem 3rem;
  width: 100%;
  max-width: var(--content-max-width);
  margin-inline: auto;
  min-height: 100%;
  box-sizing: border-box;
  @media screen and (max-width: 900px) { padding: 2rem 1.75rem 2.5rem; }
  @media screen and (max-width: 768px) { padding: 2rem 1.25rem 2rem; }
  @media screen and (max-width: 480px) { padding: 1.5rem 1rem 1.75rem; }
`,mp=K.div`
  padding: 1.5rem 0 0.5rem;
  width: 100%;
  max-width: 100%;
  @media screen and (max-width: 768px) { padding: 1.25rem 0 0.5rem; }
  @media screen and (max-width: 480px) { padding: 1rem 0 0.25rem; }
`,hp=G`
  background-color: var(--surface-raised);
  border: 1px solid var(--border-subtle);
`,gp=G`
  background-color: var(--accent-soft);
  border-color: var(--accent-border);
`,_p={shield:hl,resilience:function(e){return J.jsxs(Z,{...e,children:[J.jsx(`path`,{d:`M20 11a8 8 0 1 0 2.05 5.33`}),J.jsx(`path`,{d:`M20 4v7h-7`}),J.jsx(`path`,{d:`M12 8.5v4`}),J.jsx(`path`,{d:`M12 15.5h.01`})]})},pulse:gl,interface:function(e){return J.jsxs(Z,{...e,children:[J.jsx(`rect`,{x:`4`,y:`4`,width:`6.5`,height:`6.5`,rx:`1.5`}),J.jsx(`rect`,{x:`13.5`,y:`4`,width:`6.5`,height:`6.5`,rx:`1.5`}),J.jsx(`rect`,{x:`4`,y:`13.5`,width:`6.5`,height:`6.5`,rx:`1.5`}),J.jsx(`rect`,{x:`13.5`,y:`13.5`,width:`6.5`,height:`6.5`,rx:`1.5`})]})}};function em(){return J.jsx(tm,{children:J.jsx(pp,{children:J.jsx(`div`,{className:`about-container`,children:J.jsx(fp,{children:J.jsxs(`div`,{className:`about-grid`,children:[J.jsxs(`div`,{className:`about-narrative`,children:[J.jsxs(`header`,{className:`about-header`,children:[J.jsx(`h2`,{children:hc}),J.jsx(`p`,{className:`about-subtitle`,children:gc})]}),J.jsx(`p`,{className:`about-lead`,children:_c.map(({text:e,accent:t})=>t?J.jsx(`span`,{className:`about-highlight`,children:e},e):e)}),el.map(e=>J.jsx(`p`,{children:e},e)),J.jsx(`div`,{className:`about-cta`,children:J.jsx(ef,{title:tl.label,href:tl.href})})]}),J.jsxs(`aside`,{className:`highlights-card`,"aria-labelledby":`highlights-title`,children:[J.jsx(`h3`,{id:`highlights-title`,children:nl}),J.jsx(`ol`,{className:`principles-list`,children:rl.map(({icon:e,title:t,text:n})=>{let r=_p[e];return J.jsxs(`li`,{children:[J.jsx(`span`,{className:`principle-icon`,"aria-hidden":`true`,children:J.jsx(r,{})}),J.jsxs(`div`,{className:`principle-copy`,children:[J.jsx(`h4`,{children:t}),J.jsx(`p`,{children:n})]})]},t)})})]})]})})})})})}var tm=K.div`
  --about-accent: var(--accent-ink);
  --about-panel: var(--surface-panel);
  --about-border: var(--border-panel);

  min-height: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  > div { flex: 1; }

  .about-container {
    container: about-section / inline-size;
    min-width: 0;
  }

  .about-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
    align-items: stretch;
    gap: clamp(28px, 4vw, 56px);
  }

  .about-header {
    min-width: 0;
    h2 {
      font-size: clamp(1.75rem, 2.75vw, 2.45rem);
      font-weight: 700;
      line-height: 1.16;
      letter-spacing: -0.025em;
      color: var(--ink-primary);
    }
  }

  .about-subtitle {
    margin-top: 10px;
    font-size: clamp(0.98rem, 1.25vw, 1.08rem);
    line-height: 1.5;
    color: var(--ink-secondary);
    max-width: 52ch;
  }

  .about-narrative {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    min-width: 0;

    > p:not(.about-lead) {
      margin-top: 18px;
      text-align: left;
      line-height: 1.7;
      color: var(--ink-secondary);
      font-size: clamp(0.95rem, 1.1vw, 1.02rem);
      max-width: 50ch;
    }
  }

  .about-lead {
    margin-top: 24px;
    font-size: clamp(1.12rem, 1.55vw, 1.35rem);
    font-weight: 600;
    line-height: 1.45;
    letter-spacing: -0.015em;
    color: var(--ink-primary);
    max-width: 42ch;
  }

  .about-highlight {
    color: var(--about-accent);
    font-weight: 700;
  }

  .about-cta {
    margin-top: auto;
    padding-top: 24px;
  }

  .principle-copy {
    min-width: 0;
  }

  .highlights-card {
    position: relative;
    display: flex;
    flex-direction: column;
    padding: clamp(22px, 2.4vw, 30px);
    border-radius: var(--radius-lg);
    border: 1px solid var(--about-border);
    background-color: var(--about-panel);
    min-width: 0;
    overflow-wrap: break-word;

    h3 {
      font-size: clamp(1.18rem, 1.75vw, 1.375rem);
      font-weight: 700;
      line-height: 1.3;
      color: var(--ink-primary);
      letter-spacing: -0.015em;
    }

    .principles-list {
      flex: 1;
      display: grid;
      align-content: space-between;
      gap: 0;
      margin: 18px 0 0;
      padding: 0;
      list-style: none;
    }

    li {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      align-items: start;
      gap: 14px;
      padding: 16px 0;
      border-top: 1px solid var(--about-border);
      min-width: 0;
      &:last-child { padding-bottom: 0; }
    }

    h4 {
      font-size: 0.96rem;
      font-weight: 700;
      line-height: 1.35;
      color: var(--ink-primary);
    }

    li p {
      margin-top: 4px;
      color: var(--ink-secondary);
      font-size: 0.9rem;
      line-height: 1.55;
    }
  }

  .principle-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--about-accent);
    margin-top: 2px;
    flex: none;
    svg { width: 20px; height: 20px; }
  }

  @container about-section (max-width: 52rem) {
    .about-grid {
      grid-template-columns: minmax(0, 1fr);
      gap: 28px;
    }

    .about-cta {
      margin-top: 0;
    }
  }

  @container about-section (max-width: 24rem) {
    .highlights-card {
      padding: 18px;
    }

    .highlights-card li {
      gap: 12px;
      padding: 14px 0;
    }

    .highlights-card :is(h4, p) {
      overflow-wrap: anywhere;
    }
  }

  @container about-section (max-width: 20rem) {
    .highlights-card li {
      grid-template-columns: minmax(0, 1fr);
      gap: 6px;
    }
  }
`;function nm({title:e}){return J.jsx(fp,{children:J.jsx(`h2`,{children:e})})}function rm({detail:e,showPeriod:t=!1,embedded:n=!1}){return J.jsxs(J.Fragment,{children:[J.jsxs(`div`,{className:`timeline-row`,children:[J.jsx(n?`h5`:`h4`,{children:e.title}),t&&J.jsx(`p`,{className:`timeline-date`,children:e.period})]}),e.text&&J.jsx(`p`,{className:`timeline-note`,children:e.text})]})}function im({group:e,id:t,embedded:n=!1}){let{details:r,employment:i}=e,a=r.length-1,o=i?.sharedRoleType?`${r.length} ${i.sharedRoleType} roles`:`+${a} earlier ${a===1?`role`:`roles`}`;return J.jsxs(`div`,{className:`timeline-details timeline-preview`,id:t,children:[J.jsx(n?`h5`:`h4`,{children:r[0].title}),J.jsx(`span`,{className:`timeline-note`,children:o})]})}function am({group:e,embedded:t=!1}){let{organization:n,period:r,details:i,employment:a}=e,o=B.useId(),s=`${o}-preview`,c=i.length>1,l=r??i[0].period,u=`Roles at ${n.name}`,[d,f]=B.useState(!c),p=t?`h4`:`h3`;return J.jsxs(`li`,{className:`timeline-group`,"data-current":a?.current?``:void 0,children:[J.jsxs(`div`,{className:`timeline-row timeline-heading`,children:[J.jsx(p,{children:J.jsxs(X,{className:`timeline-organization`,href:n.url,children:[J.jsx(`span`,{className:`timeline-badge`,children:n.logo&&J.jsx(nf,{src:n.logo})}),J.jsx(`span`,{className:`timeline-name`,children:n.name})]})}),J.jsxs(`div`,{className:`timeline-meta`,children:[a?.current&&J.jsx(`span`,{className:`timeline-current`,"aria-hidden":`true`}),c?J.jsx(`button`,{type:`button`,className:`timeline-role-toggle timeline-date`,"aria-label":`${u}: ${l}`,"aria-expanded":d,"aria-controls":o,"aria-describedby":d?void 0:s,onClick:()=>f(e=>!e),children:l}):J.jsx(`p`,{className:`timeline-date`,children:l})]})]}),!d&&J.jsx(im,{group:e,id:s,embedded:t}),J.jsxs(`div`,{className:`timeline-details`,id:o,hidden:!d,children:[c?J.jsx(`ol`,{className:`timeline-subentries`,role:`list`,"aria-label":u,children:i.map(e=>J.jsxs(`li`,{children:[J.jsx(rm,{detail:e,showPeriod:!0,embedded:t}),e.breakAfter&&J.jsxs(`p`,{className:`timeline-note timeline-breaks`,children:[J.jsx(ml,{width:`14`,height:`14`}),J.jsxs(`span`,{children:[`Break between roles: `,J.jsx(`span`,{children:e.breakAfter})]})]})]},`${e.period}-${e.title}`))}):J.jsx(rm,{detail:i[0],embedded:t}),a?.schedule&&J.jsx(`p`,{className:`timeline-note`,children:a.schedule})]})]})}function om({title:e,listLabel:t,groups:n,compact:r=!1,embedded:i=!1}){return J.jsxs(sm,{$compact:r,$embedded:i,children:[i?J.jsx(fp,{children:J.jsx(`h3`,{className:`timeline-subheading`,children:e})}):J.jsx(nm,{title:e}),J.jsx(mp,{className:`timeline-body`,children:J.jsx(`ol`,{className:`resume-content`,role:`list`,"aria-label":t,children:n.map(e=>J.jsx(am,{group:e,embedded:i},e.organization.name))})})]})}var sm=K(pp)`
  ${({$embedded:e})=>e&&G`
    padding: 0;
    margin-inline: 0;
    max-width: 100%;
    min-height: 0;
  `}
  --badge-size: 3.25rem;
  --badge-center: calc(var(--badge-size) / 2);
  --badge-gap: 1.25rem;
  --content-inset: calc(var(--badge-size) + var(--badge-gap));
  --group-gap: 2.5rem;
  --detail-gap: 1rem;
  --role-size: clamp(1rem, 1.75vw, 1.125rem);
  --dot-center: calc(var(--role-size) * 0.7);

  .timeline-subheading {
    color: var(--ink-primary);
    font-size: clamp(1.25rem, 2vw, 1.5rem);
    line-height: 1.3;
    font-weight: 700;
    letter-spacing: -0.015em;
  }
  .timeline-group { position: relative; }
  .timeline-group:not(:last-child) {
    padding-bottom: var(--group-gap);
    &::before {
      content: "";
      position: absolute;
      top: var(--badge-center);
      bottom: calc(-1 * var(--badge-center));
      left: var(--badge-center);
      width: 1px;
      background: var(--border-subtle);
    }
  }
  .timeline-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    column-gap: 16px;
    align-items: baseline;
  }
  .timeline-heading { align-items: center; }
  .timeline-organization {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    gap: var(--badge-gap);
    color: var(--ink-primary);
    font-size: clamp(1.08rem, 2vw, 1.3rem);
    line-height: 1.3;
    font-weight: 700;
    &:hover, &:focus-visible { color: var(--accent); }
  }
  .timeline-name { color: inherit; overflow-wrap: break-word; }
  .timeline-badge {
    position: relative;
    display: grid;
    place-items: center;
    flex: 0 0 var(--badge-size);
    width: var(--badge-size);
    height: var(--badge-size);
    padding: 0.2rem;
    border: 1px solid var(--border-subtle);
    border-radius: 12px;
    background-color: var(--surface-raised);
    > span { width: 100%; height: 100%; margin: 0; }
  }
  .timeline-group[data-current] .timeline-badge {
    border-color: var(--accent-border);
  }
  .timeline-date, .timeline-note {
    color: var(--ink-secondary);
    font-size: 0.9rem;
    line-height: 1.45;
  }
  .timeline-meta, .timeline-date { text-align: right; }
  .timeline-role-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    min-height: 44px;
    padding: 2px 4px;
    background: none;
    border: 0;
    border-radius: 4px;
    cursor: pointer;
    &::after {
      content: "";
      width: 0.4rem;
      height: 0.4rem;
      flex: 0 0 0.4rem;
      border: solid currentColor;
      border-width: 0 1px 1px 0;
      transform: translateY(-2px) rotate(45deg);
    }
    &[aria-expanded="true"]::after { transform: translateY(1px) rotate(225deg); }
    &:hover, &:focus-visible { color: var(--ink-primary); }
    &:focus-visible { outline: 2px solid var(--accent); }
  }
  .timeline-details {
    margin-top: 2px;
    margin-left: var(--content-inset);
    h4, h5 {
      color: var(--accent);
      font-size: var(--role-size);
      line-height: 1.4;
      font-weight: 600;
      overflow-wrap: break-word;
    }
  }
  .timeline-preview {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 10px;
    .dark-theme & :is(h4, h5) { color: var(--accent-preview); }
    .dark-theme & .timeline-note { color: var(--ink-muted); }
  }
  .timeline-subentries {
    display: grid;
    gap: var(--detail-gap);
    > li {
      position: relative;
      padding-left: 1.35rem;
      &::before {
        content: "";
        position: absolute;
        z-index: 1;
        top: var(--dot-center);
        left: 0;
        transform: translateY(-50%);
        box-sizing: border-box;
        width: 12px;
        height: 12px;
        border: 2px solid var(--accent);
        border-radius: 50%;
        background-color: var(--surface-canvas);
      }
      &:not(:last-child)::after {
        content: "";
        position: absolute;
        top: var(--dot-center);
        bottom: calc(-1 * (var(--detail-gap) + var(--dot-center)));
        left: 5.5px;
        width: 1px;
        background: var(--border-subtle);
      }
    }
  }
  .timeline-current {
    flex: none;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    color: var(--status-live);
    background-color: currentColor;
  }
  .timeline-breaks {
    display: flex;
    width: fit-content;
    max-width: 100%;
    align-items: center;
    gap: 6px;
    padding: 4px 8px;
    border-radius: var(--radius-sm);
    font-size: 0.8125rem;
    line-height: 1.125rem;
    margin-top: 8px;
    background-color: var(--surface-raised);
    span { color: inherit; }
    span span { display: inline-block; }
    svg { width: 14px; height: 14px; flex: none; }
  }
  ${({$compact:e})=>!e&&G`
    @media (max-width: 640px) {
      --badge-size: 2.75rem;
      --badge-gap: 0.85rem;
      --group-gap: 2rem;

      .timeline-row { grid-template-columns: minmax(0, 1fr); row-gap: 2px; }
      .timeline-meta { margin-left: var(--content-inset); }
      .timeline-meta, .timeline-date { text-align: left; }
      .timeline-details { margin-top: 6px; }
    }
  `}
  ${({$compact:e})=>e&&G`
    position: relative;
    z-index: 3;
    background-color: var(--surface-canvas);
    --badge-size: 40px;
    --badge-gap: 16px;
    --group-gap: 1.6rem;
    --detail-gap: 0.65rem;

    .timeline-body { padding-top: 16px; }
    .timeline-organization { display: flex; width: fit-content; max-width: 100%; }
    .timeline-badge { padding: 5px; overflow: hidden; border-radius: 8px; }
    .timeline-meta { display: flex; gap: 4px 8px; align-items: center; }
    .timeline-date { white-space: nowrap; }

    @media (max-width: 768px), (pointer: coarse) and (max-width: 960px) and (max-height: 500px) {
      padding-inline: 20px;
      --badge-gap: 14px;
      --group-gap: 24px;
      --detail-gap: 12px;
      --dot-center: 0.625rem;
      h2 { font-size: 1.75rem; }
      .timeline-body { padding-top: 24px; }
      .timeline-heading { display: flex; flex-wrap: wrap; column-gap: 8px; min-height: 44px; padding-left: var(--content-inset); }
      /* At large text sizes the date can wrap below the name instead of squeezing it to zero. */
      .timeline-heading h3 { flex: 1 0 min(5rem, 100%); }
      .timeline-meta { min-width: 0; max-width: 100%; }
      .timeline-meta .timeline-date { white-space: normal; }
      .timeline-badge { position: absolute; top: 2px; left: 0; }
      .timeline-organization { min-width: 44px; min-height: 44px; font-size: 1rem; line-height: 1.25rem; }
      .timeline-role-toggle { min-height: 44px; gap: 6px; }
      .timeline-date, .timeline-note { font-size: 0.8125rem; line-height: 1.125rem; }
      .timeline-details { margin-top: 8px; }
      .timeline-details .timeline-row { grid-template-columns: minmax(0, 1fr); row-gap: 0; }
      .timeline-details .timeline-date { text-align: left; white-space: normal; }
      .timeline-details h4 { font-size: 0.9375rem; line-height: 1.25rem; text-wrap: balance; }
      .timeline-subentries > li { padding-left: 21px; }
      .timeline-note.timeline-breaks { font-size: 0.75rem; line-height: 1rem; }
    }
    @media (max-width: 390px) {
      .timeline-meta .timeline-date { font-size: 0.75rem; }
    }
    @media (max-width: 360px) {
      --badge-gap: 8px;
      .timeline-organization { font-size: 0.9375rem; }
      .timeline-heading { column-gap: 4px; }
      .timeline-meta { gap: 4px; }
    }
  `}
`,cm=864e5,lm=new Intl.DateTimeFormat(`en-US`,{month:`short`,year:`numeric`,timeZone:`UTC`});function um(e){let t=Date.parse(e);if(!Number.isFinite(t)||new Date(t).toISOString().slice(0,10)!==e)throw RangeError(`Invalid employment date: ${e}`);return t}function dm({start:e,end:t}){let n=um(e),r=t===null?1/0:um(t);if(r<n)throw RangeError(`Employment cannot end before it starts`);return{start:e,first:n,last:r}}function fm(e,t){let n=lm.format(e),r=t===1/0?`Present`:lm.format(t);return n===r?n:`${n} – ${r}`}function pm(e){let t=e.map(dm).sort((e,t)=>e.first-t.first),n=new Map,r=t[0].first,i=t[0].last;for(let e of t.slice(1))e.first>i+cm&&n.set(e.start,fm(i+cm,e.first-cm)),i=Math.max(i,e.last);return{period:fm(r,i),gapsBefore:n,current:i===1/0}}var{nvidia:mm,homeDepot:hm,microsoft:gm,buffalo:_m,nineleaps:eh,uber:th,gitam:nh}=lc;function rh(e){return{title:e.title,text:e.text,period:function(e){let{first:t,last:n}=dm(e);return fm(t,n)}(e)}}var ih=[{organization:mm,schedule:`Full-time`,roles:[{start:`2026-06-08`,end:null,title:`Data Engineer`}]},{organization:hm,roles:[{start:`2026-05-04`,end:`2026-06-05`,title:`Data Engineer`,text:`Consultant via Insight Global, LLC`}]},{organization:gm,hideBreakNote:!0,roles:[{start:`2026-04-08`,end:`2026-04-23`,title:`Data Engineer II`,text:`Consultant via Randstad Digital LLC`},{start:`2026-01-02`,end:`2026-04-07`,title:`Data Engineer`,text:`Consultant via IGATE Solutions LLC`},{start:`2025-03-03`,end:`2025-12-31`,title:`Machine Learning Engineer Intern`,text:`Consultant via Y STEM and Chess Inc`}]},{organization:_m,sharedRoleType:`student assistant`,roles:[{start:`2024-08-26`,end:`2025-01-15`,title:`Data Engineer`,text:`Student Assistant State Employee`},{start:`2023-10-07`,end:`2024-02-23`,title:`Data Engineer`,text:`Student Assistant (Campus Dining & Shops)`}]},{organization:th,roles:[{start:`2022-08-17`,end:`2023-04-03`,title:`Data Engineer (Member of Technical Staff II)`,text:`Consultant via Nineleaps`}]},{organization:eh,roles:[{start:`2022-01-17`,end:`2022-08-16`,title:`Graduate Engineering Intern`,text:`Client: Tim Hortons`}]}].map(function({organization:e,roles:t,schedule:n,sharedRoleType:r,hideBreakNote:i}){let{period:a,gapsBefore:o,current:s}=pm(t),[c,...l]=t,u=[rh(c),...l.map(rh)];return!i&&o.size&&l.forEach((e,n)=>{let{start:r}=t[n];r!==e.start&&(u[n].breakAfter=o.get(r))}),{organization:e,period:a,employment:{current:s,schedule:n,sharedRoleType:r},details:u}}),ah=[{organization:_m,details:[{period:`Aug 2023 – Jan 2025`,title:`Master of Science in Data Science`,text:`GPA 3.86/4.0`}]},{organization:nh,details:[{period:`Jun 2018 – Apr 2022`,title:`Bachelor of Technology in Computer Science and Engineering`,text:`GPA 3.6/4.0`}]}],oh=[{id:7,title:`Professional Data Engineer`,issuer:`Google Cloud Certified`,issuedOn:`2026-12-04`,image:`/mallireddy09/assets/google_cloud_pde-DocrcJQj.png`,thumbnail:`/mallireddy09/assets/google_cloud_pde-thumb-D1kuGEEl.webp`,verificationUrl:`https://www.credly.com/badges/e685f75e-fefa-4d3e-80a3-2ff35a80293a/public_url`},{id:0,title:`Fabric Data Engineer Associate`,issuer:`Microsoft Certified`,issuedOn:`2025-06-04`,image:`/mallireddy09/assets/fabric_de-BjkEBdBK.png`,thumbnail:`/mallireddy09/assets/fabric_de-thumb-C_C2X5Xb.webp`,verificationUrl:`https://learn.microsoft.com/en-us/users/mallikarjunreddyreddy-8205/credentials/9403c3b7fd194e40?ref=https%3A%2F%2Fwww.linkedin.com%2F`},{id:1,title:`Data Engineer Associate`,issuer:`Databricks Certified`,issuedOn:`2025-05-07`,image:`/mallireddy09/assets/databricks_de-D3frCNYk.png`,thumbnail:`/mallireddy09/assets/databricks_de-thumb-DEC0-Yrp.webp`,verificationUrl:`https://credentials.databricks.com/8ca3ee91-7899-4768-8561-b97f73212f26#acc.KTm4D2PX`},{id:2,title:`Fabric Analytics Engineer Associate`,issuer:`Microsoft Certified`,issuedOn:`2025-12-17`,image:`/mallireddy09/assets/fabric_ae-ESRqcYKv.png`,thumbnail:`/mallireddy09/assets/fabric_ae-thumb-O-buYCBD.webp`,verificationUrl:`https://learn.microsoft.com/en-us/users/mallikarjunreddy-2285/credentials/4a376e49f70a72db?ref=https%3A%2F%2Fwww.linkedin.com%2F`},{id:6,title:`Google Advanced Data Analytics Professional Certificate`,issuer:`Google (Coursera)`,issuedOn:`2024-11-16`,image:`/mallireddy09/assets/google_ada-lK6sFM0Z.png`,thumbnail:`/mallireddy09/assets/google_ada-thumb-Cs2ZsK5a.webp`,badge:!0,verificationUrl:`https://www.coursera.org/account/accomplishments/professional-cert/TUFMXDMX0KHC`},{id:5,title:`Google Data Analytics Professional Certificate`,issuer:`Google (Coursera)`,issuedOn:`2024-11-16`,image:`/mallireddy09/assets/google_da-Bj3YSN4L.png`,thumbnail:`/mallireddy09/assets/google_da-thumb-C1KNcSRJ.webp`,badge:!0,verificationUrl:`https://www.coursera.org/account/accomplishments/professional-cert/YZ8AU1NDBEO3`},{id:3,title:`Google AI Professional Certificate`,issuer:`Google (Coursera)`,issuedOn:`2026-03-01`,image:`/mallireddy09/assets/google_ai-CjjM3XD0.png`,thumbnail:`/mallireddy09/assets/google_ai-thumb-BgCH1Ovb.webp`,verificationUrl:`https://coursera.org/verify/professional-cert/HGEI9QEU0QTD`}],sh=new Intl.DateTimeFormat(`en-US`,{month:`short`,year:`numeric`,timeZone:`UTC`});function ch(){let[e,t]=B.useState(!1),n=B.useId(),r=e?oh:oh.slice(0,4),i=Math.max(0,oh.length-4);return J.jsxs(lh,{children:[J.jsx(fp,{children:J.jsx(`h3`,{className:`certifications-subheading`,children:`Certifications`})}),J.jsxs(mp,{children:[J.jsx(`ul`,{id:n,"data-gallery":`certification`,role:`list`,"aria-label":`Certificates`,children:r.map(({id:e,title:t,issuer:n,image:r,thumbnail:i,issuedOn:a,badge:o,verificationUrl:s})=>{let c=o?`View badge`:`View certificate`;return J.jsx(`li`,{className:`gallery-item`,children:J.jsxs(`div`,{className:`certificate-card`,children:[J.jsx(`img`,{className:`certificate-thumbnail`,src:i,alt:``,loading:`lazy`,decoding:`async`}),J.jsxs(`div`,{className:`certificate-details`,children:[J.jsx(`h4`,{children:t}),J.jsx(`p`,{className:`certificate-issuer`,children:n}),J.jsxs(`p`,{className:`certificate-issued`,children:[`Issued `,J.jsx(`time`,{dateTime:a,children:function(e){return sh.format(new Date(e))}(a)})]}),J.jsxs(`div`,{className:`certificate-actions`,children:[J.jsx(X,{href:r,"aria-label":`${c}: ${t} (opens in a new tab)`,children:c}),J.jsx(X,{href:s,"aria-label":`Verify credential: ${t} (opens in a new tab)`,children:`Verify credential`})]})]})]})},e)})}),i>0&&J.jsx(`div`,{className:`certifications-more`,children:J.jsx(`button`,{type:`button`,className:`certifications-toggle`,"aria-expanded":e,"aria-controls":n,onClick:()=>t(e=>!e),children:J.jsx(`span`,{children:e?`Show less`:`Show more (${i})`})})})]})]})}var lh=K.div`
  .certifications-subheading {
    color: var(--ink-primary);
    font-size: clamp(1.25rem, 2vw, 1.5rem);
    line-height: 1.3;
    font-weight: 700;
    letter-spacing: -0.015em;
  }
  ul {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(14px, 2vw, 20px);
  }
  .gallery-item { display: grid; min-width: 0; }
  .certificate-card {
    ${hp}
    display: grid;
    grid-template-columns: minmax(0, min(34%, 10rem)) minmax(0, 1fr);
    align-items: center;
    gap: clamp(12px, 1.6vw, 20px);
    padding: clamp(12px, 1.5vw, 16px);
    min-width: 0;
    border-radius: var(--radius-lg);
    transition: border-color 0.2s var(--ease-out);
    &:focus-within { border-color: var(--accent-border); }
  }
  .certificate-thumbnail {
    display: block;
    width: 100%;
    aspect-ratio: 3 / 2;
    object-fit: contain;
    border-radius: var(--radius-sm);
    background-color: var(--surface-thumb);
  }
  .certificate-details {
    min-width: 0;
    overflow-wrap: break-word;
    h4 {
      color: var(--ink-primary);
      font-size: clamp(1rem, 1.6vw, 1.2rem);
      line-height: 1.25;
      font-weight: 700;
    }
    p { font-size: 0.9rem; line-height: 1.45; }
  }
  .certificate-issuer { color: var(--accent-ink); margin-top: 4px; }
  .certificate-issued { color: var(--ink-secondary); }
  .certificate-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    column-gap: 16px;
    margin-top: 4px;
    a {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--ink-primary);
      text-decoration: none;
      &:hover, &:focus-visible {
        color: var(--accent-ink);
        text-decoration: underline;
        text-underline-offset: 3px;
      }
    }
  }
  .certifications-more {
    display: flex;
    justify-content: center;
    margin-top: 24px;
  }
  .certifications-toggle {
    ${hp}
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-height: 44px;
    padding: 10px 20px;
    border-radius: var(--radius-pill);
    color: var(--ink-primary);
    font: 600 0.875rem/1.4 var(--font-sans);
    cursor: pointer;
    transition: border-color 0.2s var(--ease-out), background-color 0.2s var(--ease-out), color 0.2s var(--ease-out);
    &::after {
      content: "";
      width: 0.42rem;
      height: 0.42rem;
      border: solid currentColor;
      border-width: 0 1.5px 1.5px 0;
      transform: translateY(-2px) rotate(45deg);
      transition: transform 0.2s var(--ease-out);
    }
    &[aria-expanded="true"]::after {
      transform: translateY(2px) rotate(225deg);
    }
    &:hover, &:focus-visible {
      ${gp}
      color: var(--accent-ink);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .certificate-card, .certifications-toggle, .certifications-toggle::after { transition: none; }
  }
  @media (max-width: 740px) { ul { grid-template-columns: minmax(0, 1fr); } }
`;function uh(){return J.jsxs(dh,{children:[J.jsx(nm,{title:`Credentials`}),J.jsxs(`div`,{className:`credentials-stack`,children:[J.jsx(`div`,{className:`credentials-subsection`,"data-subsection":`certifications`,children:J.jsx(ch,{})}),J.jsx(`div`,{className:`credentials-subsection`,"data-subsection":`education`,children:J.jsx(om,{title:`Education`,listLabel:`Schools`,groups:ah,embedded:!0})})]})]})}var dh=K(pp)`
  .credentials-stack {
    display: grid;
    gap: clamp(2rem, 4vw, 3rem);
    margin-top: 1.75rem;
  }
  .credentials-subsection + .credentials-subsection {
    padding-top: clamp(1.75rem, 3.5vw, 2.75rem);
    border-top: 1px solid var(--border-subtle);
  }
`,fh=()=>{let e=7e-4,t=.05,n=document.getElementById(`svg-container`),r=document.getElementById(`myCanvas`);if(!n||!(r instanceof HTMLCanvasElement))return()=>{};let i=r,a=i.getContext(`2d`);if(!a)return()=>{};let o=a,s=[...n.children].map(e=>{let t=e.children[0],n=t?.tagName===`g`?t:null,r=n?.getAttribute(`fill`)??`#FFF`;return[...(n??e).children].map(e=>({color:e.getAttribute(`fill`)??r,path:new Path2D(e.getAttribute(`d`)??``)}))}),c=s.length,l=Math.PI*(3-Math.sqrt(5)),u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=null,y,b=!1,x=!1,S=Math.cos(e),C=Math.sin(e),w=e,T=e,ee=window.matchMedia(`(prefers-reduced-motion: reduce)`),te=i.getBoundingClientRect(),ne=te.bottom>0&&te.top<window.innerHeight&&te.right>0&&te.left<window.innerWidth,E=()=>!b&&ne&&!document.hidden&&!ee.matches,D=()=>{window.clearTimeout(y),y=void 0};function re(){u=Math.max(1,Math.floor(i.clientWidth||i.offsetWidth)),d=Math.max(1,Math.floor(i.clientHeight||i.offsetHeight));let e=Math.min(window.devicePixelRatio||1,2);i.width=Math.floor(u*e),i.height=Math.floor(d*e),o.setTransform(e,0,0,e,0,0),f=u*(window.innerWidth>768?.8:1.2),p=u*.5,m=d*.5,h=Math.min(u,d)/3.2,g=1.1*u/1920,_=3*h/u}re();let O=s.map((e,t)=>{let n=c>1?1-t/(c-1)*2:0,r=Math.sqrt(Math.max(0,1-n*n)),i=l*t;return{paths:e,x:Math.cos(i)*r,y:n,z:Math.sin(i)*r,scaleProjected:0}});function k(e){if(b)return;o.clearRect(0,0,u,d),O.sort((e,t)=>e.scaleProjected-t.scaleProjected);let t=Math.cos(w),n=Math.sin(w),r=Math.cos(T),i=Math.sin(T);for(let a of O){if(e){let e=a.x*S-a.y*C,o=a.x*C+a.y*S,s=e*t-a.z*n,c=e*n+a.z*t;a.x=s,a.y=o*r-c*i,a.z=o*i+c*r}let s=f/(f+a.z*h),c=s*g,l=64*c;a.scaleProjected=s;let u=a.x*h*s+p-l,d=a.y*h*s+m-l;o.save(),o.globalAlpha=Math.abs(1-a.z*_),o.translate(u,d),o.scale(c,c);for(let{color:e,path:t}of a.paths)o.fillStyle=e,o.fill(t);o.restore()}}function A(){v=null,E()&&(k(!0),v=window.requestAnimationFrame(A))}function ie(t){return t<0?-7e-4:e}function j(t){let n=t/1.3;return Math.abs(n)<=e?ie(t):n}function ae(){v!==null&&window.cancelAnimationFrame(v),v=null,D(),x=!1,w=ie(w),T=ie(T)}function M(){b||(E()?v===null&&A():(ae(),document.hidden||k(!1)))}function oe(){y=void 0,!x&&E()&&(T=j(T),w=j(w),Math.abs(T)<=e&&Math.abs(w)<=e||(y=window.setTimeout(oe,200)))}let N=e=>{E()&&(D(),x=!0,w=t*(e.offsetX-p)/u,T=t*(e.offsetY-m)/d)},se=()=>{x=!1,D(),oe()},P=()=>{re(),k(!1)},F=new IntersectionObserver(([e])=>{ne=e.isIntersecting,M()});return i.addEventListener(`mousemove`,N),i.addEventListener(`mouseout`,se),F.observe(i),window.addEventListener(`resize`,P),document.addEventListener(`visibilitychange`,M),ee.addEventListener(`change`,M),M(),()=>{b=!0,ae(),F.disconnect(),window.removeEventListener(`resize`,P),document.removeEventListener(`visibilitychange`,M),ee.removeEventListener(`change`,M),i.removeEventListener(`mousemove`,N),i.removeEventListener(`mouseout`,se)}};function ph(){return B.useEffect(()=>fh(),[]),J.jsxs(`div`,{id:`mainSphereContainer`,className:`skills-ball`,"aria-hidden":`true`,children:[J.jsx(`canvas`,{id:`myCanvas`,"aria-hidden":`true`}),J.jsxs(`div`,{id:`svg-container`,"aria-hidden":`true`,style:{display:`none`},children:[J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsxs(`g`,{fill:`#00979C`,fillRule:`evenodd`,children:[J.jsx(`path`,{d:`M.316 55.504v-9.555c.223-.125.164-.355.207-.547C3.531 32.316 11.734 24.45 24.668 21.31c1.133-.274 2.32-.247 3.422-.653h6.37c.145.274.415.164.63.188 6.422.687 12.203 2.957 17.316 6.914 4.364 3.37 7.84 7.547 10.938 12.058.383.559.566.575.953.004 1.773-2.61 3.707-5.097 5.86-7.41 5.35-5.738 11.706-9.695 19.511-11.144 1.172-.22 2.383-.207 3.52-.61h6.19c.13.23.36.157.556.18 1.843.207 3.664.547 5.453 1.062 13.449 3.864 22.933 16.184 22.136 30.133-.668 11.645-6.562 20.032-16.78 25.418-5.157 2.719-10.75 3.489-16.524 3.375-7.625-.148-14.254-2.77-19.969-7.773-3.965-3.469-7.082-7.64-9.945-12.016-.426-.652-.59-.57-.973.02-1.812 2.789-3.758 5.492-5.96 8-3.868 4.406-8.337 8-13.93 9.96-6.915 2.422-13.965 2.516-20.954.54C12.414 76.707 5.468 70.3 1.723 60.48c-.618-1.617-.875-3.335-1.407-4.976zm31.79 14.684c5.734.238 10.62-1.688 14.765-5.543 4.324-4.024 7.383-9.004 10.488-13.946.188-.297.13-.531-.05-.808-2.645-4.121-5.356-8.203-8.934-11.602-6.883-6.543-14.992-8.742-24.04-5.852C16.778 34.855 12 40.234 10.884 48.22c-1.043 7.445 1.855 13.457 7.812 17.941 3.965 2.988 8.532 4.164 13.41 4.028zm63.347 0c2.246.058 4.457-.09 6.59-.731 7.82-2.332 13.105-7.293 14.578-15.43 1.469-8.105-1.668-14.593-8.39-19.226-7.493-5.168-18.415-4.66-26.055 1.023-5.074 3.774-8.524 8.91-11.875 14.133-.196.3-.145.531.027.805 2.688 4.3 5.379 8.597 8.863 12.324 4.407 4.715 9.704 7.394 16.262 7.102z`}),J.jsx(`path`,{d:`M31.977 47.543c3.238 0 6.48.023 9.718-.02.758-.011.953.223.907.942a19.358 19.358 0 000 2.734c.054.758-.149 1.004-.954.996-4.3-.043-8.601-.023-12.898-.023-2.18 0-4.36-.031-6.535.02-.762.019-.957-.235-.914-.95.058-.937.05-1.887 0-2.828-.035-.676.16-.898.87-.89 3.267.042 6.54.019 9.806.019z`})]})}),J.jsxs(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:[J.jsx(`path`,{fill:`#659AD3`,d:`M115.4 30.7L67.1 2.9c-.8-.5-1.9-.7-3.1-.7-1.2 0-2.3.3-3.1.7l-48 27.9c-1.7 1-2.9 3.5-2.9 5.4v55.7c0 1.1.2 2.4 1 3.5l106.8-62c-.6-1.2-1.5-2.1-2.4-2.7z`}),J.jsx(`path`,{fill:`#03599C`,d:`M10.7 95.3c.5.8 1.2 1.5 1.9 1.9l48.2 27.9c.8.5 1.9.7 3.1.7 1.2 0 2.3-.3 3.1-.7l48-27.9c1.7-1 2.9-3.5 2.9-5.4V36.1c0-.9-.1-1.9-.6-2.8l-106.6 62z`}),J.jsx(`path`,{fill:`#fff`,d:`M85.3 76.1C81.1 83.5 73.1 88.5 64 88.5c-13.5 0-24.5-11-24.5-24.5s11-24.5 24.5-24.5c9.1 0 17.1 5 21.3 12.5l13-7.5c-6.8-11.9-19.6-20-34.3-20-21.8 0-39.5 17.7-39.5 39.5s17.7 39.5 39.5 39.5c14.6 0 27.4-8 34.2-19.8l-12.9-7.6z`})]}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#67995D`,d:`M49.66 53.23h1.14l8.19 21.57H58l-2.79-7.35H45.16l-2.82 7.35h-.99l8.31-21.57z`})}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`g`,{fill:`#FFF`,children:J.jsx(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,d:`M64 1.512c-23.493 0-42.545 19.047-42.545 42.545 0 18.797 12.19 34.745 29.095 40.37 2.126.394 2.907-.923 2.907-2.047 0-1.014-.04-4.366-.058-7.92-11.837 2.573-14.334-5.02-14.334-5.02-1.935-4.918-4.724-6.226-4.724-6.226-3.86-2.64.29-2.586.29-2.586 4.273.3 6.523 4.385 6.523 4.385 3.794 6.504 9.953 4.623 12.38 3.536.383-2.75 1.485-4.628 2.702-5.69-9.45-1.075-19.384-4.724-19.384-21.026 0-4.645 1.662-8.44 4.384-11.42-.442-1.072-1.898-5.4.412-11.26 0 0 3.572-1.142 11.7 4.363 3.395-.943 7.035-1.416 10.65-1.432 3.616.017 7.258.49 10.658 1.432 8.12-5.504 11.688-4.362 11.688-4.362 2.316 5.86.86 10.187.418 11.26 2.728 2.978 4.378 6.774 4.378 11.42 0 16.34-9.953 19.938-19.427 20.99 1.526 1.32 2.886 3.91 2.886 7.88 0 5.692-.048 10.273-.048 11.674 0 1.13.766 2.458 2.922 2.04 16.896-5.632 29.07-21.574 29.07-40.365C106.545 20.56 87.497 1.512 64 1.512z`})})}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`g`,{fill:`#f58220`,children:J.jsx(`path`,{d:`M39.25 59.42l7.69-49.28c.27-1.68 2.52-2.08 3.31-.57l8.26 15.47-19.26 34.38zm54.67 11.97L86.58 26c-.22-1.41-1.99-1.99-3.01-.97L37.35 71.39l25.59 14.36c1.59.88 3.58.88 5.17 0l25.81-14.36zM73.14 31.8l-5.92-11.27c-.66-1.28-2.47-1.28-3.14 0l-26.03 46.4L73.14 31.8z`})})}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsxs(`g`,{fill:`#61DAFB`,children:[J.jsx(`path`,{d:`M54.7 47.5a9.3 9.3 0 1 0 18.6 0a9.3 9.3 0 1 0-18.6 0`}),J.jsx(`path`,{d:`M64 81.7C71.3 88.8 78.5 93 84.3 93c1.9 0 3.7-.4 5.2-1.3 5.2-3 7.1-10.5 5.3-21.2-.3-1.9-.7-3.8-1.2-5.8 2-.6 3.8-1.2 5.6-1.8 10.1-3.9 15.7-9.3 15.7-15.2 0-6-5.6-11.4-15.7-15.2-1.8-.7-3.6-1.3-5.6-1.8.5-2 .9-3.9 1.2-5.8 1.7-10.9-.2-18.5-5.4-21.5-1.5-.9-3.3-1.3-5.2-1.3-5.7 0-13 4.2-20.3 11.3C56.7 6.3 49.5 2.1 43.7 2.1c-1.9 0-3.7.4-5.2 1.3-5.2 3-7.1 10.5-5.3 21.2.3 1.9.7 3.8 1.2 5.8-2 .6-3.8 1.2-5.6 1.8-10.1 3.9-15.7 9.3-15.7 15.2 0 6 5.6 11.4 15.7 15.2 1.8.7 3.6 1.3 5.6 1.8-.5 2-.9 3.9-1.2 5.8-1.7 10.7.2 18.3 5.3 21.2 1.5.9 3.3 1.3 5.2 1.3 5.8.2 13-4 20.3-11z`})]})}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#83CD29`,d:`M112.771 30.334L68.674 4.729c-2.781-1.584-6.402-1.584-9.205 0L14.901 30.334C12.031 31.985 10 35.088 10 38.407v51.142c0 3.319 2.084 6.423 4.954 8.083l11.775 6.688c5.628 2.772 7.617 2.772 10.178 2.772 8.333 0 13.093-5.039 13.093-13.828v-50.49c0-.713-.371-1.774-1.071-1.774h-5.623C42.594 41 41 42.061 41 42.773v50.49c0 3.896-3.524 7.773-10.11 4.48L18.723 90.73c-.424-.23-.723-.693-.723-1.181V38.407c0-.482.555-.966.982-1.213l44.424-25.561c.415-.235 1.025-.235 1.439 0l43.882 25.555c.42.253.272.722.272 1.219v51.142c0 .488.183.963-.232 1.198l-44.086 25.576c-.378.227-.847.227-1.261 0l-11.307-6.749c-.341-.198-.746-.269-1.073-.086-3.146 1.783-3.726 2.02-6.677 3.043-.726.253-1.797.692.41 1.929l14.798 8.754a9.294 9.294 0 004.647 1.246c1.642 0 3.25-.426 4.667-1.246l43.885-25.582c2.87-1.672 4.23-4.764 4.23-8.083V38.407c0-3.319-1.36-6.414-4.229-8.073z`})}),J.jsxs(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:[J.jsx(`path`,{fill:`#050606`,d:`M42.489 5.002c-.606.018-1.258.239-1.998.814-1.813-.689-3.57-.928-5.142.474L64 114.64h.224L42.489 5.002z`}),J.jsx(`path`,{fill:`#63c54d`,d:`M34.04 15.95c11.373 5.774 17.984 10.447 21.606 14.426-1.854 7.323-11.531 7.657-15.07 7.451z`}),J.jsx(`path`,{fill:`#c51850`,d:`M77.913 90.52c.04 6.833-6.028 12.402-13.551 12.438-7.524.036-13.655-5.474-13.695-12.308v-.13c-.04-6.834 6.027-12.403 13.551-12.439 7.524-.036 13.655 5.474 13.695 12.308v.13z`})]}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#6181B6`,d:`M64 33.039C30.26 33.039 2.906 46.901 2.906 64S30.26 94.961 64 94.961 125.094 81.099 125.094 64 97.74 33.039 64 33.039z`})}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsxs(`g`,{fillRule:`evenodd`,clipRule:`evenodd`,children:[J.jsx(`path`,{fill:`#386f9f`,d:`M51.834 23.017c3.756 0 7.512.058 11.263-.04.995-.026 2.78.797 2.7-1.271-.061-1.683-1.622-1.074-2.568-1.089-4.237-.067-8.488-.228-12.708.037-3.003.187-3.888-.953-3.511-3.707.13-.95.005-1.934.025-2.902.132-6.446 1.69-8.64 7.942-10.23 6.888-1.75 13.937-1.692 20.806-.184 6.175 1.356 8.74 6.16 8.428 10.604-.38 5.423-.086 10.893-.091 16.343-.009 6.853-3.55 10.49-10.459 10.585-5.69.078-11.387.14-17.074-.018-6.778-.19-11.75 5.44-11.784 11.82 0 .484.083.984-.013 1.451-.488 2.343 1.462 6.13-1.022 6.826-3.78 1.062-8.206 1.062-11.54-2.311-1.13-1.14-2.082-2.417-2.584-3.893-2.679-7.865-3.102-15.83-.58-23.818 1.572-4.986 5.848-8.087 11.145-8.176 3.874-.065 7.749-.013 11.623-.013l.002-.014z`}),J.jsx(`path`,{fill:`#ffcf46`,d:`M80.824 61.572c-4.24 0-8.482-.037-12.722.03-.955.012-2.557-.592-2.607 1.041-.056 1.852 1.663 1.37 2.755 1.381 4.24.053 8.484.098 12.723-.02 2.178-.06 3.067.357 3.23 2.925.737 11.625-4.308 12.63-13.613 14.745-5.338 1.213-11.061.57-16.325-1.788-4.353-1.947-7.024-4.753-6.687-10.007.334-5.186.39-10.439-.009-15.62-.48-6.253 3.41-10.852 10.975-10.854 5.09-.001 10.214-.389 15.26.075 7.215.662 12.872-5.592 13.12-12.864.01-.241-.052-.5.01-.724.636-2.235-1.626-5.557 1.4-6.686 4.573-1.705 9.73.087 12.066 3.557 2.945 4.369 3.343 9.51 3.819 14.53.515 5.411-1.003 10.505-3.276 15.386-1.544 3.31-4.14 4.91-7.757 4.915-4.12.003-8.239 0-12.36 0z`})]})}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#68217a`,d:`M95 2.3l30.5 12.3v98.7l-30.7 12.4-49-48.7-31 24.1-12.3-6.2V33.1l12.3-5.9 31 24.3zM14.8 45.7v37.5l18.5-19zm48.1 18.5l31.9 25.1V39z`})}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#DD4814`,d:`M64.02 1.596c-24.36 0-44.107 19.747-44.107 44.107 0 24.356 19.747 44.105 44.107 44.105 24.359 0 44.106-19.749 44.106-44.105 0-24.36-19.747-44.107-44.106-44.107z`})}),J.jsxs(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:[J.jsx(`path`,{fill:`#00618A`,d:`M2.001 90.458h4.108V74.235l6.36 14.143c.75 1.712 1.777 2.317 3.792 2.317s3.003-.605 3.753-2.317l6.36-14.143v16.223h4.108V74.262z`}),J.jsx(`path`,{fill:`#E48E00`,d:`M56.63 90.458h11.812c1.383 0 2.727-.289 3.793-.789 1.777-.816 2.646-1.922 2.646-3.372v-3.002z`})]}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#cb3837`,d:`M2 38.5h124v43.71H64v7.29H36.44v-7.29H2zm6.89 36.43h13.78V53.07h6.89v21.86h6.89V45.79H8.89zm34.44-29.14v36.42h13.78v-7.28h13.78V45.79zm13.78 7.29H64v14.56h-6.89zm20.67-7.29v29.14h13.78V53.07h6.89v21.86h6.89V53.07h6.89v21.86h6.89V45.79z`})}),J.jsxs(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:[J.jsx(`path`,{fill:`#9B4F96`,d:`M115.4 30.7L67.1 2.9c-.8-.5-1.9-.7-3.1-.7-1.2 0-2.3.3-3.1.7l-48 27.9c-1.7 1-2.9 3.5-2.9 5.4v55.7c0 1.1.2 2.4 1 3.5l106.8-62c-.6-1.2-1.5-2.1-2.4-2.7z`}),J.jsx(`path`,{fill:`#68217A`,d:`M10.7 95.3c.5.8 1.2 1.5 1.9 1.9l48.2 27.9c.8.5 1.9.7 3.1.7 1.2 0 2.3-.3 3.1-.7l48-27.9c1.7-1 2.9-3.5 2.9-5.4V36.1c0-.9-.1-1.9-.6-2.8l-106.6 62z`}),J.jsx(`path`,{fill:`#fff`,d:`M85.3 76.1C81.1 83.5 73.1 88.5 64 88.5c-13.5 0-24.5-11-24.5-24.5s11-24.5 24.5-24.5c9.1 0 17.1 5 21.3 12.5l13-7.5c-6.8-11.9-19.6-20-34.3-20-21.8 0-39.5 17.7-39.5 39.5s17.7 39.5 39.5 39.5c14.6 0 27.4-8 34.2-19.8l-12.9-7.6z`})]}),J.jsxs(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:[J.jsx(`path`,{fill:`#0074BD`,d:`M52.581 67.817s-3.284 1.911 2.341 2.557c6.814.778 10.297.666 17.805-.753 0 0 1.979 1.237 4.735 2.309-16.836 7.213-38.104-.418-24.881-4.113z`}),J.jsx(`path`,{fill:`#EA2D2E`,d:`M67.865 42.431c4.151 4.778-1.088 9.074-1.088 9.074s10.533-5.437 5.696-12.248c-4.519-6.349-7.982-9.502 10.771-20.378.001 0-29.438 7.35-15.379 23.552z`})]}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fillRule:`evenodd`,clipRule:`evenodd`,fill:`#FAA625`,d:`M1 1v125.792c1 .082.99.235 1.359.235 36.269.011 72.665.011 108.934.011 4.994 0 9.859.004 14.854-.011.328-.001.854-.153.854-.235L127 1H1z`})}),J.jsxs(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:[J.jsx(`path`,{fill:`#fff`,d:`M44.59 4.21a63.28 63.28 0 004.33 120.9 67.6 67.6 0 0032.36.35 57.13 57.13 0 0025.9-13.46 57.44 57.44 0 0016-26.26 74.33 74.33 0 001.61-33.58H65.27v24.69h34.47a29.72 29.72 0 01-12.66 19.52 36.16 36.16 0 01-13.93 5.5 41.29 41.29 0 01-15.1 0A37.16 37.16 0 0144 95.74a39.3 39.3 0 01-14.5-19.42 38.31 38.31 0 010-24.63 39.25 39.25 0 019.18-14.91A37.17 37.17 0 0176.13 27a34.28 34.28 0 0113.64 8q5.83-5.8 11.64-11.63c2-2.09 4.18-4.08 6.15-6.22A61.22 61.22 0 0087.2 4.59a64 64 0 00-42.61-.38z`}),J.jsx(`path`,{fill:`#e33629`,d:`M44.59 4.21a64 64 0 0142.61.37 61.22 61.22 0 0120.35 12.62c-2 2.14-4.11 4.14-6.15 6.22Q95.58 29.23 89.77 35a34.28 34.28 0 00-13.64-8 37.17 37.17 0 00-37.46 9.74 39.25 39.25 0 00-9.18 14.91L8.76 35.6A63.53 63.53 0 0144.59 4.21z`}),J.jsx(`path`,{fill:`#f8bd00`,d:`M3.26 51.5a62.93 62.93 0 015.5-15.9l20.73 16.09a38.31 38.31 0 000 24.63q-10.36 8-20.73 16.08a63.33 63.33 0 01-5.5-40.9z`}),J.jsx(`path`,{fill:`#587dbd`,d:`M65.27 52.15h59.52a74.33 74.33 0 01-1.61 33.58 57.44 57.44 0 01-16 26.26c-6.69-5.22-13.41-10.4-20.1-15.62a29.72 29.72 0 0012.66-19.54H65.27c-.01-8.22 0-16.45 0-24.68z`}),J.jsx(`path`,{fill:`#319f43`,d:`M8.75 92.4q10.37-8 20.73-16.08A39.3 39.3 0 0044 95.74a37.16 37.16 0 0014.08 6.08 41.29 41.29 0 0015.1 0 36.16 36.16 0 0013.93-5.5c6.69 5.22 13.41 10.4 20.1 15.62a57.13 57.13 0 01-25.9 13.47 67.6 67.6 0 01-32.36-.35 63 63 0 01-23-11.59A63.73 63.73 0 018.75 92.4z`})]}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#F0DB4F`,d:`M2 1v125h125V1H2z`})}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#DD80BC`,d:`M126.2.7H2.1C1.7.7 1 .9 1 1v126h126V1c0-.1-.4-.3-.8-.3z`})}),J.jsxs(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:[J.jsx(`path`,{fill:`#2489ca`,d:`M3.656 45.043s-3.027-2.191.61-5.113l8.468-7.594s2.426-2.559 4.989-.328l78.175 59.328v28.45s-.039 4.468-5.757 3.976z`}),J.jsx(`path`,{fill:`#1070b3`,d:`M23.809 63.379L3.656 81.742s-2.07 1.543 0 4.305l9.356 8.527s2.222 2.395 5.508-.328l21.359-16.238z`}),J.jsx(`path`,{fill:`#0877b9`,d:`M59.184 63.531l36.953-28.285-.239-28.297S94.32.773 89.055 3.99L39.879 48.851z`}),J.jsx(`path`,{fill:`#3c99d4`,d:`M90.14 123.797c2.145 2.203 4.747 1.48 4.747 1.48l28.797-14.222c3.687-2.52 3.171-5.645 3.171-5.645V20.465c0-3.735-3.812-5.024-3.812-5.024L98.082 3.38c-5.453-3.379-9.027.61-9.027.61s4.593-3.317 6.843 2.96v112.317c0 .773-.164 1.53-.492 2.214-.656 1.332-2.086 2.57-5.504 2.051z`})]}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#E44D26`,d:`M19.569 27l8.087 89.919 36.289 9.682 36.39-9.499L108.431 27H19.569z`})}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#1572B6`,d:`M19.67 26l8.069 90.493 36.206 10.05 36.307-10.063L108.33 26H19.67z`})}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#F7A80D`,d:`M38.089 77.466l-11.4 4.896 10.559 4.514 12.241-4.514-11.4-4.896z`})}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#f58220`,d:`M27.35 80.52l10.68-68.44c.37-2.33 3.5-2.89 4.6-.8l11.48 21.48-26.76 47.76z`})}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#20beff`,d:`M96 118.664c-.109.433-.542.65-1.298.65H80.245c-.87 0-1.621-.379-2.274-1.138L54.1 87.807l-6.658 6.334v23.552c0 1.084-.543 1.625-1.625 1.625H34.611c-1.084 0-1.625-.541-1.625-1.625V10.343z`})}),J.jsxs(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:[J.jsx(`path`,{fill:`#1FA6CA`,d:`M.2 68.6V13.4L48 41v18.4L16.1 41v36.8L.2 68.6z`}),J.jsx(`path`,{fill:`#1C7FB6`,d:`M48 41l47.9-27.6v55.3L64 87l-16-9.2 32-18.4V41L48 59.4V41z`})]}),J.jsxs(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:[J.jsx(`path`,{fill:`#2684ff`,d:`M19.492 86.227a249.047 249.047 0 00-3.047 4.933c-.867 1.45-.433 3.336 1.016 4.207l19.863 12.188c1.45.87 3.332.433 4.203-1.016z`}),J.jsx(`path`,{fill:`#0052cc`,d:`M108.508 37.773a249.047 249.047 0 003.047-4.933c.87-1.45.433-3.336-1.016-4.207L90.676 16.445z`})]}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#00AADA`,d:`M110.4 55.1c.8-5.9-3.6-10.5-6.4-12.7-3.1 3.6-3.6 13.2 1.3 17.2-2.8 2.4-8.5 4.7-14.5 4.7H18.6c-.6 6.2.5 11.9 3 16.8z`})}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#000`,d:`M64 0C28.7 0 0 28.7 0 64s28.7 64 64 64c11.2 0 21.7-2.9 30.8-7.9L48.4 55.3v36.6h-6.8V41.8h6.8l50.5 75.8C116.4 106.2 128 86.5 128 64c0-35.3-28.7-64-64-64z`})}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#FF4785`,d:`M107.346 2.012l-6.914.431.539 14.377c.028.795-.889 1.259-1.514.766l-4.63-3.65-5.485 4.162a.934.934 0 01-1.498-.784l.617-14.123L19.873 7.48a6.264 6.264 0 00-5.87 6.488l3.86 102.838z`})}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#439934`,d:`M88.038 42.812c1.605 4.643 2.761 9.383 3.141 14.296.472 6.095.256 12.147-1.029 18.142z`})}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#CB6699`,d:`M1.219 56.156c0 .703.207 1.167.323 1.618.756 2.933 2.381 5.45 4.309 7.746z`})}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#2298bd`,d:`M13.227 56.074c-3.528 0-5.727 1.778-6.602 5.301 1.324-1.773 2.875-2.426 4.625-1.977 1 .25 1.727.977 2.523 1.801 1.301 1.324 2.801 2.852 6.079 2.852 3.523 0 5.722-1.778 6.597-5.301z`})}),J.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 128 128`,children:J.jsx(`path`,{fill:`#764abc`,d:`M88.69 88.11c-9 18.4-24.76 30.78-45.61 34.85a39.73 39.73 0 01-9.77 1.14c-12 0-23-5-28.34-13.19z`})})]})]})}function mh({text:e,animate:t,duration:n=1100,delay:r=0}){let[i,a]=B.useState(e.length),o=hs();return B.useEffect(()=>{if(!t||o){a(e.length);return}a(0);let i,s=window.setTimeout(()=>{let t=0;i=window.setInterval(()=>{t+=20;let r=Math.min(e.length,Math.ceil(t*e.length/Math.max(n,20)));a(r),r===e.length&&window.clearInterval(i)},20)},r);return()=>{window.clearTimeout(s),window.clearInterval(i)}},[e,t,n,r,o]),J.jsxs(`span`,{className:`typed-text`,children:[J.jsx(`span`,{className:`visually-hidden`,children:e}),J.jsx(`span`,{className:`type-reserve`,"aria-hidden":`true`,children:e}),J.jsxs(`span`,{className:`type-visible`,"aria-hidden":`true`,"data-typing":i<e.length,children:[e.slice(0,i),i<e.length&&J.jsx(`span`,{className:`typing-caret`})]})]})}var hh=[{heading:`Languages & Programming`,symbol:`code`,items:[{label:`Python`,url:`https://docs.python.org/3/`,logo:`python.png`},{label:`SQL`,url:`https://www.postgresql.org/docs/current/tutorial-sql.html`,symbol:`database`},{label:`JavaScript`,url:`https://tc39.es/ecma262/`,logo:`javascript.svg`},{label:`PySpark`,url:`https://spark.apache.org/docs/latest/api/python/`,logo:`spark.svg`},{label:`REST APIs`,url:`https://learn.microsoft.com/en-us/azure/architecture/best-practices/api-design`,symbol:`code`},{label:`React`,url:`https://react.dev/learn`,logo:`react.png`}]},{heading:`Ingestion & Streaming`,symbol:`stream`,items:[{label:`Apache Kafka`,url:`https://kafka.apache.org/documentation/`,logo:`kafka.svg`},{label:`Spark Streaming`,url:`https://spark.apache.org/docs/latest/streaming-programming-guide.html`,logo:`spark.svg`}]},{heading:`Processing & Orchestration`,symbol:`workflow`,items:[{label:`Apache Spark`,url:`https://spark.apache.org/docs/latest/`,logo:`spark.svg`},{label:`Apache Airflow`,url:`https://airflow.apache.org/docs/apache-airflow/stable/`,logo:`airflow.png`},{label:`dbt`,url:`https://docs.getdbt.com/docs/introduction`,logo:`dbt.svg`},{label:`Dataform`,url:`https://docs.cloud.google.com/dataform/docs`,logo:`dataform.svg`},{label:`Apache Flink`,url:`https://nightlies.apache.org/flink/flink-docs-stable/`,logo:`flink.png`}]},{heading:`Storage, Lakehouse & Databases`,symbol:`database`,items:[{label:`Databricks`,url:`https://docs.databricks.com/aws/en/`,logo:`databricks.png`},{label:`Snowflake`,url:`https://docs.snowflake.com/en/`,logo:`snowflake.png`},{label:`Delta Lake`,url:`https://docs.delta.io/latest/index.html`,logo:`delta-lake.svg`},{label:`Redshift`,url:`https://docs.aws.amazon.com/redshift/latest/mgmt/welcome.html`,logo:`redshift.png`},{label:`BigQuery`,url:`https://docs.cloud.google.com/bigquery/docs`,logo:`bigquery.svg`},{label:`PostgreSQL`,url:`https://www.postgresql.org/docs/current/`,logo:`postgresql.svg`},{label:`MongoDB`,url:`https://www.mongodb.com/docs/`,logo:`mongodb.svg`},{label:`Elasticsearch`,url:`https://www.elastic.co/docs/reference/elasticsearch`,logo:`elasticsearch.svg`},{label:`OpenSearch`,url:`https://docs.opensearch.org/latest/`,logo:`opensearch.svg`}]},{heading:`Observability, BI & Quality`,symbol:`pulse`,items:[{label:`Grafana`,url:`https://grafana.com/docs/grafana/latest/`,logo:`grafana.svg`},{label:`Kibana`,url:`https://www.elastic.co/docs/explore-analyze`,logo:`kibana.svg`},{label:`Azure Monitor`,url:`https://learn.microsoft.com/en-us/azure/azure-monitor/overview`,logo:`azure-monitor.svg`},{label:`Data Quality`,url:`https://docs.cloud.google.com/dataplex/docs/use-auto-data-quality`,symbol:`quality`},{label:`Tableau`,url:`https://help.tableau.com/current/pro/desktop/en-us/default.htm`,logo:`tableau.png`},{label:`Power BI`,url:`https://learn.microsoft.com/en-us/power-bi/`,logo:`power-bi.svg`},{label:`Data Governance`,url:`https://learn.microsoft.com/en-us/purview/data-governance-overview`,symbol:`governance`}]},{heading:`Cloud Infrastructure & DevOps`,symbol:`cloud`,items:[{label:`AWS (S3, EMR, Lambda, EKS)`,url:`https://docs.aws.amazon.com/`,logo:`aws.svg`},{label:`GCP`,url:`https://docs.cloud.google.com/`,logo:`google-cloud.svg`},{label:`Azure`,url:`https://learn.microsoft.com/en-us/azure/`,logo:`azure.svg`},{label:`Terraform`,url:`https://developer.hashicorp.com/terraform/docs`,logo:`terraform.svg`},{label:`Docker`,url:`https://docs.docker.com/`,logo:`docker.svg`},{label:`Kubernetes`,url:`https://kubernetes.io/docs/`,logo:`kubernetes.svg`},{label:`Linux`,url:`https://docs.kernel.org/`,logo:`linux.png`},{label:`CI/CD`,url:`https://learn.microsoft.com/en-us/azure/devops/pipelines/overview?view=azure-devops`,symbol:`workflow`},{label:`Git`,url:`https://git-scm.com/docs`,logo:`git.svg`}]}],gh=K.div`
  container-type: inline-size;
  position: relative;
  --gap: 16px;
  --signal: var(--accent-ink);
  --panel: var(--surface-panel);
  --selected: var(--surface-selected);
  --line: var(--border-panel);
  --chip: var(--surface-chip);
  --muted: var(--ink-panel-muted);
  color: var(--ink-primary);
  overflow-wrap: anywhere;
  .skills-title { display: flex; align-items: center; gap: 16px; }
  .skills-title > .reveal { min-width: 0; }
  .skills-ball { flex: none; width: clamp(88px, 24cqi, 144px); margin-block: -12px; }
  .skills-ball canvas { display: block; width: 100%; aspect-ratio: 1; }
  .skills-heading-row p { margin-top: 4px; color: var(--muted); }
  h3 {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--muted);
    margin-bottom: 12px;
  }
  .pipeline { margin: 28px 0 12px; }
  .stage-tabs, .pipeline-flow, .skill-matrix {
    display: grid;
    gap: var(--gap);
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  .stage-tabs button, .skill-matrix .skill-category {
    min-width: 0;
    padding: 16px;
    border: 1px solid var(--line);
    border-radius: var(--radius-md);
    background: var(--panel);
  }
  .stage-tabs button {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 8px;
    padding: 14px 16px;
    border-radius: var(--radius-md);
    background: var(--panel);
    text-align: left;
    color: inherit;
    cursor: pointer;
    font: inherit;
    transition: transform .22s var(--ease-out), background-color .18s var(--ease-out), border-color .18s var(--ease-out);
    &[aria-selected="true"] {
      background: var(--selected);
      color: var(--ink-primary);
      border-color: var(--accent-border);
      transform: translateY(-2px);
    }
    &:hover, &:focus-visible { border-color: var(--signal); transform: translateY(-2px); }
    &:active { transform: translateY(-1px) scale(.985); }
    &:last-child .stage-arrow { --arrow-rise: -6px; }
  }
  .stage-image { display: block; grid-column: 1 / -1; width: 44px; height: 44px; }
  .stage-name { min-width: 0; font-size: clamp(1.0625rem, 1.75cqi, 1.3rem); font-weight: 500; line-height: 1.25; letter-spacing: -0.015em; }
  .stage-arrow { display: inline-flex; align-items: center; justify-content: center; color: currentColor; opacity: .88; }
  .stage-sheen {
    position: absolute;
    inset: -40% auto -40% 0;
    width: 40%;
    z-index: -1;
    pointer-events: none;
    opacity: 0;
    background: linear-gradient(90deg, transparent, var(--accent-soft), transparent);
    transform: translateX(-170%) skewX(-20deg);
  }
  .pipeline-flow { position: relative; align-items: center; height: 28px; }
  .flow-track {
    position: absolute;
    inset-inline: calc((100% - 3 * var(--gap)) / 8);
    height: 2px;
    overflow: hidden;
    background: color-mix(in srgb, var(--signal) 62%, var(--panel));
  }
  .flow-packet { display: block; width: 20%; height: 100%; background: var(--signal); }
  .flow-node {
    position: relative;
    justify-self: center;
    width: 10px;
    height: 10px;
    background: var(--signal);
    border-radius: 50%;
    &.is-active { outline: 4px solid color-mix(in srgb, var(--signal) 20%, transparent); }
  }
  @media (prefers-reduced-motion: no-preference) {
    .stage-clicked .stage-sheen { animation: select-stage .72s var(--ease-out) 1; }
    .stage-arrow.is-moving { animation: stage-arrow-flow .58s ease-in-out 1 forwards; }
    .flow-packet { animation: stream 3.6s linear infinite; }
    @keyframes select-stage { 0% { transform: translateX(-170%) skewX(-20deg); opacity: 0; } 25% { opacity: 1; } 100% { transform: translateX(400%) skewX(-20deg); opacity: 0; } }
    @keyframes stage-arrow-flow { 0% { transform: translate(0, 0); opacity: .9; } 40% { transform: translate(8px, var(--arrow-rise, 0px)); opacity: .9; } 100% { transform: translate(18px, var(--arrow-rise, 0px)); opacity: 0; } }
    @keyframes stream { from { transform: translateX(-100%); } to { transform: translateX(500%); } }
  }
  @media (prefers-reduced-motion: reduce) {
    .stage-arrow.is-moving { opacity: 0; }
    .stage-tabs button { transition: none; }
  }
  .stage-content:not([hidden]) {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr) auto;
    align-items: center;
    gap: 20px 32px;
    margin: 12px 0 28px;
    padding: 24px 28px;
    border: 1px solid color-mix(in srgb, var(--signal) 42%, var(--line));
    border-radius: var(--radius-md);
    background: var(--panel);
    h4 {
      color: var(--ink-primary);
      font-size: clamp(1.375rem, 2.2cqi, 1.85rem);
      font-weight: 600;
      line-height: 1.22;
      letter-spacing: -0.025em;
      min-width: 0;
    }
    p {
      font-size: 1rem;
      line-height: 1.65;
      color: var(--muted);
      max-width: 58ch;
      min-width: 0;
    }
    button {
      align-self: center;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: transparent;
      color: var(--muted);
      border: 1px solid transparent;
      border-radius: var(--radius-sm);
      min-width: 44px;
      height: 44px;
      cursor: pointer;
      transition: color .15s var(--ease-out), border-color .15s var(--ease-out), background-color .15s var(--ease-out);
      &:hover, &:focus-visible { color: var(--signal); border-color: var(--line); background: var(--selected); }
    }
  }
  .typed-text { display: block; position: relative; }
  .type-reserve { display: block; visibility: hidden; }
  .type-visible { position: absolute; inset: 0; }
  .typing-caret { display: inline-block; height: .9em; width: 2px; margin-left: 2px; vertical-align: -.08em; background-color: var(--signal); animation: typing-blink .6s steps(1) infinite; }
  @keyframes typing-blink { 50% { opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { .typing-caret { animation: none; } }
  .skill-matrix { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  h4 { font-size: 1rem; line-height: 1.4; font-weight: 700; }
  .skill-category h4 {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 8px;
    svg { flex: none; color: var(--signal); }
  }
  .skill-links { display: flex; flex-wrap: wrap; gap: 0 5px; }
  .skill-links a {
    position: relative;
    isolation: isolate;
    display: inline-flex;
    align-items: center;
    gap: 5px;
    max-width: 100%;
    min-height: 44px;
    padding: 10px 8px;
    font-size: .8125rem;
    line-height: 1.4;
    font-weight: 600;
    color: var(--ink-primary);
    /* Keep a compact visual outline within a full-height tap target. */
    &::before {
      content: "";
      position: absolute;
      inset: 6px 0;
      z-index: -1;
      background: var(--chip);
      border-radius: 16px;
      border: 1px solid var(--line);
      transition: border-color .15s var(--ease-out), background-color .15s var(--ease-out);
    }
    &:hover::before, &:focus-visible::before { background: var(--selected); border-color: var(--signal); }
    span { min-width: 0; }
    svg, img { flex: none; width: 16px; height: 16px; object-fit: contain; }
    svg { color: var(--muted); }
    img[src$="/python.png"] { transform: scale(1.15); }
    img:is([src$="/kafka.svg"], [src$="/dataform.svg"], [src$="/aws.svg"], [src$="/opensearch.svg"], [src$="/tableau.png"]) {
      background: var(--surface-thumb);
      border-radius: 4px;
      padding: 1px;
    }
    img[src$="/aws.svg"] { width: 22px; }
    .light-theme & img[src$="/react.png"] { background: var(--surface-icon-dark); border-radius: 4px; }
  }
  @container (max-width: 55rem) {
    .skill-matrix { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @container (max-width: 46rem) {
    .stage-tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .pipeline-flow { display: none; }
    .pipeline { margin-bottom: 28px; }
    .stage-content:not([hidden]) {
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 10px 12px;
      padding: 18px 18px 20px;
      h4 { grid-column: 1; grid-row: 1; }
      button { grid-column: 2; grid-row: 1; margin: -6px -8px -6px 0; }
      p { grid-column: 1 / -1; grid-row: 2; }
    }
  }
  @container (max-width: 36rem) {
    .skill-matrix { grid-template-columns: minmax(0, 1fr); gap: 12px; }
    .stage-tabs { gap: 10px; }
    .stage-tabs button { padding: 12px 14px; gap: 6px; }
    .stage-image { width: 38px; height: 38px; }
    .stage-name { font-size: 1rem; }
  }
  @container (max-width: 24rem) {
    .stage-tabs button { grid-template-columns: minmax(0, 1fr); }
    .stage-image { grid-area: 1 / 1; }
    .stage-arrow { grid-area: 1 / 1; justify-self: end; align-self: start; }
    .stage-name { grid-area: 2 / 1; }
  }
  @container (max-width: 19rem) {
    .stage-tabs { grid-template-columns: minmax(0, 1fr); }
  }
`,_h=[{name:`Ingest`,artwork:`ingest`,title:`Start with the right signal`,text:`Bring application events, database changes, and messages into a dependable ingestion layer.`},{name:`Process`,artwork:`process`,title:`Turn data into something useful`,text:`Transform raw events into trusted datasets with scalable processing and dependable orchestration.`},{name:`Store`,artwork:`database`,title:`Give every dataset a home`,text:`Design warehouses, lakehouses, and search systems around how people need to use their data.`},{name:`Observe`,artwork:`observe`,title:`Know how your platform performs`,text:`Make reliability visible with monitoring, data quality checks, and dashboards that help teams act.`}];function eg(){let[{active:e,selections:t},n]=B.useState({active:0,selections:0}),r=B.useRef([]),i=t>0,a=_h.length-1,o=e=>{n(t=>({active:e,selections:t.selections+1}))},s=(e,t)=>{let n;switch(e.key){case`ArrowRight`:n=t===a?0:t+1;break;case`ArrowLeft`:n=t===0?a:t-1;break;case`Home`:n=0;break;case`End`:n=a;break;default:return}e.preventDefault(),o(n),r.current[n]?.focus()};return J.jsxs(`div`,{className:`pipeline`,children:[J.jsx(`h3`,{children:`The pipeline workflow`}),J.jsx(`div`,{className:`stage-tabs`,role:`tablist`,"aria-label":`Data platform stages`,children:_h.map((n,c)=>{let l=e===c,u=l&&i;return J.jsxs(`button`,{type:`button`,className:u?`stage-clicked`:void 0,ref:e=>{r.current[c]=e},role:`tab`,id:`stage-${c}`,"aria-selected":u,"aria-controls":`stage-panel`,tabIndex:l?0:-1,onClick:()=>o(c),onKeyDown:e=>s(e,c),children:[J.jsx(`span`,{className:`stage-sheen`,"aria-hidden":`true`},u?t:0),J.jsx(`svg`,{className:`stage-image`,viewBox:`0 0 100 100`,width:`44`,height:`44`,"aria-hidden":`true`,children:J.jsx(ep,{kind:n.artwork})}),J.jsx(`span`,{className:`stage-name`,children:n.name}),J.jsx(`span`,{className:`stage-arrow${u?` is-moving`:``}`,"aria-hidden":`true`,children:c===a?J.jsx(dl,{width:`18`,height:`18`}):J.jsx(ul,{width:`18`,height:`18`})})]},n.name)})}),J.jsxs(`div`,{className:`pipeline-flow`,"aria-hidden":`true`,children:[J.jsx(`div`,{className:`flow-track`,children:J.jsx(`span`,{className:`flow-packet`})}),_h.map((t,n)=>J.jsx(`span`,{className:`flow-node${e===n?` is-active`:``}`},t.name))]}),J.jsx(tg,{active:e,expanded:i,onClose:()=>{n({active:e,selections:0}),r.current[e]?.focus()}},e)]})}function tg({active:e,expanded:t,onClose:n}){let r=_h[e];return J.jsxs(`div`,{id:`stage-panel`,role:`tabpanel`,"aria-labelledby":`stage-${e}`,hidden:!t,className:`stage-content`,tabIndex:0,children:[J.jsx(`h4`,{children:J.jsx(mh,{text:r.title,animate:t,duration:550})}),J.jsx(`p`,{children:J.jsx(mh,{text:r.text,animate:t})}),t&&J.jsx(`button`,{type:`button`,"aria-label":`Close stage details`,onClick:n,children:J.jsx(sl,{})})]})}function ng({group:e}){return J.jsxs(`section`,{className:`skill-category`,children:[J.jsxs(`h4`,{children:[J.jsx(eu,{name:e.symbol}),e.heading]}),J.jsx(`div`,{className:`skill-links`,children:e.items.map(({label:e,url:t,logo:n,symbol:r})=>J.jsxs(X,{href:t,children:[n&&J.jsx(`img`,{src:q(`images/skills/${n}`),loading:`lazy`,decoding:`async`,alt:``,width:`16`,height:`16`,onError:e=>{e.currentTarget.hidden=!0}}),r&&J.jsx(eu,{name:r}),J.jsx(`span`,{children:e})]},t))})]})}function rg(){return J.jsxs(gh,{children:[J.jsxs(`header`,{className:`skills-heading-row`,children:[J.jsxs(`div`,{className:`skills-title`,children:[J.jsx(nm,{title:`Skills`}),J.jsx(ph,{})]}),J.jsx(`p`,{children:`How I think about and orchestrate modern data platforms`})]}),J.jsx(eg,{}),J.jsxs(`div`,{className:`skill-groups`,children:[J.jsx(`h3`,{children:`Categorized skill matrix`}),J.jsx(`div`,{className:`skill-matrix`,children:hh.map(e=>J.jsx(ng,{group:e},e.heading))})]})]})}var ig=[{id:1,preview:{kind:`finance`},category:`React Native / App Development`,url:`https://play.google.com/store/apps/details?id=com.ksk_expense_manager`,title:`Track My Money`},{id:2,preview:{kind:`rocket`,image:q(`/images/3d/spacex-pad-live.webp`)},category:`Machine Learning`,url:`https://github.com/mallireddy09/IBM-Applied-Data-Science-Capstone-Project/tree/main/IBM-Data-Science-Capstone-SpaceX-main`,title:`SpaceX Falcon 9 First Stage Landing Prediction`}];function ag(e=!0,t=!1){let n=B.useRef(null),r=B.useRef(0),[i,a]=B.useState(0),[o,s]=B.useState(!1),c=hs(),l=o&&e&&!c;return B.useEffect(()=>{let e=!1,t=()=>s(e&&!document.hidden),r=window.IntersectionObserver?new IntersectionObserver(n=>{e=n[0]?.isIntersecting??!1,t()},{threshold:.12}):null;return n.current&&r&&r.observe(n.current),document.addEventListener(`visibilitychange`,t),t(),()=>{r?.disconnect(),document.removeEventListener(`visibilitychange`,t)}},[]),B.useLayoutEffect(()=>{if(!l)return;let e=performance.now(),n=0,i=()=>{let t=performance.now();r.current+=Math.max(0,t-e),e=t,a(r.current)},o=()=>{i(),n=requestAnimationFrame(o)},s=t?void 0:setInterval(i,100);return t&&(n=requestAnimationFrame(o)),()=>{clearInterval(s),cancelAnimationFrame(n),r.current+=Math.max(0,performance.now()-e)}},[l,t]),B.useEffect(()=>{c&&(r.current=0,a(0))},[c]),{ref:n,running:l,time:c?0:i}}var og=[{income:3200,expenses:[900,260,85,195]},{income:3350,expenses:[920,315,120,165]},{income:3280,expenses:[880,230,175,240]}],sg=[`Friends`,`Groups`,`Activity`],cg=4200,lg=sg.length;function ug(e){return(e%lg+lg)%lg}function dg(e){return Number.isFinite(e)?ug(Math.floor(e/cg)):0}var fg=[{color:`#397ef6`,depth:`#2053ad`},{color:`#9d7bf4`,depth:`#6241ae`},{color:`#ffba5a`,depth:`#bd731e`},{color:`#32beb3`,depth:`#17877f`}],pg=[{friend:`Mallikarjun`,group:`House Rent`,activity:`Rent payment`},{friend:`Chinmayi`,group:`Groceries`,activity:`Groceries split`},{friend:`Kiran`,group:`Vacation bill`,activity:`Vacation bill`},{friend:`Surya`,group:`Vacation bill`,activity:`Vacation bill`}];function mg(e){let t=e.reduce((e,t)=>e+Math.max(0,t),0);if(t<=0||e.length===0)return e.map((e,t)=>t===0?100:0);let n=e.map(e=>Math.max(0,e)/t*100),r=n.map(Math.floor),i=n.map((e,t)=>({i:t,remainder:e-r[t]})).sort((e,t)=>t.remainder-e.remainder||e.i-t.i),a=100-r.reduce((e,t)=>e+t,0);for(let e=0;e<a;e++)r[i[e].i]++;return r}function hg(e,t,n){let r=pg.map((e,n)=>({...e,amount:t[n]??0})),i=r.reduce((e,t)=>e+t.amount,0),a=i,o=e-i,s=r.map(e=>({name:e.friend,detail:e.group,amount:e.amount})),c=[...new Set(r.map(e=>e.group))].map(e=>{let t=r.filter(t=>t.group===e);return{name:e,amount:t.reduce((e,t)=>e+t.amount,0),contributors:t.map(e=>e.friend),activity:t[0].activity}}),l=[s,c.map(e=>({name:e.name,detail:`${e.contributors.length} contributor${e.contributors.length===1?``:`s`}`,amount:e.amount})),c.map(e=>({name:e.activity,detail:e.contributors.join(` + `),amount:e.amount}))],u=l[ug(n)],d=mg(u.map(e=>e.amount)),f=u.map((e,t)=>({...fg[t],name:e.name,amount:e.amount,percentage:d[t]}));return{balance:a,income:e,spent:i,expenses:[...t],percentages:d,saved:o,screens:l,pie:f}}var gg=og.map((e,t)=>hg(e.income,e.expenses,t)),_g=16e3,e_=1280,t_=1/_g,n_=e_*Math.PI/(_g/1e3*.46),r_=-(e_*Math.PI)/(_g/1e3*.74),i_=e=>(1-Math.cos(Math.PI*e))*.5;function a_(e){let t=(e>=0&&e<0x1fffffffffffff?e%_g:Number.isFinite(e)?(e%_g+_g)%_g:0)*t_,n=`Ready for launch`,r=0,i=0,a=0;if(t>=.12&&t<.35){let e=(t-.12)/.23;n=`Liftoff`,r=i_(e),i=n_*Math.sin(e*Math.PI),a=1}else if(t>=.35&&t<.48)n=`Coasting`,r=1;else if(t>=.48&&t<.85){let e=(t-.48)/.37;n=e>.8?`Landing burn`:`Returning to pad`,r=1-i_(e),i=r_*Math.sin(e*Math.PI),a=e>.8?1:.35}else t>=.85&&(n=`Touchdown`);return{phase:n,progress:t,height:r,altitude:Math.ceil(r*e_),speed:Math.round(i)||0,engine:a,smoke:a?Math.max(0,1-r/.18)*.8:0}}var o_=`/mallireddy09/assets/arjun_image-thumb-Bx_nzKCU.webp`,s_=new Intl.NumberFormat(`en-US`,{style:`currency`,currency:`USD`,maximumFractionDigits:0}),c_=[18,15,12,9,6,3];function l_(e){let t=function(e){return gg[dg(e)]}(e*cg),n=-Math.PI/2,r=t.pie.map(e=>{let r=n+e.amount/t.spent*Math.PI*2,i=(n+r)*.5,a={...e,start:n,end:r,path:function(e,t,n){let r=e=>`${Math.cos(e)*n} ${Math.sin(e)*n}`;return`M0 0L${r(e)}A${n} ${n} 0 ${+(t-e>Math.PI)} 1 ${r(t)}Z`}(n,r,92),offset:`${Math.cos(i)*3} ${Math.sin(i)*3}`};return n=r,a}),i=s_.format(t.spent),a=s_.format(t.saved);return{values:t,balanceText:s_.format(t.balance),incomeText:s_.format(t.income),spentText:i,savedAmountText:a,savedText:`Saved ${a}`,billText:`Total bill ${i}`,mixAttr:t.pie.map(e=>e.amount).join(`,`),rowAmounts:t.screens[e].map(e=>s_.format(e.amount)),slices:r}}var u_=sg.map((e,t)=>l_(t)),d_=B.memo(function({tab:e}){let t=`money-${B.useId().replace(/:/g,``)}`,{values:n,balanceText:r,incomeText:i,spentText:a,savedAmountText:o,savedText:s,billText:c,mixAttr:l,rowAmounts:u,slices:d}=function(e){return u_[e]}(e),f=n.screens[e],p=sg[e];return J.jsxs(`div`,{className:`finance-scene finance-layout`,children:[J.jsxs(`div`,{className:`finance-summary`,children:[J.jsx(`strong`,{children:p}),J.jsxs(`dl`,{className:`finance-totals`,children:[J.jsxs(`div`,{children:[J.jsx(`dt`,{children:`Income`}),J.jsx(`dd`,{children:J.jsx(`strong`,{className:`metric-income`,children:i})})]}),J.jsxs(`div`,{children:[J.jsx(`dt`,{children:`Total bills`}),J.jsx(`dd`,{children:J.jsx(`strong`,{className:`metric-spent metric-balance`,children:a})})]}),J.jsxs(`div`,{children:[J.jsx(`dt`,{children:`Saved`}),J.jsx(`dd`,{children:J.jsx(`strong`,{className:`metric-saved`,children:o})})]})]}),J.jsxs(`svg`,{className:`finance-chart`,viewBox:`0 0 220 162`,focusable:`false`,"aria-hidden":`true`,children:[J.jsx(`defs`,{children:J.jsxs(`linearGradient`,{id:`${t}-pie-sheen`,x2:`.3`,y2:`1`,children:[J.jsx(`stop`,{stopColor:`#ffffff`,stopOpacity:`.3`}),J.jsx(`stop`,{offset:`.5`,stopColor:`#fff`,stopOpacity:`0`}),J.jsx(`stop`,{offset:`1`,stopColor:`#00133d`,stopOpacity:`.12`})]})}),J.jsx(`ellipse`,{cx:`110`,cy:`134`,rx:`88`,ry:`13`,fill:`#34649e`,opacity:`.18`}),J.jsxs(`g`,{className:`spending-pie`,"data-mix":l,transform:`translate(110 76) scale(.92 .61)`,children:[J.jsx(`g`,{className:`pie-depths`,children:c_.map(e=>J.jsx(`g`,{transform:`translate(0 ${e})`,children:d.map(e=>J.jsx(`path`,{d:e.path,transform:`translate(${e.offset})`,fill:e.depth},e.name))},e))}),J.jsx(`g`,{className:`pie-tops`,children:d.map(e=>J.jsxs(`g`,{"data-category":e.name,transform:`translate(${e.offset})`,children:[J.jsx(`path`,{className:`spending-slice`,"data-amount":e.amount,"data-start":e.start,"data-end":e.end,d:e.path,fill:e.color,stroke:`#eef7ff`,strokeWidth:`1.2`,strokeLinejoin:`round`}),J.jsx(`path`,{d:e.path,fill:`url(#${t}-pie-sheen)`})]},e.name))})]})]}),J.jsx(`ul`,{className:`expense-list`,children:f.map((e,t)=>J.jsxs(`li`,{children:[J.jsx(`span`,{className:`expense-swatch`,style:{backgroundColor:n.pie[t].color},"aria-hidden":`true`}),J.jsx(`span`,{className:`expense-name`,children:e.name}),J.jsx(`span`,{className:`expense-amount`,children:u[t]})]},e.name))})]}),J.jsxs(`svg`,{className:`phone-artwork`,viewBox:`0 0 264 466`,focusable:`false`,"aria-hidden":`true`,children:[J.jsxs(`defs`,{children:[J.jsx(`clipPath`,{id:`${t}-avatar`,children:J.jsx(`circle`,{cx:`195`,cy:`67`,r:`13`})}),J.jsxs(`linearGradient`,{id:`${t}-phone`,x2:`1`,y2:`.5`,children:[J.jsx(`stop`,{stopColor:`#080e18`}),J.jsx(`stop`,{offset:`.55`,stopColor:`#7b8b9c`}),J.jsx(`stop`,{offset:`.65`,stopColor:`#1d2e42`}),J.jsx(`stop`,{offset:`1`,stopColor:`#070b12`})]}),J.jsxs(`linearGradient`,{id:`${t}-balance`,x2:`.7`,y2:`1`,children:[J.jsx(`stop`,{stopColor:`#18334b`}),J.jsx(`stop`,{offset:`1`,stopColor:`#07131e`})]}),J.jsxs(`linearGradient`,{id:`${t}-nav`,x2:`0`,y2:`1`,children:[J.jsx(`stop`,{stopColor:`#50565c`}),J.jsx(`stop`,{offset:`1`,stopColor:`#2e343a`})]}),J.jsxs(`linearGradient`,{id:`${t}-expense`,x2:`.4`,y2:`1`,children:[J.jsx(`stop`,{stopColor:`#0b6b58`}),J.jsx(`stop`,{offset:`1`,stopColor:`#074d40`})]})]}),J.jsx(`ellipse`,{cx:`132`,cy:`452`,rx:`102`,ry:`11`,fill:`#315b89`,opacity:`.2`}),J.jsxs(`g`,{className:`finance-phone`,transform:`translate(132 232) rotate(4) translate(-116 -219)`,children:[J.jsx(`rect`,{className:`phone-metal-edge`,x:`8`,y:`6`,width:`232`,height:`438`,rx:`38`,fill:`url(#${t}-phone)`,stroke:`#8095a9`,strokeWidth:`2`}),J.jsx(`rect`,{width:`232`,height:`438`,rx:`38`,fill:`#09111a`,stroke:`#445a6e`,strokeWidth:`2`}),J.jsx(`path`,{d:`M36 3h157q36 0 36 36v350`,fill:`none`,stroke:`#bfdae8`,strokeOpacity:`.5`,strokeWidth:`1.2`}),J.jsx(`rect`,{x:`9`,y:`9`,width:`214`,height:`420`,rx:`30`,fill:`#f8fbff`}),J.jsx(`path`,{d:`M-1 101v27m0 9v24m235-51v35`,stroke:`#65798c`,strokeWidth:`3`,strokeLinecap:`round`}),J.jsx(`rect`,{x:`78`,y:`15`,width:`77`,height:`15`,rx:`8`,fill:`#080e15`}),J.jsx(`text`,{x:`25`,y:`29`,fontSize:`8`,fontWeight:`700`,fill:`#1c334b`,children:`9:41`}),J.jsx(`path`,{d:`M175 24v4m4-6v6m4-8v8`,stroke:`#182e44`,strokeWidth:`2`}),J.jsx(`rect`,{x:`191`,y:`21`,width:`14`,height:`7`,rx:`2`,fill:`none`,stroke:`#182e44`}),J.jsx(`path`,{d:`M193 23h9v3h-9z`,fill:`#182e44`}),J.jsx(`text`,{x:`23`,y:`61`,fontSize:`9`,fill:`#6a8096`,children:`Good afternoon,`}),J.jsx(`text`,{x:`23`,y:`79`,fontSize:`14`,fontWeight:`800`,fill:`#13304c`,children:`Mallikarjun`}),J.jsx(`image`,{className:`phone-profile-photo`,href:o_,x:`182`,y:`54`,width:`26`,height:`26`,preserveAspectRatio:`xMidYMid slice`,clipPath:`url(#${t}-avatar)`}),J.jsx(`circle`,{cx:`195`,cy:`67`,r:`13`,fill:`none`,stroke:`#9cc9ec`,strokeWidth:`1`}),J.jsx(`rect`,{x:`21`,y:`99`,width:`190`,height:`95`,rx:`12`,fill:`url(#${t}-balance)`}),J.jsx(`text`,{x:`34`,y:`120`,fontSize:`9`,fill:`#b7cedd`,children:`Total balance`}),J.jsx(`text`,{className:`phone-balance`,x:`33`,y:`149`,fontSize:`23`,fontWeight:`800`,fill:`#fff`,children:r}),J.jsx(`text`,{className:`phone-saved`,x:`34`,y:`177`,fontSize:`8`,fill:`#57d0b2`,children:s}),J.jsx(`path`,{d:`M131 178 145 ${171-n.expenses[1]/60} 159 174 175 ${160-n.expenses[2]/45} 198 163`,fill:`none`,stroke:`#5cc8ff`,strokeWidth:`1.6`}),J.jsxs(`g`,{className:`phone-demo-screen`,"data-screen":p,children:[J.jsx(`text`,{className:`phone-screen-title`,x:`23`,y:`218`,fontSize:`13`,fontWeight:`800`,fill:`#173b5a`,children:p}),J.jsx(`text`,{className:`phone-bill-total`,x:`208`,y:`217`,textAnchor:`end`,fontSize:`7`,fontWeight:`700`,fill:`#197c6b`,children:c}),f.map((t,n)=>J.jsxs(`g`,{className:`phone-demo-row`,"data-amount":t.amount,transform:`translate(22 ${232+n*(e===0?32:41)})`,children:[J.jsx(`rect`,{width:`188`,height:e===0?29:36,rx:`8`,fill:`#fff`}),J.jsx(`circle`,{cx:`16`,cy:e===0?15:18,r:`11`,fill:fg[n].color,fillOpacity:`.15`}),e===0?J.jsx(`text`,{x:`16`,y:`18`,textAnchor:`middle`,fontSize:`9`,fontWeight:`800`,fill:fg[n].depth,children:t.name[0]}):e===1?J.jsx(`g`,{transform:`translate(8 10)`,fill:`none`,stroke:fg[n].depth,strokeWidth:`1.3`,strokeLinejoin:`round`,children:J.jsx(`path`,{d:n===0?`m0 7 8-7 8 7m-13-2v11h10V5M6 16v-6h4v6`:n===1?`M1 4h14l-1 12H2ZM5 5V3a3 3 0 0 1 6 0v2`:`M0 11h16M3 11l3-8h4l3 8M8 0v3m-6-1 2 2m10-2-2 2M3 15h10`})}):J.jsx(`path`,{d:`m11 18 3 3 7-7`,fill:`none`,stroke:fg[n].depth,strokeWidth:`1.8`,strokeLinecap:`round`,strokeLinejoin:`round`}),J.jsx(`text`,{className:`phone-row-name`,x:`33`,y:e===0?12:15,fontSize:`9.4`,fontWeight:`700`,fill:`#27465f`,children:t.name}),J.jsx(`text`,{x:`33`,y:e===0?23:27,fontSize:`6.4`,fill:`#7890a3`,children:t.detail}),J.jsx(`text`,{className:`phone-row-amount`,x:`180`,y:e===0?18:22,textAnchor:`end`,fontSize:`9.5`,fontWeight:`800`,fill:`#197c6b`,children:u[n]})]},t.name))]},e),J.jsxs(`g`,{className:`phone-add-expense`,transform:`translate(111 365)`,children:[J.jsx(`rect`,{y:`2`,width:`99`,height:`18`,rx:`9`,fill:`#087c68`,opacity:`.35`}),J.jsx(`rect`,{width:`99`,height:`18`,rx:`9`,fill:`url(#${t}-expense)`,stroke:`#74ddc1`,strokeWidth:`.5`}),J.jsx(`path`,{d:`m9 5 1-1 1 1 1-1 1 1 1-1v10l-1-1-1 1-1-1-1 1-1-1Zm2 2h2m-2 2h2m-2 2h2`,fill:`none`,stroke:`#fff`,strokeWidth:`.7`}),J.jsx(`text`,{x:`21`,y:`12`,fontSize:`8`,fontWeight:`700`,fill:`#fff`,children:`Add expense`})]}),J.jsxs(`g`,{className:`phone-bottom-nav`,"data-active-tab":p,transform:`translate(19 389)`,children:[J.jsx(`rect`,{y:`2`,width:`194`,height:`30`,rx:`15`,fill:`#141a20`,opacity:`.3`}),J.jsx(`rect`,{width:`194`,height:`30`,rx:`15`,fill:`url(#${t}-nav)`,stroke:`#747c84`,strokeWidth:`.7`}),J.jsx(`rect`,{className:`phone-nav-selection`,style:{transform:`translateX(${e*48.3}px)`},x:`2`,y:`2`,width:`47`,height:`26`,rx:`13`,fill:`#20272c`,stroke:`#535d64`,strokeWidth:`.5`}),J.jsxs(`g`,{fill:`#fff`,children:[J.jsx(`circle`,{cx:`25`,cy:`9`,r:`2.6`}),J.jsx(`path`,{d:`M20 17q0-6 5-6t5 6Z`})]}),J.jsxs(`g`,{fill:`none`,stroke:`#fff`,strokeWidth:`1.1`,strokeLinecap:`round`,children:[J.jsx(`circle`,{cx:`71`,cy:`9`,r:`2.4`}),J.jsx(`circle`,{cx:`77`,cy:`8`,r:`2.6`}),J.jsx(`path`,{d:`M66 17q0-6 5-6m1 6q0-6 5-6t5 6Z`}),J.jsx(`rect`,{x:`117`,y:`5`,width:`11`,height:`12`,rx:`2`}),J.jsx(`path`,{d:`m118 12 3-3 2 4 4-5`})]}),J.jsxs(`g`,{className:`phone-search-icon`,fill:`none`,stroke:`#fff`,strokeWidth:`1.4`,strokeLinecap:`round`,children:[J.jsx(`circle`,{cx:`169`,cy:`10`,r:`4.2`}),J.jsx(`path`,{d:`m172 13 4 4`})]}),[`Friends`,`Groups`,`Activity`,`Search`].map((e,t)=>J.jsx(`text`,{x:25+t*48.3,y:`25`,textAnchor:`middle`,fontSize:`6.7`,fill:`#fff`,children:e},e))]}),J.jsx(`path`,{d:`M85 424h63`,stroke:`#152a3f`,strokeWidth:`3`,strokeLinecap:`round`})]})]})]})});function f_(e){return J.jsx(p_,{...e},e.kind===`rocket`?`rocket:${e.image}`:e.kind)}function p_(e){let{kind:t}=e,[n,r]=B.useState(!1),[i,a]=B.useState(!1),{ref:o,running:s,time:c}=ag(t===`finance`||n&&i,t===`rocket`),l;if(t===`finance`)l=J.jsx(d_,{tab:dg(c)});else{let t=a_(c);l=J.jsxs(`div`,{className:`flight-layout`,children:[J.jsxs(`div`,{className:`flight-stage`,children:[J.jsx(`img`,{className:`flight-backdrop`,onLoad:()=>r(!0),onError:()=>r(!1),src:e.image,alt:``,width:`1200`,height:`800`,loading:`lazy`,decoding:`async`}),J.jsx(`div`,{className:`flight-shade`}),J.jsxs(`div`,{className:`rocket-rig`,style:{transform:`translate(-50%, ${-135*t.height}%)`},children:[J.jsx(`span`,{className:`rocket-flame`,style:{opacity:t.engine,transform:`scaleY(${.3+t.engine})`}}),J.jsx(`img`,{className:`rocket-cutout`,onLoad:()=>a(!0),onError:()=>a(!1),src:q(`/images/3d/spacex-rocket-live.webp`),alt:``,width:`384`,height:`576`,loading:`lazy`,decoding:`async`})]}),[-1,1].map(e=>J.jsx(`div`,{className:`pad-smoke ${e<0?`smoke-left`:`smoke-right`}`,style:{opacity:t.smoke,transform:`translateX(${e*(60-t.smoke*40)}%) scale(${2-t.smoke})`}},e)),J.jsx(`div`,{className:`flight-progress`,children:J.jsx(`span`,{style:{width:`${t.progress*100}%`}})})]}),J.jsxs(`div`,{className:`flight-metrics`,children:[J.jsxs(`div`,{className:`flight-stat`,children:[J.jsx(`span`,{children:`Phase`}),J.jsx(`strong`,{className:`flight-phase`,"data-phase":t.phase,children:t.phase})]}),J.jsxs(`div`,{className:`flight-stat`,children:[J.jsx(`span`,{children:`Altitude`}),J.jsxs(`strong`,{className:`flight-altitude`,children:[t.altitude.toLocaleString(),` `,J.jsx(`span`,{children:`m`})]})]}),J.jsxs(`div`,{className:`flight-stat`,children:[J.jsx(`span`,{children:`Vertical speed`}),J.jsxs(`strong`,{className:`flight-speed`,children:[t.speed,` `,J.jsx(`span`,{children:`m/s`})]})]})]})]})}return J.jsx(m_,{ref:o,className:`project-preview`,"data-preview":t,"data-running":s,"aria-hidden":`true`,style:{"--project-play-state":s?`running`:`paused`},children:l})}var m_=K.div`
  container-type: inline-size;
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background-color: var(--surface-panel);
  color: var(--ink-primary);
  &, & *, & *::before, & *::after { animation-play-state: var(--project-play-state, paused) !important; }
  svg text { font-family: var(--font-sans); font-variant-numeric: tabular-nums; }
  .phone-demo-screen { animation: phone-screen-appear .4s ease-out both; }
  .phone-nav-selection { transition: transform .4s ease-in-out; }
  @keyframes phone-screen-appear { from { opacity: 0; } to { opacity: 1; } }

  .finance-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    align-items: center;
    gap: 16px;
    padding: 16px;
    min-height: 100%;
    background-color: var(--surface-panel);
  }
  .finance-summary {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
    > strong {
      font-size: 1rem;
      font-weight: 700;
      line-height: 1.3;
      color: var(--ink-primary);
    }
  }
  .finance-totals {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(5.25rem, 1fr));
    gap: 8px;
    > div {
      min-width: 0;
      padding: 8px 10px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-subtle);
      background-color: var(--surface-chip);
    }
    dt {
      font-size: 0.75rem;
      line-height: 1.3;
      color: var(--ink-secondary);
    }
    dd {
      margin-top: 2px;
      min-width: 0;
    }
    strong {
      display: block;
      font-size: 1rem;
      font-weight: 700;
      line-height: 1.3;
      font-variant-numeric: tabular-nums;
      color: var(--ink-primary);
      overflow-wrap: anywhere;
    }
  }
  .finance-chart {
    display: block;
    width: min(100%, 220px);
    height: auto;
    margin-inline: auto;
  }
  .expense-list {
    display: grid;
    gap: 6px;
    min-width: 0;
    li {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
      font-size: 0.875rem;
      line-height: 1.35;
    }
  }
  .expense-swatch {
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 50%;
  }
  .expense-name {
    flex: 1 1 auto;
    min-width: 0;
    font-size: 0.875rem;
    color: var(--ink-primary);
    overflow-wrap: anywhere;
  }
  .expense-amount {
    flex: none;
    font-size: 0.875rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: var(--ink-secondary);
  }
  .phone-artwork {
    display: none;
    width: 100%;
    max-width: 220px;
    height: auto;
    justify-self: center;
  }
  @container (min-width: 34rem) {
    .finance-layout {
      grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
      padding: 20px;
    }
    .phone-artwork { display: block; }
  }

  .flight-layout {
    display: flex;
    flex-direction: column;
    height: 100%;
    background-color: var(--surface-panel);
  }
  .flight-stage {
    position: relative;
    flex: 1 1 auto;
    min-height: 196px;
    aspect-ratio: 16 / 10;
    overflow: hidden;
    background-color: var(--surface-raised);
  }
  .flight-backdrop { display: block; width: 100%; height: 100%; object-fit: cover; }
  .flight-shade { position: absolute; inset: 0; background: linear-gradient(transparent 68%, var(--surface-overlay)); pointer-events: none; }
  .rocket-rig { position: absolute; left: 50%; top: 3%; width: 36%; height: 76%; }
  .rocket-cutout { display: block; position: relative; z-index: 1; width: 100%; height: 100%; object-fit: contain; }
  .rocket-flame { position: absolute; left: 44%; top: 89%; width: 12%; height: 20%; transform-origin: center top; border-radius: 45% 45% 50% 50%; background: radial-gradient(ellipse at 50% 10%, #fff 15%, #ffec8b 36%, #ffae27 60%, #ff7d0800 75%); filter: drop-shadow(0 0 8px #ffbb48); }
  .pad-smoke { position: absolute; top: 71%; left: 44%; width: 20%; height: 11%; border-radius: 50%; background: radial-gradient(ellipse, #fff9, #edf4ff44 45%, transparent 72%); filter: blur(3px); pointer-events: none; }
  .flight-progress { position: absolute; bottom: 0; height: 3px; width: 100%; background: var(--border-subtle); }
  .flight-progress span { display: block; height: 100%; background: var(--accent); }
  .flight-metrics {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(7.25rem, 1fr));
    gap: 10px 12px;
    padding: 12px 16px;
    border-top: 1px solid var(--border-subtle);
    background-color: var(--surface-panel);
  }
  .flight-stat {
    min-width: 0;
    > span {
      display: block;
      font-size: 0.75rem;
      line-height: 1.3;
      color: var(--ink-secondary);
    }
    strong {
      display: block;
      margin-top: 2px;
      font-size: 1rem;
      font-weight: 700;
      line-height: 1.3;
      font-variant-numeric: tabular-nums;
      color: var(--ink-primary);
      overflow-wrap: anywhere;
      span { font-size: 0.8em; font-weight: 600; color: var(--ink-secondary); }
    }
  }
  @media (prefers-reduced-motion: reduce) { &, & *, & *::before, & *::after { animation: none !important; transition: none !important; } }
`,h_=[`All`,...new Set(ig.map(e=>e.category))];function g_(){let[e,t]=B.useState(`All`),n=e===`All`?ig:ig.filter(t=>t.category===e);return J.jsxs(pp,{children:[J.jsx(nm,{title:`Projects`}),J.jsxs(mp,{children:[J.jsx(fp,{delay:.1,children:J.jsx(__,{children:h_.map(n=>J.jsx(`button`,{type:`button`,className:e===n?`active`:``,"aria-pressed":e===n,onClick:()=>t(n),children:n},n))})}),J.jsx(fp,{delay:.15,children:J.jsx(e1,{children:n.map(e=>J.jsxs(X,{className:`grid-item`,href:e.url,children:[J.jsx(`div`,{className:`portfolio-image`,children:J.jsx(f_,{...e.preview})}),J.jsx(`h3`,{children:e.title}),J.jsx(`span`,{className:`visually-hidden`,children:`(opens in a new tab)`})]},e.id))})})]})]})}var __=K.div`
  display: flex; justify-content: flex-start; align-items: center; flex-wrap: wrap; gap: 8px; margin: 16px 0 24px;
  button {
    min-height: 44px; max-width: 100%; border: 1px solid var(--border-subtle); background-color: transparent;
    padding: 8px 16px; font-size: 0.9rem; color: var(--ink-secondary); cursor: pointer;
    transition: background-color 0.2s var(--ease-out), border-color 0.2s var(--ease-out), color 0.2s var(--ease-out);
    border-radius: var(--radius-md); font-weight: 500;
    &.active { background-color: var(--accent); border-color: var(--accent); color: var(--ink-on-accent); font-weight: 600; }
    &:focus-visible { outline-offset: 3px; }
    &:hover:not(.active) { border-color: var(--accent-border); color: var(--ink-primary); background-color: var(--surface-raised); }
    &:active { transform: scale(0.98); }
  }
  @media (prefers-reduced-motion: reduce) {
    button { transition: none; &:active { transform: none; } }
  }
`,e1=K.div`
  display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; padding: 8px 0 16px;
  .grid-item {
    ${hp}
    display: flex; flex-direction: column; min-width: 0; overflow: hidden;
    border-radius: var(--radius-lg);
    color: var(--ink-primary);
    transition: border-color 0.2s var(--ease-out), background-color 0.2s var(--ease-out);
  }
  .grid-item:hover, .grid-item:focus-visible { border-color: var(--accent-border); }
  .portfolio-image { position: relative; flex: 1 1 auto; overflow: hidden; }
  h3 { margin: 0; padding: 20px 24px 24px; font-size: clamp(1.25rem, 2vw, 1.5rem); line-height: 1.3; font-weight: 600; color: inherit; }
  @media (max-width: 600px) { grid-template-columns: 1fr; gap: 20px; padding: 8px 0; h3 { padding: 16px 20px 20px; } }
  @media (prefers-reduced-motion: reduce) { .grid-item { transition: none; } }
`;function t1(){let e=d(),[t,n]=B.useState(null),r=t!==null,i=r?`Email copied`:`Copy email`,[a,o]=B.useState(!1),s=B.useRef(0);return B.useEffect(()=>()=>{s.current++},[]),B.useEffect(()=>{if(t===null)return;let e=window.setTimeout(()=>n(null),1e4);return()=>window.clearTimeout(e)},[t]),J.jsx(pp,{children:J.jsx(n1,{children:J.jsxs(`div`,{className:`contact-banner`,children:[J.jsx(`h2`,{children:`Let’s build something useful`}),J.jsx(`p`,{className:`contact-subtitle`,children:`Have a data challenge, an idea, or a good question? Let’s talk.`}),J.jsxs(`div`,{className:`contact-email-row`,children:[J.jsx(`a`,{className:`contact-email-link`,href:`mailto:${Y.email}`,children:Y.email}),J.jsx(`button`,{type:`button`,className:`copy-email${r?` is-copied`:``}`,onClick:async()=>{let e=++s.current;try{if(await navigator.clipboard.writeText(Y.email),e!==s.current)return;n(Date.now()),o(!1)}catch{if(e!==s.current)return;n(null),o(!0)}},"aria-label":i,title:i,children:r?J.jsx(pl,{width:`20`,height:`20`}):J.jsx(fl,{width:`20`,height:`20`})})]}),J.jsx(`p`,{className:`copy-status${a?``:` visually-hidden`}`,role:`status`,children:a?`You can email me at ${Y.email}`:r?`Email address copied to clipboard.`:``}),J.jsxs(`div`,{className:`contact-links`,children:[J.jsx(`div`,{className:`contact-socials`,children:dc.map(({key:e,href:t,label:n,image:r})=>J.jsx(X,{href:t,"aria-label":n,className:`contact-social-link`,children:J.jsx(`img`,{className:`contact-link-art`,src:r,alt:``,width:`32`,height:`32`,decoding:`async`})},e))}),e?J.jsxs(u,{className:`contact-resume`,to:Y.resume,children:[J.jsx(`img`,{className:`contact-link-art`,src:uc,alt:``,width:`28`,height:`28`,decoding:`async`}),J.jsx(`span`,{children:`Resume`})]}):J.jsxs(`a`,{className:`contact-resume`,href:Y.resume,children:[J.jsx(`img`,{className:`contact-link-art`,src:uc,alt:``,width:`28`,height:`28`,decoding:`async`}),J.jsx(`span`,{children:`Resume`})]})]})]})})})}var n1=K.section`
  .contact-banner {
    background-color: var(--surface-banner);
    border: 1px solid var(--border-subtle);
    color: var(--ink-secondary);
    padding: clamp(24px, 3.5vw, 44px);
    border-radius: var(--radius-xl);
  }
  .contact-banner h2 {
    color: var(--ink-on-banner);
    font-size: clamp(1.75rem, 3.6vw, 3.25rem);
    font-weight: 700;
    line-height: 1.1;
    letter-spacing: -0.028em;
    text-wrap: normal;
  }
  .contact-subtitle {
    margin-top: 12px;
    font-size: clamp(0.98rem, 1.35vw, 1.1875rem);
    line-height: 1.5;
    color: var(--ink-secondary);
    text-wrap: normal;
  }
  .contact-email-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 24px;
  }
  .contact-email-link,
  .copy-email,
  .contact-resume,
  .contact-social-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    background-color: var(--surface-canvas);
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-md);
    color: var(--ink-primary);
    -webkit-tap-highlight-color: transparent;
    transition: background-color 0.2s var(--ease-out), border-color 0.2s var(--ease-out), color 0.2s var(--ease-out), transform 0.15s var(--ease-out);
  }
  .contact-email-link {
    max-width: 100%;
    padding: 10px 18px;
    font-size: clamp(0.9375rem, 1.2vw, 1.0625rem);
    font-weight: 600;
    overflow-wrap: anywhere;
  }
  .copy-email {
    width: 48px;
    height: 48px;
    flex: 0 0 48px;
    cursor: pointer;
  }
  .contact-email-link:hover,
  .contact-email-link:focus-visible,
  .copy-email:hover,
  .copy-email:focus-visible,
  .copy-email.is-copied,
  .contact-resume:hover,
  .contact-resume:focus-visible,
  .contact-social-link:hover,
  .contact-social-link:focus-visible {
    background-color: var(--surface-accent-tint);
    border-color: var(--accent-border);
    color: var(--accent-ink);
  }
  .contact-email-link:active,
  .copy-email:active,
  .contact-resume:active,
  .contact-social-link:active {
    transform: scale(0.97);
  }
  .contact-banner :focus-visible { outline-color: var(--accent); outline-offset: 4px; }
  .copy-status:not(.visually-hidden) { font-size: 0.875rem; margin-top: 12px; overflow-wrap: break-word; }
  .contact-links {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 24px;
    padding-top: 20px;
    border-top: 1px solid var(--border-subtle);
  }
  .contact-socials {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
  }
  .contact-resume {
    gap: 10px;
    padding: 8px 18px 8px 12px;
    font-size: 0.9375rem;
    font-weight: 600;
    span { color: inherit; }
  }
  .contact-social-link {
    width: 48px;
    height: 48px;
  }
  .contact-link-art {
    display: block;
    object-fit: contain;
  }
  .contact-resume .contact-link-art { width: 28px; height: 28px; }
  .contact-social-link .contact-link-art { width: 32px; height: 32px; }
  @media (prefers-reduced-motion: reduce) {
    .contact-email-link, .copy-email, .contact-resume, .contact-social-link { transition: none; }
    .contact-email-link:active, .copy-email:active, .contact-resume:active, .contact-social-link:active { transform: none; }
  }
`,r1={home:()=>J.jsx(up,{}),about:()=>J.jsx(em,{}),experience:()=>J.jsx(om,{title:`Experience`,listLabel:`Employers`,groups:ih,compact:!0}),skills:()=>J.jsx(pp,{children:J.jsx(rg,{})}),projects:()=>J.jsx(g_,{}),credentials:()=>J.jsx(uh,{}),contact:()=>J.jsx(t1,{})};function i1(){let{alignment:e,location:t,replaceAlignedSection:n}=fs(),r=p();return B.useLayoutEffect(()=>{var i;let a=e.current;if(a&&a.sourceKey!==t.key&&(e.current=null,r===`REPLACE`&&a.destination===c(t)))return;let o=t.pathname!==`/`;if(!o&&!t.hash&&r===`PUSH`){window.scrollTo(0,0);return}let s=t.hash.slice(1)||(o?!(i=t.pathname)||i===`/`?`home`:i.replace(/^\//,``).split(`/`)[0]||`home`:``),l=ss(s);if(!l)return;let u=!1,d=window.location.href,f=window.requestAnimationFrame(()=>{(document.fonts?.ready??Promise.resolve()).then(()=>{u||(f=window.requestAnimationFrame(()=>{u||e.current||window.location.href!==d||ls(l,{updateHash:!1})&&(o||s!==l)&&n(l)}))})});return()=>{u=!0,window.cancelAnimationFrame(f)}},[e,t,r,n]),null}function a1(){let e=B.useRef(null);return cc(e),J.jsxs(o1,{ref:e,children:[J.jsx(i1,{}),is.map(({id:e})=>J.jsx(`section`,{id:e,className:`portfolio-section`,children:r1[e]()},e))]})}var o1=K.div`
  width: 100%; max-width: 100%; overflow-x: clip;
  .scroll-reveal-pending { opacity: 0; }
  @media (prefers-reduced-motion: reduce) { .scroll-reveal-pending { opacity: 1; } }
  .portfolio-section { scroll-margin-top: calc(var(--fixed-chrome) + 0.75rem); position: relative; width: 100%; min-height: 0; display: flex; flex-direction: column; box-sizing: border-box; > * { flex: 0 0 auto; width: 100%; } }
  #home.portfolio-section { scroll-margin-top: 0; }
`,s1=`/mallireddy09/assets/pdf.worker.min-CIqJB0yW.mjs`,c1=`modulepreload`,l1=function(e){return`/mallireddy09/`+e},u1={},d1={},f1=function(e){return e.pathname.endsWith(`.css`)},p1=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},m1=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=l1(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=f1(i);return p1(u1,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?d1[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:c1,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete d1[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(d1[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},h1=new URL(`https://mallireddy09.github.io/mallireddy09/`),g1=860,_1=180,e0=1.2;function t0(e){let t=Math.min(e.getBoundingClientRect().width,g1);return Math.max(1,Math.ceil(t*Math.min(window.devicePixelRatio||1,2)))}function n0(e,t,n){for(let{subtype:r,url:i,rect:a}of n){if(r!==`Link`||!i||!Array.isArray(a)||a.length!==4||!a.every(Number.isFinite)||!URL.canParse(i))continue;let n=new URL(i);if(![`https:`,`http:`,`mailto:`].includes(n.protocol))continue;let[o,s]=t.convertToViewportPoint(a[0],a[1]),[c,l]=t.convertToViewportPoint(a[2],a[3]);if(![o,s,c,l].every(Number.isFinite))continue;let u=Math.max(0,Math.min(o,c)),d=Math.max(0,Math.min(s,l)),f=Math.min(t.width,Math.max(o,c)),p=Math.min(t.height,Math.max(s,l));if(!(f>u&&p>d))continue;let m=n.origin===h1.origin&&`${n.pathname.replace(/\/$/,``)}/`===h1.pathname,h=n.protocol===`mailto:`,g=document.createElement(`a`);g.className=`resume-pdf-link`,g.href=m?`/mallireddy09/${n.search}${n.hash}`:n.href,g.setAttribute(`aria-label`,m?`Portfolio`:h?`Email`:n.hostname.replace(/^www\./,``)===`linkedin.com`?`LinkedIn`:n.hostname),!m&&!h&&(g.target=`_blank`,g.rel=`noopener noreferrer`),Object.assign(g.style,{left:`${100*u/t.width}%`,top:`${100*d/t.height}%`,width:`${100*(f-u)/t.width}%`,height:`${100*(p-d)/t.height}%`}),e.append(g)}}async function r0(e,t,n){let r=document.createElement(`canvas`);return r.setAttribute(`aria-hidden`,`true`),r.width=n,r.height=Math.ceil(t.height),await e.render({canvas:r,viewport:t}).promise,r}async function i0(e,t,n){let[{items:r},i]=await Promise.all([e.getTextContent(),e.getAnnotations({intent:`display`})]),a=document.createElement(`figure`);a.setAttribute(`aria-label`,`Resume page ${e.pageNumber}`);let o=document.createElement(`p`);return o.className=`resume-page-text`,o.textContent=r.map(e=>`str`in e?e.str:``).join(` `),a.append(n,o),n0(a,t,i),a}function a0({url:e}){let t=B.useRef(null),[n,r]=B.useState(`loading`);return B.useEffect(()=>{let n=t.current;if(!n)return;let i=!1,a=!1,o=!1,s,c=0,l,u,d,f=window.matchMedia?.(`print`);r(`loading`);async function p(){let e=s;s=void 0;try{await e?.destroy()}catch{}}let m=e=>e>=c*e0&&e!==l&&!f?.matches;function h(){if(!n||i||a||!o)return;let e=t0(n),t=m(e)?e:void 0;t!==u&&(window.clearTimeout(d),u=t,t!==void 0&&(d=window.setTimeout(()=>{u=void 0;let e=t0(n);m(e)&&g(e)},_1)))}async function g(t){if(n&&!i){a=!0;try{let a=await m1(()=>import(`./pdf-C29Kh7HW.js`),[]);if(i)return;a.GlobalWorkerOptions.workerSrc=s1,s=a.getDocument({url:e,useWasm:!1});let u=await s.promise,d=t??t0(n);for(let e=1;!i&&e<=u.numPages;e++){let r=t===void 0?void 0:n.children[e-1]?.querySelector(`canvas`);if(r&&r.width>=d)continue;let a=await u.getPage(e);if(i)return;let o=a.getViewport({scale:1}),s=a.getViewport({scale:d/o.width}),c=await r0(a,s,d);if(i)return;if(t!==void 0)r?.replaceWith(c);else{let e=await i0(a,s,c);i||n.append(e)}}i||(c=d,l=void 0,t===void 0&&(o=!0,r(`ready`)))}catch{i||(t===void 0?r(`error`):l=t)}finally{await p(),a=!1,h()}}}let _=typeof ResizeObserver>`u`?void 0:new ResizeObserver(h);return _?.observe(n),window.addEventListener(`resize`,h),queueMicrotask(()=>{g()}),()=>{i=!0,_?.disconnect(),window.removeEventListener(`resize`,h),window.clearTimeout(d),n.replaceChildren(),p()}},[e]),J.jsxs(o0,{"aria-label":`Resume document`,children:[n===`loading`&&J.jsx(`p`,{role:`status`,children:`Loading resume…`}),n===`error`&&J.jsx(`p`,{role:`alert`,children:`The preview could not load every page. Use Download Resume for the complete PDF.`}),J.jsx(`div`,{ref:t,className:`resume-pages`,"aria-busy":n===`loading`})]})}var o0=K.section`
  width: min(calc(100% - 1.5rem), ${g1}px);
  margin: clamp(16px, 4vw, 36px) auto 0;
  > p { padding: 12px; text-align: center; }
  .resume-pages { display: grid; gap: 16px; }
  figure { position: relative; min-width: 0; background-color: var(--surface-thumb); box-shadow: var(--shadow-sheet); }
  canvas { display: block; width: 100%; height: auto; }
  .resume-page-text {
    position: absolute; width: 1px; height: 1px; overflow: hidden;
    clip-path: inset(50%); white-space: nowrap;
  }
  .resume-pdf-link {
    position: absolute;
    &:hover { background: rgba(var(--accent-rgb), .14); }
    &:focus-visible { outline: 2px solid var(--focus-on-paper); outline-offset: 2px; }
  }
  @media print {
    width: 100%; margin: 0;
    .resume-pages { display: block; }
    figure { box-shadow: none; break-inside: avoid; }
    figure + figure { break-before: page; }
  }
`,s0=`/mallireddy09/assets/Mallikarjun_Resume-CXNetTsy.pdf`;function c0(){return B.useEffect(()=>{let e=document.title;return document.title=`Resume | Mallikarjun Reddy`,window.scrollTo(0,0),()=>{document.title=e}},[]),J.jsxs(l0,{children:[J.jsxs(`header`,{className:`resume-topbar`,children:[J.jsxs(`div`,{className:`topbar-left`,children:[J.jsxs(u,{to:`/`,className:`back-link`,"aria-label":`Back to portfolio`,children:[J.jsx(ll,{width:`18`,height:`18`}),J.jsx(`span`,{children:`Back to Portfolio`})]}),J.jsx(`h1`,{className:`document-badge`,children:`Resume`})]}),J.jsx(`div`,{className:`topbar-right`,children:J.jsxs(`a`,{href:s0,download:`Mallikarjun_Resume_1.pdf`,className:`download-resume-btn`,"aria-label":`Download Resume`,children:[J.jsx(cl,{width:`18`,height:`18`}),J.jsx(`span`,{children:`Download Resume`})]})})]}),J.jsx(a0,{url:s0})]})}var l0=K.div`
  min-height: 100dvh; width: 100%; padding: 0 0 48px; box-sizing: border-box;
  .resume-topbar {
    position: sticky; top: 0; z-index: 30; display: flex; align-items: center; justify-content: space-between; gap: 16px;
    padding: 12px clamp(16px, 4vw, 48px); background-color: var(--surface-topbar); backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--border-subtle);
  }
  .topbar-left, .topbar-right { display: flex; align-items: center; gap: 12px; }
  .resume-topbar a span { color: inherit; overflow-wrap: break-word; }
  .back-link {
    display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; border-radius: var(--radius-md);
    border: 1px solid var(--border-subtle); background-color: var(--surface-raised); color: var(--ink-primary);
    font-size: 0.9rem; font-weight: 600;
    transition: border-color 0.2s var(--ease-out), color 0.2s var(--ease-out), background-color 0.2s var(--ease-out);
    &:hover { border-color: var(--accent-border); background-color: var(--accent-soft); color: var(--accent-ink); }
  }
  .document-badge { color: var(--ink-primary); font-size: 1rem; font-weight: 600; }
  .download-resume-btn {
    display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; border-radius: var(--radius-md);
    border: 1px solid var(--accent-border); background-color: var(--accent); color: var(--ink-on-accent);
    font-size: 0.92rem; font-weight: 700;
    transition: background-color 0.2s var(--ease-out), transform 0.15s var(--ease-out);
    &:hover { background-color: var(--accent-hover); }
    &:active { transform: scale(0.98); }
  }
  .back-link, .download-resume-btn { min-width: 44px; min-height: 44px; }
  @media (max-width: 520px) {
    .resume-topbar { gap: 8px; }
    .back-link, .download-resume-btn { padding-inline: 12px; }
    .back-link span, .document-badge { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  }
  @media (prefers-reduced-motion: reduce) {
    .back-link, .download-resume-btn { transition: none; &:active { transform: none; } }
  }
  @media print {
    padding: 0;
    .resume-topbar { display: none; }
  }
`,u0=B.lazy(()=>m1(()=>import(`./Particle-D7nyg2-g.js`).then(e=>e.t),__vite__mapDeps([0,1,2])).catch(e=>(console.error(`Could not load the particle background`,e),{default:()=>null})));function d0({children:e,theme:t,toggleTheme:n,resumeOnly:r=!1}){let i=ms(ad),[a,o]=B.useState(!1),[s,c]=B.useState(!1),l=B.useRef(null),u=!r&&(i||a),d=!r&&a&&!i,f=B.useCallback(()=>{o(!1),l.current?.focus({preventScroll:!0})},[]);B.useEffect(()=>{o(!1)},[i]),B.useEffect(()=>{if(i||r){c(!1);return}let e=window.scrollY,t=()=>{let t=Math.max(0,window.scrollY);if(t<=64)c(!1);else if(Math.abs(t-e)<8)return;else c(t>e);e=t};return window.addEventListener(`scroll`,t,{passive:!0}),()=>window.removeEventListener(`scroll`,t)},[i,r]),B.useEffect(()=>(document.body.classList.toggle(`nav-open`,d),d&&document.querySelector(`#site-nav a[href]`)?.focus(),()=>document.body.classList.remove(`nav-open`)),[d]),iu({active:d,getItems:B.useCallback(()=>[...document.querySelectorAll(`#site-nav a[href], .site-controls button`)],[]),onEscape:f});let p=J.jsx(`button`,{type:`button`,className:`theme-toggle-btn`,onClick:n,"aria-label":`Toggle theme`,"aria-pressed":t===`light-theme`,"aria-description":t===`light-theme`?`Light theme active`:`Dark theme active`,children:t===`dark-theme`?J.jsx(il,{}):J.jsx(al,{})});return J.jsxs(`div`,{className:`App`,children:[!r&&J.jsxs(`div`,{role:d?`dialog`:void 0,"aria-modal":d||void 0,"aria-label":d?`Site navigation`:void 0,children:[!d&&J.jsx(`a`,{className:`skip-link`,href:`#main-content`,children:`Skip to content`}),J.jsx(f0,{"aria-hidden":`true`,children:J.jsx(B.Suspense,{fallback:null,children:J.jsx(u0,{theme:t})})}),J.jsx(p0,{as:i?`header`:`div`,id:`site-nav`,$horizontal:i,className:i?`site-topbar`:a?`nav-toggle`:``,"aria-hidden":!u,inert:!u,children:J.jsx(rc,{orientation:i?`horizontal`:`vertical`,onClose:i?void 0:f,isOpen:u,trailingControls:i?p:void 0})}),d&&J.jsx(`button`,{type:`button`,className:`nav-overlay`,onClick:f,tabIndex:-1,"aria-label":`Close navigation`}),!i&&J.jsxs(`div`,{className:`site-controls${s&&!d?` is-hidden`:``}`,children:[p,J.jsx(`div`,{className:`ham-burger-menu`,children:J.jsx(`button`,{type:`button`,ref:l,onClick:()=>a?f():o(!0),"aria-label":a?`Close menu`:`Open menu`,"aria-expanded":a,"aria-controls":`site-nav`,children:a?J.jsx(sl,{}):J.jsx(ol,{})})})]})]}),J.jsxs(m0,{id:`main-content`,tabIndex:-1,inert:d,children:[J.jsxs(`div`,{className:`lines`,"aria-hidden":`true`,children:[J.jsx(`div`,{className:`line-1`}),J.jsx(`div`,{className:`line-2`}),J.jsx(`div`,{className:`line-3`}),J.jsx(`div`,{className:`line-4`})]}),e]}),!r&&i&&J.jsx(h0,{children:J.jsxs(`p`,{children:[`© `,new Date().getFullYear(),` `,Y.name]})})]})}var f0=K.div`position: fixed; inset: 0; z-index: 2; pointer-events: none;`,p0=K.div`
  z-index: 20;
  ${({$horizontal:e})=>e?G`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: calc(var(--topbar-height) + var(--safe-top));
    padding-top: var(--safe-top);
    background-color: var(--surface-topbar);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--border-subtle);
    transform: translateX(0);
  `:G`
    overscroll-behavior: contain;
    scroll-padding-block: 0.5rem;
    width: min(var(--sidebar-width), 85vw);
    position: fixed;
    top: 0;
    left: 0;
    height: 100dvh;
    background-color: var(--surface-sidebar);
    overflow-y: auto;
    overflow-x: hidden;
    -webkit-overflow-scrolling: touch;
    transition: transform 0.35s var(--ease-out);
    border-right: 1px solid var(--border-subtle);
    padding-bottom: var(--safe-bottom);
    transform: translateX(-100%);
    box-shadow: var(--shadow-panel);
    &::-webkit-scrollbar { width: 4px; }
    &::-webkit-scrollbar-thumb { background-color: var(--border-subtle); border-radius: 8px; }
  `}
`,m0=K.main`
  position: relative;
  margin-left: 0;
  min-height: 100dvh;
  width: 100%;
  max-width: 100%;
  overflow-x: clip;
  .lines {
    position: absolute; min-height: 100%; width: 100%; display: flex; justify-content: space-evenly; opacity: 0.25; z-index: -1; pointer-events: none;
    .line-1, .line-2, .line-3, .line-4 { width: 1px; min-height: 100dvh; background: linear-gradient(to bottom, transparent 0%, var(--border-subtle) 15%, var(--border-subtle) 85%, transparent 100%); }
  }
`,h0=K.footer`
  width: 100%;
  border-top: 1px solid var(--border-subtle);
  text-align: center;
  padding: 20px 24px calc(20px + var(--safe-bottom));
  font-size: 0.875rem;
  color: var(--ink-secondary);
`,g0=function(e,...t){let n=G(e,...t),r=`sc-global-${ar(JSON.stringify(n))}`,i=new rs(n,r),a=e=>{let t=uo(),n=z.useContext(fo),a;{let e=z.useRef(null);e.current===null&&(e.current=t.styleSheet.allocateGSInstance(r)),a=e.current}t.styleSheet.server&&o(a,e,t.styleSheet,n,t.stylis);{let s=i.isStatic?[a,t.styleSheet,i]:[a,e,t.styleSheet,n,t.stylis,i],c=z.useRef(i);z.useLayoutEffect(()=>{t.styleSheet.server||(c.current!==i&&(t.styleSheet.clearRules(r),c.current=i),o(a,e,t.styleSheet,n,t.stylis))},s),z.useLayoutEffect(()=>()=>{t.styleSheet.server||i.removeStyles(a,t.styleSheet)},[a,t.styleSheet,i])}return t.styleSheet.server&&i.instanceRules.delete(a),null};function o(e,t,n,r,o){if(i.isStatic)i.renderStyles(e,an,n,o);else{let s=Object.assign(Object.assign({},t),{theme:mn(t,r,a.defaultProps)});i.renderStyles(e,s,n,o)}}return z.memo(a)}`
@font-face {
  font-family: "Nunito"; font-weight: 400; font-display: swap;
  src: url("${q(`fonts/nunito-latin-400-normal.woff2`)}") format("woff2");
}
@font-face {
  font-family: "Nunito"; font-weight: 500; font-display: swap;
  src: url("${q(`fonts/nunito-latin-500-normal.woff2`)}") format("woff2");
}
@font-face {
  font-family: "Nunito"; font-weight: 600; font-display: swap;
  src: url("${q(`fonts/nunito-latin-600-normal.woff2`)}") format("woff2");
}
@font-face {
  font-family: "Nunito"; font-weight: 700; font-display: swap;
  src: url("${q(`fonts/nunito-latin-700-normal.woff2`)}") format("woff2");
}
@font-face {
  font-family: "Source Code Pro"; font-weight: 400; font-display: swap;
  src: url("${q(`fonts/source-code-pro-latin-400-normal.woff2`)}") format("woff2");
}
@font-face {
  font-family: "Source Code Pro"; font-weight: 500; font-display: swap;
  src: url("${q(`fonts/source-code-pro-latin-500-normal.woff2`)}") format("woff2");
}
@font-face {
  font-family: "Source Code Pro"; font-weight: 600; font-display: swap;
  src: url("${q(`fonts/source-code-pro-latin-600-normal.woff2`)}") format("woff2");
}
:root {
  --font-sans: "Nunito", sans-serif;
  --font-mono: "Source Code Pro", monospace;
  --sidebar-width: 16.3rem;
  --topbar-height: 4.25rem;
  --content-max-width: 1360px;
  --safe-top: env(safe-area-inset-top, 0px);
  --safe-right: env(safe-area-inset-right, 0px);
  --safe-bottom: env(safe-area-inset-bottom, 0px);
  --safe-left: env(safe-area-inset-left, 0px);
  --fixed-chrome: calc(var(--topbar-height) + var(--safe-top));
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 20px;
  --radius-pill: 9999px;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --surface-overlay: rgba(6, 8, 14, 0.56);
  --surface-thumb: #fdfefe;
  --surface-icon-dark: #0d1117;
  --focus-on-paper: #0869da;
  --preview-gh-bg: #0d1117;
  --preview-gh-bar: #010409;
  --preview-gh-border: #30363d;
  --preview-gh-ink: #e6edf3;
  --preview-gh-muted: #9198a1;
  --preview-gh-accent: #f78166;
  --preview-gh-link: #4499ed;
  --preview-li-bg: #fdfefe;
  --preview-li-border: #d4d1cb;
  --preview-li-ink: #191919;
  --preview-li-muted: #5e6670;
  --preview-li-accent: #0a66c2;
  --preview-x-bg: #0a0c10;
  --preview-x-border: #2f3a44;
  --preview-x-ink: #e7e9ea;
  --preview-x-muted: #8b949e;
  --preview-x-accent: #1d9bf0;
}
.light-theme {
  --surface-canvas: #f8f9fc;
  --surface-raised: #e8ecf1;
  --surface-sidebar: #fdfefe;
  --surface-topbar: rgba(248, 249, 252, 0.94);
  --surface-banner: #e9f1fb;
  --surface-control: rgba(253, 254, 254, 0.88);
  --ink-primary: #1a1a2e;
  --ink-secondary: #4a4a68;
  --ink-muted: #565d75;
  --ink-on-accent: #fdfefe;
  --ink-on-banner: #0f1c2e;
  --border-subtle: #d1d5db;
  --border-strong: #9fb2c9;
  --accent: #0869da;
  --accent-hover: #0657b8;
  --accent-rgb: 8, 105, 218;
  --accent-ink: #0958b8;
  --accent-preview: #0869da;
  --accent-soft: rgba(8, 105, 218, 0.12);
  --surface-accent-tint: #e1eefc;
  --accent-border: rgba(8, 105, 218, 0.42);
  --chart-bar: #6b778d;
  --surface-panel: #eff3f8;
  --surface-selected: #dfeeff;
  --surface-chip: #fdfefe;
  --border-panel: #c2d0de;
  --ink-panel-muted: #4a4a68;
  --status-ok: #186342;
  --status-ok-bg: rgba(24, 99, 66, 0.12);
  --status-live: #166534;
  --shadow-control: 0 2px 8px rgba(15, 23, 42, 0.08);
  --shadow-panel: 0 6px 20px rgba(15, 23, 42, 0.07);
  --shadow-modal: 0 18px 48px rgba(15, 23, 42, 0.18);
  --shadow-sheet: 0 8px 24px rgba(15, 23, 42, 0.12);
  --scrollbar-bg-color: #e8ecf1;
  --scrollbar-thump-color: #b0b8c9;
  --scrollbar-track-color: #e8ecf1;
  --diagram-face-top: #fdfefe;
  --diagram-face-middle: #e3f3ff;
  --diagram-face-bottom: #b4d9fa;
  --diagram-depth-top: #8cbdeb;
  --diagram-depth-bottom: #4b80b9;
  --diagram-label: #12365b;
  --diagram-accent: #0869da;
  --diagram-shadow: rgba(32, 86, 150, 0.2);
  --diagram-rail: #4689cf;
  --diagram-rail-shadow: #b7d1ed;
}
.dark-theme {
  --surface-canvas: #0a0a0f;
  --surface-raised: #12121a;
  --surface-sidebar: #08080d;
  --surface-topbar: rgba(10, 10, 15, 0.92);
  --surface-banner: #12121a;
  --surface-control: rgba(18, 18, 26, 0.88);
  --ink-primary: #e8e8f0;
  --ink-secondary: #a4acc4;
  --ink-muted: #9ca3af;
  --ink-on-accent: #091321;
  --ink-on-banner: #e8e8f0;
  --border-subtle: #1e2235;
  --border-strong: #323a56;
  --accent: #4b9cff;
  --accent-hover: #63acff;
  --accent-rgb: 75, 156, 255;
  --accent-ink: #78b8ff;
  --accent-preview: #60a5fa;
  --accent-soft: rgba(75, 156, 255, 0.14);
  --surface-accent-tint: #152136;
  --accent-border: rgba(75, 156, 255, 0.42);
  --chart-bar: #6b7699;
  --surface-panel: #131926;
  --surface-selected: #1b2840;
  --surface-chip: #0f1522;
  --border-panel: #2b384e;
  --ink-panel-muted: #abb8cd;
  --status-ok: #83e1b1;
  --status-ok-bg: rgba(47, 176, 117, 0.14);
  --status-live: #4ade80;
  --shadow-control: 0 4px 14px rgba(0, 0, 0, 0.28);
  --shadow-panel: 0 10px 28px rgba(0, 0, 0, 0.32);
  --shadow-modal: 0 20px 64px rgba(0, 0, 0, 0.48);
  --shadow-sheet: 0 10px 28px rgba(0, 0, 0, 0.35);
  --scrollbar-bg-color: #12121a;
  --scrollbar-thump-color: #2a2d42;
  --scrollbar-track-color: #12121a;
  --diagram-face-top: #315d89;
  --diagram-face-middle: #163653;
  --diagram-face-bottom: #0b192d;
  --diagram-depth-top: #173f6b;
  --diagram-depth-bottom: #061024;
  --diagram-label: #f0f8ff;
  --diagram-accent: #8cdaff;
  --diagram-shadow: rgba(0, 5, 18, 0.55);
  --diagram-rail: #30689b;
  --diagram-rail-shadow: #081b30;
}
html {
  scroll-behavior: auto;
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
  scrollbar-color: var(--scrollbar-thump-color) var(--scrollbar-track-color);
  caret-color: var(--accent);
}
* { margin: 0; padding: 0; box-sizing: border-box; list-style: none; text-decoration: none; font-family: var(--font-sans); }
html, body { max-width: 100%; overflow-x: clip; }
body {
  background-color: var(--surface-canvas);
  color: var(--ink-secondary);
  font-size: 1rem;
  transition: background-color 0.3s ease, color 0.3s ease;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  padding: var(--safe-top) var(--safe-right) var(--safe-bottom) var(--safe-left);
}
body.nav-open { overflow: hidden; touch-action: none; }
@media screen and (max-width: 480px) { body { font-size: 0.95rem; } }
body::-webkit-scrollbar { width: 8px; background-color: var(--scrollbar-bg-color); }
body::-webkit-scrollbar-thumb { border-radius: 8px; background-color: var(--scrollbar-thump-color); &:hover { background-color: var(--accent); } }
body::-webkit-scrollbar-track { border-radius: 8px; background-color: var(--scrollbar-track-color); }
a { font-family: inherit; color: inherit; font-size: inherit; transition: color 0.2s var(--ease-out); }
img, video, canvas, svg { max-width: 100%; }
h1, h2 { overflow-wrap: break-word; min-width: 0; text-wrap: balance; }
h1 { font-size: clamp(2.25rem, 4.4vw, 3.75rem); color: var(--ink-primary); font-weight: 700; letter-spacing: -0.025em; line-height: 1.12; span { font-size: inherit; } }
h2 { font-size: clamp(2rem, 3.2vw, 2.75rem); color: var(--ink-primary); font-weight: 700; letter-spacing: -0.02em; line-height: 1.18; }
.visually-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
p { line-height: 1.65; text-wrap: pretty; }
.reveal { opacity: 1; transform: none; }
html.js .reveal { opacity: 0; transform: translateY(16px); transition: opacity 0.45s var(--ease-out), transform 0.45s var(--ease-out); }
html.js .reveal.visible { opacity: 1; transform: translateY(0); }
html.js .reveal:focus-within { opacity: 1; transform: none; transition: none; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation: none !important; }
  .data-pulse { display: none; }
  html.js .reveal { opacity: 1; transform: none; transition: none; }
}
.skip-link {
  position: fixed; top: calc(0.75rem + var(--safe-top)); left: 1rem; z-index: 30;
  transform: translateY(calc(-100% - 2rem - var(--safe-top)));
  padding: 0.75rem 1rem; border-radius: var(--radius-sm);
  background: var(--surface-sidebar); color: var(--ink-primary); border: 1px solid var(--border-strong);
}
.skip-link:focus { transform: none; }
.theme-toggle-btn {
  position: fixed; right: calc(5rem + var(--safe-right)); top: calc(1rem + var(--safe-top));
  width: 44px; height: 44px; min-width: 44px; min-height: 44px; border-radius: var(--radius-pill);
  border: 1px solid var(--border-subtle); background-color: var(--surface-control);
  color: var(--ink-primary); cursor: pointer; z-index: 25;
  display: flex; align-items: center; justify-content: center;
  transition: border-color 0.2s var(--ease-out), color 0.2s var(--ease-out), background-color 0.2s var(--ease-out), opacity 0.2s ease, translate 0.2s ease;
  box-shadow: var(--shadow-control);
  -webkit-tap-highlight-color: transparent;
  svg { width: 20px; height: 20px; }
}
.site-topbar .theme-toggle-btn {
  position: static;
  box-shadow: none;
  background-color: var(--surface-raised);
}
.theme-toggle-btn:hover { border-color: var(--accent-border); color: var(--accent-ink); background-color: var(--surface-raised); }
.theme-toggle-btn:active { transform: scale(0.96); }
@media screen and (max-width: 480px) {
  .theme-toggle-btn { right: calc(4.5rem + var(--safe-right)); top: calc(0.75rem + var(--safe-top)); }
}
.nav-overlay {
  position: fixed; inset: 0; width: 100%; height: 100%; border: 0;
  background-color: var(--surface-overlay); z-index: 19; animation: fadeIn 0.2s ease;
}
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
.ham-burger-menu {
  position: fixed; right: calc(1.25rem + var(--safe-right)); top: calc(0.75rem + var(--safe-top));
  display: block; z-index: 25; -webkit-tap-highlight-color: transparent;
  transition: opacity 0.2s ease, translate 0.2s ease;
  button {
    width: 44px; height: 44px; min-width: 44px; min-height: 44px;
    display: inline-flex; align-items: center; justify-content: center;
    border: 1px solid transparent; border-radius: var(--radius-pill);
    background: transparent; color: var(--accent); cursor: pointer;
    transition: background-color 0.2s var(--ease-out), border-color 0.2s var(--ease-out), color 0.2s var(--ease-out);
    &:hover { background-color: var(--accent-soft); border-color: var(--accent-border); }
    &:active { transform: scale(0.96); }
  }
  svg { display: block; width: 24px; height: 24px; }
}
.nav-toggle { transform: translateX(0) !important; z-index: 20; }
.site-controls.is-hidden:not(:has(:focus-visible)) .theme-toggle-btn,
.site-controls.is-hidden:not(:has(:focus-visible)) .ham-burger-menu {
  opacity: 0; pointer-events: none; translate: 0 calc(-100% - 2rem - var(--safe-top));
}
@media (prefers-reduced-motion: reduce) {
  .site-controls .theme-toggle-btn, .site-controls .ham-burger-menu { transition: none; }
  .theme-toggle-btn:active, .ham-burger-menu button:active { transform: none; }
}
:focus-visible, button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
main :focus-visible { scroll-margin-block-start: calc(var(--fixed-chrome) + 0.5rem); }
::selection { background-color: rgba(var(--accent-rgb), 0.28); color: var(--ink-primary); }
`,_0=document.getElementById(`root`);if(!_0)throw Error(`Portfolio root element is missing`);document.documentElement.classList.add(`js`),ft.createRoot(_0).render(J.jsxs(B.StrictMode,{children:[J.jsx(g0,{}),J.jsx(s,{basename:`/mallireddy09/`,children:J.jsx(function(){let[e,n]=B.useState(`dark-theme`);B.useEffect(()=>{document.documentElement.classList.remove(`dark-theme`,`light-theme`),document.documentElement.classList.add(e)},[e]);let r=()=>n(e=>e===`light-theme`?`dark-theme`:`light-theme`);return J.jsx(ds,{children:J.jsxs(t,{children:[J.jsx(a,{path:Y.resume,element:J.jsx(d0,{theme:e,toggleTheme:r,resumeOnly:!0,children:J.jsx(c0,{})})}),J.jsx(a,{path:`/*`,element:J.jsx(d0,{theme:e,toggleTheme:r,children:J.jsx(a1,{})})})]})})},{})})]}));export{hs as n,ms as r,m1 as t};