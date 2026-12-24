var Kb=Object.defineProperty;var Nt=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(i){throw n=[i],i}};var Zb=(t,e)=>{for(var n in e)Kb(t,n,{get:e[n],enumerable:!0})};function AC(t,e){let n=new Uint8Array(t*e);function i(s,a,o){s=Math.round(s),a=Math.round(a),s>=0&&s<t&&a>=0&&a<e&&(n[a*t+s]=o)}function r(s,a,o,l,c,u=1){let d=Math.max(1,Math.ceil(Math.hypot(o-s,l-a)));for(let h=0;h<=d;h++){let p=s+(o-s)*h/d,m=a+(l-a)*h/d;for(let y=0;y<u;y++)for(let f=0;f<u;f++)i(p+y,m+f,c)}}return{width:t,height:e,pixels:n,dot:i,line:r}}function _l(){let t=AC(112,32),e=0;for(let n of CC){for(let[i,r]of n.entries())for(let[s,a]of[...r].entries())if(a!=="0")for(let o=0;o<3;o++)for(let l=0;l<3;l++){let c=e+s*3+l+Math.floor((26-i*3-o)/6);t.dot(c,i*3+o,2),i===8&&t.dot(c-1,29+o,o===1?0:1)}e+=(n[0].length+1)*3}return t}var CC,Cd=Nt(()=>{CC=[["11111100","11111110","11000111","11000111","11000111","11000111","11000111","11111110","11111100"],["11111110","11111111","11000111","11000111","11111110","11111100","11001110","11000111","11000111"],["111000111","111101111","111111111","110111011","110010011","110000011","110000011","110000011","110000011"],["01111111","11111111","11100000","11111110","01111111","00000111","00000111","11111111","11111110"]]});function iy(t,e){return e.map(n=>{let[i,r,s]=t[n];return{frame:Math.floor(i/1470),drum:Math.min(8,Math.floor((r-36)/6)),strength:s/127}})}function ry(t,e,n,i){if(!t.length||e<t[0].frame)return;let r=n?t.filter(p=>!(n&1<<p.drum)):t,s=r.findLastIndex(p=>p.frame<=e);if(s<0)return;let a=r[s],o=e-a.frame,l=r.length>1?s/(r.length-1):1,c=a.strength*Math.exp(-o/1.65),d=(i?4+1.85*l:5+2.25*l)*(1-.055*(1-c)*(1-l)),h=[];for(let p=s;p>=0;p--){let{frame:m,drum:y,strength:f}=r[p],g=e-m;if(g>9)break;let v=(r[p+1]?.frame??m+6)-m,x=(.04+.064*f+.046*l)*Math.min(1,.35+v/6),_=(g+1)*(p===r.length-1?.205:.285),S=p%2?-1:1;if(y===0)h.push((M,C)=>Math.abs(.85-C-_)<x);else if(y===2||y===3)h.push((M,C)=>Math.abs(1+S*M+.3*C-_*1.75)<x);else if(y===4)h.push((M,C)=>Math.abs(Math.abs(M)+Math.abs(C)-_*1.24)<x);else{let M=y===1?0:.56*S;h.push((C,P)=>Math.abs(Math.hypot(C-M,P)-_)<x)}}return{scale:d,energy:c,rise:s===0&&o===0?.62:1,crest(p,m){for(let y of h)if(y(p,m))return!0;return!1}}}var Rd=Nt(()=>{});function Pd(t){return t?{width:1080,height:1920,rows:[45,898,100,382,162,140],faders:[60,162,618,152]}:{width:1920,height:1080,rows:[816,52,110,1196,172,146],faders:[52,116,690,252]}}function sy(t,e,n){let{mix:i}=e,r=document.createElement("div");r.id="surface",t.append(r);function s(p,m){let y=document.createElement(p);return y.className=m,r.append(y),y}function a(){e.edit(),n()}let o=Array.from({length:9},(p,m)=>{let y=s("button","track");return y.setAttribute("aria-pressed","false"),y.addEventListener("click",()=>{i.mask^=1<<m,y.setAttribute("aria-pressed",String(!!(i.mask&1<<m))),y.title=i.mask&1<<m?"Unmute":"Mute",a()}),y}),l=i.manual.map((p,m)=>{let y=s("input","fader");y.type="range",y.min="-100",y.max="100",y.setAttribute("aria-orientation","vertical"),y.title="Drag to adjust. Double-click or press A to automate.";let f=s("button","restore");f.hidden=!0,f.title="Resume automation";function g(v){i.manual[m]=v,f.hidden=v===null,f.hidden&&u&&(y.value=Math.round(u[1][m])),a()}return y.addEventListener("input",()=>g(y.valueAsNumber)),y.addEventListener("dblclick",()=>g(null)),y.addEventListener("keydown",v=>{v.key.toLowerCase()==="a"&&(v.preventDefault(),g(null)),v.stopPropagation()}),f.addEventListener("click",()=>{g(null),y.focus({preventScroll:!0})}),{slider:y,reset:f}});function c(p){o.forEach((m,y)=>{m.setAttribute("aria-label","Mute "+p.sounds[y][0]),m.title=i.mask&1<<y?"Unmute":"Mute"}),l.forEach(({slider:m,reset:y},f)=>{let g=p.macros[f];m.setAttribute("aria-label",g),y.setAttribute("aria-label","Resume "+g+" automation")})}let u;function d(p){p!==u&&(u=p,l.forEach(({slider:m},y)=>{i.manual[y]===null&&(m.value=Math.round(p[1][y]))}))}function h(p,m,y,f,g){let v=Pd(p),[x,_,S,M,C,P]=v.rows,[R,L,X,V]=v.faders;Object.assign(r.style,{left:m+"px",top:y+"px",width:f+"px",height:g+"px"});function ie(B,q,ne,he,Y){Object.assign(B.style,{left:q*100/v.width+"%",top:ne*100/v.height+"%",width:he*100/v.width+"%",height:Y*100/v.height+"%"})}o.forEach((B,q)=>ie(B,x-12,_+q*S-15,M+3*C+P-x+24,S)),l.forEach(({slider:B,reset:q},ne)=>{ie(B,R+ne*L,X,L,V),ie(q,R+ne*L,X+V,L,p?98:90)})}return{name:c,place:h,values:d}}var Ld=Nt(()=>{});function RC(t,e,n,i){let[r,s,a,o]=e;if(a<0)return t[r];let l=t[r]+(i[a]??n[a])*o/200;return Math.max(s,Math.min(s+1,l))}function ay(t,e,n){let i=t.routes.map(r=>Math.round(100*(RC(t.patch,r,e,n.manual)-r[1])));return[e.map((r,s)=>n.manual[s]??Math.round(r)),i]}var oy=Nt(()=>{});function Ml(t,e,n,i){let r=e+(ly/1920-.5)*i;t.style.setProperty("--title-y",r+"px"),t.style.setProperty("--title-rail",n*.43+"px")}function cy(t){let e=!t,n=Pd(t),i=()=>{let ae=document.createElement("canvas");return ae.width=n.width,ae.height=n.height,ae.getContext("2d",{alpha:!1})},r=i(),s=[i(),i()],a,o,l,c=0,u=["#040605",vi[0],"#fff9e6"],d=ae=>String(ae).padStart(2,"0");function h(ae,re,Z,H,te=1){a.fillStyle=u[te],a.fillRect(ae,re,Z,H)}function p(ae,re,Z,H=2,te=2,de="left"){let Q=(ae.length*6-1)*H;de==="right"&&(re-=Q),de==="center"&&(re-=Math.floor(Q/2)),a.fillStyle=u[te];for(let w of ae){for(let[T,z]of LC.get(w)??[])a.fillRect(re+T*H,Z+z*H,H,H);re+=H*6}}function m(ae,re,Z,H){for(let te=0;te<Z;te+=8)h(ae+te,re+3,4,2);H>0&&h(ae,re,Math.round(H*Z/100),8)}function y(ae,re,Z){let[H,te,de,Q]=n.faders;for(let w=0;w<6;w++){let T=H+w*te+te/2,z=e?84:94,F=T-z/2,b=de+Q/2,A=re[w],k=Math.round((Q/2-3)*A/100);h(F,de,z,2),h(F,de+Q-2,z,2),h(F,de,2,Q),h(F+z-2,de,2,Q),k&&h(F+5,b-Math.max(k,0),z-10,Math.abs(k)),h(F-5,b-1,z+10,3,2);let I=de+Q+(e?20:12),E=(A>0?"+":"")+A,N=ae[w];if(Z[w]!==null)h(F+2,b-k-3,z-4,6,2),p(E,T,Math.round(b+(A<0?-1:1)*Q/4)-10,3,2,"center"),h(T-42,I-4,84,29,2),p("AUTO",T,I,3,0,"center");else if(p("M"+(w+1),T-49,I,3,1),E.length===4)for(let j=0;j<4;j++)p(E[j],T-11+j*16,I,3);else p(E,T+50,I,3,2,"right");let $=e&&N.length===7?15:18,D=T-Math.floor(($*(N.length-1)+15)/2);for(let j=0;j<N.length;j++)p(N[j],D+j*$,I+(e?36:31),3,2)}}let[f,g,v,x,_,S,M]=e?[52,44,700,586,11,11,25]:[64,82,954,524,15,9,21],C=e?22:19,P=g+C*7+(e?24:18);function R(ae,re){let Z=ae.name.toUpperCase(),H=Math.min(C,Math.floor((t?740:v)/(6*Z.length-1))),te=t?Math.round(ly-3.5*H):g+7*(C-H),de=t?a.canvas.width/2:f+3,Q=t?"center":"left";p(Z,de,te,H,1,Q),p("KIT "+d(re+1)+" / 56",de,t?te+7*H+18:P,e?4:3,2,Q)}let[L,X,V,ie,B,q]=n.rows;function ne(ae,re){let[Z,H]=ay(ae,re[1],ae.mix);a=r,h(0,0,r.canvas.width,r.canvas.height,0),y(ae.macros,Z,ae.mix.manual);for(let[te,de]of ae.sounds.entries()){let Q=X+V*te,w=ie-L-56-24,T=(de[0].length*6-1)*4>w?3:4;p(de[0],L+56,Q+(T===3?4:0),T),p("M"+(de[5]+1),L+56,Q+(e?50:40),3,1);for(let z=0;z<4;z++){let F=ie+B*z,b=H[4*te+z],A=de[z+1];if(t&&A.length===8)for(let[I,E]of[...A].entries())p(E,F+I*16,Q+1,3,1);else p(A,F,Q+1,3,1);let k=Q+(e?49:39);p(b+"%",F,k,3),m(F+78,k+7,q-78,b)}}}function he(ae,re,Z){let H=o.length===128?0:Z*128,te=f,de=x,Q=ae.looping?void 0:ry(ae.fill,Z,ae.mix.mask,e),w=Q?.rise??0,T=M+Math.round((Math.floor((x-g)/S)-M)*w),z=g+Math.round((x-g)*.55),F=!ae.looping&&Z>=ae.frames-2;if(!Q&&!F&&R(ae,re),F&&Z===ae.frames-2)for(let A=0;A<64;A++)h(te+A*_,z,_-2,S-2,2);else if(!F){let A=Q?.energy??0,k=e?.63:.72,I=E=>{let N=k+(1-k)*Math.min(1,E/215+.33*A);return Math.round((T-1)*((1-w)*E/255+w*N))};for(let E=0;E<64;E++){let N=te+E*_,$=I(o[H+E]),D=I(o[H+64+E]),j=_-(w?2:e?3:4),K=S-(w?2:e?3:2);for(let oe=0;oe<$;oe++){let fe=de-(oe+1)*S,be=Q?.crest((E-31.5)/32,(fe+K/2-z)/(x-g)*1.65);h(N,fe,j,K,be?2:1)}D&&h(N,de-(D+1)*S,j,K,2)}if(Q){let E=Q.scale,N=te+Math.round((v-Pn.width*E)/2),$=z-Math.round(Pn.height*E/2),D=j=>Math.round(j*E);for(let j=0;j<Pn.pixels.length;j++){if(!Pn.pixels[j])continue;let K=j%Pn.width,oe=Math.floor(j/Pn.width);h(N+D(K),$+D(oe),D(K+1)-D(K),D(oe+1)-D(oe),0)}}}let b=[[0,"31 Hz"],[14,"125"],[28,"500"],[42,"2k"],[53,"6k"],[63,"16k"]];for(let[A,k]of b){let I=te+A*_;p(k,I+(A===0?0:A===63?_-3:Math.floor(_/2)),de+9,3,2,A===0?"left":A===63?"right":"center")}}let Y,ee;function ce(ae,re,Z,H,te,de){if(de){a=s[c^=1],a.fillStyle="#000",a.fillRect(0,0,n.width,n.height),u[1]=vi[re%vi.length];let I=e?10:8,E=(n.width-Pn.width*I)/2,N=e?158:530;for(let[$,D]of Pn.pixels.entries())D&&h(E+$%Pn.width*I,N+Math.floor($/Pn.width)*I,I,I);return a.canvas}u[1]=vi[re%vi.length],o=H;let Q=Z*1470,w=Q+735;(te!==l||Y!==ae||ee!==ae.mix.revision)&&(l=te,Y=ae,ee=ae.mix.revision,ne(ae,te)),a=s[c^=1],a.drawImage(r.canvas,0,0);let T=Math.min(63,Math.floor(w*64/ae.samples)),z=Math.floor(T/16),F=Array(9).fill(null);for(let I of ae.hits)I[0]<Q+1470&&(F[I[1]]=I);he(ae,re,Z);let[b,A,k]=e?[52,650,11]:[64,584,15];for(let I=0;I<64;I++){let E=b+I*k+Math.floor(I/16)*0;I===T?h(E,A-6,k-3,18,2):h(E,A+(I%4?2:0),k-4,I%4?4:8,I<T?1:2)}for(let I=0;I<9;I++){let E=X+I*V;if(ae.mix.mask&1<<I){a.globalAlpha=.74,h(L-3,E-4,ie+B*3+q-L+6,V-12,0),a.globalAlpha=1,h(L,E,38,30,2),p("M",L+12,E+5,3,0),h(L+52,E+35,ie-L-55,40,0),p("MUTED",L+56,E+(e?50:40),3,2);continue}let N=F[I],$=N?Math.max(0,1-Math.max(0,w-N[0])/10200):0,D=N?Math.ceil($*(N[2]/127)**.5*64):0;D>0?h(L+1,E+64-D,38,D,$>.7?2:1):h(L+1,E+62,38,2),$>.24&&h(L+1,E,38,30,1),p(d(I+1),L+4,E+5,3,$>.24?0:1);let j=e?15:12;for(let K=0;K<16;K++){let oe=16*z+K,fe=ae.grid[I][oe],be=fe?5+Math.round(fe*15/127):3,Ee=L+106+j*K,_e=E+(e?70:60);h(Ee,_e-be,j-4,be,fe?2:1),T===oe&&h(Ee-1,_e+4,j-2,4,2)}}return a.canvas}return ce}var Pn,PC,LC,vi,ly,Id=Nt(()=>{Cd();Rd();Ld();oy();Pn=_l(),PC={\u00C9:"02041f101e10101f",A:"0e11111f111111",B:"1e11111e11111e",C:"0f10101010100f",D:"1e11111111111e",E:"1f10101e10101f",F:"1f10101e101010",G:"0f10101311110f",H:"1111111f111111",I:"0e04040404040e",J:"0702020212120c",K:"11121418141211",L:"1010101010101f",M:"111b1515111111",N:"11191915131311",O:"0e11111111110e",P:"1e11111e101010",Q:"0e11111115120d",R:"1e11111e141211",S:"0f10100e01011e",T:"1f040404040404",U:"1111111111110e",V:"111111110a0a04",W:"1111111515150a",X:"11110a040a1111",Y:"11110a04040404",Z:"1f01020408101f",a:"00000e010f110f",b:"10101e1111111e",c:"00000f1010100f",d:"01010f1111110f",e:"00000e111f100e",f:"0608081e080808",g:"00000f11110f010e",h:"10101e11111111",i:"04000c0404040e",j:"020006020202120c",k:"101011121c1211",l:"0c04040404040e",m:"00001a15151515",n:"00001e11111111",o:"00000e1111110e",p:"00001e11111e1010",q:"00000f11110f0101",r:"00001619101010",s:"00000f100e011e",t:"08081e08080906",u:"0000111111110f",v:"00001111110a04",w:"0000111115150a",x:"0000110a040a11",y:"00001111110f010e",z:"00001f0204081f",0:"0e11131519110e",1:"040c040404040e",2:"0e11010204081f",3:"1e01010e01011e",4:"02060a121f0202",5:"1f10101e01011e",6:"0e10101e11110e",7:"1f010204080808",8:"0e11110e11110e",9:"0e11110f01010e",".":"00000000000606","/":"01010204081010","\u2013":"0000001f000000","-":"0000000e000000","+":"0004041f040400",":":"00060600060600","%":"19190204081313","&":"0c12140815120d","!":"04040404040004",",":"0000000000060604",">":"00100804081000","<":"00010204020100","?":"0e110102040004"},LC=new Map(Object.entries(PC).map(([t,e])=>{let n=[];for(let[i,r]of e.match(/../g).entries()){let s=Number.parseInt(r,16);for(let a=0;a<5;a++)s&16>>a&&n.push([a,i])}return[t,n]})),vi=["#aeff32","#ff8555","#6ce4ef","#f99ce5","#ffd95c","#8abfff","#78edda","#fca1aa","#c19bff","#ffb134"],ly=82+133/2});function uy({notes:t,samples:e,bpm:n,moves:i,fill:r}){let s=e/64,a=Array.from({length:64},()=>new Array(4).fill(null)),o=Array.from({length:9},()=>new Array(64).fill(0));return{hits:t.map(([c,u,d])=>{let h=Math.min(8,Math.floor((u-36)/6)),p=Math.min(63,Math.round(c/s)),m=[0,1,2,2,3,3,3,3,3][h];if(a[p][m]&&(m=a[p].indexOf(null)),m<0)throw new Error("Too many notes on step "+p);let y="C- C# D- D# E- F- F# G- G# A- A# B-".split(" ")[u%12]+Math.floor(u/12),f=g=>Math.round(g).toString().padStart(3);return a[p][m]=[y,"S1","m"+f(Math.max(0,c/s-p)*100),"V"+f(d*100/127)],o[h][p]=d,[c,h,d]}),grid:o,fill:iy(t,r),rows:a,notes:t,samples:e,bpm:n,moves:i,frames:Math.ceil(e/1470)}}function hy(){let t=document.createElement("canvas");t.width=800,t.height=480;let e=t.getContext("2d",{alpha:!1}),n=(u,d,h,p="#fff",m=17,y="left")=>{e.fillStyle=p,e.font="bold "+m+"px Menlo, monospace",e.textAlign=y,e.textBaseline="middle",e.fillText(h,u,d)};function i(u,d,h,p,m){e.fillStyle=m,e.fillRect(u,d,h,p)}let r=u=>String(u).padStart(2,"0"),s=["#00e8be","#fef749","#bb58f1","#57f1ff"],a=["#003933","#453b1b","#321f3a","#183744"],o,l,c;return({rows:u,samples:d,bpm:h},p,m)=>{let y=Math.min(63,Math.floor((p+.5)*1470*64/d)),f=Math.floor(m);if(u===o&&y===l&&f===c)return null;o=u,l=y,c=f,i(0,0,800,480,"#080808"),n(6,14,"Pattern 1"),n(194,14,"S1  DRMS","#fef749"),n(536,14,h+".0 BPM"),n(676,14,"\u25B6","#30cb3f"),n(701,14,"00:"+r(Math.floor(f/60)%60)+":"+r(f%60)),i(0,27,800,1,"#575757");for(let g=0;g<15;g++){let v=28+g*26,x=(y+g+57)%64;x%4===0&&i(0,v,800,26,"#161616"),g===7&&(i(0,v,800,26,"black"),i(28,v,185,26,"#30cb3f"),i(71,v+2,140,22,"black"));for(let _ of[13,786])n(_,v+13,r(x+1),g===7?"white":"#979797",17,"center");u[x].forEach((_,S)=>{let M=27+S*186;i(M,v,2,26,"black"),(_??["---","--","m---","V---"]).forEach((P,R)=>n(M+[8,52,86,140][R],v+13,P,g===7&&!S&&!R?"white":(_?s:a)[R],R===3?17:18))})}return["Pattern","Length","Step jump","Fill","Preview","Undo","Redo","More"].forEach((g,v)=>{let x=[0,1,2,4,7].includes(v),_=v*100;i(_+1,424,98,56,x?"#282828":"#171717"),n(_+50,v<3?440:450,g,x?"white":"#717171",15,"center"),v<3&&n(_+50,462,["1","64","1"][v],"white",17,"center")}),t}}var Dd=Nt(()=>{Rd()});function sf(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function va(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function kx(){let t=va("canvas");return t.style.display="block",t}function af(...t){let e="THREE."+t.shift();ss?ss("log",e,...t):console.log(e,...t)}function ke(...t){let e="THREE."+t.shift();ss?ss("warn",e,...t):console.warn(e,...t)}function Ke(...t){let e="THREE."+t.shift();ss?ss("error",e,...t):console.error(e,...t)}function as(...t){let e=t.join(" ");e in vy||(vy[e]=!0,ke(...t))}function Ox(t,e,n){return new Promise(function(i,r){setTimeout(function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}},n)})}function vr(){let t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Ut[255&t]+Ut[t>>8&255]+Ut[t>>16&255]+Ut[t>>24&255]+"-"+Ut[255&e]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[63&n|128]+Ut[n>>8&255]+"-"+Ut[n>>16&255]+Ut[n>>24&255]+Ut[255&i]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]).toLowerCase()}function $e(t,e,n){return Math.max(e,Math.min(n,t))}function up(t,e){return(t%e+e)%e}function ha(t,e,n){return(1-n)*t+n*e}function ts(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Vt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(4294967295*t);case Uint16Array:return Math.round(65535*t);case Uint8Array:return Math.round(255*t);case Int32Array:return Math.round(2147483647*t);case Int16Array:return Math.round(32767*t);case Int8Array:return Math.round(127*t);default:throw new Error("Invalid component type.")}}function DC(){let t={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===rt&&(r.r=$n(r.r),r.g=$n(r.g),r.b=$n(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(r.r=is(r.r),r.g=is(r.g),r.b=is(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?ma:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return as("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return as("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[nr]:{primaries:e,whitePoint:i,transfer:ma,toXYZ:by,fromXYZ:_y,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:by,fromXYZ:_y,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),t}function $n(t){return t<.04045?.0773993808*t:Math.pow(.9478672986*t+.0521327014,2.4)}function is(t){return t<.0031308?12.92*t:1.055*Math.pow(t,.41666)-.055}function Fd(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?ec.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}function Od(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Ji.fromArray(t,s);let o=r.x*Math.abs(Ji.x)+r.y*Math.abs(Ji.y)+r.z*Math.abs(Ji.z),l=e.dot(Ji),c=n.dot(Ji),u=i.dot(Ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function Zd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+6*(e-t)*n:n<.5?e:n<2/3?t+6*(e-t)*(2/3-n):t}function WC(){let t=new ArrayBuffer(4),e=new Float32Array(t),n=new Uint32Array(t),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(8388608&c);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:n,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Bl(t,e,n,i,r,s,a,o,l,c){t.getVertexPosition(o,Nl),t.getVertexPosition(l,Ul),t.getVertexPosition(c,Fl);let u=(function(d,h,p,m,y,f,g,v){let x;if(x=h.side===1?m.intersectTriangle(g,f,y,!0,v):m.intersectTriangle(y,f,g,h.side===0,v),x===null)return null;Ol.copy(v),Ol.applyMatrix4(d.matrixWorld);let _=p.ray.origin.distanceTo(Ol);return _<p.near||_>p.far?null:{distance:_,point:Ol.clone(),object:d}})(t,e,n,i,Nl,Ul,Fl,Iy);if(u){let d=new W;Yn.getBarycoord(Iy,Nl,Ul,Fl,d),r&&(u.uv=Yn.getInterpolatedAttribute(r,o,l,c,d,new Me)),s&&(u.uv1=Yn.getInterpolatedAttribute(s,o,l,c,d,new Me)),a&&(u.normal=Yn.getInterpolatedAttribute(a,o,l,c,d,new W),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new W,materialIndex:0};Yn.getNormal(Nl,Ul,Fl,h.normal),u.face=h,u.barycoord=d}return u}function yr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function zt(t){let e={};for(let n=0;n<t.length;n++){let i=yr(t[n]);for(let r in i)e[r]=i[r]}return e}function of(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}function Oy(t,e,n,i,r,s,a){let o=dp.distanceSqToPoint(t);if(o<n){let l=new W;dp.closestPointToPoint(t,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function lf(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,p*=u,r(a,o,h,p)},calc:function(s){let a=s*s;return t+e*s+n*a+i*(a*s)}}}function By(t,e,n,i,r){let s=.5*(i-e),a=.5*(r-n),o=t*t;return(2*n-2*i+s+a)*(t*o)+(-3*n+3*i-2*s-a)*o+s*t+n}function da(t,e,n,i){return(function(r,s){let a=1-r;return a*a*s})(t,e)+(function(r,s){return 2*(1-r)*r*s})(t,n)+(function(r,s){return r*r*s})(t,i)}function pa(t,e,n,i,r){return(function(s,a){let o=1-s;return o*o*o*a})(t,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(t,n)+(function(s,a){return 3*(1-s)*s*s*a})(t,i)+(function(s,a){return s*s*s*a})(t,r)}function JC(t,e,n=2){let i=e&&e.length,r=i?e[0]*n:t.length,s=zy(t,0,r,n,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=(function(u,d,h,p){let m=[];for(let y=0,f=d.length;y<f;y++){let g=zy(u,d[y]*p,y<f-1?d[y+1]*p:u.length,p,!1);g===g.next&&(g.steiner=!0),m.push(aR(g))}m.sort(iR);for(let y=0;y<m.length;y++)h=rR(m[y],h);return h})(t,e,s,n)),t.length>80*n){o=t[0],l=t[1];let u=o,d=l;for(let h=n;h<r;h+=n){let p=t[h],m=t[h+1];p<o&&(o=p),m<l&&(l=m),p>u&&(u=p),m>d&&(d=m)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return La(s,a,n,o,l,c,0),a}function zy(t,e,n,i,r){let s;if(r===(function(a,o,l,c){let u=0;for(let d=o,h=l-c;d<l;d+=c)u+=(a[h]-a[d])*(a[d+1]+a[h+1]),h=d;return u})(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=Vy(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=Vy(a/i|0,t[a],t[a+1],s);return s&&hs(s,s.next)&&(Da(s),s=s.next),s}function cr(t,e){if(!t)return t;e||(e=t);let n,i=t;do if(n=!1,i.steiner||!hs(i,i.next)&&mt(i.prev,i,i.next)!==0)i=i.next;else{if(Da(i),i=e=i.prev,i===i.next)break;n=!0}while(n||i!==e);return e}function La(t,e,n,i,r,s,a){if(!t)return;!a&&s&&(function(l,c,u,d){let h=l;do h.z===0&&(h.z=pp(h.x,h.y,c,u,d)),h.prevZ=h.prev,h.nextZ=h.next,h=h.next;while(h!==l);h.prevZ.nextZ=null,h.prevZ=null,(function(p){let m,y=1;do{let f,g=p;p=null;let v=null;for(m=0;g;){m++;let x=g,_=0;for(let M=0;M<y&&(_++,x=x.nextZ,x);M++);let S=y;for(;_>0||S>0&&x;)_!==0&&(S===0||!x||g.z<=x.z)?(f=g,g=g.nextZ,_--):(f=x,x=x.nextZ,S--),v?v.nextZ=f:p=f,f.prevZ=v,v=f;g=x}v.nextZ=null,y*=2}while(m>1)})(h)})(t,i,r,s);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(s?eR(t,i,r,s):QC(t))e.push(l.i,t.i,c.i),Da(t),t=c.next,o=c.next;else if((t=c)===o){a?a===1?La(t=tR(cr(t),e),e,n,i,r,s,2):a===2&&nR(t,e,n,i,r,s):La(cr(t),e,n,i,r,s,1);break}}}function QC(t){let e=t.prev,n=t,i=t.next;if(mt(e,n,i)>=0)return!1;let r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,u=Math.min(r,s,a),d=Math.min(o,l,c),h=Math.max(r,s,a),p=Math.max(o,l,c),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=p&&ua(r,o,s,l,a,c,m.x,m.y)&&mt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function eR(t,e,n,i){let r=t.prev,s=t,a=t.next;if(mt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,d=s.y,h=a.y,p=Math.min(o,l,c),m=Math.min(u,d,h),y=Math.max(o,l,c),f=Math.max(u,d,h),g=pp(p,m,e,n,i),v=pp(y,f,e,n,i),x=t.prevZ,_=t.nextZ;for(;x&&x.z>=g&&_&&_.z<=v;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=f&&x!==r&&x!==a&&ua(o,u,l,d,c,h,x.x,x.y)&&mt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=p&&_.x<=y&&_.y>=m&&_.y<=f&&_!==r&&_!==a&&ua(o,u,l,d,c,h,_.x,_.y)&&mt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=g;){if(x.x>=p&&x.x<=y&&x.y>=m&&x.y<=f&&x!==r&&x!==a&&ua(o,u,l,d,c,h,x.x,x.y)&&mt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=y&&_.y>=m&&_.y<=f&&_!==r&&_!==a&&ua(o,u,l,d,c,h,_.x,_.y)&&mt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function tR(t,e){let n=t;do{let i=n.prev,r=n.next.next;!hs(i,r)&&Gx(i,n,n.next,r)&&Ia(i,r)&&Ia(r,i)&&(e.push(i.i,n.i,r.i),Da(n),Da(n.next),n=t=r),n=n.next}while(n!==t);return cr(n)}function nR(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&oR(a,o)){let l=Hx(a,o);return a=cr(a,a.next),l=cr(l,l.next),La(a,e,n,i,r,s,0),void La(l,e,n,i,r,s,0)}o=o.next}a=a.next}while(a!==t)}function iR(t,e){let n=t.x-e.x;return n===0&&(n=t.y-e.y,n===0)&&(n=(t.next.y-t.y)/(t.next.x-t.x)-(e.next.y-e.y)/(e.next.x-e.x)),n}function rR(t,e){let n=(function(r,s){let a=s,o=r.x,l=r.y,c,u=-1/0;if(hs(r,a))return a;do{if(hs(r,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let y=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(y<=o&&y>u&&(u=y,c=a.x<a.next.x?a:a.next,y===o))return c}a=a.next}while(a!==s);if(!c)return null;let d=c,h=c.x,p=c.y,m=1/0;a=c;do{if(o>=a.x&&a.x>=h&&o!==a.x&&Vx(l<p?o:u,l,h,p,l<p?u:o,l,a.x,a.y)){let y=Math.abs(l-a.y)/(o-a.x);Ia(a,r)&&(y<m||y===m&&(a.x>c.x||a.x===c.x&&sR(c,a)))&&(c=a,m=y)}a=a.next}while(a!==d);return c})(t,e);if(!n)return e;let i=Hx(n,t);return cr(i,i.next),cr(n,n.next)}function sR(t,e){return mt(t.prev,t,e.prev)<0&&mt(e.next,t,t.next)<0}function pp(t,e,n,i,r){return(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function aR(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Vx(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function ua(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&Vx(t,e,n,i,r,s,a,o)}function oR(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!(function(n,i){let r=n;do{if(r.i!==n.i&&r.next.i!==n.i&&r.i!==i.i&&r.next.i!==i.i&&Gx(r,r.next,n,i))return!0;r=r.next}while(r!==n);return!1})(t,e)&&(Ia(t,e)&&Ia(e,t)&&(function(n,i){let r=n,s=!1,a=(n.x+i.x)/2,o=(n.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==n);return s})(t,e)&&(mt(t.prev,t,e.prev)||mt(t,e.prev,e))||hs(t,e)&&mt(t.prev,t,t.next)>0&&mt(e.prev,e,e.next)>0)}function mt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function hs(t,e){return t.x===e.x&&t.y===e.y}function Gx(t,e,n,i){let r=$l(mt(t,e,n)),s=$l(mt(t,e,i)),a=$l(mt(n,i,t)),o=$l(mt(n,i,e));return r!==s&&a!==o||!(r!==0||!Yl(t,n,e))||!(s!==0||!Yl(t,i,e))||!(a!==0||!Yl(n,t,i))||!(o!==0||!Yl(n,e,i))}function Yl(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function $l(t){return t>0?1:t<0?-1:0}function Ia(t,e){return mt(t.prev,t,t.next)<0?mt(t,e,t.next)>=0&&mt(t,t.prev,e)>=0:mt(t,e,t.prev)<0||mt(t,t.next,e)<0}function Hx(t,e){let n=fp(t.i,t.x,t.y),i=fp(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Vy(t,e,n,i){let r=fp(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Da(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function fp(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gy(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Hy(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}function Wy(t,e,n){let i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return n.has(i)!==!0&&n.has(r)!==!0&&(n.add(i),n.add(r),!0)}function Kl(t,e){return t&&t.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t):t}function cR(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function uf(t,e,n,i){let r=(function(s){switch(s){case ii:case _p:return{byteLength:1,components:1};case gs:case Mp:case mr:return{byteLength:2,components:1};case Jc:case Qc:return{byteLength:2,components:4};case fr:case Zc:case Sn:return{byteLength:4,components:1};case Sp:case wp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(n){case 1021:return t*e;case eu:case tu:return t*e/r.components*r.byteLength;case 1030:case 1031:return t*e*2/r.components*r.byteLength;case 1022:return t*e*3/r.components*r.byteLength;case wn:case 1033:return t*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}var jy,gp,Xy,vp,qy,Fn,ps,tn,kn,ti,Ua,dr,yp,xp,Yy,fs,$y,Ky,Zy,Jy,Qy,ex,tx,nx,ix,rx,sx,ax,ox,lx,cx,ux,hx,dx,px,Vc,Gc,Hc,Fa,Wc,jc,Xc,qc,fx,mx,gx,ni,vx,yx,xx,bx,_x,Mx,Sx,bp,ms,pr,Yc,$c,ka,rs,Ei,Jl,Un,wx,Oa,jt,Kc,Mn,ii,_p,Mp,gs,Zc,fr,Sn,mr,Jc,Qc,vs,Sp,wp,Tx,Ex,wn,Ba,za,eu,tu,Tp,Ep,Ap,nu,iu,ru,su,Cp,Rp,Pp,Lp,Ip,Dp,Np,Up,Fp,kp,Op,Bp,zp,Vp,Gp,Hp,Wp,jp,Xp,qp,Yp,$p,Kp,Zp,Jp,Qp,ef,tf,fa,Ql,Zl,ap,op,lp,Ax,Cx,Rx,gr,Kt,nr,ma,rt,tr,Px,Lx,Ix,nf,Dx,Nx,Ux,Fx,cp,rf,Kn,ga,vy,ss,Zn,Ut,yy,ns,os,Ii,Me,Qt,W,Nd,xy,Ge,Ud,by,_y,nt,Hr,ec,NC,ls,UC,kd,yt,ot,tc,on,ya,nc,ln,Hn,xn,wl,Wr,jr,Xr,yi,xi,Zi,ra,Tl,El,Ji,FC,sa,Bd,cn,Wn,zd,Al,bi,Vd,Cl,Gd,ir,Ue,qr,bn,kC,OC,_i,Rl,Yt,My,Sy,un,xa,BC,wy,Yr,jn,Pl,aa,zC,VC,Ty,Ey,Ay,Cy,GC,$r,Hd,Jt,_n,Xn,Wd,qn,Kr,Zr,Ry,jd,Xd,qd,Yd,$d,Kd,Yn,Bx,Mi,Ll,tt,Ft,HC,Ai,hn,NP,Mt,Il,jC,Ot,ba,_a,Ne,XC,sn,Jd,Jr,$t,oa,It,at,Py,Qi,Dl,Ly,Nl,Ul,Fl,Qd,kl,Iy,Ol,gt,Jn,zx,At,Ci,Si,Dy,Ny,kt,Qr,ic,Ma,rc,an,qC,cs,rr,UP,FP,kP,OP,BP,zP,VP,GP,HP,WP,jP,XP,qP,YP,$P,KP,ZP,JP,QP,e5,t5,n5,i5,r5,sr,s5,a5,Qn,es,Uy,zl,Fy,YC,la,ca,Sa,ep,$C,KC,Dn,er,ZC,Vl,ar,Ln,In,sc,hp,o5,l5,c5,u5,h5,d5,p5,f5,m5,g5,v5,y5,x5,b5,_5,M5,S5,w5,T5,E5,ac,ky,dp,Gl,Hl,wa,or,lr,Ta,oc,lc,ei,cc,Ri,uc,Wl,jl,tp,Xl,hc,en,us,dc,ql,np,ip,rp,pc,Ea,fc,Aa,mc,Ca,Ra,Pa,gc,vc,Pi,Li,mp,Nn,ur,lR,yc,ds,xc,Bt,bc,_c,Mc,Sc,wc,Tc,Ec,Ac,A5,Cc,Rc,hr,Pc,Lc,Ic,Zt,wi,Dc,Nc,Uc,Na,Ti,Fc,kc,Wx,Oc,C5,R5,P5,L5,I5,D5,Bc,N5,U5,F5,zc,k5,O5,B5,z5,V5,G5,H5,W5,j5,cf,uR,sp,hR,dR,pR,ct,X5,q5,Y5,$5,K5,Z5,J5,Q5,eL,tL,nL,iL,rL,sL,aL,oL,lL,cL,uL,hL,dL,pL,fL,mL,hf=Nt(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */jy=0,gp=1,Xy=2,vp=1,qy=2,Fn=3,ps=0,tn=1,kn=2,ti=0,Ua=1,dr=2,yp=3,xp=4,Yy=5,fs=100,$y=101,Ky=102,Zy=103,Jy=104,Qy=200,ex=201,tx=202,nx=203,ix=204,rx=205,sx=206,ax=207,ox=208,lx=209,cx=210,ux=211,hx=212,dx=213,px=214,Vc=0,Gc=1,Hc=2,Fa=3,Wc=4,jc=5,Xc=6,qc=7,fx=0,mx=1,gx=2,ni=0,vx=1,yx=2,xx=3,bx=4,_x=5,Mx=6,Sx=7,bp=300,ms=301,pr=302,Yc=303,$c=304,ka=306,rs=1e3,Ei=1001,Jl=1002,Un=1003,wx=1004,Oa=1005,jt=1006,Kc=1007,Mn=1008,ii=1009,_p=1010,Mp=1011,gs=1012,Zc=1013,fr=1014,Sn=1015,mr=1016,Jc=1017,Qc=1018,vs=1020,Sp=35902,wp=35899,Tx=1021,Ex=1022,wn=1023,Ba=1026,za=1027,eu=1028,tu=1029,Tp=1030,Ep=1031,Ap=1033,nu=33776,iu=33777,ru=33778,su=33779,Cp=35840,Rp=35841,Pp=35842,Lp=35843,Ip=36196,Dp=37492,Np=37496,Up=37808,Fp=37809,kp=37810,Op=37811,Bp=37812,zp=37813,Vp=37814,Gp=37815,Hp=37816,Wp=37817,jp=37818,Xp=37819,qp=37820,Yp=37821,$p=36492,Kp=36494,Zp=36495,Jp=36283,Qp=36284,ef=36285,tf=36286,fa=2300,Ql=2301,Zl=2302,ap=2400,op=2401,lp=2402,Ax=3201,Cx=0,Rx=1,gr="",Kt="srgb",nr="srgb-linear",ma="linear",rt="srgb",tr=7680,Px=512,Lx=513,Ix=514,nf=515,Dx=516,Nx=517,Ux=518,Fx=519,cp=35044,rf="300 es",Kn=2e3,ga=2001;vy={},ss=null;Zn=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yy=1234567,ns=Math.PI/180,os=180/Math.PI;Ii={DEG2RAD:ns,RAD2DEG:os,generateUUID:vr,clamp:$e,euclideanModulo:up,mapLinear:function(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)},inverseLerp:function(t,e,n){return t!==e?(n-t)/(e-t):0},lerp:ha,damp:function(t,e,n,i){return ha(t,e,1-Math.exp(-n*i))},pingpong:function(t,e=1){return e-Math.abs(up(t,2*e)-e)},smoothstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*(3-2*t)},smootherstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*t*(t*(6*t-15)+10)},randInt:function(t,e){return t+Math.floor(Math.random()*(e-t+1))},randFloat:function(t,e){return t+Math.random()*(e-t)},randFloatSpread:function(t){return t*(.5-Math.random())},seededRandom:function(t){t!==void 0&&(yy=t);let e=yy+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(t){return t*ns},radToDeg:function(t){return t*os},isPowerOfTwo:function(t){return!(t&t-1)&&t!==0},ceilPowerOfTwo:function(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))},floorPowerOfTwo:function(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))},setQuaternionFromProperEuler:function(t,e,n,i,r){let s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),c=s((e+i)/2),u=a((e+i)/2),d=s((e-i)/2),h=a((e-i)/2),p=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":t.set(o*u,l*d,l*h,o*c);break;case"YZY":t.set(l*h,o*u,l*d,o*c);break;case"ZXZ":t.set(l*d,l*h,o*u,o*c);break;case"XZX":t.set(o*u,l*m,l*p,o*c);break;case"YXY":t.set(l*p,o*u,l*m,o*c);break;case"ZYZ":t.set(l*m,l*p,o*u,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Vt,denormalize:ts},Me=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=$e(this.x,e.x,n.x),this.y=$e(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=$e(this.x,e,n),this.y=$e(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],h=s[a+0],p=s[a+1],m=s[a+2],y=s[a+3];if(o<=0)return e[n+0]=l,e[n+1]=c,e[n+2]=u,void(e[n+3]=d);if(o>=1)return e[n+0]=h,e[n+1]=p,e[n+2]=m,void(e[n+3]=y);if(d!==y||l!==h||c!==p||u!==m){let f=l*h+c*p+u*m+d*y;f<0&&(h=-h,p=-p,m=-m,y=-y,f=-f);let g=1-o;if(f<.9995){let v=Math.acos(f),x=Math.sin(v);g=Math.sin(g*v)/x,l=l*g+h*(o=Math.sin(o*v)/x),c=c*g+p*o,u=u*g+m*o,d=d*g+y*o}else{l=l*g+h*o,c=c*g+p*o,u=u*g+m*o,d=d*g+y*o;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],h=s[a+1],p=s[a+2],m=s[a+3];return e[n]=o*m+u*d+l*p-c*h,e[n+1]=l*m+u*h+c*d-o*p,e[n+2]=c*m+u*p+o*h-l*d,e[n+3]=u*m-o*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),h=l(i/2),p=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*p*m,this._y=c*p*d-h*u*m,this._z=c*u*m+h*p*d,this._w=c*u*d-h*p*m;break;case"YXZ":this._x=h*u*d+c*p*m,this._y=c*p*d-h*u*m,this._z=c*u*m-h*p*d,this._w=c*u*d+h*p*m;break;case"ZXY":this._x=h*u*d-c*p*m,this._y=c*p*d+h*u*m,this._z=c*u*m+h*p*d,this._w=c*u*d-h*p*m;break;case"ZYX":this._x=h*u*d-c*p*m,this._y=c*p*d+h*u*m,this._z=c*u*m-h*p*d,this._w=c*u*d+h*p*m;break;case"YZX":this._x=h*u*d+c*p*m,this._y=c*p*d+h*u*m,this._z=c*u*m-h*p*d,this._w=c*u*d-h*p*m;break;case"XZY":this._x=h*u*d-c*p*m,this._y=c*p*d-h*u*m,this._z=c*u*m+h*p*d,this._w=c*u*d+h*p*m;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],u=n[6],d=n[10],h=i+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n<=0)return this;if(n>=1)return this.copy(e);let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(xy.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(xy.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*n-s*r),d=2*(s*i-a*n);return this.x=n+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=$e(this.x,e.x,n.x),this.y=$e(this.y,e.y,n.y),this.z=$e(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=$e(this.x,e,n),this.y=$e(this.y,e,n),this.z=$e(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Nd.copy(this).projectOnVector(e),this.sub(Nd)}reflect(e){return this.sub(Nd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,4*n)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,3*n)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=2*Math.random()-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nd=new W,xy=new Qt,Ge=class t{constructor(e,n,i,r,s,a,o,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],p=i[5],m=i[8],y=r[0],f=r[3],g=r[6],v=r[1],x=r[4],_=r[7],S=r[2],M=r[5],C=r[8];return s[0]=a*y+o*v+l*S,s[3]=a*f+o*x+l*M,s[6]=a*g+o*_+l*C,s[1]=c*y+u*v+d*S,s[4]=c*f+u*x+d*M,s[7]=c*g+u*_+d*C,s[2]=h*y+p*v+m*S,s[5]=h*f+p*x+m*M,s[8]=h*g+p*_+m*C,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return n*a*u-n*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*s,p=c*s-a*l,m=n*d+i*h+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=d*y,e[1]=(r*c-u*i)*y,e[2]=(o*i-r*a)*y,e[3]=h*y,e[4]=(u*n-r*l)*y,e[5]=(r*s-o*n)*y,e[6]=p*y,e[7]=(i*l-c*n)*y,e[8]=(a*n-i*s)*y,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Ud.makeScale(e,n)),this}rotate(e){return this.premultiply(Ud.makeRotation(-e)),this}translate(e,n){return this.premultiply(Ud.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ud=new Ge,by=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_y=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt=DC();ec=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Hr===void 0&&(Hr=va("canvas")),Hr.width=e.width,Hr.height=e.height;let r=Hr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Hr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=va("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*$n(s[a]/255);return i.putImageData(r,0,0),n}if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(255*$n(n[i]/255)):n[i]=$n(n[i]);return{data:n,width:e.width,height:e.height}}return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},NC=0,ls=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:NC++}),this.uuid=vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Fd(r[a].image)):s.push(Fd(r[a]))}else s=Fd(r);i.url=s}return n||(e.images[this.uuid]=i),i}};UC=0,kd=new W,yt=class t extends Zn{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=t.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:UC++}),this.uuid=vr(),this.name="",this.source=new ls(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kd).x}get height(){return this.source.getSize(kd).y}get depth(){return this.source.getSize(kd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){ke(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];r!==void 0?r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i:ke(`Texture.setValues(): property '${n}' does not exist.`)}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rs:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case Jl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case rs:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case Jl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yt.DEFAULT_IMAGE=null,yt.DEFAULT_MAPPING=bp,yt.DEFAULT_ANISOTROPY=1;ot=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],m=l[9],y=l[2],f=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(m-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(c+1)/2,_=(p+1)/2,S=(g+1)/2,M=(u+h)/4,C=(d+y)/4,P=(m+f)/4;return x>_&&x>S?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=M/i,s=C/i):_>S?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=M/r,s=P/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=C/s,r=P/s),this.set(i,r,s,n),this}let v=Math.sqrt((f-m)*(f-m)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(f-m)/v,this.y=(d-y)/v,this.z=(h-u)/v,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=$e(this.x,e.x,n.x),this.y=$e(this.y,e.y,n.y),this.z=$e(this.z,e.z,n.z),this.w=$e(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=$e(this.x,e,n),this.y=$e(this.y,e,n),this.z=$e(this.z,e,n),this.w=$e(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tc=class extends Zn{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new ot(0,0,e,n),this.scissorTest=!1,this.viewport=new ot(0,0,e,n);let r={width:e,height:n,depth:i.depth},s=new yt(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let n={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new ls(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends tc{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},ya=class extends yt{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Un,this.minFilter=Un,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},nc=class extends yt{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Un,this.minFilter=Un,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ln=class{constructor(e=new W(1/0,1/0,1/0),n=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(xn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(xn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=xn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(s,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wl.copy(i.boundingBox)),wl.applyMatrix4(e.matrixWorld),this.union(wl)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ra),Tl.subVectors(this.max,ra),Wr.subVectors(e.a,ra),jr.subVectors(e.b,ra),Xr.subVectors(e.c,ra),yi.subVectors(jr,Wr),xi.subVectors(Xr,jr),Zi.subVectors(Wr,Xr);let n=[0,-yi.z,yi.y,0,-xi.z,xi.y,0,-Zi.z,Zi.y,yi.z,0,-yi.x,xi.z,0,-xi.x,Zi.z,0,-Zi.x,-yi.y,yi.x,0,-xi.y,xi.x,0,-Zi.y,Zi.x,0];return!!Od(n,Wr,jr,Xr,Tl)&&(n=[1,0,0,0,1,0,0,0,1],!!Od(n,Wr,jr,Xr,Tl)&&(El.crossVectors(yi,xi),n=[El.x,El.y,El.z],Od(n,Wr,jr,Xr,Tl)))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(xn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new W,new W,new W,new W,new W,new W,new W,new W],xn=new W,wl=new ln,Wr=new W,jr=new W,Xr=new W,yi=new W,xi=new W,Zi=new W,ra=new W,Tl=new W,El=new W,Ji=new W;FC=new ln,sa=new W,Bd=new W,cn=class{constructor(e=new W,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):FC.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sa.subVectors(e,this.center);let n=sa.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=.5*(i-this.radius);this.center.addScaledVector(sa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sa.copy(e.center).add(Bd)),this.expandByPoint(sa.copy(e.center).sub(Bd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wn=new W,zd=new W,Al=new W,bi=new W,Vd=new W,Cl=new W,Gd=new W,ir=class{constructor(e=new W,n=new W(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Wn.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,n),Wn.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){zd.copy(e).add(n).multiplyScalar(.5),Al.copy(n).sub(e).normalize(),bi.copy(this.origin).sub(zd);let s=.5*e.distanceTo(n),a=-this.direction.dot(Al),o=bi.dot(this.direction),l=-bi.dot(Al),c=bi.lengthSq(),u=Math.abs(1-a*a),d,h,p,m;if(u>0)if(d=a*l-o,h=a*o-l,m=s*u,d>=0)if(h>=-m)if(h<=m){let y=1/u;d*=y,h*=y,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(zd).addScaledVector(Al,h),p}intersectSphere(e,n){Wn.subVectors(e.center,this.origin);let i=Wn.dot(this.direction),r=Wn.dot(Wn)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0?!0:e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r?null:((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,n)))}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,n,i,r,s){Vd.subVectors(n,e),Cl.subVectors(i,e),Gd.crossVectors(Vd,Cl);let a,o=this.direction.dot(Gd);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}bi.subVectors(this.origin,e);let l=a*this.direction.dot(Cl.crossVectors(bi,Cl));if(l<0)return null;let c=a*this.direction.dot(Vd.cross(bi));if(c<0||l+c>o)return null;let u=-a*bi.dot(Gd);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class t{constructor(e,n,i,r,s,a,o,l,c,u,d,h,p,m,y,f){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,u,d,h,p,m,y,f)}set(e,n,i,r,s,a,o,l,c,u,d,h,p,m,y,f){let g=this.elements;return g[0]=e,g[4]=n,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=p,g[7]=m,g[11]=y,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/qr.setFromMatrixColumn(e,0).length(),s=1/qr.setFromMatrixColumn(e,1).length(),a=1/qr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=a*u,p=a*d,m=o*u,y=o*d;n[0]=l*u,n[4]=-l*d,n[8]=c,n[1]=p+m*c,n[5]=h-y*c,n[9]=-o*l,n[2]=y-h*c,n[6]=m+p*c,n[10]=a*l}else if(e.order==="YXZ"){let h=l*u,p=l*d,m=c*u,y=c*d;n[0]=h+y*o,n[4]=m*o-p,n[8]=a*c,n[1]=a*d,n[5]=a*u,n[9]=-o,n[2]=p*o-m,n[6]=y+h*o,n[10]=a*l}else if(e.order==="ZXY"){let h=l*u,p=l*d,m=c*u,y=c*d;n[0]=h-y*o,n[4]=-a*d,n[8]=m+p*o,n[1]=p+m*o,n[5]=a*u,n[9]=y-h*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let h=a*u,p=a*d,m=o*u,y=o*d;n[0]=l*u,n[4]=m*c-p,n[8]=h*c+y,n[1]=l*d,n[5]=y*c+h,n[9]=p*c-m,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,m=o*l,y=o*c;n[0]=l*u,n[4]=y-h*d,n[8]=m*d+p,n[1]=d,n[5]=a*u,n[9]=-o*u,n[2]=-c*u,n[6]=p*d+m,n[10]=h-y*d}else if(e.order==="XZY"){let h=a*l,p=a*c,m=o*l,y=o*c;n[0]=l*u,n[4]=-d,n[8]=c*u,n[1]=h*d+y,n[5]=a*u,n[9]=p*d-m,n[2]=m*d-p,n[6]=o*u,n[10]=y*d+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kC,e,OC)}lookAt(e,n,i){let r=this.elements;return Yt.subVectors(e,n),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),_i.crossVectors(i,Yt),_i.lengthSq()===0&&(Math.abs(i.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),_i.crossVectors(i,Yt)),_i.normalize(),Rl.crossVectors(Yt,_i),r[0]=_i.x,r[4]=Rl.x,r[8]=Yt.x,r[1]=_i.y,r[5]=Rl.y,r[9]=Yt.y,r[2]=_i.z,r[6]=Rl.z,r[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],p=i[13],m=i[2],y=i[6],f=i[10],g=i[14],v=i[3],x=i[7],_=i[11],S=i[15],M=r[0],C=r[4],P=r[8],R=r[12],L=r[1],X=r[5],V=r[9],ie=r[13],B=r[2],q=r[6],ne=r[10],he=r[14],Y=r[3],ee=r[7],ce=r[11],ae=r[15];return s[0]=a*M+o*L+l*B+c*Y,s[4]=a*C+o*X+l*q+c*ee,s[8]=a*P+o*V+l*ne+c*ce,s[12]=a*R+o*ie+l*he+c*ae,s[1]=u*M+d*L+h*B+p*Y,s[5]=u*C+d*X+h*q+p*ee,s[9]=u*P+d*V+h*ne+p*ce,s[13]=u*R+d*ie+h*he+p*ae,s[2]=m*M+y*L+f*B+g*Y,s[6]=m*C+y*X+f*q+g*ee,s[10]=m*P+y*V+f*ne+g*ce,s[14]=m*R+y*ie+f*he+g*ae,s[3]=v*M+x*L+_*B+S*Y,s[7]=v*C+x*X+_*q+S*ee,s[11]=v*P+x*V+_*ne+S*ce,s[15]=v*R+x*ie+_*he+S*ae,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14];return e[3]*(+s*l*d-r*c*d-s*o*h+i*c*h+r*o*p-i*l*p)+e[7]*(+n*l*p-n*c*h+s*a*h-r*a*p+r*c*u-s*l*u)+e[11]*(+n*c*d-n*o*p-s*a*d+i*a*p+s*o*u-i*c*u)+e[15]*(-r*o*u-n*l*d+n*o*h+r*a*d-i*a*h+i*l*u)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],m=e[12],y=e[13],f=e[14],g=e[15],v=d*f*c-y*h*c+y*l*p-o*f*p-d*l*g+o*h*g,x=m*h*c-u*f*c-m*l*p+a*f*p+u*l*g-a*h*g,_=u*y*c-m*d*c+m*o*p-a*y*p-u*o*g+a*d*g,S=m*d*l-u*y*l-m*o*h+a*y*h+u*o*f-a*d*f,M=n*v+i*x+r*_+s*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/M;return e[0]=v*C,e[1]=(y*h*s-d*f*s-y*r*p+i*f*p+d*r*g-i*h*g)*C,e[2]=(o*f*s-y*l*s+y*r*c-i*f*c-o*r*g+i*l*g)*C,e[3]=(d*l*s-o*h*s-d*r*c+i*h*c+o*r*p-i*l*p)*C,e[4]=x*C,e[5]=(u*f*s-m*h*s+m*r*p-n*f*p-u*r*g+n*h*g)*C,e[6]=(m*l*s-a*f*s-m*r*c+n*f*c+a*r*g-n*l*g)*C,e[7]=(a*h*s-u*l*s+u*r*c-n*h*c-a*r*p+n*l*p)*C,e[8]=_*C,e[9]=(m*d*s-u*y*s-m*i*p+n*y*p+u*i*g-n*d*g)*C,e[10]=(a*y*s-m*o*s+m*i*c-n*y*c-a*i*g+n*o*g)*C,e[11]=(u*o*s-a*d*s-u*i*c+n*d*c+a*i*p-n*o*p)*C,e[12]=S*C,e[13]=(u*y*r-m*d*r+m*i*h-n*y*h-u*i*f+n*d*f)*C,e[14]=(m*o*r-a*y*r-m*i*l+n*y*l+a*i*f-n*o*f)*C,e[15]=(a*d*r-u*o*r+u*i*l-n*d*l-a*i*h+n*o*h)*C,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,u=a+a,d=o+o,h=s*c,p=s*u,m=s*d,y=a*u,f=a*d,g=o*d,v=l*c,x=l*u,_=l*d,S=i.x,M=i.y,C=i.z;return r[0]=(1-(y+g))*S,r[1]=(p+_)*S,r[2]=(m-x)*S,r[3]=0,r[4]=(p-_)*M,r[5]=(1-(h+g))*M,r[6]=(f+v)*M,r[7]=0,r[8]=(m+x)*C,r[9]=(f-v)*C,r[10]=(1-(h+y))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,s=qr.set(r[0],r[1],r[2]).length(),a=qr.set(r[4],r[5],r[6]).length(),o=qr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],bn.copy(this);let l=1/s,c=1/a,u=1/o;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=c,bn.elements[5]*=c,bn.elements[6]*=c,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,n.setFromRotationMatrix(bn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=2e3,l=!1){let c=this.elements,u=2*s/(n-e),d=2*s/(i-r),h=(n+e)/(n-e),p=(i+r)/(i-r),m,y;if(l)m=s/(a-s),y=a*s/(a-s);else if(o===Kn)m=-(a+s)/(a-s),y=-2*a*s/(a-s);else{if(o!==ga)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-s),y=-a*s/(a-s)}return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=2e3,l=!1){let c=this.elements,u=2/(n-e),d=2/(i-r),h=-(n+e)/(n-e),p=-(i+r)/(i-r),m,y;if(l)m=1/(a-s),y=a/(a-s);else if(o===Kn)m=-2/(a-s),y=-(a+s)/(a-s);else{if(o!==ga)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=-1/(a-s),y=-s/(a-s)}return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},qr=new W,bn=new Ue,kC=new W(0,0,0),OC=new W(1,1,1),_i=new W,Rl=new W,Yt=new W,My=new Ue,Sy=new Qt,un=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return My.makeRotationFromQuaternion(e),this.setFromRotationMatrix(My,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Sy.setFromEuler(this),this.setFromQuaternion(Sy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";xa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},BC=0,wy=new W,Yr=new Qt,jn=new Ue,Pl=new W,aa=new W,zC=new W,VC=new Qt,Ty=new W(1,0,0),Ey=new W(0,1,0),Ay=new W(0,0,1),Cy={type:"added"},GC={type:"removed"},$r={type:"childadded",child:null},Hd={type:"childremoved",child:null},Jt=class t extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:BC++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new W,n=new un,i=new Qt,r=new W(1,1,1);n._onChange(function(){i.setFromEuler(n,!1)}),i._onChange(function(){n.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Ge}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Yr.setFromAxisAngle(e,n),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(e,n){return Yr.setFromAxisAngle(e,n),this.quaternion.premultiply(Yr),this}rotateX(e){return this.rotateOnAxis(Ty,e)}rotateY(e){return this.rotateOnAxis(Ey,e)}rotateZ(e){return this.rotateOnAxis(Ay,e)}translateOnAxis(e,n){return wy.copy(e).applyQuaternion(this.quaternion),this.position.add(wy.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Ty,e)}translateY(e){return this.translateOnAxis(Ey,e)}translateZ(e){return this.translateOnAxis(Ay,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Pl.copy(e):Pl.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(aa,Pl,this.up):jn.lookAt(Pl,aa,this.up),this.quaternion.setFromRotationMatrix(jn),r&&(jn.extractRotation(r.matrixWorld),Yr.setFromRotationMatrix(jn),this.quaternion.premultiply(Yr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cy),$r.child=e,this.dispatchEvent($r),$r.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(GC),Hd.child=e,this.dispatchEvent(Hd),Hd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cy),$r.child=e,this.dispatchEvent($r),$r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,n);if(s!==void 0)return s}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,zC),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,VC,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Jt.DEFAULT_UP=new W(0,1,0),Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;_n=new W,Xn=new W,Wd=new W,qn=new W,Kr=new W,Zr=new W,Ry=new W,jd=new W,Xd=new W,qd=new W,Yd=new ot,$d=new ot,Kd=new ot,Yn=class t{constructor(e=new W,n=new W,i=new W){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),_n.subVectors(e,n),r.cross(_n);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){_n.subVectors(r,n),Xn.subVectors(i,n),Wd.subVectors(e,n);let a=_n.dot(_n),o=_n.dot(Xn),l=_n.dot(Wd),c=Xn.dot(Xn),u=Xn.dot(Wd),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let h=1/d,p=(c*l-o*u)*h,m=(a*u-o*l)*h;return s.set(1-p-m,m,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,qn)!==null&&qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return Yd.setScalar(0),$d.setScalar(0),Kd.setScalar(0),Yd.fromBufferAttribute(e,n),$d.fromBufferAttribute(e,i),Kd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Yd,s.x),a.addScaledVector($d,s.y),a.addScaledVector(Kd,s.z),a}static isFrontFacing(e,n,i,r){return _n.subVectors(i,n),Xn.subVectors(e,n),_n.cross(Xn).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),.5*_n.cross(Xn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,a,o;Kr.subVectors(r,i),Zr.subVectors(s,i),jd.subVectors(e,i);let l=Kr.dot(jd),c=Zr.dot(jd);if(l<=0&&c<=0)return n.copy(i);Xd.subVectors(e,r);let u=Kr.dot(Xd),d=Zr.dot(Xd);if(u>=0&&d<=u)return n.copy(r);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),n.copy(i).addScaledVector(Kr,a);qd.subVectors(e,s);let p=Kr.dot(qd),m=Zr.dot(qd);if(m>=0&&p<=m)return n.copy(s);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),n.copy(i).addScaledVector(Zr,o);let f=u*m-p*d;if(f<=0&&d-u>=0&&p-m>=0)return Ry.subVectors(s,r),o=(d-u)/(d-u+(p-m)),n.copy(r).addScaledVector(Ry,o);let g=1/(f+y+h);return a=y*g,o=h*g,n.copy(i).addScaledVector(Kr,a).addScaledVector(Zr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Ll={h:0,s:0,l:0};tt=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,nt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=nt.workingColorSpace){return this.r=e,this.g=n,this.b=i,nt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=nt.workingColorSpace){if(e=up(e,1),n=$e(n,0,1),i=$e(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Zd(a,s,e+1/3),this.g=Zd(a,s,e),this.b=Zd(a,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,n=Kt){function i(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Kt){let i=Bx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return nt.workingToColorSpace(Ft.copy(this),e),65536*Math.round($e(255*Ft.r,0,255))+256*Math.round($e(255*Ft.g,0,255))+Math.round($e(255*Ft.b,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=nt.workingColorSpace){nt.workingToColorSpace(Ft.copy(this),n);let i=Ft.r,r=Ft.g,s=Ft.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=nt.workingColorSpace){return nt.workingToColorSpace(Ft.copy(this),n),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Kt){nt.workingToColorSpace(Ft.copy(this),e);let n=Ft.r,i=Ft.g,r=Ft.b;return e!==Kt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*n)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,n,i){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+n,Mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Mi),e.getHSL(Ll);let i=ha(Mi.h,Ll.h,n),r=ha(Mi.s,Ll.s,n),s=ha(Mi.l,Ll.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new tt;tt.NAMES=Bx;HC=0,Ai=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:HC++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tr,this.stencilZFail=tr,this.stencilZPass=tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){ke(`Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i:ke(`Material: '${n}' is not a property of THREE.${this.type}.`)}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),n){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hn=class extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},NP=WC();Mt=new W,Il=new Me,jC=0,Ot=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jC++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=cp,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Il.fromBufferAttribute(this,n),Il.applyMatrix3(e),this.setXY(n,Il.x,Il.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Mt.fromBufferAttribute(this,n),Mt.applyMatrix3(e),this.setXYZ(n,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Mt.fromBufferAttribute(this,n),Mt.applyMatrix4(e),this.setXYZ(n,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Mt.fromBufferAttribute(this,n),Mt.applyNormalMatrix(e),this.setXYZ(n,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Mt.fromBufferAttribute(this,n),Mt.transformDirection(e),this.setXYZ(n,Mt.x,Mt.y,Mt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=ts(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Vt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=ts(n,this.array)),n}setX(e,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=ts(n,this.array)),n}setY(e,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=ts(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=ts(n,this.array)),n}setW(e,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Vt(n,this.array),i=Vt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Vt(n,this.array),i=Vt(i,this.array),r=Vt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Vt(n,this.array),i=Vt(i,this.array),r=Vt(r,this.array),s=Vt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cp&&(e.usage=this.usage),e}},ba=class extends Ot{constructor(e,n,i){super(new Uint16Array(e),n,i)}},_a=class extends Ot{constructor(e,n,i){super(new Uint32Array(e),n,i)}},Ne=class extends Ot{constructor(e,n,i){super(new Float32Array(e),n,i)}},XC=0,sn=new Ue,Jd=new Jt,Jr=new W,$t=new ln,oa=new ln,It=new W,at=class t extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:XC++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sf(e)?_a:ba)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,n,i){return sn.makeTranslation(e,n,i),this.applyMatrix4(sn),this}scale(e,n,i){return sn.makeScale(e,n,i),this.applyMatrix4(sn),this}lookAt(e){return Jd.lookAt(e),Jd.updateMatrix(),this.applyMatrix4(Jd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];$t.setFromBufferAttribute(s),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new W,1/0);if(e){let i=this.boundingSphere.center;if($t.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){let o=n[s];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors($t.min,oa.min),$t.expandByPoint(It),It.addVectors($t.max,oa.max),$t.expandByPoint(It)):($t.expandByPoint(oa.min),$t.expandByPoint(oa.max))}$t.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)It.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(It));if(n)for(let s=0,a=n.length;s<a;s++){let o=n[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)It.fromBufferAttribute(o,c),l&&(Jr.fromBufferAttribute(e,c),It.add(Jr)),r=Math.max(r,i.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0)return void Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new W,l[P]=new W;let c=new W,u=new W,d=new W,h=new Me,p=new Me,m=new Me,y=new W,f=new W;function g(P,R,L){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,L),h.fromBufferAttribute(s,P),p.fromBufferAttribute(s,R),m.fromBufferAttribute(s,L),u.sub(c),d.sub(c),p.sub(h),m.sub(h);let X=1/(p.x*m.y-m.x*p.y);isFinite(X)&&(y.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(X),f.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(X),o[P].add(y),o[R].add(y),o[L].add(y),l[P].add(f),l[R].add(f),l[L].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,R=v.length;P<R;++P){let L=v[P],X=L.start;for(let V=X,ie=X+L.count;V<ie;V+=3)g(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let x=new W,_=new W,S=new W,M=new W;function C(P){S.fromBufferAttribute(r,P),M.copy(S);let R=o[P];x.copy(R),x.sub(S.multiplyScalar(S.dot(R))).normalize(),_.crossVectors(M,R);let L=_.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,L)}for(let P=0,R=v.length;P<R;++P){let L=v[P],X=L.start;for(let V=X,ie=X+L.count;V<ie;V+=3)C(e.getX(V+0)),C(e.getX(V+1)),C(e.getX(V+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ot(new Float32Array(3*n.count),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let r=new W,s=new W,a=new W,o=new W,l=new W,c=new W,u=new W,d=new W;if(e)for(let h=0,p=e.count;h<p;h+=3){let m=e.getX(h+0),y=e.getX(h+1),f=e.getX(h+2);r.fromBufferAttribute(n,m),s.fromBufferAttribute(n,y),a.fromBufferAttribute(n,f),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,p=n.count;h<p;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),a.fromBufferAttribute(n,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)It.fromBufferAttribute(e,n),It.normalize(),e.setXYZ(n,It.x,It.y,It.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),p=0,m=0;for(let y=0,f=l.length;y<f;y++){p=o.isInterleavedBufferAttribute?l[y]*o.data.stride+o.offset:l[y]*u;for(let g=0;g<u;g++)h[m++]=c[p++]}return new Ot(h,u,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);n.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){let h=e(c[u],i);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(n))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Py=new Ue,Qi=new ir,Dl=new cn,Ly=new W,Nl=new W,Ul=new W,Fl=new W,Qd=new W,kl=new W,Iy=new W,Ol=new W,gt=class extends Jt{constructor(e=new at,n=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){kl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],d=s[l];u!==0&&(Qd.fromBufferAttribute(d,e),a?kl.addScaledVector(Qd,u):kl.addScaledVector(Qd.sub(n),u))}n.add(kl)}return n}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Dl.copy(i.boundingSphere),Dl.applyMatrix4(s),Qi.copy(e.ray).recast(e.near),Dl.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Dl,Ly)===null||Qi.origin.distanceToSquared(Ly)>(e.far-e.near)**2))return;Py.copy(s).invert(),Qi.copy(e.ray).applyMatrix4(Py),i.boundingBox!==null&&Qi.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,n,Qi)}}_computeIntersections(e,n,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let f=h[m],g=a[f.materialIndex];for(let v=Math.max(f.start,p.start),x=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));v<x;v+=3)r=Bl(this,g,e,i,c,u,d,o.getX(v),o.getX(v+1),o.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,n.push(r))}else for(let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);m<y;m+=3)r=Bl(this,a,e,i,c,u,d,o.getX(m),o.getX(m+1),o.getX(m+2)),r&&(r.faceIndex=Math.floor(m/3),n.push(r));else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=h.length;m<y;m++){let f=h[m],g=a[f.materialIndex];for(let v=Math.max(f.start,p.start),x=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));v<x;v+=3)r=Bl(this,g,e,i,c,u,d,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,n.push(r))}else for(let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);m<y;m+=3)r=Bl(this,a,e,i,c,u,d,m,m+1,m+2),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}};Jn=class t extends at{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,p=0;function m(y,f,g,v,x,_,S,M,C,P,R){let L=_/C,X=S/P,V=_/2,ie=S/2,B=M/2,q=C+1,ne=P+1,he=0,Y=0,ee=new W;for(let ce=0;ce<ne;ce++){let ae=ce*X-ie;for(let re=0;re<q;re++){let Z=re*L-V;ee[y]=Z*v,ee[f]=ae*x,ee[g]=B,c.push(ee.x,ee.y,ee.z),ee[y]=0,ee[f]=0,ee[g]=M>0?1:-1,u.push(ee.x,ee.y,ee.z),d.push(re/C),d.push(1-ce/P),he+=1}}for(let ce=0;ce<P;ce++)for(let ae=0;ae<C;ae++){let re=h+ae+q*ce,Z=h+ae+q*(ce+1),H=h+(ae+1)+q*(ce+1),te=h+(ae+1)+q*ce;l.push(re,Z,te),l.push(Z,H,te),Y+=6}o.addGroup(p,Y,R),p+=Y,h+=he}m("z","y","x",-1,-1,i,n,e,a,s,0),m("z","y","x",1,-1,i,n,-e,a,s,1),m("x","z","y",1,1,e,i,n,r,a,2),m("x","z","y",1,-1,e,i,-n,r,a,3),m("x","y","z",1,-1,e,n,i,r,s,4),m("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};zx={clone:yr,merge:zt},At=class extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=(function(n){let i=[];for(let r=0;r<n.length;r++)i.push(n[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?n.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?n.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?n.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?n.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?n.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?n.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?n.uniforms[r]={type:"m4",value:s.toArray()}:n.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Ci=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new W,Dy=new Me,Ny=new Me,kt=class extends Ci{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=2*os*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ns*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*os*Math.atan(Math.tan(.5*ns*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,n){return this.getViewBounds(e,Dy,Ny),n.subVectors(Ny,Dy)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(.5*ns*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Qr=-90,ic=class extends Jt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kt(Qr,1,e,n);r.layers=this.layers,this.add(r);let s=new kt(Qr,1,e,n);s.layers=this.layers,this.add(s);let a=new kt(Qr,1,e,n);a.layers=this.layers,this.add(a);let o=new kt(Qr,1,e,n);o.layers=this.layers,this.add(o);let l=new kt(Qr,1,e,n);l.layers=this.layers,this.add(l);let c=new kt(Qr,1,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(let c of n)this.remove(c);if(e===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==ga)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(n,u),e.setRenderTarget(d,h,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ma=class extends yt{constructor(e=[],n=301,i,r,s,a,o,l,c,u){super(e,n,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rc=class extends on{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ma(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Jn(5,5,5),s=new At({name:"CubemapFromEquirect",uniforms:yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=n;let a=new gt(r,s),o=n.minFilter;return n.minFilter===Mn&&(n.minFilter=jt),new ic(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}},an=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},qC={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let f=n.getJointPose(y,i),g=this._getHandJoint(c,y);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,m=.005;c.inputState.pinching&&h>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qC)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new an;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},rr=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},UP=new W,FP=new W,kP=new W,OP=new W,BP=new Me,zP=new Me,VP=new Ue,GP=new W,HP=new W,WP=new W,jP=new Me,XP=new Me,qP=new Me,YP=new W,$P=new W,KP=new W,ZP=new ot,JP=new ot,QP=new W,e5=new Ue,t5=new W,n5=new cn,i5=new Ue,r5=new ir,sr=class extends yt{constructor(e=null,n=1,i=1,r,s,a,o,l,c=1003,u=1003,d,h){super(null,a,o,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},s5=new Ue,a5=new Ue,Qn=class extends Ot{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},es=new Ue,Uy=new Ue,zl=[],Fy=new ln,YC=new Ue,la=new gt,ca=new cn,Sa=class extends gt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,YC)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,es),Fy.copy(e.boundingBox).applyMatrix4(es),this.boundingBox.union(Fy)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,es),ca.copy(e.boundingSphere).applyMatrix4(es),this.boundingSphere.union(ca)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,n){let i=this.matrixWorld,r=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(i),e.ray.intersectsSphere(ca)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,es),Uy.multiplyMatrices(i,es),la.matrixWorld=Uy,la.raycast(e,zl);for(let a=0,o=zl.length;a<o;a++){let l=zl[a];l.instanceId=s,l.object=this,n.push(l)}zl.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),n.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new sr(new Float32Array(r*this.count),r,this.count,eu,Sn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ep=new W,$C=new W,KC=new Ge,Dn=class{constructor(e=new W(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=ep.subVectors(i,n).cross($C.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(ep),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||KC.getNormalMatrix(e),r=this.coplanarPoint(ep).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},er=new cn,ZC=new Me(.5,.5),Vl=new W,ar=class{constructor(e=new Dn,n=new Dn,i=new Dn,r=new Dn,s=new Dn,a=new Dn){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=2e3,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],p=s[7],m=s[8],y=s[9],f=s[10],g=s[11],v=s[12],x=s[13],_=s[14],S=s[15];if(r[0].setComponents(c-a,p-u,g-m,S-v).normalize(),r[1].setComponents(c+a,p+u,g+m,S+v).normalize(),r[2].setComponents(c+o,p+d,g+y,S+x).normalize(),r[3].setComponents(c-o,p-d,g-y,S-x).normalize(),i)r[4].setComponents(l,h,f,_).normalize(),r[5].setComponents(c-l,p-h,g-f,S-_).normalize();else if(r[4].setComponents(c-l,p-h,g-f,S-_).normalize(),n===Kn)r[5].setComponents(c+l,p+h,g+f,S+_).normalize();else{if(n!==ga)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);r[5].setComponents(l,h,f,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let n=ZC.distanceTo(e.center);return er.radius=.7071067811865476+n,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Vl.x=r.normal.x>0?e.max.x:e.min.x,Vl.y=r.normal.y>0?e.max.y:e.min.y,Vl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vl)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ln=new Ue,In=new ar,sc=class t{constructor(){this.coordinateSystem=Kn}intersectsObject(e,n){if(!n.isArrayCamera||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let r=n.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),In.intersectsObject(e))return!0}return!1}intersectsSprite(e,n){if(!n||!n.cameras||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let r=n.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),In.intersectsSprite(e))return!0}return!1}intersectsSphere(e,n){if(!n||!n.cameras||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let r=n.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),In.intersectsSphere(e))return!0}return!1}intersectsBox(e,n){if(!n||!n.cameras||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let r=n.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),In.intersectsBox(e))return!0}return!1}containsPoint(e,n){if(!n||!n.cameras||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let r=n.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),In.containsPoint(e))return!0}return!1}clone(){return new t}},hp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,n,i,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=n,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},o5=new Ue,l5=new tt(1,1,1),c5=new ar,u5=new sc,h5=new ln,d5=new cn,p5=new W,f5=new W,m5=new W,g5=new hp,v5=new gt,y5=new W,x5=new W,b5=new Ue,_5=new ir,M5=new cn,S5=new W,w5=new W,T5=new W,E5=new W,ac=class extends Ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ky=new Ue,dp=new ir,Gl=new cn,Hl=new W,wa=class extends Jt{constructor(e=new at,n=new ac){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(r),Gl.radius+=s,e.ray.intersectsSphere(Gl)===!1)return;ky.copy(r).invert(),dp.copy(e.ray).applyMatrix4(ky);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null)for(let d=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);d<h;d++){let p=c.getX(d);Hl.fromBufferAttribute(u,p),Oy(Hl,p,l,r,e,n,this)}else for(let d=Math.max(0,a.start),h=Math.min(u.count,a.start+a.count);d<h;d++)Hl.fromBufferAttribute(u,d),Oy(Hl,d,l,r,e,n,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};or=class extends yt{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},lr=class extends yt{constructor(e,n,i=1014,r,s,a,o=1003,l=1003,c,u=1026,d=1){if(u!==Ba&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:n,depth:d},r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ls(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Ta=class extends yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oc=class t extends at{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],u=n/2,d=Math.PI/2*e,h=n,p=2*d+h,m=2*i+s,y=r+1,f=new W,g=new W;for(let v=0;v<=m;v++){let x=0,_=0,S=0,M=0;if(v<=i){let R=v/i,L=R*Math.PI/2;_=-u-e*Math.cos(L),S=e*Math.sin(L),M=-e*Math.cos(L),x=R*d}else if(v<=i+s){let R=(v-i)/s;_=R*n-u,S=e,M=0,x=d+R*h}else{let R=(v-i-s)/i,L=R*Math.PI/2;_=u+e*Math.sin(L),S=e*Math.cos(L),M=e*Math.sin(L),x=d+h+R*d}let C=Math.max(0,Math.min(1,x/p)),P=0;v===0?P=.5/r:v===m&&(P=-.5/r);for(let R=0;R<=r;R++){let L=R/r,X=L*Math.PI*2,V=Math.sin(X),ie=Math.cos(X);g.x=-S*ie,g.y=_,g.z=S*V,o.push(g.x,g.y,g.z),f.set(-S*ie,M,S*V),f.normalize(),l.push(f.x,f.y,f.z),c.push(L+P,C)}if(v>0){let R=(v-1)*y;for(let L=0;L<r;L++){let X=R+L,V=R+L+1,ie=v*y+L,B=v*y+L+1;a.push(X,V,ie),a.push(V,B,ie)}}}this.setIndex(a),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},lc=class t extends at{constructor(e=1,n=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let s=[],a=[],o=[],l=[],c=new W,u=new Me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=n;d++,h+=3){let p=i+d/n*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=n;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(o,3)),this.setAttribute("uv",new Ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ei=class t extends at{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],p=[],m=0,y=[],f=i/2,g=0;function v(x){let _=m,S=new Me,M=new W,C=0,P=x===!0?e:n,R=x===!0?1:-1;for(let X=1;X<=r;X++)d.push(0,f*R,0),h.push(0,R,0),p.push(.5,.5),m++;let L=m;for(let X=0;X<=r;X++){let V=X/r*l+o,ie=Math.cos(V),B=Math.sin(V);M.x=P*B,M.y=f*R,M.z=P*ie,d.push(M.x,M.y,M.z),h.push(0,R,0),S.x=.5*ie+.5,S.y=.5*B*R+.5,p.push(S.x,S.y),m++}for(let X=0;X<r;X++){let V=_+X,ie=L+X;x===!0?u.push(ie,ie+1,V):u.push(ie+1,ie,V),C+=3}c.addGroup(g,C,x===!0?1:2),g+=C}(function(){let x=new W,_=new W,S=0,M=(n-e)/i;for(let C=0;C<=s;C++){let P=[],R=C/s,L=R*(n-e)+e;for(let X=0;X<=r;X++){let V=X/r,ie=V*l+o,B=Math.sin(ie),q=Math.cos(ie);_.x=L*B,_.y=-R*i+f,_.z=L*q,d.push(_.x,_.y,_.z),x.set(B,M,q).normalize(),h.push(x.x,x.y,x.z),p.push(V,1-R),P.push(m++)}y.push(P)}for(let C=0;C<r;C++)for(let P=0;P<s;P++){let R=y[P][C],L=y[P+1][C],X=y[P+1][C+1],V=y[P][C+1];(e>0||P!==0)&&(u.push(R,L,V),S+=3),(n>0||P!==s-1)&&(u.push(L,X,V),S+=3)}c.addGroup(g,S,0),g+=S})(),a===!1&&(e>0&&v(!0),n>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cc=class t extends ei{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ri=class t extends at{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};let s=[],a=[];function o(p,m,y,f){let g=f+1,v=[];for(let x=0;x<=g;x++){v[x]=[];let _=p.clone().lerp(y,x/g),S=m.clone().lerp(y,x/g),M=g-x;for(let C=0;C<=M;C++)v[x][C]=C===0&&x===g?_:_.clone().lerp(S,C/M)}for(let x=0;x<g;x++)for(let _=0;_<2*(g-x)-1;_++){let S=Math.floor(_/2);_%2==0?(l(v[x][S+1]),l(v[x+1][S]),l(v[x][S])):(l(v[x][S+1]),l(v[x+1][S+1]),l(v[x+1][S]))}}function l(p){s.push(p.x,p.y,p.z)}function c(p,m){let y=3*p;m.x=e[y+0],m.y=e[y+1],m.z=e[y+2]}function u(p,m,y,f){f<0&&p.x===1&&(a[m]=p.x-1),y.x===0&&y.z===0&&(a[m]=f/2/Math.PI+.5)}function d(p){return Math.atan2(p.z,-p.x)}function h(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let m=new W,y=new W,f=new W;for(let g=0;g<n.length;g+=3)c(n[g+0],m),c(n[g+1],y),c(n[g+2],f),o(m,y,f,p)})(r),(function(p){let m=new W;for(let y=0;y<s.length;y+=3)m.x=s[y+0],m.y=s[y+1],m.z=s[y+2],m.normalize().multiplyScalar(p),s[y+0]=m.x,s[y+1]=m.y,s[y+2]=m.z})(i),(function(){let p=new W;for(let m=0;m<s.length;m+=3){p.x=s[m+0],p.y=s[m+1],p.z=s[m+2];let y=d(p)/2/Math.PI+.5,f=h(p)/Math.PI+.5;a.push(y,1-f)}(function(){let m=new W,y=new W,f=new W,g=new W,v=new Me,x=new Me,_=new Me;for(let S=0,M=0;S<s.length;S+=9,M+=6){m.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),f.set(s[S+6],s[S+7],s[S+8]),v.set(a[M+0],a[M+1]),x.set(a[M+2],a[M+3]),_.set(a[M+4],a[M+5]),g.copy(m).add(y).add(f).divideScalar(3);let C=d(g);u(v,M+0,m,C),u(x,M+2,y,C),u(_,M+4,f,C)}})(),(function(){for(let m=0;m<a.length;m+=6){let y=a[m+0],f=a[m+2],g=a[m+4],v=Math.max(y,f,g),x=Math.min(y,f,g);v>.9&&x<.1&&(y<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),g<.2&&(a[m+4]+=1))}})()})(),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(s.slice(),3)),this.setAttribute("uv",new Ne(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}},uc=class t extends Ri{constructor(e=1,n=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Wl=new W,jl=new W,tp=new W,Xl=new Yn,hc=class extends at{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){let r=Math.pow(10,4),s=Math.cos(ns*n),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),h={},p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:y,b:f,c:g}=Xl;if(y.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Xl.getNormal(tp),d[0]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,d[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,d[2]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let v=0;v<3;v++){let x=(v+1)%3,_=d[v],S=d[x],M=Xl[u[v]],C=Xl[u[x]],P=`${_}_${S}`,R=`${S}_${_}`;R in h&&h[R]?(tp.dot(h[R].normal)<=s&&(p.push(M.x,M.y,M.z),p.push(C.x,C.y,C.z)),h[R]=null):P in h||(h[P]={index0:c[v],index1:c[x],normal:tp.clone()})}}for(let m in h)if(h[m]){let{index0:y,index1:f}=h[m];Wl.fromBufferAttribute(o,y),jl.fromBufferAttribute(o,f),p.push(Wl.x,Wl.y,Wl.z),p.push(jl.x,jl.y,jl.z)}this.setAttribute("position",new Ne(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},en=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),r=0,s=i.length,a;a=n||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===a)return r/(s-1);let u=i[r];return(r+(a-u)/(i[r+1]-u))/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new Me:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new W,r=[],s=[],a=[],o=new W,l=new Ue;for(let p=0;p<=e;p++){let m=p/e;r[p]=this.getTangentAt(m,new W)}s[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos($e(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(r[p],s[p])}if(n===!0){let p=Math.acos($e(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},us=class extends en{constructor(e=0,n=0,i=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new Me){let i=n,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*d+this.aX,c=h*d+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dc=class extends us{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};ql=new W,np=new lf,ip=new lf,rp=new lf,pc=class extends en{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new W){let i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),u=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:u===0&&c===s-1&&(c=s-2,u=1),this.closed||c>0?o=r[(c-1)%s]:(ql.subVectors(r[0],r[1]).add(r[0]),o=ql);let d=r[c%s],h=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(ql.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=ql),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(h),p),f=Math.pow(h.distanceToSquared(l),p);y<1e-4&&(y=1),m<1e-4&&(m=y),f<1e-4&&(f=y),np.initNonuniformCatmullRom(o.x,d.x,h.x,l.x,m,y,f),ip.initNonuniformCatmullRom(o.y,d.y,h.y,l.y,m,y,f),rp.initNonuniformCatmullRom(o.z,d.z,h.z,l.z,m,y,f)}else this.curveType==="catmullrom"&&(np.initCatmullRom(o.x,d.x,h.x,l.x,this.tension),ip.initCatmullRom(o.y,d.y,h.y,l.y,this.tension),rp.initCatmullRom(o.z,d.z,h.z,l.z,this.tension));return i.set(np.calc(u),ip.calc(u),rp.calc(u)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new W().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ea=class extends en{constructor(e=new Me,n=new Me,i=new Me,r=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new Me){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(pa(e,r.x,s.x,a.x,o.x),pa(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fc=class extends en{constructor(e=new W,n=new W,i=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new W){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(pa(e,r.x,s.x,a.x,o.x),pa(e,r.y,s.y,a.y,o.y),pa(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Aa=class extends en{constructor(e=new Me,n=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Me){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Me){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mc=class extends en{constructor(e=new W,n=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new W){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new W){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends en{constructor(e=new Me,n=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Me){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(da(e,r.x,s.x,a.x),da(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends en{constructor(e=new W,n=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new W){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(da(e,r.x,s.x,a.x),da(e,r.y,s.y,a.y),da(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends en{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Me){let i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(By(o,l.x,c.x,u.x,d.x),By(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new Me().fromArray(r))}return this}},gc=Object.freeze({__proto__:null,ArcCurve:dc,CatmullRomCurve3:pc,CubicBezierCurve:Ea,CubicBezierCurve3:fc,EllipseCurve:us,LineCurve:Aa,LineCurve3:mc,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:Ra,SplineCurve:Pa}),vc=class extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gc[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(new gc[r.type]().fromJSON(r))}return this}},Pi=class extends vc{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new Aa(this.currentPoint.clone(),new Me(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){let s=new Ca(this.currentPoint.clone(),new Me(e,n),new Me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,a){let o=new Ea(this.currentPoint.clone(),new Me(e,n),new Me(i,r),new Me(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new Pa(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,r,s,a),this}absarc(e,n,i,r,s,a){return this.absellipse(e,n,i,i,r,s,a),this}ellipse(e,n,i,r,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,n+u,i,r,s,a,o,l),this}absellipse(e,n,i,r,s,a,o,l){let c=new us(e,n,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Li=class extends Pi{constructor(e){super(e),this.uuid=vr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(new Pi().fromJSON(r))}return this}};mp=class{static triangulate(e,n,i=2){return JC(e,n,i)}},Nn=class t{static area(e){let n=e.length,i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*i}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],r=[],s=[];Gy(e),Hy(i,e);let a=e.length;n.forEach(Gy);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,Hy(i,n[l]);let o=mp.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};ur=class t extends at{constructor(e=new Li([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,d=n.depth!==void 0?n.depth:1,h=n.bevelEnabled===void 0||n.bevelEnabled,p=n.bevelThickness!==void 0?n.bevelThickness:.2,m=n.bevelSize!==void 0?n.bevelSize:p-.1,y=n.bevelOffset!==void 0?n.bevelOffset:0,f=n.bevelSegments!==void 0?n.bevelSegments:3,g=n.extrudePath,v=n.UVGenerator!==void 0?n.UVGenerator:lR,x,_,S,M,C,P=!1;g&&(x=g.getSpacedPoints(u),P=!0,h=!1,_=g.computeFrenetFrames(u,!1),S=new W,M=new W,C=new W),h||(f=0,p=0,m=0,y=0);let R=o.extractPoints(c),L=R.shape,X=R.holes;if(!Nn.isClockWise(L)){L=L.reverse();for(let F=0,b=X.length;F<b;F++){let A=X[F];Nn.isClockWise(A)&&(X[F]=A.reverse())}}function V(F){let b=10000000000000001e-36,A=F[0];for(let k=1;k<=F.length;k++){let I=k%F.length,E=F[I],N=E.x-A.x,$=E.y-A.y,D=N*N+$*$,j=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(A.x),Math.abs(A.y));D<=b*j*j?(F.splice(I,1),k--):A=E}}V(L),X.forEach(V);let ie=X.length,B=L;for(let F=0;F<ie;F++){let b=X[F];L=L.concat(b)}function q(F,b,A){return b||Ke("ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(b,A)}let ne=L.length;function he(F,b,A){let k,I,E,N=F.x-b.x,$=F.y-b.y,D=A.x-F.x,j=A.y-F.y,K=N*N+$*$,oe=N*j-$*D;if(Math.abs(oe)>Number.EPSILON){let fe=Math.sqrt(K),be=Math.sqrt(D*D+j*j),Ee=b.x-$/fe,_e=b.y+N/fe,Ce=((A.x-j/be-Ee)*j-(A.y+D/be-_e)*D)/(N*j-$*D);k=Ee+N*Ce-F.x,I=_e+$*Ce-F.y;let ve=k*k+I*I;if(ve<=2)return new Me(k,I);E=Math.sqrt(ve/2)}else{let fe=!1;N>Number.EPSILON?D>Number.EPSILON&&(fe=!0):N<-Number.EPSILON?D<-Number.EPSILON&&(fe=!0):Math.sign($)===Math.sign(j)&&(fe=!0),fe?(k=-$,I=N,E=Math.sqrt(K)):(k=N,I=$,E=Math.sqrt(K/2))}return new Me(k/E,I/E)}let Y=[];for(let F=0,b=B.length,A=b-1,k=F+1;F<b;F++,A++,k++)A===b&&(A=0),k===b&&(k=0),Y[F]=he(B[F],B[A],B[k]);let ee=[],ce,ae,re=Y.concat();for(let F=0,b=ie;F<b;F++){let A=X[F];ce=[];for(let k=0,I=A.length,E=I-1,N=k+1;k<I;k++,E++,N++)E===I&&(E=0),N===I&&(N=0),ce[k]=he(A[k],A[E],A[N]);ee.push(ce),re=re.concat(ce)}if(f===0)ae=Nn.triangulateShape(B,X);else{let F=[],b=[];for(let A=0;A<f;A++){let k=A/f,I=p*Math.cos(k*Math.PI/2),E=m*Math.sin(k*Math.PI/2)+y;for(let N=0,$=B.length;N<$;N++){let D=q(B[N],Y[N],E);de(D.x,D.y,-I),k===0&&F.push(D)}for(let N=0,$=ie;N<$;N++){let D=X[N];ce=ee[N];let j=[];for(let K=0,oe=D.length;K<oe;K++){let fe=q(D[K],ce[K],E);de(fe.x,fe.y,-I),k===0&&j.push(fe)}k===0&&b.push(j)}}ae=Nn.triangulateShape(F,b)}let Z=ae.length,H=m+y;for(let F=0;F<ne;F++){let b=h?q(L[F],re[F],H):L[F];P?(M.copy(_.normals[0]).multiplyScalar(b.x),S.copy(_.binormals[0]).multiplyScalar(b.y),C.copy(x[0]).add(M).add(S),de(C.x,C.y,C.z)):de(b.x,b.y,0)}for(let F=1;F<=u;F++)for(let b=0;b<ne;b++){let A=h?q(L[b],re[b],H):L[b];P?(M.copy(_.normals[F]).multiplyScalar(A.x),S.copy(_.binormals[F]).multiplyScalar(A.y),C.copy(x[F]).add(M).add(S),de(C.x,C.y,C.z)):de(A.x,A.y,d/u*F)}for(let F=f-1;F>=0;F--){let b=F/f,A=p*Math.cos(b*Math.PI/2),k=m*Math.sin(b*Math.PI/2)+y;for(let I=0,E=B.length;I<E;I++){let N=q(B[I],Y[I],k);de(N.x,N.y,d+A)}for(let I=0,E=X.length;I<E;I++){let N=X[I];ce=ee[I];for(let $=0,D=N.length;$<D;$++){let j=q(N[$],ce[$],k);P?de(j.x,j.y+x[u-1].y,x[u-1].x+A):de(j.x,j.y,d+A)}}}function te(F,b){let A=F.length;for(;--A>=0;){let k=A,I=A-1;I<0&&(I=F.length-1);for(let E=0,N=u+2*f;E<N;E++){let $=ne*E,D=ne*(E+1);w(b+k+$,b+I+$,b+I+D,b+k+D)}}}function de(F,b,A){l.push(F),l.push(b),l.push(A)}function Q(F,b,A){T(F),T(b),T(A);let k=r.length/3,I=v.generateTopUV(i,r,k-3,k-2,k-1);z(I[0]),z(I[1]),z(I[2])}function w(F,b,A,k){T(F),T(b),T(k),T(b),T(A),T(k);let I=r.length/3,E=v.generateSideWallUV(i,r,I-6,I-3,I-2,I-1);z(E[0]),z(E[1]),z(E[3]),z(E[1]),z(E[2]),z(E[3])}function T(F){r.push(l[3*F+0]),r.push(l[3*F+1]),r.push(l[3*F+2])}function z(F){s.push(F.x),s.push(F.y)}(function(){let F=r.length/3;if(h){let b=0,A=ne*b;for(let k=0;k<Z;k++){let I=ae[k];Q(I[2]+A,I[1]+A,I[0]+A)}b=u+2*f,A=ne*b;for(let k=0;k<Z;k++){let I=ae[k];Q(I[0]+A,I[1]+A,I[2]+A)}}else{for(let b=0;b<Z;b++){let A=ae[b];Q(A[2],A[1],A[0])}for(let b=0;b<Z;b++){let A=ae[b];Q(A[0]+ne*u,A[1]+ne*u,A[2]+ne*u)}}i.addGroup(F,r.length/3-F,0)})(),(function(){let F=r.length/3,b=0;te(B,b),b+=B.length;for(let A=0,k=X.length;A<k;A++){let I=X[A];te(I,b),b+=I.length}i.addGroup(F,r.length/3-F,1)})()}this.setAttribute("position",new Ne(r,3)),this.setAttribute("uv",new Ne(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(n,i,r){if(r.shapes=[],Array.isArray(n))for(let s=0,a=n.length;s<a;s++){let o=n[s];r.shapes.push(o.uuid)}else r.shapes.push(n.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,n){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=n[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new gc[r.type]().fromJSON(r)),new t(i,e.options)}},lR={generateTopUV:function(t,e,n,i,r){let s=e[3*n],a=e[3*n+1],o=e[3*i],l=e[3*i+1],c=e[3*r],u=e[3*r+1];return[new Me(s,a),new Me(o,l),new Me(c,u)]},generateSideWallUV:function(t,e,n,i,r,s){let a=e[3*n],o=e[3*n+1],l=e[3*n+2],c=e[3*i],u=e[3*i+1],d=e[3*i+2],h=e[3*r],p=e[3*r+1],m=e[3*r+2],y=e[3*s],f=e[3*s+1],g=e[3*s+2];return Math.abs(o-u)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-d),new Me(h,1-m),new Me(y,1-g)]:[new Me(o,1-l),new Me(u,1-d),new Me(p,1-m),new Me(f,1-g)]}},yc=class t extends Ri{constructor(e=1,n=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},ds=class t extends at{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],n=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=$e(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],u=1/n,d=new W,h=new Me,p=new W,m=new W,y=new W,f=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:f=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-f,p.z=0*g,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:f=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(m)}for(let v=0;v<=n;v++){let x=i+v*u*r,_=Math.sin(x),S=Math.cos(x);for(let M=0;M<=e.length-1;M++){d.x=e[M].x*_,d.y=e[M].y,d.z=e[M].x*S,a.push(d.x,d.y,d.z),h.x=v/n,h.y=M/(e.length-1),o.push(h.x,h.y);let C=l[3*M+0]*_,P=l[3*M+1],R=l[3*M+0]*S;c.push(C,P,R)}}for(let v=0;v<n;v++)for(let x=0;x<e.length-1;x++){let _=x+v*e.length,S=_,M=_+e.length,C=_+e.length+1,P=_+1;s.push(S,M,P),s.push(C,P,M)}this.setIndex(s),this.setAttribute("position",new Ne(a,3)),this.setAttribute("uv",new Ne(o,2)),this.setAttribute("normal",new Ne(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.points,e.segments,e.phiStart,e.phiLength)}},xc=class t extends Ri{constructor(e=1,n=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Bt=class t extends at{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=e/o,h=n/l,p=[],m=[],y=[],f=[];for(let g=0;g<u;g++){let v=g*h-a;for(let x=0;x<c;x++){let _=x*d-s;m.push(_,-v,0),y.push(0,0,1),f.push(x/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let x=v+c*g,_=v+c*(g+1),S=v+1+c*(g+1),M=v+1+c*g;p.push(x,_,M),p.push(_,S,M)}this.setIndex(p),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},bc=class t extends at{constructor(e=.5,n=1,i=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],u=[],d=e,h=(n-e)/(r=Math.max(1,r)),p=new W,m=new Me;for(let y=0;y<=r;y++){for(let f=0;f<=i;f++){let g=s+f/i*a;p.x=d*Math.cos(g),p.y=d*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/n+1)/2,m.y=(p.y/n+1)/2,u.push(m.x,m.y)}d+=h}for(let y=0;y<r;y++){let f=y*(i+1);for(let g=0;g<i;g++){let v=g+f,x=v,_=v+i+1,S=v+i+2,M=v+1;o.push(x,_,M),o.push(_,S,M)}}this.setIndex(o),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},_c=class t extends at{constructor(e=new Li([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};let i=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;function c(u){let d=r.length/3,h=u.extractPoints(n),p=h.shape,m=h.holes;Nn.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let v=m[f];Nn.isClockWise(v)===!0&&(m[f]=v.reverse())}let y=Nn.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let v=m[f];p=p.concat(v)}for(let f=0,g=p.length;f<g;f++){let v=p[f];r.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let f=0,g=y.length;f<g;f++){let v=y[f],x=v[0]+d,_=v[1]+d,S=v[2]+d;i.push(x,_,S),l+=3}}this.setIndex(i),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(s,3)),this.setAttribute("uv",new Ne(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(n,i){if(i.shapes=[],Array.isArray(n))for(let r=0,s=n.length;r<s;r++){let a=n[r];i.shapes.push(a.uuid)}else i.shapes.push(n.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,n){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=n[e.shapes[r]];i.push(a)}return new t(i,e.curveSegments)}},Mc=class t extends at{constructor(e=1,n=32,i=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new W,h=new W,p=[],m=[],y=[],f=[];for(let g=0;g<=i;g++){let v=[],x=g/i,_=0;g===0&&a===0?_=.5/n:g===i&&l===Math.PI&&(_=-.5/n);for(let S=0;S<=n;S++){let M=S/n;d.x=-e*Math.cos(r+M*s)*Math.sin(a+x*o),d.y=e*Math.cos(a+x*o),d.z=e*Math.sin(r+M*s)*Math.sin(a+x*o),m.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),f.push(M+_,1-x),v.push(c++)}u.push(v)}for(let g=0;g<i;g++)for(let v=0;v<n;v++){let x=u[g][v+1],_=u[g][v],S=u[g+1][v],M=u[g+1][v+1];(g!==0||a>0)&&p.push(x,_,M),(g!==i-1||l<Math.PI)&&p.push(_,S,M)}this.setIndex(p),this.setAttribute("position",new Ne(m,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Sc=class t extends Ri{constructor(e=1,n=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,n),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},wc=class t extends at{constructor(e=1,n=.4,i=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],u=new W,d=new W,h=new W;for(let p=0;p<=i;p++)for(let m=0;m<=r;m++){let y=m/r*s,f=p/i*Math.PI*2;d.x=(e+n*Math.cos(f))*Math.cos(y),d.y=(e+n*Math.cos(f))*Math.sin(y),d.z=n*Math.sin(f),o.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(m/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=r;m++){let y=(r+1)*p+m-1,f=(r+1)*(p-1)+m-1,g=(r+1)*(p-1)+m,v=(r+1)*p+m;a.push(y,f,v),a.push(f,g,v)}this.setIndex(a),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Tc=class t extends at{constructor(e=1,n=.4,i=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:n,tubularSegments:i,radialSegments:r,p:s,q:a},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],u=[],d=new W,h=new W,p=new W,m=new W,y=new W,f=new W,g=new W;for(let x=0;x<=i;++x){let _=x/i*s*Math.PI*2;v(_,s,a,e,p),v(_+.01,s,a,e,m),f.subVectors(m,p),g.addVectors(m,p),y.crossVectors(f,g),g.crossVectors(y,f),y.normalize(),g.normalize();for(let S=0;S<=r;++S){let M=S/r*Math.PI*2,C=-n*Math.cos(M),P=n*Math.sin(M);d.x=p.x+(C*g.x+P*y.x),d.y=p.y+(C*g.y+P*y.y),d.z=p.z+(C*g.z+P*y.z),l.push(d.x,d.y,d.z),h.subVectors(d,p).normalize(),c.push(h.x,h.y,h.z),u.push(x/i),u.push(S/r)}}for(let x=1;x<=i;x++)for(let _=1;_<=r;_++){let S=(r+1)*(x-1)+(_-1),M=(r+1)*x+(_-1),C=(r+1)*x+_,P=(r+1)*(x-1)+_;o.push(S,M,P),o.push(M,C,P)}function v(x,_,S,M,C){let P=Math.cos(x),R=Math.sin(x),L=S/_*x,X=Math.cos(L);C.x=M*(2+X)*.5*P,C.y=M*(2+X)*R*.5,C.z=M*Math.sin(L)*.5}this.setIndex(o),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ec=class t extends at{constructor(e=new Ra(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(n,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,l=new W,c=new Me,u=new W,d=[],h=[],p=[],m=[];function y(f){u=e.getPointAt(f/n,u);let g=a.normals[f],v=a.binormals[f];for(let x=0;x<=r;x++){let _=x/r*Math.PI*2,S=Math.sin(_),M=-Math.cos(_);l.x=M*g.x+S*v.x,l.y=M*g.y+S*v.y,l.z=M*g.z+S*v.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<n;f++)y(f);y(s===!1?n:0),(function(){for(let f=0;f<=n;f++)for(let g=0;g<=r;g++)c.x=f/n,c.y=g/r,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=n;f++)for(let g=1;g<=r;g++){let v=(r+1)*(f-1)+(g-1),x=(r+1)*f+(g-1),_=(r+1)*f+g,S=(r+1)*(f-1)+g;m.push(v,x,S),m.push(x,_,S)}})()})(),this.setIndex(m),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new gc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ac=class extends at{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let n=[],i=new Set,r=new W,s=new W;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let d=l[c],h=d.start;for(let p=h,m=h+d.count;p<m;p+=3)for(let y=0;y<3;y++){let f=o.getX(p+y),g=o.getX(p+(y+1)%3);r.fromBufferAttribute(a,f),s.fromBufferAttribute(a,g),Wy(r,s,i)===!0&&(n.push(r.x,r.y,r.z),n.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,d=3*o+(c+1)%3;r.fromBufferAttribute(a,u),s.fromBufferAttribute(a,d),Wy(r,s,i)===!0&&(n.push(r.x,r.y,r.z),n.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ne(n,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};A5=Object.freeze({__proto__:null,BoxGeometry:Jn,CapsuleGeometry:oc,CircleGeometry:lc,ConeGeometry:cc,CylinderGeometry:ei,DodecahedronGeometry:uc,EdgesGeometry:hc,ExtrudeGeometry:ur,IcosahedronGeometry:yc,LatheGeometry:ds,OctahedronGeometry:xc,PlaneGeometry:Bt,PolyhedronGeometry:Ri,RingGeometry:bc,ShapeGeometry:_c,SphereGeometry:Mc,TetrahedronGeometry:Sc,TorusGeometry:wc,TorusKnotGeometry:Tc,TubeGeometry:Ec,WireframeGeometry:Ac}),Cc=class extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rc=class extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};hr=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],e<r)break e}a=n.length;break t}if(!(e>=s)){let o=n[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pc=class extends hr{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ap,endingEnd:ap}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case op:s=e,o=2*n-i;break;case lp:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case op:a=e,l=2*i-n;break;case lp:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=n}let c=.5*(i-n),u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,m=(i-n)/(r-n),y=m*m,f=y*m,g=-h*f+2*h*y-h*m,v=(1+h)*f+(-1.5-2*h)*y+(-.5+h)*m+1,x=(-1-p)*f+(1.5+p)*y+.5*m,_=p*f-p*y;for(let S=0;S!==o;++S)s[S]=g*a[u+S]+v*a[c+S]+x*a[l+S]+_*a[d+S];return s}},Lc=class extends hr{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-n)/(r-n),d=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*d+a[l+h]*u;return s}},Ic=class extends hr{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Zt=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Kl(n,this.TimeBufferType),this.values=Kl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Kl(e.times,Array),values:Kl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case fa:n=this.InterpolantFactoryMethodDiscrete;break;case Ql:n=this.InterpolantFactoryMethodLinear;break;case Zl:n=this.InterpolantFactoryMethodSmooth}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return ke("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fa;case this.InterpolantFactoryMethodLinear:return Ql;case this.InterpolantFactoryMethodSmooth:return Zl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&cR(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Zl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,d=u-i,h=u+i;for(let p=0;p!==i;++p){let m=n[u+p];if(m!==n[d+p]||m!==n[h+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let h=0;h!==i;++h)n[d+h]=n[u+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=new this.constructor(this.name,e,n);return i.createInterpolant=this.createInterpolant,i}};Zt.prototype.ValueTypeName="",Zt.prototype.TimeBufferType=Float32Array,Zt.prototype.ValueBufferType=Float32Array,Zt.prototype.DefaultInterpolation=Ql;wi=class extends Zt{constructor(e,n,i){super(e,n,i)}};wi.prototype.ValueTypeName="bool",wi.prototype.ValueBufferType=Array,wi.prototype.DefaultInterpolation=fa,wi.prototype.InterpolantFactoryMethodLinear=void 0,wi.prototype.InterpolantFactoryMethodSmooth=void 0;Dc=class extends Zt{constructor(e,n,i,r){super(e,n,i,r)}};Dc.prototype.ValueTypeName="color";Nc=class extends Zt{constructor(e,n,i,r){super(e,n,i,r)}};Nc.prototype.ValueTypeName="number";Uc=class extends hr{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),c=e*o;for(let u=c+o;c!==u;c+=4)Qt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Na=class extends Zt{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new Uc(this.times,this.values,this.getValueSize(),e)}};Na.prototype.ValueTypeName="quaternion",Na.prototype.InterpolantFactoryMethodSmooth=void 0;Ti=class extends Zt{constructor(e,n,i){super(e,n,i)}};Ti.prototype.ValueTypeName="string",Ti.prototype.ValueBufferType=Array,Ti.prototype.DefaultInterpolation=fa,Ti.prototype.InterpolantFactoryMethodLinear=void 0,Ti.prototype.InterpolantFactoryMethodSmooth=void 0;Fc=class extends Zt{constructor(e,n,i,r){super(e,n,i,r)}};Fc.prototype.ValueTypeName="vector";kc=class{constructor(e,n,i){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){l++,a===!1&&r.onStart!==void 0&&r.onStart(u,o,l),a=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return s?s(u):u},this.setURLModifier=function(u){return s=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],m=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wx=new kc,Oc=class{constructor(e){this.manager=e!==void 0?e:Wx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Oc.DEFAULT_MATERIAL_NAME="__DEFAULT";C5=new Ue,R5=new W,P5=new W,L5=new Ue,I5=new W,D5=new W,Bc=class extends Ci{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},N5=new Ue,U5=new Ue,F5=new Ue,zc=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},k5=new W,O5=new Qt,B5=new W,z5=new W,V5=new W,G5=new W,H5=new Qt,W5=new W,j5=new W,cf="\\[\\]\\.:\\/",uR=new RegExp("["+cf+"]","g"),sp="[^"+cf+"]",hR="[^"+cf.replace("\\.","")+"]",dR=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",sp)+/(WCOD+)?/.source.replace("WCOD",hR)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sp)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sp)+"$"),pR=["material","materials","bones","map"],ct=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(uR,"")}static parseTrackName(e){let n=dR.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);pR.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void ke("PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material)return void Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0)return void Ke("PropertyBinding: Trying to update property for track: "+n.nodeName+"."+r+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=class{constructor(t,e,n){let i=n||ct.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray],ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];X5=new Float32Array(1),q5=new Ue,Y5=new Me,$5=new W,K5=new W,Z5=new W,J5=new W,Q5=new W,eL=new W,tL=new W,nL=new W,iL=new W,rL=new Ue,sL=new Ue,aL=new W,oL=new tt,lL=new tt,cL=new W,uL=new W,hL=new W,dL=new W,pL=new Ci,fL=new ln,mL=new W;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}})),typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181")});function pb(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function mR(t){let e=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),e.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let i=e.get(n);i&&(t.deleteBuffer(i.buffer),e.delete(n))},update:function(n,i){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let s=e.get(n);return void((!s||s.version<n.version)&&e.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}let r=e.get(n);if(r===void 0)e.set(n,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,u=t.createBuffer(),d;if(t.bindBuffer(a,u),t.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)d=t.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)d=t.HALF_FLOAT;else if(o instanceof Uint16Array)d=s.isFloat16BufferAttribute?t.HALF_FLOAT:t.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=t.SHORT;else if(o instanceof Uint32Array)d=t.UNSIGNED_INT;else if(o instanceof Int32Array)d=t.INT;else if(o instanceof Int8Array)d=t.BYTE;else if(o instanceof Uint8Array)d=t.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=t.UNSIGNED_BYTE}return{buffer:u,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(n,i));else if(r.version<n.version){if(r.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(t.bindBuffer(o,s),c.length===0)t.bufferSubData(o,0,l);else{c.sort((d,h)=>d.start-h.start);let u=0;for(let d=1;d<c.length;d++){let h=c[u],p=c[d];p.start<=h.start+h.count+1?h.count=Math.max(h.count,p.start+p.count-h.start):(++u,c[u]=p)}c.length=u+1;for(let d=0,h=c.length;d<h;d++){let p=c[d];t.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,n,i),r.version=n.version}}}}function vR(t,e,n,i,r,s,a){let o=new tt(0),l,c,u=s===!0?0:1,d=null,h=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?n:e).get(g)),g}function y(f,g){f.getRGB(au,of(t)),i.buffers.color.setClear(au.r,au.g,au.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),u=g,y(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(f){u=f,y(o,u)},render:function(f){let g=!1,v=m(f);v===null?y(o,u):v&&v.isColor&&(y(v,1),g=!0);let x=t.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||g)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))},addToRenderList:function(f,g){let v=m(g);v&&(v.isCubeTexture||v.mapping===ka)?(c===void 0&&(c=new gt(new Jn(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:yr(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,_,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),xr.copy(g.backgroundRotation),xr.x*=-1,xr.y*=-1,xr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gR.makeRotationFromEuler(xr)),c.material.toneMapped=nt.getTransfer(v.colorSpace)!==rt,d===v&&h===v.version&&p===t.toneMapping||(c.material.needsUpdate=!0,d=v,h=v.version,p=t.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new gt(new Bt(2,2),new At({name:"BackgroundMaterial",uniforms:yr(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=nt.getTransfer(v.colorSpace)!==rt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),d===v&&h===v.version&&p===t.toneMapping||(l.material.needsUpdate=!0,d=v,h=v.version,p=t.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function yR(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=c(null),s=r,a=!1;function o(g){return t.bindVertexArray(g)}function l(g){return t.deleteVertexArray(g)}function c(g){let v=[],x=[],_=[];for(let S=0;S<n;S++)v[S]=0,x[S]=0,_[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:x,attributeDivisors:_,object:g,attributes:{},index:null}}function u(){let g=s.newAttributes;for(let v=0,x=g.length;v<x;v++)g[v]=0}function d(g){h(g,0)}function h(g,v){let x=s.newAttributes,_=s.enabledAttributes,S=s.attributeDivisors;x[g]=1,_[g]===0&&(t.enableVertexAttribArray(g),_[g]=1),S[g]!==v&&(t.vertexAttribDivisor(g,v),S[g]=v)}function p(){let g=s.newAttributes,v=s.enabledAttributes;for(let x=0,_=v.length;x<_;x++)v[x]!==g[x]&&(t.disableVertexAttribArray(x),v[x]=0)}function m(g,v,x,_,S,M,C){C===!0?t.vertexAttribIPointer(g,v,x,S,M):t.vertexAttribPointer(g,v,x,_,S,M)}function y(){f(),a=!0,s!==r&&(s=r,o(s.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(g,v,x,_,S){let M=!1,C=(function(P,R,L){let X=L.wireframe===!0,V=i[P.id];V===void 0&&(V={},i[P.id]=V);let ie=V[R.id];ie===void 0&&(ie={},V[R.id]=ie);let B=ie[X];return B===void 0&&(B=c(t.createVertexArray()),ie[X]=B),B})(_,x,v);s!==C&&(s=C,o(s.object)),M=(function(P,R,L,X){let V=s.attributes,ie=R.attributes,B=0,q=L.getAttributes();for(let ne in q)if(q[ne].location>=0){let he=V[ne],Y=ie[ne];if(Y===void 0&&(ne==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),ne==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),he===void 0||he.attribute!==Y||Y&&he.data!==Y.data)return!0;B++}return s.attributesNum!==B||s.index!==X})(g,_,x,S),M&&(function(P,R,L,X){let V={},ie=R.attributes,B=0,q=L.getAttributes();for(let ne in q)if(q[ne].location>=0){let he=ie[ne];he===void 0&&(ne==="instanceMatrix"&&P.instanceMatrix&&(he=P.instanceMatrix),ne==="instanceColor"&&P.instanceColor&&(he=P.instanceColor));let Y={};Y.attribute=he,he&&he.data&&(Y.data=he.data),V[ne]=Y,B++}s.attributes=V,s.attributesNum=B,s.index=X})(g,_,x,S),S!==null&&e.update(S,t.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(P,R,L,X){u();let V=X.attributes,ie=L.getAttributes(),B=R.defaultAttributeValues;for(let q in ie){let ne=ie[q];if(ne.location>=0){let he=V[q];if(he===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(he=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(he=P.instanceColor)),he!==void 0){let Y=he.normalized,ee=he.itemSize,ce=e.get(he);if(ce===void 0)continue;let ae=ce.buffer,re=ce.type,Z=ce.bytesPerElement,H=re===t.INT||re===t.UNSIGNED_INT||he.gpuType===Zc;if(he.isInterleavedBufferAttribute){let te=he.data,de=te.stride,Q=he.offset;if(te.isInstancedInterleavedBuffer){for(let w=0;w<ne.locationSize;w++)h(ne.location+w,te.meshPerAttribute);P.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let w=0;w<ne.locationSize;w++)d(ne.location+w);t.bindBuffer(t.ARRAY_BUFFER,ae);for(let w=0;w<ne.locationSize;w++)m(ne.location+w,ee/ne.locationSize,re,Y,de*Z,(Q+ee/ne.locationSize*w)*Z,H)}else{if(he.isInstancedBufferAttribute){for(let te=0;te<ne.locationSize;te++)h(ne.location+te,he.meshPerAttribute);P.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let te=0;te<ne.locationSize;te++)d(ne.location+te);t.bindBuffer(t.ARRAY_BUFFER,ae);for(let te=0;te<ne.locationSize;te++)m(ne.location+te,ee/ne.locationSize,re,Y,ee*Z,ee/ne.locationSize*te*Z,H)}}else if(B!==void 0){let Y=B[q];if(Y!==void 0)switch(Y.length){case 2:t.vertexAttrib2fv(ne.location,Y);break;case 3:t.vertexAttrib3fv(ne.location,Y);break;case 4:t.vertexAttrib4fv(ne.location,Y);break;default:t.vertexAttrib1fv(ne.location,Y)}}}}p()})(g,v,x,_),S!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(S).buffer))},reset:y,resetDefaultState:f,dispose:function(){y();for(let g in i){let v=i[g];for(let x in v){let _=v[x];for(let S in _)l(_[S].object),delete _[S];delete v[x]}delete i[g]}},releaseStatesOfGeometry:function(g){if(i[g.id]===void 0)return;let v=i[g.id];for(let x in v){let _=v[x];for(let S in _)l(_[S].object),delete _[S];delete v[x]}delete i[g.id]},releaseStatesOfProgram:function(g){for(let v in i){let x=i[v];if(x[g.id]===void 0)continue;let _=x[g.id];for(let S in _)l(_[S].object),delete _[S];delete x[g.id]}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function xR(t,e,n){let i;function r(s,a,o){o!==0&&(t.drawArraysInstanced(i,s,a,o),n.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){t.drawArrays(i,s,a),n.update(a,i,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];n.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let u=0;u<s.length;u++)r(s[u],a[u],l[u]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let u=0;for(let d=0;d<o;d++)u+=a[d]*l[d];n.update(u,i,1)}}}function bR(t,e,n,i){let r;function s(h){if(h==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=n.precision!==void 0?n.precision:"highp",o=s(a);o!==a&&(ke("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=n.logarithmicDepthBuffer===!0,c=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),d=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(h){return h===wn||i.convert(h)===t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let p=h===mr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==ii&&i.convert(h)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&h!==Sn&&!p)},precision:a,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:t.getParameter(t.MAX_TEXTURE_SIZE),maxCubemapSize:t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:t.getParameter(t.MAX_VERTEX_ATTRIBS),maxVertexUniforms:t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:t.getParameter(t.MAX_VARYING_VECTORS),maxFragmentUniforms:t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:t.getParameter(t.MAX_SAMPLES)}}function _R(t){let e=this,n=null,i=0,r=!1,s=!1,a=new Dn,o=new Ge,l={value:null,needsUpdate:!1};function c(u,d,h,p){let m=u!==null?u.length:0,y=null;if(m!==0){if(y=l.value,p!==!0||y===null){let f=h+4*m,g=d.matrixWorldInverse;o.getNormalMatrix(g),(y===null||y.length<f)&&(y=new Float32Array(f));for(let v=0,x=h;v!==m;++v,x+=4)a.copy(u[v]).applyMatrix4(g,o),a.normal.toArray(y,x),y[x+3]=a.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,y}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let h=u.length!==0||d||i!==0||r;return r=d,i=u.length,h},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){n=c(u,d,0)},this.setState=function(u,d,h){let p=u.clippingPlanes,m=u.clipIntersection,y=u.clipShadows,f=t.get(u);if(!r||p===null||p.length===0||s&&!y)s?c(null):(function(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let g=s?0:i,v=4*g,x=f.clippingState||null;l.value=x,x=c(p,d,v,h);for(let _=0;_!==v;++_)x[_]=n[_];f.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function MR(t){let e=new WeakMap;function n(r,s){return s===Yc?r.mapping=ms:s===$c&&(r.mapping=pr),r}function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===Yc||s===$c){if(e.has(r))return n(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new rc(a.height);return o.fromEquirectangularTexture(t,r),e.set(r,o),r.addEventListener("dispose",i),n(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}function qx(t,e,n){let i=new on(t,e,n);return i.texture.mapping=ka,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ys(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function Yx(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cu(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function $x(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function cu(){return`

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
	`}function wR(t){let e=new WeakMap,n=null;function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===Yc||s===$c,o=s===ms||s===pr;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return n===null&&(n=new lu(t)),l=a?n.fromEquirectangular(r,l):n.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let u=r.image;return a&&u&&u.height>0||o&&u&&(function(d){let h=0,p=6;for(let m=0;m<p;m++)d[m]!==void 0&&h++;return h===p})(u)?(n===null&&(n=new lu(t)),l=a?n.fromEquirectangular(r):n.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function TR(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&as("WebGLRenderer: "+i+" extension not supported."),r}}}function ER(t,e,n,i){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);c.removeEventListener("dispose",a),delete r[c.id];let u=s.get(c);u&&(e.remove(u),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,n.memory.geometries--}function o(l){let c=[],u=l.index,d=l.attributes.position,h=0;if(u!==null){let y=u.array;h=u.version;for(let f=0,g=y.length;f<g;f+=3){let v=y[f+0],x=y[f+1],_=y[f+2];c.push(v,x,x,_,_,v)}}else{if(d===void 0)return;{let y=d.array;h=d.version;for(let f=0,g=y.length/3-1;f<g;f+=3){let v=f+0,x=f+1,_=f+2;c.push(v,x,x,_,_,v)}}}let p=new(sf(c)?_a:ba)(c,1);p.version=h;let m=s.get(l);m&&e.remove(m),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,n.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],t.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let u=l.index;u!==null&&c.version<u.version&&o(l)}else o(l);return s.get(l)}}}function AR(t,e,n){let i,r,s;function a(o,l,c){c!==0&&(t.drawElementsInstanced(i,l,r,o*s,c),n.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){t.drawElements(i,l,r,o*s),n.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let u=0;for(let d=0;d<c;d++)u+=l[d];n.update(u,i,1)},this.renderMultiDrawInstances=function(o,l,c,u){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let h=0;h<o.length;h++)a(o[h]/s,l[h],u[h]);else{d.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,u,0,c);let h=0;for(let p=0;p<c;p++)h+=l[p]*u[p];n.update(h,i,1)}}}function CR(t){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(n,i,r){switch(e.calls++,i){case t.TRIANGLES:e.triangles+=r*(n/3);break;case t.LINES:e.lines+=r*(n/2);break;case t.LINE_STRIP:e.lines+=r*(n-1);break;case t.LINE_LOOP:e.lines+=r*n;break;case t.POINTS:e.points+=r*n;break;default:Ke("WebGLInfo: Unknown draw mode:",i)}}}}function RR(t,e,n){let i=new WeakMap,r=new ot;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(a);if(d===void 0||d.count!==u){let P=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],v=0;h===!0&&(v=1),p===!0&&(v=2),m===!0&&(v=3);let x=a.attributes.position.count*v,_=1;x>e.maxTextureSize&&(_=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*_*4*u),M=new ya(S,x,_,u);M.type=Sn,M.needsUpdate=!0;let C=4*v;for(let R=0;R<u;R++){let L=y[R],X=f[R],V=g[R],ie=x*_*4*R;for(let B=0;B<L.count;B++){let q=B*C;h===!0&&(r.fromBufferAttribute(L,B),S[ie+q+0]=r.x,S[ie+q+1]=r.y,S[ie+q+2]=r.z,S[ie+q+3]=0),p===!0&&(r.fromBufferAttribute(X,B),S[ie+q+4]=r.x,S[ie+q+5]=r.y,S[ie+q+6]=r.z,S[ie+q+7]=0),m===!0&&(r.fromBufferAttribute(V,B),S[ie+q+8]=r.x,S[ie+q+9]=r.y,S[ie+q+10]=r.z,S[ie+q+11]=V.itemSize===4?r.w:1)}}d={count:u,texture:M,size:new Me(x,_)},i.set(a,d),a.addEventListener("dispose",P)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(t,"morphTexture",s.morphTexture,n);else{let h=0;for(let m=0;m<l.length;m++)h+=l[m];let p=a.morphTargetsRelative?1:1-h;o.getUniforms().setValue(t,"morphTargetBaseInfluence",p),o.getUniforms().setValue(t,"morphTargetInfluences",l)}o.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),o.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}}}function PR(t,e,n,i){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),n.remove(o.instanceMatrix),o.instanceColor!==null&&n.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(n.update(a.instanceMatrix,t.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,t.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let u=a.skeleton;r.get(u)!==o&&(u.update(),r.set(u,o))}return c},dispose:function(){r=new WeakMap}}}function bs(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=Zx[r];if(s===void 0&&(s=new Float32Array(r),Zx[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Ct(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Rt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function hu(t,e){let n=Jx[e];n===void 0&&(n=new Int32Array(e),Jx[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function LR(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function IR(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y||(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ct(n,e))return;t.uniform2fv(this.addr,e),Rt(n,e)}}function DR(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)n[0]===e.r&&n[1]===e.g&&n[2]===e.b||(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Ct(n,e))return;t.uniform3fv(this.addr,e),Rt(n,e)}}function NR(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ct(n,e))return;t.uniform4fv(this.addr,e),Rt(n,e)}}function UR(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ct(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Rt(n,e)}else{if(Ct(n,i))return;tb.set(i),t.uniformMatrix2fv(this.addr,!1,tb),Rt(n,i)}}function FR(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ct(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Rt(n,e)}else{if(Ct(n,i))return;eb.set(i),t.uniformMatrix3fv(this.addr,!1,eb),Rt(n,i)}}function kR(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ct(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Rt(n,e)}else{if(Ct(n,i))return;Qx.set(i),t.uniformMatrix4fv(this.addr,!1,Qx),Rt(n,i)}}function OR(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function BR(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y||(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ct(n,e))return;t.uniform2iv(this.addr,e),Rt(n,e)}}function zR(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ct(n,e))return;t.uniform3iv(this.addr,e),Rt(n,e)}}function VR(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ct(n,e))return;t.uniform4iv(this.addr,e),Rt(n,e)}}function GR(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function HR(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y||(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ct(n,e))return;t.uniform2uiv(this.addr,e),Rt(n,e)}}function WR(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ct(n,e))return;t.uniform3uiv(this.addr,e),Rt(n,e)}}function jR(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ct(n,e))return;t.uniform4uiv(this.addr,e),Rt(n,e)}}function XR(t,e,n){let i=this.cache,r=n.allocateTextureUnit(),s;i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),this.type===t.SAMPLER_2D_SHADOW?(Kx.compareFunction=nf,s=Kx):s=fb,n.setTexture2D(e||s,r)}function qR(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||gb,r)}function YR(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||vb,r)}function $R(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||mb,r)}function KR(t,e){t.uniform1fv(this.addr,e)}function ZR(t,e){let n=bs(e,this.size,2);t.uniform2fv(this.addr,n)}function JR(t,e){let n=bs(e,this.size,3);t.uniform3fv(this.addr,n)}function QR(t,e){let n=bs(e,this.size,4);t.uniform4fv(this.addr,n)}function e4(t,e){let n=bs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function t4(t,e){let n=bs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function n4(t,e){let n=bs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function i4(t,e){t.uniform1iv(this.addr,e)}function r4(t,e){t.uniform2iv(this.addr,e)}function s4(t,e){t.uniform3iv(this.addr,e)}function a4(t,e){t.uniform4iv(this.addr,e)}function o4(t,e){t.uniform1uiv(this.addr,e)}function l4(t,e){t.uniform2uiv(this.addr,e)}function c4(t,e){t.uniform3uiv(this.addr,e)}function u4(t,e){t.uniform4uiv(this.addr,e)}function h4(t,e,n){let i=this.cache,r=e.length,s=hu(n,r);Ct(i,s)||(t.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||fb,s[a])}function d4(t,e,n){let i=this.cache,r=e.length,s=hu(n,r);Ct(i,s)||(t.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||gb,s[a])}function p4(t,e,n){let i=this.cache,r=e.length,s=hu(n,r);Ct(i,s)||(t.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||vb,s[a])}function f4(t,e,n){let i=this.cache,r=e.length,s=hu(n,r);Ct(i,s)||(t.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||mb,s[a])}function nb(t,e){t.seq.push(e),t.map[e.id]=e}function m4(t,e,n){let i=t.name,r=i.length;for(gf.lastIndex=0;;){let s=gf.exec(i),a=gf.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){nb(n,c===void 0?new vf(o,t,e):new yf(o,t,e));break}{let u=n.map[o];u===void 0&&(u=new xf(o),nb(n,u)),n=u}}}function ib(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}function sb(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),u=[],d=Math.max(l-6,0),h=Math.min(l+6,c.length);for(let p=d;p<h;p++){let m=p+1;u.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return u.join(`
`)})(t.getShaderSource(e),a)}return r}function v4(t,e){let n=(function(i){nt._getMatrix(rb,nt.workingColorSpace,i);let r=`mat3( ${rb.elements.map(s=>s.toFixed(4))} )`;switch(nt.getTransfer(i)){case ma:return[r,"LinearTransferOETF"];case rt:return[r,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function y4(t,e){let n;switch(e){case vx:n="Linear";break;case yx:n="Reinhard";break;case xx:n="Cineon";break;case bx:n="ACESFilmic";break;case Mx:n="AgX";break;case Sx:n="Neutral";break;case _x:n="Custom";break;default:ke("WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function x4(){return nt.getLuminanceCoefficients(ou),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${ou.x.toFixed(4)}, ${ou.y.toFixed(4)}, ${ou.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ha(t){return t!==""}function ab(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ob(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function bf(t){return t.replace(b4,M4)}function M4(t,e){let n=je[e];if(n===void 0){let i=_4.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");n=je[i],ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return bf(n)}function lb(t){return t.replace(S4,w4)}function w4(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function cb(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function T4(t,e,n,i){let r=t.getContext(),s=n.defines,a=n.vertexShader,o=n.fragmentShader,l=(function(X){let V="SHADOWMAP_TYPE_BASIC";return X.shadowMapType===vp?V="SHADOWMAP_TYPE_PCF":X.shadowMapType===qy?V="SHADOWMAP_TYPE_PCF_SOFT":X.shadowMapType===Fn&&(V="SHADOWMAP_TYPE_VSM"),V})(n),c=(function(X){let V="ENVMAP_TYPE_CUBE";if(X.envMap)switch(X.envMapMode){case ms:case pr:V="ENVMAP_TYPE_CUBE";break;case ka:V="ENVMAP_TYPE_CUBE_UV"}return V})(n),u=(function(X){let V="ENVMAP_MODE_REFLECTION";return X.envMap&&X.envMapMode===pr&&(V="ENVMAP_MODE_REFRACTION"),V})(n),d=(function(X){let V="ENVMAP_BLENDING_NONE";if(X.envMap)switch(X.combine){case fx:V="ENVMAP_BLENDING_MULTIPLY";break;case mx:V="ENVMAP_BLENDING_MIX";break;case gx:V="ENVMAP_BLENDING_ADD"}return V})(n),h=(function(X){let V=X.envMapCubeUVHeight;if(V===null)return null;let ie=Math.log2(V)-2,B=1/V;return{texelWidth:1/(3*Math.max(Math.pow(2,ie),112)),texelHeight:B,maxMip:ie}})(n),p=(function(X){return[X.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",X.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)})(n),m=(function(X){let V=[];for(let ie in X){let B=X[ie];B!==!1&&V.push("#define "+ie+" "+B)}return V.join(`
`)})(s),y=r.createProgram(),f,g,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ha).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(Ha).join(`
`),g.length>0&&(g+=`
`)):(f=[cb(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),g=[cb(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ni?"#define TONE_MAPPING":"",n.toneMapping!==ni?je.tonemapping_pars_fragment:"",n.toneMapping!==ni?y4("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,v4("linearToOutputTexel",n.outputColorSpace),x4(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ha).join(`
`)),a=bf(a),a=ab(a,n),a=ob(a,n),o=bf(o),o=ab(o,n),o=ob(o,n),a=lb(a),o=lb(o),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",n.glslVersion===rf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===rf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=v+f+a,_=v+g+o,S=ib(r,r.VERTEX_SHADER,x),M=ib(r,r.FRAGMENT_SHADER,_);function C(X){if(t.debug.checkShaderErrors){let V=r.getProgramInfoLog(y)||"",ie=r.getShaderInfoLog(S)||"",B=r.getShaderInfoLog(M)||"",q=V.trim(),ne=ie.trim(),he=B.trim(),Y=!0,ee=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(Y=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,y,S,M);else{let ce=sb(r,S,"vertex"),ae=sb(r,M,"fragment");Ke("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+q+`
`+ce+`
`+ae)}else q!==""?ke("WebGLProgram: Program Info Log:",q):ne!==""&&he!==""||(ee=!1);ee&&(X.diagnostics={runnable:Y,programLog:q,vertexShader:{log:ne,prefix:f},fragmentShader:{log:he,prefix:g}})}r.deleteShader(S),r.deleteShader(M),P=new xs(r,y),R=(function(V,ie){let B={},q=V.getProgramParameter(ie,V.ACTIVE_ATTRIBUTES);for(let ne=0;ne<q;ne++){let he=V.getActiveAttrib(ie,ne),Y=he.name,ee=1;he.type===V.FLOAT_MAT2&&(ee=2),he.type===V.FLOAT_MAT3&&(ee=3),he.type===V.FLOAT_MAT4&&(ee=4),B[Y]={type:he.type,location:V.getAttribLocation(ie,Y),locationSize:ee}}return B})(r,y)}let P,R;r.attachShader(y,S),r.attachShader(y,M),n.index0AttributeName!==void 0?r.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y),this.getUniforms=function(){return P===void 0&&C(this),P},this.getAttributes=function(){return R===void 0&&C(this),R};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(y,37297)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=g4++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=M,this}function A4(t,e,n,i,r,s,a){let o=new xa,l=new _f,c=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures,p=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,v,x,_){let S=x.fog,M=_.geometry,C=f.isMeshStandardMaterial?x.environment:null,P=(f.isMeshStandardMaterial?n:e).get(f.envMap||C),R=P&&P.mapping===ka?P.image.height:null,L=m[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&ke("WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let X=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,V=X!==void 0?X.length:0,ie,B,q,ne,he=0;if(M.morphAttributes.position!==void 0&&(he=1),M.morphAttributes.normal!==void 0&&(he=2),M.morphAttributes.color!==void 0&&(he=3),L){let U=On[L];ie=U.vertexShader,B=U.fragmentShader}else ie=f.vertexShader,B=f.fragmentShader,l.update(f),q=l.getVertexShaderID(f),ne=l.getFragmentShaderID(f);let Y=t.getRenderTarget(),ee=t.state.buffers.depth.getReversed(),ce=_.isInstancedMesh===!0,ae=_.isBatchedMesh===!0,re=!!f.map,Z=!!f.matcap,H=!!P,te=!!f.aoMap,de=!!f.lightMap,Q=!!f.bumpMap,w=!!f.normalMap,T=!!f.displacementMap,z=!!f.emissiveMap,F=!!f.metalnessMap,b=!!f.roughnessMap,A=f.anisotropy>0,k=f.clearcoat>0,I=f.dispersion>0,E=f.iridescence>0,N=f.sheen>0,$=f.transmission>0,D=A&&!!f.anisotropyMap,j=k&&!!f.clearcoatMap,K=k&&!!f.clearcoatNormalMap,oe=k&&!!f.clearcoatRoughnessMap,fe=E&&!!f.iridescenceMap,be=E&&!!f.iridescenceThicknessMap,Ee=N&&!!f.sheenColorMap,_e=N&&!!f.sheenRoughnessMap,Ce=!!f.specularMap,ve=!!f.specularColorMap,ye=!!f.specularIntensityMap,G=$&&!!f.transmissionMap,se=$&&!!f.thicknessMap,J=!!f.gradientMap,ge=!!f.alphaMap,Se=f.alphaTest>0,Pe=!!f.alphaHash,Re=!!f.extensions,Fe=ni;f.toneMapped&&(Y!==null&&Y.isXRRenderTarget!==!0||(Fe=t.toneMapping));let We={shaderID:L,shaderType:f.type,shaderName:f.name,vertexShader:ie,fragmentShader:B,defines:f.defines,customVertexShaderID:q,customFragmentShaderID:ne,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:ae,batchingColor:ae&&_._colorsTexture!==null,instancing:ce,instancingColor:ce&&_.instanceColor!==null,instancingMorph:ce&&_.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Y===null?t.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:nr,alphaToCoverage:!!f.alphaToCoverage,map:re,matcap:Z,envMap:H,envMapMode:H&&P.mapping,envMapCubeUVHeight:R,aoMap:te,lightMap:de,bumpMap:Q,normalMap:w,displacementMap:h&&T,emissiveMap:z,normalMapObjectSpace:w&&f.normalMapType===Rx,normalMapTangentSpace:w&&f.normalMapType===Cx,metalnessMap:F,roughnessMap:b,anisotropy:A,anisotropyMap:D,clearcoat:k,clearcoatMap:j,clearcoatNormalMap:K,clearcoatRoughnessMap:oe,dispersion:I,iridescence:E,iridescenceMap:fe,iridescenceThicknessMap:be,sheen:N,sheenColorMap:Ee,sheenRoughnessMap:_e,specularMap:Ce,specularColorMap:ve,specularIntensityMap:ye,transmission:$,transmissionMap:G,thicknessMap:se,gradientMap:J,opaque:f.transparent===!1&&f.blending===Ua&&f.alphaToCoverage===!1,alphaMap:ge,alphaTest:Se,alphaHash:Pe,combine:f.combine,mapUv:re&&y(f.map.channel),aoMapUv:te&&y(f.aoMap.channel),lightMapUv:de&&y(f.lightMap.channel),bumpMapUv:Q&&y(f.bumpMap.channel),normalMapUv:w&&y(f.normalMap.channel),displacementMapUv:T&&y(f.displacementMap.channel),emissiveMapUv:z&&y(f.emissiveMap.channel),metalnessMapUv:F&&y(f.metalnessMap.channel),roughnessMapUv:b&&y(f.roughnessMap.channel),anisotropyMapUv:D&&y(f.anisotropyMap.channel),clearcoatMapUv:j&&y(f.clearcoatMap.channel),clearcoatNormalMapUv:K&&y(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&y(f.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&y(f.iridescenceMap.channel),iridescenceThicknessMapUv:be&&y(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&y(f.sheenColorMap.channel),sheenRoughnessMapUv:_e&&y(f.sheenRoughnessMap.channel),specularMapUv:Ce&&y(f.specularMap.channel),specularColorMapUv:ve&&y(f.specularColorMap.channel),specularIntensityMapUv:ye&&y(f.specularIntensityMap.channel),transmissionMapUv:G&&y(f.transmissionMap.channel),thicknessMapUv:se&&y(f.thicknessMap.channel),alphaMapUv:ge&&y(f.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(w||A),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!M.attributes.uv&&(re||ge),fog:!!S,useFog:f.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:_.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:he,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:t.shadowMap.enabled&&v.length>0,shadowMapType:t.shadowMap.type,toneMapping:Fe,decodeVideoTexture:re&&f.map.isVideoTexture===!0&&nt.getTransfer(f.map.colorSpace)===rt,decodeVideoTextureEmissive:z&&f.emissiveMap.isVideoTexture===!0&&nt.getTransfer(f.emissiveMap.colorSpace)===rt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===kn,flipSided:f.side===tn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Re&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&f.extensions.multiDraw===!0||ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let v in f.defines)g.push(v),g.push(f.defines[v]);return f.isRawShaderMaterial===!1&&((function(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)})(g,f),(function(v,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),v.push(o.mask)})(g,f),g.push(t.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],v;if(g){let x=On[g];v=zx.clone(x.uniforms)}else v=f.uniforms;return v},acquireProgram:function(f,g){let v;for(let x=0,_=u.length;x<_;x++){let S=u[x];if(S.cacheKey===g){v=S,++v.usedTimes;break}}return v===void 0&&(v=new T4(t,g,f,s),u.push(v)),v},releaseProgram:function(f){if(--f.usedTimes===0){let g=u.indexOf(f);u[g]=u[u.length-1],u.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:u,dispose:function(){l.dispose()}}}function C4(){let t=new WeakMap;return{has:function(e){return t.has(e)},get:function(e){let n=t.get(e);return n===void 0&&(n={},t.set(e,n)),n},remove:function(e){t.delete(e)},update:function(e,n,i){t.get(e)[n]=i},dispose:function(){t=new WeakMap}}}function R4(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function ub(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function hb(){let t=[],e=0,n=[],i=[],r=[];function s(a,o,l,c,u,d){let h=t[e];return h===void 0?(h={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:u,group:d},t[e]=h):(h.id=a.id,h.object=a,h.geometry=o,h.material=l,h.groupOrder=c,h.renderOrder=a.renderOrder,h.z=u,h.group=d),e++,h}return{opaque:n,transmissive:i,transparent:r,init:function(){e=0,n.length=0,i.length=0,r.length=0},push:function(a,o,l,c,u,d){let h=s(a,o,l,c,u,d);l.transmission>0?i.push(h):l.transparent===!0?r.push(h):n.push(h)},unshift:function(a,o,l,c,u,d){let h=s(a,o,l,c,u,d);l.transmission>0?i.unshift(h):l.transparent===!0?r.unshift(h):n.unshift(h)},finish:function(){for(let a=e,o=t.length;a<o;a++){let l=t[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){n.length>1&&n.sort(a||R4),i.length>1&&i.sort(o||ub),r.length>1&&r.sort(o||ub)}}}function P4(){let t=new WeakMap;return{get:function(e,n){let i=t.get(e),r;return i===void 0?(r=new hb,t.set(e,[r])):n>=i.length?(r=new hb,i.push(r)):r=i[n],r},dispose:function(){t=new WeakMap}}}function L4(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new W,color:new tt};break;case"SpotLight":n={position:new W,direction:new W,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new W,color:new tt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new W,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":n={color:new tt,position:new W,halfWidth:new W,halfHeight:new W}}return t[e.id]=n,n}}}function D4(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function N4(t){let e=new L4,n=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new W);let r=new W,s=new Ue,a=new Ue;return{setup:function(o){let l=0,c=0,u=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let d=0,h=0,p=0,m=0,y=0,f=0,g=0,v=0,x=0,_=0,S=0;o.sort(D4);for(let C=0,P=o.length;C<P;C++){let R=o[C],L=R.color,X=R.intensity,V=R.distance,ie=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)l+=L.r*X,c+=L.g*X,u+=L.b*X;else if(R.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(R.sh.coefficients[B],X);S++}else if(R.isDirectionalLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,ne=n.get(R);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,i.directionalShadow[d]=ne,i.directionalShadowMap[d]=ie,i.directionalShadowMatrix[d]=R.shadow.matrix,f++}i.directional[d]=B,d++}else if(R.isSpotLight){let B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(L).multiplyScalar(X),B.distance=V,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,i.spot[p]=B;let q=R.shadow;if(R.map&&(i.spotLightMap[x]=R.map,x++,q.updateMatrices(R),R.castShadow&&_++),i.spotLightMatrix[p]=q.matrix,R.castShadow){let ne=n.get(R);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,i.spotShadow[p]=ne,i.spotShadowMap[p]=ie,v++}p++}else if(R.isRectAreaLight){let B=e.get(R);B.color.copy(L).multiplyScalar(X),B.halfWidth.set(.5*R.width,0,0),B.halfHeight.set(0,.5*R.height,0),i.rectArea[m]=B,m++}else if(R.isPointLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){let q=R.shadow,ne=n.get(R);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,ne.shadowCameraNear=q.camera.near,ne.shadowCameraFar=q.camera.far,i.pointShadow[h]=ne,i.pointShadowMap[h]=ie,i.pointShadowMatrix[h]=R.shadow.matrix,g++}i.point[h]=B,h++}else if(R.isHemisphereLight){let B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(X),B.groundColor.copy(R.groundColor).multiplyScalar(X),i.hemi[y]=B,y++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=u;let M=i.hash;M.directionalLength===d&&M.pointLength===h&&M.spotLength===p&&M.rectAreaLength===m&&M.hemiLength===y&&M.numDirectionalShadows===f&&M.numPointShadows===g&&M.numSpotShadows===v&&M.numSpotMaps===x&&M.numLightProbes===S||(i.directional.length=d,i.spot.length=p,i.rectArea.length=m,i.point.length=h,i.hemi.length=y,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=v+x-_,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=S,M.directionalLength=d,M.pointLength=h,M.spotLength=p,M.rectAreaLength=m,M.hemiLength=y,M.numDirectionalShadows=f,M.numPointShadows=g,M.numSpotShadows=v,M.numSpotMaps=x,M.numLightProbes=S,i.version=I4++)},setupView:function(o,l){let c=0,u=0,d=0,h=0,p=0,m=l.matrixWorldInverse;for(let y=0,f=o.length;y<f;y++){let g=o[y];if(g.isDirectionalLight){let v=i.directional[c];v.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),c++}else if(g.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(g.isRectAreaLight){let v=i.rectArea[h];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),a.identity(),s.copy(g.matrixWorld),s.premultiply(m),a.extractRotation(s),v.halfWidth.set(.5*g.width,0,0),v.halfHeight.set(0,.5*g.height,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),h++}else if(g.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(g.matrixWorld),v.position.applyMatrix4(m),u++}else if(g.isHemisphereLight){let v=i.hemi[p];v.direction.setFromMatrixPosition(g.matrixWorld),v.direction.transformDirection(m),p++}}},state:i}}function db(t){let e=new N4(t),n=[],i=[],r={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,n.length=0,i.length=0},state:r,setupLights:function(){e.setup(n)},setupLightsView:function(s){e.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function U4(t){let e=new WeakMap;return{get:function(n,i=0){let r=e.get(n),s;return r===void 0?(s=new db(t),e.set(n,[s])):i>=r.length?(s=new db(t),r.push(s)):s=r[i],s},dispose:function(){e=new WeakMap}}}function F4(t,e,n){let i=new ar,r=new Me,s=new Me,a=new ot,o=new Cc({depthPacking:Ax}),l=new Rc,c={},u=n.maxTextureSize,d={[ps]:tn,[tn]:ps,[kn]:kn},h=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let m=new at;m.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new gt(m,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vp;let g=this.type;function v(M,C){let P=e.update(y);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new on(r.x,r.y)),h.uniforms.shadow_pass.value=M.map.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(C,null,P,h,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(C,null,P,p,y,null)}function x(M,C,P,R){let L=null,X=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(X!==void 0)L=X;else if(L=P.isPointLight===!0?l:o,t.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let V=L.uuid,ie=C.uuid,B=c[V];B===void 0&&(B={},c[V]=B);let q=B[ie];q===void 0&&(q=L.clone(),B[ie]=q,C.addEventListener("dispose",S)),L=q}return L.visible=C.visible,L.wireframe=C.wireframe,L.side=R===Fn?C.shadowSide!==null?C.shadowSide:C.side:C.shadowSide!==null?C.shadowSide:d[C.side],L.alphaMap=C.alphaMap,L.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,L.map=C.map,L.clipShadows=C.clipShadows,L.clippingPlanes=C.clippingPlanes,L.clipIntersection=C.clipIntersection,L.displacementMap=C.displacementMap,L.displacementScale=C.displacementScale,L.displacementBias=C.displacementBias,L.wireframeLinewidth=C.wireframeLinewidth,L.linewidth=C.linewidth,P.isPointLight===!0&&L.isMeshDistanceMaterial===!0&&(t.properties.get(L).light=P),L}function _(M,C,P,R,L){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Fn)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);let V=e.update(M),ie=M.material;if(Array.isArray(ie)){let B=V.groups;for(let q=0,ne=B.length;q<ne;q++){let he=B[q],Y=ie[he.materialIndex];if(Y&&Y.visible){let ee=x(M,Y,R,L);M.onBeforeShadow(t,M,C,P,V,ee,he),t.renderBufferDirect(P,null,V,ee,M,he),M.onAfterShadow(t,M,C,P,V,ee,he)}}}else if(ie.visible){let B=x(M,ie,R,L);M.onBeforeShadow(t,M,C,P,V,B,null),t.renderBufferDirect(P,null,V,B,M,null),M.onAfterShadow(t,M,C,P,V,B,null)}}let X=M.children;for(let V=0,ie=X.length;V<ie;V++)_(X[V],C,P,R,L)}function S(M){M.target.removeEventListener("dispose",S);for(let C in c){let P=c[C],R=M.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}this.render=function(M,C,P){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;let R=t.getRenderTarget(),L=t.getActiveCubeFace(),X=t.getActiveMipmapLevel(),V=t.state;V.setBlending(ti),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let ie=g!==Fn&&this.type===Fn,B=g===Fn&&this.type!==Fn;for(let q=0,ne=M.length;q<ne;q++){let he=M[q],Y=he.shadow;if(Y===void 0){ke("WebGLShadowMap:",he,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let ee=Y.getFrameExtents();if(r.multiply(ee),s.copy(Y.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ee.x),r.x=s.x*ee.x,Y.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ee.y),r.y=s.y*ee.y,Y.mapSize.y=s.y)),Y.map===null||ie===!0||B===!0){let ae=this.type!==Fn?{minFilter:Un,magFilter:Un}:{};Y.map!==null&&Y.map.dispose(),Y.map=new on(r.x,r.y,ae),Y.map.texture.name=he.name+".shadowMap",Y.camera.updateProjectionMatrix()}t.setRenderTarget(Y.map),t.clear();let ce=Y.getViewportCount();for(let ae=0;ae<ce;ae++){let re=Y.getViewport(ae);a.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),V.viewport(a),Y.updateMatrices(he,ae),i=Y.getFrustum(),_(C,P,Y.camera,he,this.type)}Y.isPointLightShadow!==!0&&this.type===Fn&&v(Y,P),Y.needsUpdate=!1}g=this.type,f.needsUpdate=!1,t.setRenderTarget(R,L,X)}}function O4(t,e){let n=new function(){let b=!1,A=new ot,k=null,I=new ot(0,0,0,0);return{setMask:function(E){k===E||b||(t.colorMask(E,E,E,E),k=E)},setLocked:function(E){b=E},setClear:function(E,N,$,D,j){j===!0&&(E*=D,N*=D,$*=D),A.set(E,N,$,D),I.equals(A)===!1&&(t.clearColor(E,N,$,D),I.copy(A))},reset:function(){b=!1,k=null,I.set(-1,0,0,0)}}},i=new function(){let b=!1,A=!1,k=null,I=null,E=null;return{setReversed:function(N){if(A!==N){let $=e.get("EXT_clip_control");N?$.clipControlEXT($.LOWER_LEFT_EXT,$.ZERO_TO_ONE_EXT):$.clipControlEXT($.LOWER_LEFT_EXT,$.NEGATIVE_ONE_TO_ONE_EXT),A=N;let D=E;E=null,this.setClear(D)}},getReversed:function(){return A},setTest:function(N){N?H(t.DEPTH_TEST):te(t.DEPTH_TEST)},setMask:function(N){k===N||b||(t.depthMask(N),k=N)},setFunc:function(N){if(A&&(N=k4[N]),I!==N){switch(N){case Vc:t.depthFunc(t.NEVER);break;case Gc:t.depthFunc(t.ALWAYS);break;case Hc:t.depthFunc(t.LESS);break;case Fa:t.depthFunc(t.LEQUAL);break;case Wc:t.depthFunc(t.EQUAL);break;case jc:t.depthFunc(t.GEQUAL);break;case Xc:t.depthFunc(t.GREATER);break;case qc:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}I=N}},setLocked:function(N){b=N},setClear:function(N){E!==N&&(A&&(N=1-N),t.clearDepth(N),E=N)},reset:function(){b=!1,k=null,I=null,E=null,A=!1}}},r=new function(){let b=!1,A=null,k=null,I=null,E=null,N=null,$=null,D=null,j=null;return{setTest:function(K){b||(K?H(t.STENCIL_TEST):te(t.STENCIL_TEST))},setMask:function(K){A===K||b||(t.stencilMask(K),A=K)},setFunc:function(K,oe,fe){k===K&&I===oe&&E===fe||(t.stencilFunc(K,oe,fe),k=K,I=oe,E=fe)},setOp:function(K,oe,fe){N===K&&$===oe&&D===fe||(t.stencilOp(K,oe,fe),N=K,$=oe,D=fe)},setLocked:function(K){b=K},setClear:function(K){j!==K&&(t.clearStencil(K),j=K)},reset:function(){b=!1,A=null,k=null,I=null,E=null,N=null,$=null,D=null,j=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,u=[],d=null,h=!1,p=null,m=null,y=null,f=null,g=null,v=null,x=null,_=new tt(0,0,0),S=0,M=!1,C=null,P=null,R=null,L=null,X=null,V=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,B=0,q=t.getParameter(t.VERSION);q.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(q)[1]),ie=B>=1):q.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),ie=B>=2);let ne=null,he={},Y=t.getParameter(t.SCISSOR_BOX),ee=t.getParameter(t.VIEWPORT),ce=new ot().fromArray(Y),ae=new ot().fromArray(ee);function re(b,A,k,I){let E=new Uint8Array(4),N=t.createTexture();t.bindTexture(b,N),t.texParameteri(b,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(b,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let $=0;$<k;$++)b===t.TEXTURE_3D||b===t.TEXTURE_2D_ARRAY?t.texImage3D(A,0,t.RGBA,1,1,I,0,t.RGBA,t.UNSIGNED_BYTE,E):t.texImage2D(A+$,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,E);return N}let Z={};function H(b){o[b]!==!0&&(t.enable(b),o[b]=!0)}function te(b){o[b]!==!1&&(t.disable(b),o[b]=!1)}Z[t.TEXTURE_2D]=re(t.TEXTURE_2D,t.TEXTURE_2D,1),Z[t.TEXTURE_CUBE_MAP]=re(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[t.TEXTURE_2D_ARRAY]=re(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Z[t.TEXTURE_3D]=re(t.TEXTURE_3D,t.TEXTURE_3D,1,1),n.setClear(0,0,0,1),i.setClear(1),r.setClear(0),H(t.DEPTH_TEST),i.setFunc(Fa),T(!1),z(gp),H(t.CULL_FACE),w(ti);let de={[fs]:t.FUNC_ADD,[$y]:t.FUNC_SUBTRACT,[Ky]:t.FUNC_REVERSE_SUBTRACT};de[Zy]=t.MIN,de[Jy]=t.MAX;let Q={[Qy]:t.ZERO,[ex]:t.ONE,[tx]:t.SRC_COLOR,[ix]:t.SRC_ALPHA,[cx]:t.SRC_ALPHA_SATURATE,[ox]:t.DST_COLOR,[sx]:t.DST_ALPHA,[nx]:t.ONE_MINUS_SRC_COLOR,[rx]:t.ONE_MINUS_SRC_ALPHA,[lx]:t.ONE_MINUS_DST_COLOR,[ax]:t.ONE_MINUS_DST_ALPHA,[ux]:t.CONSTANT_COLOR,[hx]:t.ONE_MINUS_CONSTANT_COLOR,[dx]:t.CONSTANT_ALPHA,[px]:t.ONE_MINUS_CONSTANT_ALPHA};function w(b,A,k,I,E,N,$,D,j,K){if(b!==ti){if(h===!1&&(H(t.BLEND),h=!0),b===Yy)E=E||A,N=N||k,$=$||I,A===m&&E===g||(t.blendEquationSeparate(de[A],de[E]),m=A,g=E),k===y&&I===f&&N===v&&$===x||(t.blendFuncSeparate(Q[k],Q[I],Q[N],Q[$]),y=k,f=I,v=N,x=$),D.equals(_)!==!1&&j===S||(t.blendColor(D.r,D.g,D.b,j),_.copy(D),S=j),p=b,M=!1;else if(b!==p||K!==M){if(m===fs&&g===fs||(t.blendEquation(t.FUNC_ADD),m=fs,g=fs),K)switch(b){case Ua:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case dr:t.blendFunc(t.ONE,t.ONE);break;case yp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case xp:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Ke("WebGLState: Invalid blending: ",b)}else switch(b){case Ua:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case dr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case yp:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xp:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",b)}y=null,f=null,v=null,x=null,_.set(0,0,0),S=0,p=b,M=K}}else h===!0&&(te(t.BLEND),h=!1)}function T(b){C!==b&&(b?t.frontFace(t.CW):t.frontFace(t.CCW),C=b)}function z(b){b!==jy?(H(t.CULL_FACE),b!==P&&(b===gp?t.cullFace(t.BACK):b===Xy?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):te(t.CULL_FACE),P=b}function F(b,A,k){b?(H(t.POLYGON_OFFSET_FILL),L===A&&X===k||(t.polygonOffset(A,k),L=A,X=k)):te(t.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:i,stencil:r},enable:H,disable:te,bindFramebuffer:function(b,A){return l[b]!==A&&(t.bindFramebuffer(b,A),l[b]=A,b===t.DRAW_FRAMEBUFFER&&(l[t.FRAMEBUFFER]=A),b===t.FRAMEBUFFER&&(l[t.DRAW_FRAMEBUFFER]=A),!0)},drawBuffers:function(b,A){let k=u,I=!1;if(b){k=c.get(A),k===void 0&&(k=[],c.set(A,k));let E=b.textures;if(k.length!==E.length||k[0]!==t.COLOR_ATTACHMENT0){for(let N=0,$=E.length;N<$;N++)k[N]=t.COLOR_ATTACHMENT0+N;k.length=E.length,I=!0}}else k[0]!==t.BACK&&(k[0]=t.BACK,I=!0);I&&t.drawBuffers(k)},useProgram:function(b){return d!==b&&(t.useProgram(b),d=b,!0)},setBlending:w,setMaterial:function(b,A){b.side===kn?te(t.CULL_FACE):H(t.CULL_FACE);let k=b.side===tn;A&&(k=!k),T(k),b.blending===Ua&&b.transparent===!1?w(ti):w(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),i.setFunc(b.depthFunc),i.setTest(b.depthTest),i.setMask(b.depthWrite),n.setMask(b.colorWrite);let I=b.stencilWrite;r.setTest(I),I&&(r.setMask(b.stencilWriteMask),r.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),r.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),F(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?H(t.SAMPLE_ALPHA_TO_COVERAGE):te(t.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:T,setCullFace:z,setLineWidth:function(b){b!==R&&(ie&&t.lineWidth(b),R=b)},setPolygonOffset:F,setScissorTest:function(b){b?H(t.SCISSOR_TEST):te(t.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=t.TEXTURE0+V-1),ne!==b&&(t.activeTexture(b),ne=b)},bindTexture:function(b,A,k){k===void 0&&(k=ne===null?t.TEXTURE0+V-1:ne);let I=he[k];I===void 0&&(I={type:void 0,texture:void 0},he[k]=I),I.type===b&&I.texture===A||(ne!==k&&(t.activeTexture(k),ne=k),t.bindTexture(b,A||Z[b]),I.type=b,I.texture=A)},unbindTexture:function(){let b=he[ne];b!==void 0&&b.type!==void 0&&(t.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{t.compressedTexImage2D(...arguments)}catch(b){b("WebGLState:",b)}},compressedTexImage3D:function(){try{t.compressedTexImage3D(...arguments)}catch(b){b("WebGLState:",b)}},texImage2D:function(){try{t.texImage2D(...arguments)}catch(b){b("WebGLState:",b)}},texImage3D:function(){try{t.texImage3D(...arguments)}catch(b){b("WebGLState:",b)}},updateUBOMapping:function(b,A){let k=a.get(A);k===void 0&&(k=new WeakMap,a.set(A,k));let I=k.get(b);I===void 0&&(I=t.getUniformBlockIndex(A,b.name),k.set(b,I))},uniformBlockBinding:function(b,A){let k=a.get(A).get(b);s.get(A)!==k&&(t.uniformBlockBinding(A,k,b.__bindingPointIndex),s.set(A,k))},texStorage2D:function(){try{t.texStorage2D(...arguments)}catch(b){b("WebGLState:",b)}},texStorage3D:function(){try{t.texStorage3D(...arguments)}catch(b){b("WebGLState:",b)}},texSubImage2D:function(){try{t.texSubImage2D(...arguments)}catch(b){b("WebGLState:",b)}},texSubImage3D:function(){try{t.texSubImage3D(...arguments)}catch(b){b("WebGLState:",b)}},compressedTexSubImage2D:function(){try{t.compressedTexSubImage2D(...arguments)}catch(b){b("WebGLState:",b)}},compressedTexSubImage3D:function(){try{t.compressedTexSubImage3D(...arguments)}catch(b){b("WebGLState:",b)}},scissor:function(b){ce.equals(b)===!1&&(t.scissor(b.x,b.y,b.z,b.w),ce.copy(b))},viewport:function(b){ae.equals(b)===!1&&(t.viewport(b.x,b.y,b.z,b.w),ae.copy(b))},reset:function(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),i.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),o={},ne=null,he={},l={},c=new WeakMap,u=[],d=null,h=!1,p=null,m=null,y=null,f=null,g=null,v=null,x=null,_=new tt(0,0,0),S=0,M=!1,C=null,P=null,R=null,L=null,X=null,ce.set(0,0,t.canvas.width,t.canvas.height),ae.set(0,0,t.canvas.width,t.canvas.height),n.reset(),i.reset(),r.reset()}}}function B4(t,e,n,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new Me,u=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,T){return p?new OffscreenCanvas(w,T):va("canvas")}function y(w,T,z){let F=1,b=Q(w);if((b.width>z||b.height>z)&&(F=z/Math.max(b.width,b.height)),F<1){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let A=Math.floor(F*b.width),k=Math.floor(F*b.height);d===void 0&&(d=m(A,k));let I=T?m(A,k):d;return I.width=A,I.height=k,I.getContext("2d").drawImage(w,0,0,A,k),ke("WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+A+"x"+k+")."),I}return"data"in w&&ke("WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),w}return w}function f(w){return w.generateMipmaps}function g(w){t.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?t.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function x(w,T,z,F,b=!1){if(w!==null){if(t[w]!==void 0)return t[w];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let A=T;if(T===t.RED&&(z===t.FLOAT&&(A=t.R32F),z===t.HALF_FLOAT&&(A=t.R16F),z===t.UNSIGNED_BYTE&&(A=t.R8)),T===t.RED_INTEGER&&(z===t.UNSIGNED_BYTE&&(A=t.R8UI),z===t.UNSIGNED_SHORT&&(A=t.R16UI),z===t.UNSIGNED_INT&&(A=t.R32UI),z===t.BYTE&&(A=t.R8I),z===t.SHORT&&(A=t.R16I),z===t.INT&&(A=t.R32I)),T===t.RG&&(z===t.FLOAT&&(A=t.RG32F),z===t.HALF_FLOAT&&(A=t.RG16F),z===t.UNSIGNED_BYTE&&(A=t.RG8)),T===t.RG_INTEGER&&(z===t.UNSIGNED_BYTE&&(A=t.RG8UI),z===t.UNSIGNED_SHORT&&(A=t.RG16UI),z===t.UNSIGNED_INT&&(A=t.RG32UI),z===t.BYTE&&(A=t.RG8I),z===t.SHORT&&(A=t.RG16I),z===t.INT&&(A=t.RG32I)),T===t.RGB_INTEGER&&(z===t.UNSIGNED_BYTE&&(A=t.RGB8UI),z===t.UNSIGNED_SHORT&&(A=t.RGB16UI),z===t.UNSIGNED_INT&&(A=t.RGB32UI),z===t.BYTE&&(A=t.RGB8I),z===t.SHORT&&(A=t.RGB16I),z===t.INT&&(A=t.RGB32I)),T===t.RGBA_INTEGER&&(z===t.UNSIGNED_BYTE&&(A=t.RGBA8UI),z===t.UNSIGNED_SHORT&&(A=t.RGBA16UI),z===t.UNSIGNED_INT&&(A=t.RGBA32UI),z===t.BYTE&&(A=t.RGBA8I),z===t.SHORT&&(A=t.RGBA16I),z===t.INT&&(A=t.RGBA32I)),T===t.RGB&&(z===t.UNSIGNED_INT_5_9_9_9_REV&&(A=t.RGB9_E5),z===t.UNSIGNED_INT_10F_11F_11F_REV&&(A=t.R11F_G11F_B10F)),T===t.RGBA){let k=b?ma:nt.getTransfer(F);z===t.FLOAT&&(A=t.RGBA32F),z===t.HALF_FLOAT&&(A=t.RGBA16F),z===t.UNSIGNED_BYTE&&(A=k===rt?t.SRGB8_ALPHA8:t.RGBA8),z===t.UNSIGNED_SHORT_4_4_4_4&&(A=t.RGBA4),z===t.UNSIGNED_SHORT_5_5_5_1&&(A=t.RGB5_A1)}return A!==t.R16F&&A!==t.R32F&&A!==t.RG16F&&A!==t.RG32F&&A!==t.RGBA16F&&A!==t.RGBA32F||e.get("EXT_color_buffer_float"),A}function _(w,T){let z;return w?T===null||T===fr||T===vs?z=t.DEPTH24_STENCIL8:T===Sn?z=t.DEPTH32F_STENCIL8:T===gs&&(z=t.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fr||T===vs?z=t.DEPTH_COMPONENT24:T===Sn?z=t.DEPTH_COMPONENT32F:T===gs&&(z=t.DEPTH_COMPONENT16),z}function S(w,T){return f(w)===!0||w.isFramebufferTexture&&w.minFilter!==Un&&w.minFilter!==jt?Math.log2(Math.max(T.width,T.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?T.mipmaps.length:1}function M(w){let T=w.target;T.removeEventListener("dispose",M),(function(z){let F=i.get(z);if(F.__webglInit===void 0)return;let b=z.source,A=h.get(b);if(A){let k=A[F.__cacheKey];k.usedTimes--,k.usedTimes===0&&P(z),Object.keys(A).length===0&&h.delete(b)}i.remove(z)})(T),T.isVideoTexture&&u.delete(T)}function C(w){let T=w.target;T.removeEventListener("dispose",C),(function(z){let F=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(F.__webglFramebuffer[A]))for(let k=0;k<F.__webglFramebuffer[A].length;k++)t.deleteFramebuffer(F.__webglFramebuffer[A][k]);else t.deleteFramebuffer(F.__webglFramebuffer[A]);F.__webglDepthbuffer&&t.deleteRenderbuffer(F.__webglDepthbuffer[A])}else{if(Array.isArray(F.__webglFramebuffer))for(let A=0;A<F.__webglFramebuffer.length;A++)t.deleteFramebuffer(F.__webglFramebuffer[A]);else t.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&t.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&t.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let A=0;A<F.__webglColorRenderbuffer.length;A++)F.__webglColorRenderbuffer[A]&&t.deleteRenderbuffer(F.__webglColorRenderbuffer[A]);F.__webglDepthRenderbuffer&&t.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let b=z.textures;for(let A=0,k=b.length;A<k;A++){let I=i.get(b[A]);I.__webglTexture&&(t.deleteTexture(I.__webglTexture),a.memory.textures--),i.remove(b[A])}i.remove(z)})(T)}function P(w){let T=i.get(w);t.deleteTexture(T.__webglTexture);let z=w.source;delete h.get(z)[T.__cacheKey],a.memory.textures--}let R=0;function L(w,T){let z=i.get(w);if(w.isVideoTexture&&(function(F){let b=a.render.frame;u.get(F)!==b&&(u.set(F,b),F.update())})(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){let F=w.image;if(F===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else{if(F.complete!==!1)return void he(z,w,T);ke("WebGLRenderer: Texture marked for update but image is incomplete")}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,z.__webglTexture,t.TEXTURE0+T)}let X={[rs]:t.REPEAT,[Ei]:t.CLAMP_TO_EDGE,[Jl]:t.MIRRORED_REPEAT},V={[Un]:t.NEAREST,[wx]:t.NEAREST_MIPMAP_NEAREST,[Oa]:t.NEAREST_MIPMAP_LINEAR,[jt]:t.LINEAR,[Kc]:t.LINEAR_MIPMAP_NEAREST,[Mn]:t.LINEAR_MIPMAP_LINEAR},ie={[Px]:t.NEVER,[Fx]:t.ALWAYS,[Lx]:t.LESS,[nf]:t.LEQUAL,[Ix]:t.EQUAL,[Ux]:t.GEQUAL,[Dx]:t.GREATER,[Nx]:t.NOTEQUAL};function B(w,T){if(T.type!==Sn||e.has("OES_texture_float_linear")!==!1||T.magFilter!==jt&&T.magFilter!==Kc&&T.magFilter!==Oa&&T.magFilter!==Mn&&T.minFilter!==jt&&T.minFilter!==Kc&&T.minFilter!==Oa&&T.minFilter!==Mn||ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(w,t.TEXTURE_WRAP_S,X[T.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,X[T.wrapT]),w!==t.TEXTURE_3D&&w!==t.TEXTURE_2D_ARRAY||t.texParameteri(w,t.TEXTURE_WRAP_R,X[T.wrapR]),t.texParameteri(w,t.TEXTURE_MAG_FILTER,V[T.magFilter]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,V[T.minFilter]),T.compareFunction&&(t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,ie[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Un||T.minFilter!==Oa&&T.minFilter!==Mn||T.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function q(w,T){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,T.addEventListener("dispose",M));let F=T.source,b=h.get(F);b===void 0&&(b={},h.set(F,b));let A=(function(k){let I=[];return I.push(k.wrapS),I.push(k.wrapT),I.push(k.wrapR||0),I.push(k.magFilter),I.push(k.minFilter),I.push(k.anisotropy),I.push(k.internalFormat),I.push(k.format),I.push(k.type),I.push(k.generateMipmaps),I.push(k.premultiplyAlpha),I.push(k.flipY),I.push(k.unpackAlignment),I.push(k.colorSpace),I.join()})(T);if(A!==w.__cacheKey){b[A]===void 0&&(b[A]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,z=!0),b[A].usedTimes++;let k=b[w.__cacheKey];k!==void 0&&(b[w.__cacheKey].usedTimes--,k.usedTimes===0&&P(T)),w.__cacheKey=A,w.__webglTexture=b[A].texture}return z}function ne(w,T,z){return Math.floor(Math.floor(w/z)/T)}function he(w,T,z){let F=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(F=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(F=t.TEXTURE_3D);let b=q(w,T),A=T.source;n.bindTexture(F,w.__webglTexture,t.TEXTURE0+z);let k=i.get(A);if(A.version!==k.__version||b===!0){n.activeTexture(t.TEXTURE0+z);let I=nt.getPrimaries(nt.workingColorSpace),E=T.colorSpace===gr?null:nt.getPrimaries(T.colorSpace),N=T.colorSpace===gr||I===E?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let $=y(T.image,!1,r.maxTextureSize);$=de(T,$);let D=s.convert(T.format,T.colorSpace),j=s.convert(T.type),K,oe=x(T.internalFormat,D,j,T.colorSpace,T.isVideoTexture);B(F,T);let fe=T.mipmaps,be=T.isVideoTexture!==!0,Ee=k.__version===void 0||b===!0,_e=A.dataReady,Ce=S(T,$);if(T.isDepthTexture)oe=_(T.format===za,T.type),Ee&&(be?n.texStorage2D(t.TEXTURE_2D,1,oe,$.width,$.height):n.texImage2D(t.TEXTURE_2D,0,oe,$.width,$.height,0,D,j,null));else if(T.isDataTexture)if(fe.length>0){be&&Ee&&n.texStorage2D(t.TEXTURE_2D,Ce,oe,fe[0].width,fe[0].height);for(let ve=0,ye=fe.length;ve<ye;ve++)K=fe[ve],be?_e&&n.texSubImage2D(t.TEXTURE_2D,ve,0,0,K.width,K.height,D,j,K.data):n.texImage2D(t.TEXTURE_2D,ve,oe,K.width,K.height,0,D,j,K.data);T.generateMipmaps=!1}else be?(Ee&&n.texStorage2D(t.TEXTURE_2D,Ce,oe,$.width,$.height),_e&&(function(ve,ye,G,se){let J=ve.updateRanges;if(J.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,ye.width,ye.height,G,se,ye.data);else{J.sort((Fe,We)=>Fe.start-We.start);let ge=0;for(let Fe=1;Fe<J.length;Fe++){let We=J[ge],U=J[Fe],it=We.start+We.count,lt=ne(U.start,ye.width,4),le=ne(We.start,ye.width,4);U.start<=it+1&&lt===le&&ne(U.start+U.count-1,ye.width,4)===lt?We.count=Math.max(We.count,U.start+U.count-We.start):(++ge,J[ge]=U)}J.length=ge+1;let Se=t.getParameter(t.UNPACK_ROW_LENGTH),Pe=t.getParameter(t.UNPACK_SKIP_PIXELS),Re=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,ye.width);for(let Fe=0,We=J.length;Fe<We;Fe++){let U=J[Fe],it=Math.floor(U.start/4),lt=Math.ceil(U.count/4),le=it%ye.width,we=Math.floor(it/ye.width),Ze=lt;t.pixelStorei(t.UNPACK_SKIP_PIXELS,le),t.pixelStorei(t.UNPACK_SKIP_ROWS,we),n.texSubImage2D(t.TEXTURE_2D,0,le,we,Ze,1,G,se,ye.data)}ve.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,Se),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(t.UNPACK_SKIP_ROWS,Re)}})(T,$,D,j)):n.texImage2D(t.TEXTURE_2D,0,oe,$.width,$.height,0,D,j,$.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){be&&Ee&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ce,oe,fe[0].width,fe[0].height,$.depth);for(let ve=0,ye=fe.length;ve<ye;ve++)if(K=fe[ve],T.format!==wn)if(D!==null)if(be){if(_e)if(T.layerUpdates.size>0){let G=uf(K.width,K.height,T.format,T.type);for(let se of T.layerUpdates){let J=K.data.subarray(se*G/K.data.BYTES_PER_ELEMENT,(se+1)*G/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,se,K.width,K.height,1,D,J)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,0,K.width,K.height,$.depth,D,K.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ve,oe,K.width,K.height,$.depth,0,K.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?_e&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,0,K.width,K.height,$.depth,D,j,K.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ve,oe,K.width,K.height,$.depth,0,D,j,K.data)}else{be&&Ee&&n.texStorage2D(t.TEXTURE_2D,Ce,oe,fe[0].width,fe[0].height);for(let ve=0,ye=fe.length;ve<ye;ve++)K=fe[ve],T.format!==wn?D!==null?be?_e&&n.compressedTexSubImage2D(t.TEXTURE_2D,ve,0,0,K.width,K.height,D,K.data):n.compressedTexImage2D(t.TEXTURE_2D,ve,oe,K.width,K.height,0,K.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?_e&&n.texSubImage2D(t.TEXTURE_2D,ve,0,0,K.width,K.height,D,j,K.data):n.texImage2D(t.TEXTURE_2D,ve,oe,K.width,K.height,0,D,j,K.data)}else if(T.isDataArrayTexture)if(be){if(Ee&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ce,oe,$.width,$.height,$.depth),_e)if(T.layerUpdates.size>0){let ve=uf($.width,$.height,T.format,T.type);for(let ye of T.layerUpdates){let G=$.data.subarray(ye*ve/$.data.BYTES_PER_ELEMENT,(ye+1)*ve/$.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ye,$.width,$.height,1,D,j,G)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,D,j,$.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,oe,$.width,$.height,$.depth,0,D,j,$.data);else if(T.isData3DTexture)be?(Ee&&n.texStorage3D(t.TEXTURE_3D,Ce,oe,$.width,$.height,$.depth),_e&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,D,j,$.data)):n.texImage3D(t.TEXTURE_3D,0,oe,$.width,$.height,$.depth,0,D,j,$.data);else if(T.isFramebufferTexture){if(Ee)if(be)n.texStorage2D(t.TEXTURE_2D,Ce,oe,$.width,$.height);else{let ve=$.width,ye=$.height;for(let G=0;G<Ce;G++)n.texImage2D(t.TEXTURE_2D,G,oe,ve,ye,0,D,j,null),ve>>=1,ye>>=1}}else if(fe.length>0){if(be&&Ee){let ve=Q(fe[0]);n.texStorage2D(t.TEXTURE_2D,Ce,oe,ve.width,ve.height)}for(let ve=0,ye=fe.length;ve<ye;ve++)K=fe[ve],be?_e&&n.texSubImage2D(t.TEXTURE_2D,ve,0,0,D,j,K):n.texImage2D(t.TEXTURE_2D,ve,oe,D,j,K);T.generateMipmaps=!1}else if(be){if(Ee){let ve=Q($);n.texStorage2D(t.TEXTURE_2D,Ce,oe,ve.width,ve.height)}_e&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,D,j,$)}else n.texImage2D(t.TEXTURE_2D,0,oe,D,j,$);f(T)&&g(F),k.__version=A.version,T.onUpdate&&T.onUpdate(T)}w.__version=T.version}function Y(w,T,z,F,b,A){let k=s.convert(z.format,z.colorSpace),I=s.convert(z.type),E=x(z.internalFormat,k,I,z.colorSpace),N=i.get(T),$=i.get(z);if($.__renderTarget=T,!N.__hasExternalTextures){let D=Math.max(1,T.width>>A),j=Math.max(1,T.height>>A);b===t.TEXTURE_3D||b===t.TEXTURE_2D_ARRAY?n.texImage3D(b,A,E,D,j,T.depth,0,k,I,null):n.texImage2D(b,A,E,D,j,0,k,I,null)}n.bindFramebuffer(t.FRAMEBUFFER,w),te(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,F,b,$.__webglTexture,0,H(T)):(b===t.TEXTURE_2D||b>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,F,b,$.__webglTexture,A),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ee(w,T,z){if(t.bindRenderbuffer(t.RENDERBUFFER,w),T.depthBuffer){let F=T.depthTexture,b=F&&F.isDepthTexture?F.type:null,A=_(T.stencilBuffer,b),k=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,I=H(T);te(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,I,A,T.width,T.height):z?t.renderbufferStorageMultisample(t.RENDERBUFFER,I,A,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,A,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,k,t.RENDERBUFFER,w)}else{let F=T.textures;for(let b=0;b<F.length;b++){let A=F[b],k=s.convert(A.format,A.colorSpace),I=s.convert(A.type),E=x(A.internalFormat,k,I,A.colorSpace),N=H(T);z&&te(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,N,E,T.width,T.height):te(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,N,E,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,E,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ce(w,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,w),!T.depthTexture||!T.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=i.get(T.depthTexture);z.__renderTarget=T,z.__webglTexture&&T.depthTexture.image.width===T.width&&T.depthTexture.image.height===T.height||(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),L(T.depthTexture,0);let F=z.__webglTexture,b=H(T);if(T.depthTexture.format===Ba)te(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,F,0,b):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,F,0);else{if(T.depthTexture.format!==za)throw new Error("Unknown depthTexture format");te(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,F,0,b):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,F,0)}}function ae(w){let T=i.get(w),z=w.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==w.depthTexture){let F=w.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),F){let b=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,F.removeEventListener("dispose",b)};F.addEventListener("dispose",b),T.__depthDisposeCallback=b}T.__boundDepthTexture=F}if(w.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let F=w.texture.mipmaps;F&&F.length>0?ce(T.__webglFramebuffer[0],w):ce(T.__webglFramebuffer,w)}else if(z){T.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[F]),T.__webglDepthbuffer[F]===void 0)T.__webglDepthbuffer[F]=t.createRenderbuffer(),ee(T.__webglDepthbuffer[F],w,!1);else{let b=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,A=T.__webglDepthbuffer[F];t.bindRenderbuffer(t.RENDERBUFFER,A),t.framebufferRenderbuffer(t.FRAMEBUFFER,b,t.RENDERBUFFER,A)}}else{let F=w.texture.mipmaps;if(F&&F.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),ee(T.__webglDepthbuffer,w,!1);else{let b=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,A=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,A),t.framebufferRenderbuffer(t.FRAMEBUFFER,b,t.RENDERBUFFER,A)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}let re=[],Z=[];function H(w){return Math.min(r.maxSamples,w.samples)}function te(w){let T=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function de(w,T){let z=w.colorSpace,F=w.format,b=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==nr&&z!==gr&&(nt.getTransfer(z)===rt?F===wn&&b===ii||ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",z)),T}function Q(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=function(){let w=R;return w>=r.maxTextures&&ke("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),R+=1,w},this.resetTextureUnits=function(){R=0},this.setTexture2D=L,this.setTexture2DArray=function(w,T){let z=i.get(w);w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version?he(z,w,T):(w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null),n.bindTexture(t.TEXTURE_2D_ARRAY,z.__webglTexture,t.TEXTURE0+T))},this.setTexture3D=function(w,T){let z=i.get(w);w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version?he(z,w,T):n.bindTexture(t.TEXTURE_3D,z.__webglTexture,t.TEXTURE0+T)},this.setTextureCube=function(w,T){let z=i.get(w);w.version>0&&z.__version!==w.version?(function(F,b,A){if(b.image.length!==6)return;let k=q(F,b),I=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+A);let E=i.get(I);if(I.version!==E.__version||k===!0){n.activeTexture(t.TEXTURE0+A);let N=nt.getPrimaries(nt.workingColorSpace),$=b.colorSpace===gr?null:nt.getPrimaries(b.colorSpace),D=b.colorSpace===gr||N===$?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,D);let j=b.isCompressedTexture||b.image[0].isCompressedTexture,K=b.image[0]&&b.image[0].isDataTexture,oe=[];for(let J=0;J<6;J++)oe[J]=j||K?K?b.image[J].image:b.image[J]:y(b.image[J],!0,r.maxCubemapSize),oe[J]=de(b,oe[J]);let fe=oe[0],be=s.convert(b.format,b.colorSpace),Ee=s.convert(b.type),_e=x(b.internalFormat,be,Ee,b.colorSpace),Ce=b.isVideoTexture!==!0,ve=E.__version===void 0||k===!0,ye=I.dataReady,G,se=S(b,fe);if(B(t.TEXTURE_CUBE_MAP,b),j){Ce&&ve&&n.texStorage2D(t.TEXTURE_CUBE_MAP,se,_e,fe.width,fe.height);for(let J=0;J<6;J++){G=oe[J].mipmaps;for(let ge=0;ge<G.length;ge++){let Se=G[ge];b.format!==wn?be!==null?Ce?ye&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,Se.width,Se.height,be,Se.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,_e,Se.width,Se.height,0,Se.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,Se.width,Se.height,be,Ee,Se.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,_e,Se.width,Se.height,0,be,Ee,Se.data)}}}else{if(G=b.mipmaps,Ce&&ve){G.length>0&&se++;let J=Q(oe[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,se,_e,J.width,J.height)}for(let J=0;J<6;J++)if(K){Ce?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,oe[J].width,oe[J].height,be,Ee,oe[J].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,_e,oe[J].width,oe[J].height,0,be,Ee,oe[J].data);for(let ge=0;ge<G.length;ge++){let Se=G[ge].image[J].image;Ce?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,Se.width,Se.height,be,Ee,Se.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,_e,Se.width,Se.height,0,be,Ee,Se.data)}}else{Ce?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,be,Ee,oe[J]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,_e,be,Ee,oe[J]);for(let ge=0;ge<G.length;ge++){let Se=G[ge];Ce?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,be,Ee,Se.image[J]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,_e,be,Ee,Se.image[J])}}}f(b)&&g(t.TEXTURE_CUBE_MAP),E.__version=I.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version})(z,w,T):n.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+T)},this.rebindTextures=function(w,T,z){let F=i.get(w);T!==void 0&&Y(F.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),z!==void 0&&ae(w)},this.setupRenderTarget=function(w){let T=w.texture,z=i.get(w),F=i.get(T);w.addEventListener("dispose",C);let b=w.textures,A=w.isWebGLCubeRenderTarget===!0,k=b.length>1;if(k||(F.__webglTexture===void 0&&(F.__webglTexture=t.createTexture()),F.__version=T.version,a.memory.textures++),A){z.__webglFramebuffer=[];for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[I]=[];for(let E=0;E<T.mipmaps.length;E++)z.__webglFramebuffer[I][E]=t.createFramebuffer()}else z.__webglFramebuffer[I]=t.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let I=0;I<T.mipmaps.length;I++)z.__webglFramebuffer[I]=t.createFramebuffer()}else z.__webglFramebuffer=t.createFramebuffer();if(k)for(let I=0,E=b.length;I<E;I++){let N=i.get(b[I]);N.__webglTexture===void 0&&(N.__webglTexture=t.createTexture(),a.memory.textures++)}if(w.samples>0&&te(w)===!1){z.__webglMultisampledFramebuffer=t.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let I=0;I<b.length;I++){let E=b[I];z.__webglColorRenderbuffer[I]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,z.__webglColorRenderbuffer[I]);let N=s.convert(E.format,E.colorSpace),$=s.convert(E.type),D=x(E.internalFormat,N,$,E.colorSpace,w.isXRRenderTarget===!0),j=H(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,j,D,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+I,t.RENDERBUFFER,z.__webglColorRenderbuffer[I])}t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=t.createRenderbuffer(),ee(z.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(A){n.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture),B(t.TEXTURE_CUBE_MAP,T);for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0)for(let E=0;E<T.mipmaps.length;E++)Y(z.__webglFramebuffer[I][E],w,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+I,E);else Y(z.__webglFramebuffer[I],w,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);f(T)&&g(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(k){for(let I=0,E=b.length;I<E;I++){let N=b[I],$=i.get(N),D=t.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(D=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(D,$.__webglTexture),B(D,N),Y(z.__webglFramebuffer,w,N,t.COLOR_ATTACHMENT0+I,D,0),f(N)&&g(D)}n.unbindTexture()}else{let I=t.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(I=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(I,F.__webglTexture),B(I,T),T.mipmaps&&T.mipmaps.length>0)for(let E=0;E<T.mipmaps.length;E++)Y(z.__webglFramebuffer[E],w,T,t.COLOR_ATTACHMENT0,I,E);else Y(z.__webglFramebuffer,w,T,t.COLOR_ATTACHMENT0,I,0);f(T)&&g(I),n.unbindTexture()}w.depthBuffer&&ae(w)},this.updateRenderTargetMipmap=function(w){let T=w.textures;for(let z=0,F=T.length;z<F;z++){let b=T[z];if(f(b)){let A=v(w),k=i.get(b).__webglTexture;n.bindTexture(A,k),g(A),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>0){if(te(w)===!1){let T=w.textures,z=w.width,F=w.height,b=t.COLOR_BUFFER_BIT,A=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,k=i.get(w),I=T.length>1;if(I)for(let N=0;N<T.length;N++)n.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,k.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer);let E=w.texture.mipmaps;E&&E.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,k.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let N=0;N<T.length;N++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(b|=t.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(b|=t.STENCIL_BUFFER_BIT)),I){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,k.__webglColorRenderbuffer[N]);let $=i.get(T[N]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,$,0)}t.blitFramebuffer(0,0,z,F,0,0,z,F,b,t.NEAREST),l===!0&&(re.length=0,Z.length=0,re.push(t.COLOR_ATTACHMENT0+N),w.depthBuffer&&w.resolveDepthBuffer===!1&&(re.push(A),Z.push(A),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Z)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,re))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),I)for(let N=0;N<T.length;N++){n.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.RENDERBUFFER,k.__webglColorRenderbuffer[N]);let $=i.get(T[N]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,k.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.TEXTURE_2D,$,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let T=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=te}function z4(t,e){return{convert:function(n,i=gr){let r,s=nt.getTransfer(i);if(n===ii)return t.UNSIGNED_BYTE;if(n===Jc)return t.UNSIGNED_SHORT_4_4_4_4;if(n===Qc)return t.UNSIGNED_SHORT_5_5_5_1;if(n===Sp)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===wp)return t.UNSIGNED_INT_10F_11F_11F_REV;if(n===_p)return t.BYTE;if(n===Mp)return t.SHORT;if(n===gs)return t.UNSIGNED_SHORT;if(n===Zc)return t.INT;if(n===fr)return t.UNSIGNED_INT;if(n===Sn)return t.FLOAT;if(n===mr)return t.HALF_FLOAT;if(n===Tx)return t.ALPHA;if(n===Ex)return t.RGB;if(n===wn)return t.RGBA;if(n===Ba)return t.DEPTH_COMPONENT;if(n===za)return t.DEPTH_STENCIL;if(n===eu)return t.RED;if(n===tu)return t.RED_INTEGER;if(n===Tp)return t.RG;if(n===Ep)return t.RG_INTEGER;if(n===Ap)return t.RGBA_INTEGER;if(n===nu||n===iu||n===ru||n===su)if(s===rt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(n===nu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===iu)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ru)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===su)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(n===nu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===iu)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ru)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===su)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===Cp||n===Rp||n===Pp||n===Lp){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(n===Cp)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rp)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pp)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lp)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===Ip||n===Dp||n===Np){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(n===Ip||n===Dp)return s===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Np)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(n===Up||n===Fp||n===kp||n===Op||n===Bp||n===zp||n===Vp||n===Gp||n===Hp||n===Wp||n===jp||n===Xp||n===qp||n===Yp){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(n===Up)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Op)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===$p||n===Kp||n===Zp){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(n===$p)return s===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kp)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zp)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===Jp||n===Qp||n===ef||n===tf){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(n===Jp)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qp)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ef)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===vs?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}}}function G4(t,e){function n(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function i(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,n(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,n(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,n(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===tn&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,n(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===tn&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,n(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,n(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,n(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,br.copy(l),br.x*=-1,br.y*=-1,br.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),r.envMapRotation.value.setFromMatrix4(V4.makeRotationFromEuler(br)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,n(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,n(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,of(t)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(r,s):s.isMeshToonMaterial?(i(r,s),(function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)})(r,s)):s.isMeshPhongMaterial?(i(r,s),(function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(i(r,s),(function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,u,d){c.ior.value=u.ior,u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===tn&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(i(r,s),(function(c,u){u.matcap&&(c.matcap.value=u.matcap)})(r,s)):s.isMeshDepthMaterial?i(r,s):s.isMeshDistanceMaterial?(i(r,s),(function(c,u){let d=e.get(u).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?i(r,s):s.isLineBasicMaterial?((function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,n(u.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale})(r,s)):s.isPointsMaterial?(function(c,u,d,h){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*d,c.scale.value=.5*h,u.map&&(c.map.value=u.map,n(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,n(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,n(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,n(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function H4(t,e,n,i){let r={},s={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,h,p,m){let y=d.value,f=h+"_"+p;if(m[f]===void 0)return m[f]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let g=m[f];if(typeof y=="number"||typeof y=="boolean"){if(g!==y)return m[f]=y,!0}else if(g.equals(y)===!1)return g.copy(y),!0}return!1}function c(d){let h={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(h.boundary=4,h.storage=4):d.isVector2?(h.boundary=8,h.storage=8):d.isVector3||d.isColor?(h.boundary=16,h.storage=12):d.isVector4?(h.boundary=16,h.storage=16):d.isMatrix3?(h.boundary=48,h.storage=48):d.isMatrix4?(h.boundary=64,h.storage=64):d.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ke("WebGLRenderer: Unsupported uniform value type.",d),h}function u(d){let h=d.target;h.removeEventListener("dispose",u);let p=a.indexOf(h.__bindingPointIndex);a.splice(p,1),t.deleteBuffer(r[h.id]),delete r[h.id],delete s[h.id]}return{bind:function(d,h){let p=h.program;i.uniformBlockBinding(d,p)},update:function(d,h){let p=r[d.id];p===void 0&&((function(f){let g=f.uniforms,v=0,x=16;for(let S=0,M=g.length;S<M;S++){let C=Array.isArray(g[S])?g[S]:[g[S]];for(let P=0,R=C.length;P<R;P++){let L=C[P],X=Array.isArray(L.value)?L.value:[L.value];for(let V=0,ie=X.length;V<ie;V++){let B=c(X[V]),q=v%x,ne=q%B.boundary,he=q+ne;v+=ne,he!==0&&x-he<B.storage&&(v+=x-he),L.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=B.storage}}}let _=v%x;_>0&&(v+=x-_),f.__size=v,f.__cache={}})(d),p=(function(f){let g=(function(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=g;let v=t.createBuffer(),x=f.__size,_=f.usage;return t.bindBuffer(t.UNIFORM_BUFFER,v),t.bufferData(t.UNIFORM_BUFFER,x,_),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,g,v),v})(d),r[d.id]=p,d.addEventListener("dispose",u));let m=h.program;i.updateUBOMapping(d,m);let y=e.render.frame;s[d.id]!==y&&((function(f){let g=r[f.id],v=f.uniforms,x=f.__cache;t.bindBuffer(t.UNIFORM_BUFFER,g);for(let _=0,S=v.length;_<S;_++){let M=Array.isArray(v[_])?v[_]:[v[_]];for(let C=0,P=M.length;C<P;C++){let R=M[C];if(l(R,_,C,x)===!0){let L=R.__offset,X=Array.isArray(R.value)?R.value:[R.value],V=0;for(let ie=0;ie<X.length;ie++){let B=X[ie],q=c(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,t.bufferSubData(t.UNIFORM_BUFFER,L+V,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,V),V+=q.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,L,R.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)})(d),s[d.id]=y)},dispose:function(){for(let d in r)t.deleteBuffer(r[d]);a=[],r={},s={}}}}var je,Ae,On,au,xr,gR,jx,Va,Ga,Xx,df,pf,ff,mf,SR,lu,fb,Kx,mb,gb,vb,Zx,Jx,Qx,eb,tb,vf,yf,xf,gf,xs,g4,rb,ou,b4,_4,S4,E4,_f,Mf,I4,k4,Sf,wf,br,V4,W4,ri,uu,_r=Nt(()=>{hf();hf();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */je={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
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
}`},Ae={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},On={basic:{uniforms:zt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:zt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:zt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:zt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:zt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:zt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:zt([Ae.points,Ae.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:zt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:zt([Ae.common,Ae.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:zt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:zt([Ae.sprite,Ae.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:zt([Ae.common,Ae.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:zt([Ae.lights,Ae.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};On.physical={uniforms:zt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};au={r:0,b:0,g:0},xr=new un,gR=new Ue;jx=[.125,.215,.35,.446,.526,.582],Va=20,Ga=new Bc,Xx=new tt,df=null,pf=0,ff=0,mf=!1,SR=new W,lu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){let{size:a=256,position:o=SR}=s;df=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),ff=this._renderer.getActiveMipmapLevel(),mf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$x(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(df,pf,ff),this._renderer.xr.enabled=mf,e.scissorTest=!1,ys(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===ms||e.mapping===pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),df=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),ff=this._renderer.getActiveMipmapLevel(),mf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:mr,format:wn,colorSpace:nr,depthBuffer:!1},r=qx(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qx(e,n,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],u=a,d=a-4+1+jx.length;for(let h=0;h<d;h++){let p=Math.pow(2,u);o.push(p);let m=1/p;h>a-4?m=jx[h-a+4-1]:h===0&&(m=0),l.push(m);let y=1/(p-2),f=-y,g=1+y,v=[f,f,g,f,g,g,f,f,g,g,f,g],x=6,_=6,S=3,M=2,C=1,P=new Float32Array(S*_*x),R=new Float32Array(M*_*x),L=new Float32Array(C*_*x);for(let V=0;V<x;V++){let ie=V%3*2/3-1,B=V>2?0:-1,q=[ie,B,0,ie+2/3,B,0,ie+2/3,B+1,0,ie,B,0,ie+2/3,B+1,0,ie,B+1,0];P.set(q,S*_*V),R.set(v,M*_*V);let ne=[V,V,V,V,V,V];L.set(ne,C*_*V)}let X=new at;X.setAttribute("position",new Ot(P,S)),X.setAttribute("uv",new Ot(R,M)),X.setAttribute("faceIndex",new Ot(L,C)),c.push(new gt(X,null)),u>4&&u--}return{lodMeshes:c,sizeLods:o,sigmas:l}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Va),u=new W(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:Va,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:cu(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})})(s,e,n),this._ggxMaterial=(function(a,o,l){return new At({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:256,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:cu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ti,depthTest:!1,depthWrite:!1})})(s,e,n)}return r}_compileMaterial(e){let n=new gt(new at,e);this._renderer.compile(n,Ga)}_sceneToCubeUV(e,n,i,r,s){let a=new kt(90,1,n,i),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(Xx),c.toneMapping=ni,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new gt(new Jn,new hn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1})));let h=this._backgroundBox,p=h.material,m=!1,y=e.background;y?y.isColor&&(p.color.copy(y),e.background=null,m=!0):(p.color.copy(Xx),m=!0);for(let f=0;f<6;f++){let g=f%3;g===0?(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[f],s.y,s.z)):g===1?(a.up.set(0,0,o[f]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[f],s.z)):(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[f]));let v=this._cubeSize;ys(r,g*v,f>2?v:0,v,v),c.setRenderTarget(r),m&&c.render(h,a),c.render(e,a)}c.toneMapping=d,c.autoClear=u,e.background=y}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===ms||e.mapping===pr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=$x()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yx());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s,s.uniforms.envMap.value=e;let o=this._cubeSize;ys(n,0,0,3*o,2*o),i.setRenderTarget(n),i.render(a,Ga)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);n.autoClear=i}_applyGGXFilter(e,n,i){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),u=n/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u)*(.05+.95*c),{_lodMax:h}=this,p=this._sizeLods[i],m=3*p*(i>h-4?i-h+4:0),y=4*(this._cubeSize-p);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=h-n,ys(s,m,y,3*p,2*p),r.setRenderTarget(s),r.render(o,Ga),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=h-i,ys(e,m,y,3*p,2*p),r.setRenderTarget(e),r.render(o,Ga)}_blur(e,n,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ke("blur direction must be either latitudinal or longitudinal!");let u=this._lodMeshes[r];u.material=c;let d=c.uniforms,h=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*h):2*Math.PI/39,m=s/p,y=isFinite(s)?1+Math.floor(3*m):Va;y>Va&&ke(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let f=[],g=0;for(let _=0;_<Va;++_){let S=_/m,M=Math.exp(-S*S/2);f.push(M),_===0?g+=M:_<y&&(g+=2*M)}for(let _=0;_<f.length;_++)f[_]=f[_]/g;d.envMap.value=e.texture,d.samples.value=y,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=p,d.mipInt.value=v-i;let x=this._sizeLods[r];ys(n,3*x*(r>v-4?r-v+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(n),l.render(u,Ga)}};fb=new yt,Kx=new lr(1,1),mb=new ya,gb=new nc,vb=new Ma,Zx=[],Jx=[],Qx=new Float32Array(16),eb=new Float32Array(9),tb=new Float32Array(4);vf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=(function(r){switch(r){case 5126:return LR;case 35664:return IR;case 35665:return DR;case 35666:return NR;case 35674:return UR;case 35675:return FR;case 35676:return kR;case 5124:case 35670:return OR;case 35667:case 35671:return BR;case 35668:case 35672:return zR;case 35669:case 35673:return VR;case 5125:return GR;case 36294:return HR;case 36295:return WR;case 36296:return jR;case 35678:case 36198:case 36298:case 36306:case 35682:return XR;case 35679:case 36299:case 36307:return qR;case 35680:case 36300:case 36308:case 36293:return YR;case 36289:case 36303:case 36311:case 36292:return $R}})(n.type)}},yf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=(function(r){switch(r){case 5126:return KR;case 35664:return ZR;case 35665:return JR;case 35666:return QR;case 35674:return e4;case 35675:return t4;case 35676:return n4;case 5124:case 35670:return i4;case 35667:case 35671:return r4;case 35668:case 35672:return s4;case 35669:case 35673:return a4;case 5125:return o4;case 36294:return l4;case 36295:return c4;case 36296:return u4;case 35678:case 36198:case 36298:case 36306:case 35682:return h4;case 35679:case 36299:case 36307:return d4;case 35680:case 36300:case 36308:case 36293:return p4;case 36289:case 36303:case 36311:case 36292:return f4}})(n.type)}},xf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,n[o.id],i)}}},gf=/(\w+)(\])?(\[|\.)?/g;xs=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(n,r);m4(s,e.getUniformLocation(n,s.name),this)}}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){let o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in n&&i.push(a)}return i}};g4=0,rb=new Ge;ou=new W;b4=/^[ \t]*#include +<([\w\d./]+)>/gm;_4=new Map;S4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;E4=0,_f=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Mf(e),n.set(e,i)),i}},Mf=class{constructor(e){this.id=E4++,this.code=e,this.usedTimes=0}};I4=0;k4={[Vc]:Gc,[Hc]:Xc,[Wc]:qc,[Fa]:jc,[Gc]:Vc,[Xc]:Hc,[qc]:Wc,[jc]:Fa};Sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new Ta(e.texture);e.depthNear===n.depthNear&&e.depthFar===n.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new At({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new gt(new Bt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wf=class extends Zn{constructor(e,n){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,m=null,y=typeof XRWebGLBinding<"u",f=new Sf,g={},v=n.getContextAttributes(),x=null,_=null,S=[],M=[],C=new Me,P=null,R=new kt;R.viewport=new ot;let L=new kt;L.viewport=new ot;let X=[R,L],V=new zc,ie=null,B=null;function q(Z){let H=M.indexOf(Z.inputSource);if(H===-1)return;let te=S[H];te!==void 0&&(te.update(Z.inputSource,Z.frame,c||a),te.dispatchEvent({type:Z.type,data:Z.inputSource}))}function ne(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",ne),r.removeEventListener("inputsourceschange",he);for(let Z=0;Z<S.length;Z++){let H=M[Z];H!==null&&(M[Z]=null,S[Z].disconnect(H))}ie=null,B=null,f.reset();for(let Z in g)delete g[Z];e.setRenderTarget(x),p=null,h=null,d=null,r=null,_=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}function he(Z){for(let H=0;H<Z.removed.length;H++){let te=Z.removed[H],de=M.indexOf(te);de>=0&&(M[de]=null,S[de].disconnect(te))}for(let H=0;H<Z.added.length;H++){let te=Z.added[H],de=M.indexOf(te);if(de===-1){for(let w=0;w<S.length;w++){if(w>=M.length){M.push(te),de=w;break}if(M[w]===null){M[w]=te,de=w;break}}if(de===-1)break}let Q=S[de];Q&&Q.connect(te)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let H=S[Z];return H===void 0&&(H=new cs,S[Z]=H),H.getTargetRaySpace()},this.getControllerGrip=function(Z){let H=S[Z];return H===void 0&&(H=new cs,S[Z]=H),H.getGripSpace()},this.getHand=function(Z){let H=S[Z];return H===void 0&&(H=new cs,S[Z]=H),H.getHandSpace()},this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,n)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",ne),r.addEventListener("inputsourceschange",he),v.xrCompatible!==!0&&await n.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(C),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,te=null,de=null;v.depth&&(de=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,H=v.stencil?za:Ba,te=v.stencil?vs:fr);let Q={colorFormat:n.RGBA8,depthFormat:de,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Q),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new on(h.textureWidth,h.textureHeight,{format:wn,type:ii,depthTexture:new lr(h.textureWidth,h.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let H={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,H),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new on(p.framebufferWidth,p.framebufferHeight,{format:wn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let Y=new W,ee=new W;function ce(Z,H){H===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(H.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let H=Z.near,te=Z.far;f.texture!==null&&(f.depthNear>0&&(H=f.depthNear),f.depthFar>0&&(te=f.depthFar)),V.near=L.near=R.near=H,V.far=L.far=R.far=te,ie===V.near&&B===V.far||(r.updateRenderState({depthNear:V.near,depthFar:V.far}),ie=V.near,B=V.far),V.layers.mask=6|Z.layers.mask,R.layers.mask=3&V.layers.mask,L.layers.mask=5&V.layers.mask;let de=Z.parent,Q=V.cameras;ce(V,de);for(let w=0;w<Q.length;w++)ce(Q[w],de);Q.length===2?(function(w,T,z){Y.setFromMatrixPosition(T.matrixWorld),ee.setFromMatrixPosition(z.matrixWorld);let F=Y.distanceTo(ee),b=T.projectionMatrix.elements,A=z.projectionMatrix.elements,k=b[14]/(b[10]-1),I=b[14]/(b[10]+1),E=(b[9]+1)/b[5],N=(b[9]-1)/b[5],$=(b[8]-1)/b[0],D=(A[8]+1)/A[0],j=k*$,K=k*D,oe=F/(-$+D),fe=oe*-$;if(T.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(fe),w.translateZ(oe),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),b[10]===-1)w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let be=k+oe,Ee=I+oe,_e=j-fe,Ce=K+(F-fe),ve=E*I/Ee*be,ye=N*I/Ee*be;w.projectionMatrix.makePerspective(_e,Ce,ve,ye,be,Ee),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}})(V,R,L):V.projectionMatrix.copy(R.projectionMatrix),(function(w,T,z){z===null?w.matrix.copy(T.matrixWorld):(w.matrix.copy(z.matrixWorld),w.matrix.invert(),w.matrix.multiply(T.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrixInverse.copy(T.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*os*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(Z,V,de)},this.getCamera=function(){return V},this.getFoveation=function(){if(h!==null||p!==null)return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(V)},this.getCameraTexture=function(Z){return g[Z]};let ae=null,re=new pb;re.setAnimationLoop(function(Z,H){if(u=H.getViewerPose(c||a),m=H,u!==null){let te=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let de=!1;te.length!==V.cameras.length&&(V.cameras.length=0,de=!0);for(let w=0;w<te.length;w++){let T=te[w],z=null;if(p!==null)z=p.getViewport(T);else{let b=d.getViewSubImage(h,T);z=b.viewport,w===0&&(e.setRenderTargetTextures(_,b.colorTexture,b.depthStencilTexture),e.setRenderTarget(_))}let F=X[w];F===void 0&&(F=new kt,F.layers.enable(w),F.viewport=new ot,X[w]=F),F.matrix.fromArray(T.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(T.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(z.x,z.y,z.width,z.height),w===0&&(V.matrix.copy(F.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),de===!0&&V.cameras.push(F)}let Q=r.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let w=d.getDepthInformation(te[0]);w&&w.isValid&&w.texture&&f.init(w,r.renderState)}if(Q&&Q.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let w=0;w<te.length;w++){let T=te[w].camera;if(T){let z=g[T];z||(z=new Ta,g[T]=z);let F=d.getCameraImage(T);z.sourceTexture=F}}}}for(let te=0;te<S.length;te++){let de=M[te],Q=S[te];de!==null&&Q!==void 0&&Q.update(de,H,c||a)}ae&&ae(Z,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),m=null}),this.setAnimationLoop=function(Z){ae=Z},this.dispose=function(){}}},br=new un,V4=new Ue;W4=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),ri=null,uu=class{constructor(e={}){let{canvas:n=kx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Set([Ap,Ep,tu]),y=new Set([ii,fr,gs,vs,Jc,Qc]),f=new Uint32Array(4),g=new Int32Array(4),v=null,x=null,_=[],S=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,C=!1;this._outputColorSpace=Kt;let P=0,R=0,L=null,X=-1,V=null,ie=new ot,B=new ot,q=null,ne=new tt(0),he=0,Y=n.width,ee=n.height,ce=1,ae=null,re=null,Z=new ot(0,0,Y,ee),H=new ot(0,0,Y,ee),te=!1,de=new ar,Q=!1,w=!1,T=new Ue,z=new W,F=new ot,b={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},A=!1;function k(){return L===null?ce:1}let I,E,N,$,D,j,K,oe,fe,be,Ee,_e,Ce,ve,ye,G,se,J,ge,Se,Pe,Re,Fe,We,U=i;function it(O,ue){return n.getContext(O,ue)}try{let O={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"181"}`),n.addEventListener("webglcontextlost",we,!1),n.addEventListener("webglcontextrestored",Ze,!1),n.addEventListener("webglcontextcreationerror",ut,!1),U===null){let ue="webgl2";if(U=it(ue,O),U===null)throw it(ue)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw O("WebGLRenderer: "+O.message),O}function lt(){I=new TR(U),I.init(),Re=new z4(U,I),E=new bR(U,I,e,Re),N=new O4(U,I),E.reversedDepthBuffer&&h&&N.buffers.depth.setReversed(!0),$=new CR(U),D=new C4,j=new B4(U,I,N,D,E,Re,$),K=new MR(M),oe=new wR(M),fe=new mR(U),Fe=new yR(U,fe),be=new ER(U,fe,$,Fe),Ee=new PR(U,be,fe,$),ge=new RR(U,E,j),G=new _R(D),_e=new A4(M,K,oe,I,E,Fe,G),Ce=new G4(M,D),ve=new P4,ye=new U4(I),J=new vR(M,K,oe,N,Ee,p,l),se=new F4(M,Ee,E),We=new H4(U,$,E,N),Se=new xR(U,I,$),Pe=new AR(U,I,$),$.programs=_e.programs,M.capabilities=E,M.extensions=I,M.properties=D,M.renderLists=ve,M.shadowMap=se,M.state=N,M.info=$}lt();let le=new wf(M,U);function we(O){O.preventDefault(),af("WebGLRenderer: Context Lost."),C=!0}function Ze(){af("WebGLRenderer: Context Restored."),C=!1;let O=$.autoReset,ue=se.enabled,me=se.autoUpdate,xe=se.needsUpdate,pe=se.type;lt(),$.autoReset=O,se.enabled=ue,se.autoUpdate=me,se.needsUpdate=xe,se.type=pe}function ut(O){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function zn(O){let ue=O.target;ue.removeEventListener("dispose",zn),(function(me){(function(xe){let pe=D.get(xe).programs;pe!==void 0&&(pe.forEach(function(Te){_e.releaseProgram(Te)}),xe.isShaderMaterial&&_e.releaseShaderCache(xe))})(me),D.remove(me)})(ue)}function Tn(O,ue,me){O.transparent===!0&&O.side===kn&&O.forceSinglePass===!1?(O.side=tn,O.needsUpdate=!0,Xa(O,ue,me),O.side=ps,O.needsUpdate=!0,Xa(O,ue,me),O.side=kn):Xa(O,ue,me)}this.xr=le,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let O=I.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=I.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(O){O!==void 0&&(ce=O,this.setSize(Y,ee,!1))},this.getSize=function(O){return O.set(Y,ee)},this.setSize=function(O,ue,me=!0){le.isPresenting?ke("WebGLRenderer: Can't change size while VR device is presenting."):(Y=O,ee=ue,n.width=Math.floor(O*ce),n.height=Math.floor(ue*ce),me===!0&&(n.style.width=O+"px",n.style.height=ue+"px"),this.setViewport(0,0,O,ue))},this.getDrawingBufferSize=function(O){return O.set(Y*ce,ee*ce).floor()},this.setDrawingBufferSize=function(O,ue,me){Y=O,ee=ue,ce=me,n.width=Math.floor(O*me),n.height=Math.floor(ue*me),this.setViewport(0,0,O,ue)},this.getCurrentViewport=function(O){return O.copy(ie)},this.getViewport=function(O){return O.copy(Z)},this.setViewport=function(O,ue,me,xe){O.isVector4?Z.set(O.x,O.y,O.z,O.w):Z.set(O,ue,me,xe),N.viewport(ie.copy(Z).multiplyScalar(ce).round())},this.getScissor=function(O){return O.copy(H)},this.setScissor=function(O,ue,me,xe){O.isVector4?H.set(O.x,O.y,O.z,O.w):H.set(O,ue,me,xe),N.scissor(B.copy(H).multiplyScalar(ce).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(O){N.setScissorTest(te=O)},this.setOpaqueSort=function(O){ae=O},this.setTransparentSort=function(O){re=O},this.getClearColor=function(O){return O.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor(...arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha(...arguments)},this.clear=function(O=!0,ue=!0,me=!0){let xe=0;if(O){let pe=!1;if(L!==null){let Te=L.texture.format;pe=m.has(Te)}if(pe){let Te=L.texture.type,Le=y.has(Te),Ie=J.getClearColor(),De=J.getClearAlpha(),Oe=Ie.r,ze=Ie.g,Be=Ie.b;Le?(f[0]=Oe,f[1]=ze,f[2]=Be,f[3]=De,U.clearBufferuiv(U.COLOR,0,f)):(g[0]=Oe,g[1]=ze,g[2]=Be,g[3]=De,U.clearBufferiv(U.COLOR,0,g))}else xe|=U.COLOR_BUFFER_BIT}ue&&(xe|=U.DEPTH_BUFFER_BIT),me&&(xe|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",we,!1),n.removeEventListener("webglcontextrestored",Ze,!1),n.removeEventListener("webglcontextcreationerror",ut,!1),J.dispose(),ve.dispose(),ye.dispose(),D.dispose(),K.dispose(),oe.dispose(),Ee.dispose(),Fe.dispose(),We.dispose(),_e.dispose(),le.dispose(),le.removeEventListener("sessionstart",Ts),le.removeEventListener("sessionend",wt),Pt.stop()},this.renderBufferDirect=function(O,ue,me,xe,pe,Te){ue===null&&(ue=b);let Le=pe.isMesh&&pe.matrixWorld.determinant()<0,Ie=(function(Je,pt,Dt,qe,Ve){pt.isScene!==!0&&(pt=b),j.resetTextureUnits();let dn=pt.fog,gu=qe.isMeshStandardMaterial?pt.environment:null,qa=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:nr,si=(qe.isMeshStandardMaterial?oe:K).get(qe.envMap||gu),En=qe.vertexColors===!0&&!!Dt.attributes.color&&Dt.attributes.color.itemSize===4,Sr=!!Dt.attributes.tangent&&(!!qe.normalMap||qe.anisotropy>0),Vn=!!Dt.morphAttributes.position,vu=!!Dt.morphAttributes.normal,wr=!!Dt.morphAttributes.color,Nf=ni;qe.toneMapped&&(L!==null&&L.isXRRenderTarget!==!0||(Nf=M.toneMapping));let Uf=Dt.morphAttributes.position||Dt.morphAttributes.normal||Dt.morphAttributes.color,qb=Uf!==void 0?Uf.length:0,Qe=D.get(qe),Yb=x.state.lights;if(Q===!0&&(w===!0||Je!==V)){let nn=Je===V&&qe.id===X;G.setState(qe,Je,nn)}let pn=!1;qe.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==Yb.state.version||Qe.outputColorSpace!==qa||Ve.isBatchedMesh&&Qe.batching===!1?pn=!0:Ve.isBatchedMesh||Qe.batching!==!0?Ve.isBatchedMesh&&Qe.batchingColor===!0&&Ve.colorTexture===null||Ve.isBatchedMesh&&Qe.batchingColor===!1&&Ve.colorTexture!==null||Ve.isInstancedMesh&&Qe.instancing===!1?pn=!0:Ve.isInstancedMesh||Qe.instancing!==!0?Ve.isSkinnedMesh&&Qe.skinning===!1?pn=!0:Ve.isSkinnedMesh||Qe.skinning!==!0?Ve.isInstancedMesh&&Qe.instancingColor===!0&&Ve.instanceColor===null||Ve.isInstancedMesh&&Qe.instancingColor===!1&&Ve.instanceColor!==null||Ve.isInstancedMesh&&Qe.instancingMorph===!0&&Ve.morphTexture===null||Ve.isInstancedMesh&&Qe.instancingMorph===!1&&Ve.morphTexture!==null||Qe.envMap!==si||qe.fog===!0&&Qe.fog!==dn?pn=!0:Qe.numClippingPlanes===void 0||Qe.numClippingPlanes===G.numPlanes&&Qe.numIntersection===G.numIntersection?(Qe.vertexAlphas!==En||Qe.vertexTangents!==Sr||Qe.morphTargets!==Vn||Qe.morphNormals!==vu||Qe.morphColors!==wr||Qe.toneMapping!==Nf||Qe.morphTargetsCount!==qb)&&(pn=!0):pn=!0:pn=!0:pn=!0:pn=!0:(pn=!0,Qe.__version=qe.version);let Fi=Qe.currentProgram;pn===!0&&(Fi=Xa(qe,pt,Ve));let Ff=!1,As=!1,yu=!1,bt=Fi.getUniforms(),An=Qe.uniforms;if(N.useProgram(Fi.program)&&(Ff=!0,As=!0,yu=!0),qe.id!==X&&(X=qe.id,As=!0),Ff||V!==Je){N.buffers.depth.getReversed()&&Je.reversedDepth!==!0&&(Je._reversedDepth=!0,Je.updateProjectionMatrix()),bt.setValue(U,"projectionMatrix",Je.projectionMatrix),bt.setValue(U,"viewMatrix",Je.matrixWorldInverse);let nn=bt.map.cameraPosition;nn!==void 0&&nn.setValue(U,z.setFromMatrixPosition(Je.matrixWorld)),E.logarithmicDepthBuffer&&bt.setValue(U,"logDepthBufFC",2/(Math.log(Je.far+1)/Math.LN2)),(qe.isMeshPhongMaterial||qe.isMeshToonMaterial||qe.isMeshLambertMaterial||qe.isMeshBasicMaterial||qe.isMeshStandardMaterial||qe.isShaderMaterial)&&bt.setValue(U,"isOrthographic",Je.isOrthographicCamera===!0),V!==Je&&(V=Je,As=!0,yu=!0)}if(Ve.isSkinnedMesh){bt.setOptional(U,Ve,"bindMatrix"),bt.setOptional(U,Ve,"bindMatrixInverse");let nn=Ve.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),bt.setValue(U,"boneTexture",nn.boneTexture,j))}Ve.isBatchedMesh&&(bt.setOptional(U,Ve,"batchingTexture"),bt.setValue(U,"batchingTexture",Ve._matricesTexture,j),bt.setOptional(U,Ve,"batchingIdTexture"),bt.setValue(U,"batchingIdTexture",Ve._indirectTexture,j),bt.setOptional(U,Ve,"batchingColorTexture"),Ve._colorsTexture!==null&&bt.setValue(U,"batchingColorTexture",Ve._colorsTexture,j));let xu=Dt.morphAttributes;xu.position===void 0&&xu.normal===void 0&&xu.color===void 0||ge.update(Ve,Dt,Fi),(As||Qe.receiveShadow!==Ve.receiveShadow)&&(Qe.receiveShadow=Ve.receiveShadow,bt.setValue(U,"receiveShadow",Ve.receiveShadow)),qe.isMeshGouraudMaterial&&qe.envMap!==null&&(An.envMap.value=si,An.flipEnvMap.value=si.isCubeTexture&&si.isRenderTargetTexture===!1?-1:1),qe.isMeshStandardMaterial&&qe.envMap===null&&pt.environment!==null&&(An.envMapIntensity.value=pt.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=(ri===null&&(ri=new sr(W4,32,32,Tp,mr),ri.minFilter=jt,ri.magFilter=jt,ri.wrapS=Ei,ri.wrapT=Ei,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri)),As&&(bt.setValue(U,"toneMappingExposure",M.toneMappingExposure),Qe.needsLights&&(fn=yu,(Cn=An).ambientLightColor.needsUpdate=fn,Cn.lightProbe.needsUpdate=fn,Cn.directionalLights.needsUpdate=fn,Cn.directionalLightShadows.needsUpdate=fn,Cn.pointLights.needsUpdate=fn,Cn.pointLightShadows.needsUpdate=fn,Cn.spotLights.needsUpdate=fn,Cn.spotLightShadows.needsUpdate=fn,Cn.rectAreaLights.needsUpdate=fn,Cn.hemisphereLights.needsUpdate=fn),dn&&qe.fog===!0&&Ce.refreshFogUniforms(An,dn),Ce.refreshMaterialUniforms(An,qe,ce,ee,x.state.transmissionRenderTarget[Je.id]),xs.upload(U,If(Qe),An,j));var Cn,fn;if(qe.isShaderMaterial&&qe.uniformsNeedUpdate===!0&&(xs.upload(U,If(Qe),An,j),qe.uniformsNeedUpdate=!1),qe.isSpriteMaterial&&bt.setValue(U,"center",Ve.center),bt.setValue(U,"modelViewMatrix",Ve.modelViewMatrix),bt.setValue(U,"normalMatrix",Ve.normalMatrix),bt.setValue(U,"modelMatrix",Ve.matrixWorld),qe.isShaderMaterial||qe.isRawShaderMaterial){let nn=qe.uniformsGroups;for(let bu=0,$b=nn.length;bu<$b;bu++){let kf=nn[bu];We.update(kf,Fi),We.bind(kf,Fi)}}return Fi})(O,ue,me,xe,pe);N.setMaterial(xe,Le);let De=me.index,Oe=1;if(xe.wireframe===!0){if(De=be.getWireframeAttribute(me),De===void 0)return;Oe=2}let ze=me.drawRange,Be=me.attributes.position,Xe=ze.start*Oe,ht=(ze.start+ze.count)*Oe;Te!==null&&(Xe=Math.max(Xe,Te.start*Oe),ht=Math.min(ht,(Te.start+Te.count)*Oe)),De!==null?(Xe=Math.max(Xe,0),ht=Math.min(ht,De.count)):Be!=null&&(Xe=Math.max(Xe,0),ht=Math.min(ht,Be.count));let Tt=ht-Xe;if(Tt<0||Tt===1/0)return;let xt;Fe.setup(pe,xe,Ie,me,De);let dt=Se;if(De!==null&&(xt=fe.get(De),dt=Pe,dt.setIndex(xt)),pe.isMesh)xe.wireframe===!0?(N.setLineWidth(xe.wireframeLinewidth*k()),dt.setMode(U.LINES)):dt.setMode(U.TRIANGLES);else if(pe.isLine){let Je=xe.linewidth;Je===void 0&&(Je=1),N.setLineWidth(Je*k()),pe.isLineSegments?dt.setMode(U.LINES):pe.isLineLoop?dt.setMode(U.LINE_LOOP):dt.setMode(U.LINE_STRIP)}else pe.isPoints?dt.setMode(U.POINTS):pe.isSprite&&dt.setMode(U.TRIANGLES);if(pe.isBatchedMesh)if(pe._multiDrawInstances!==null)as("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount,pe._multiDrawInstances);else if(I.get("WEBGL_multi_draw"))dt.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let Je=pe._multiDrawStarts,pt=pe._multiDrawCounts,Dt=pe._multiDrawCount,qe=De?fe.get(De).bytesPerElement:1,Ve=D.get(xe).currentProgram.getUniforms();for(let dn=0;dn<Dt;dn++)Ve.setValue(U,"_gl_DrawID",dn),dt.render(Je[dn]/qe,pt[dn])}else if(pe.isInstancedMesh)dt.renderInstances(Xe,Tt,pe.count);else if(me.isInstancedBufferGeometry){let Je=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,pt=Math.min(me.instanceCount,Je);dt.renderInstances(Xe,Tt,pt)}else dt.render(Xe,Tt)},this.compile=function(O,ue,me=null){me===null&&(me=O),x=ye.get(me),x.init(ue),S.push(x),me.traverseVisible(function(pe){pe.isLight&&pe.layers.test(ue.layers)&&(x.pushLight(pe),pe.castShadow&&x.pushShadow(pe))}),O!==me&&O.traverseVisible(function(pe){pe.isLight&&pe.layers.test(ue.layers)&&(x.pushLight(pe),pe.castShadow&&x.pushShadow(pe))}),x.setupLights();let xe=new Set;return O.traverse(function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let Te=pe.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){let Ie=Te[Le];Tn(Ie,me,pe),xe.add(Ie)}else Tn(Te,me,pe),xe.add(Te)}),x=S.pop(),xe},this.compileAsync=function(O,ue,me=null){let xe=this.compile(O,ue,me);return new Promise(pe=>{function Te(){xe.forEach(function(Le){D.get(Le).currentProgram.isReady()&&xe.delete(Le)}),xe.size!==0?setTimeout(Te,10):pe(O)}I.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Ui=null;function Ts(){Pt.stop()}function wt(){Pt.start()}let Pt=new pb;function Es(O,ue,me,xe){if(O.visible===!1)return;if(O.layers.test(ue.layers)){if(O.isGroup)me=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(ue);else if(O.isLight)x.pushLight(O),O.castShadow&&x.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||de.intersectsSprite(O)){xe&&F.setFromMatrixPosition(O.matrixWorld).applyMatrix4(T);let Te=Ee.update(O),Le=O.material;Le.visible&&v.push(O,Te,Le,me,F.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||de.intersectsObject(O))){let Te=Ee.update(O),Le=O.material;if(xe&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),F.copy(O.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),F.copy(Te.boundingSphere.center)),F.applyMatrix4(O.matrixWorld).applyMatrix4(T)),Array.isArray(Le)){let Ie=Te.groups;for(let De=0,Oe=Ie.length;De<Oe;De++){let ze=Ie[De],Be=Le[ze.materialIndex];Be&&Be.visible&&v.push(O,Te,Be,me,F.z,ze)}}else Le.visible&&v.push(O,Te,Le,me,F.z,null)}}let pe=O.children;for(let Te=0,Le=pe.length;Te<Le;Te++)Es(pe[Te],ue,me,xe)}function Mr(O,ue,me,xe){let{opaque:pe,transmissive:Te,transparent:Le}=O;x.setupLightsView(me),Q===!0&&G.setGlobalState(M.clippingPlanes,me),xe&&N.viewport(ie.copy(xe)),pe.length>0&&ja(pe,ue,me),Te.length>0&&ja(Te,ue,me),Le.length>0&&ja(Le,ue,me),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Pf(O,ue,me,xe){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[xe.id]===void 0&&(x.state.transmissionRenderTarget[xe.id]=new on(1,1,{generateMipmaps:!0,type:I.has("EXT_color_buffer_half_float")||I.has("EXT_color_buffer_float")?mr:ii,minFilter:Mn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let pe=x.state.transmissionRenderTarget[xe.id],Te=xe.viewport||ie;pe.setSize(Te.z*M.transmissionResolutionScale,Te.w*M.transmissionResolutionScale);let Le=M.getRenderTarget(),Ie=M.getActiveCubeFace(),De=M.getActiveMipmapLevel();M.setRenderTarget(pe),M.getClearColor(ne),he=M.getClearAlpha(),he<1&&M.setClearColor(16777215,.5),M.clear(),A&&J.render(me);let Oe=M.toneMapping;M.toneMapping=ni;let ze=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),x.setupLightsView(xe),Q===!0&&G.setGlobalState(M.clippingPlanes,xe),ja(O,me,xe),j.updateMultisampleRenderTarget(pe),j.updateRenderTargetMipmap(pe),I.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Xe=0,ht=ue.length;Xe<ht;Xe++){let Tt=ue[Xe],{object:xt,geometry:dt,material:Je,group:pt}=Tt;if(Je.side===kn&&xt.layers.test(xe.layers)){let Dt=Je.side;Je.side=tn,Je.needsUpdate=!0,Lf(xt,me,xe,dt,Je,pt),Je.side=Dt,Je.needsUpdate=!0,Be=!0}}Be===!0&&(j.updateMultisampleRenderTarget(pe),j.updateRenderTargetMipmap(pe))}M.setRenderTarget(Le,Ie,De),M.setClearColor(ne,he),ze!==void 0&&(xe.viewport=ze),M.toneMapping=Oe}function ja(O,ue,me){let xe=ue.isScene===!0?ue.overrideMaterial:null;for(let pe=0,Te=O.length;pe<Te;pe++){let Le=O[pe],{object:Ie,geometry:De,group:Oe}=Le,ze=Le.material;ze.allowOverride===!0&&xe!==null&&(ze=xe),Ie.layers.test(me.layers)&&Lf(Ie,ue,me,De,ze,Oe)}}function Lf(O,ue,me,xe,pe,Te){O.onBeforeRender(M,ue,me,xe,pe,Te),O.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),pe.onBeforeRender(M,ue,me,xe,O,Te),pe.transparent===!0&&pe.side===kn&&pe.forceSinglePass===!1?(pe.side=tn,pe.needsUpdate=!0,M.renderBufferDirect(me,ue,xe,pe,O,Te),pe.side=ps,pe.needsUpdate=!0,M.renderBufferDirect(me,ue,xe,pe,O,Te),pe.side=kn):M.renderBufferDirect(me,ue,xe,pe,O,Te),O.onAfterRender(M,ue,me,xe,pe,Te)}function Xa(O,ue,me){ue.isScene!==!0&&(ue=b);let xe=D.get(O),pe=x.state.lights,Te=x.state.shadowsArray,Le=pe.state.version,Ie=_e.getParameters(O,pe.state,Te,ue,me),De=_e.getProgramCacheKey(Ie),Oe=xe.programs;xe.environment=O.isMeshStandardMaterial?ue.environment:null,xe.fog=ue.fog,xe.envMap=(O.isMeshStandardMaterial?oe:K).get(O.envMap||xe.environment),xe.envMapRotation=xe.environment!==null&&O.envMap===null?ue.environmentRotation:O.envMapRotation,Oe===void 0&&(O.addEventListener("dispose",zn),Oe=new Map,xe.programs=Oe);let ze=Oe.get(De);if(ze!==void 0){if(xe.currentProgram===ze&&xe.lightsStateVersion===Le)return Df(O,Ie),ze}else Ie.uniforms=_e.getUniforms(O),O.onBeforeCompile(Ie,M),ze=_e.acquireProgram(Ie,De),Oe.set(De,ze),xe.uniforms=Ie.uniforms;let Be=xe.uniforms;return(O.isShaderMaterial||O.isRawShaderMaterial)&&O.clipping!==!0||(Be.clippingPlanes=G.uniform),Df(O,Ie),xe.needsLights=(function(Xe){return Xe.isMeshLambertMaterial||Xe.isMeshToonMaterial||Xe.isMeshPhongMaterial||Xe.isMeshStandardMaterial||Xe.isShadowMaterial||Xe.isShaderMaterial&&Xe.lights===!0})(O),xe.lightsStateVersion=Le,xe.needsLights&&(Be.ambientLightColor.value=pe.state.ambient,Be.lightProbe.value=pe.state.probe,Be.directionalLights.value=pe.state.directional,Be.directionalLightShadows.value=pe.state.directionalShadow,Be.spotLights.value=pe.state.spot,Be.spotLightShadows.value=pe.state.spotShadow,Be.rectAreaLights.value=pe.state.rectArea,Be.ltc_1.value=pe.state.rectAreaLTC1,Be.ltc_2.value=pe.state.rectAreaLTC2,Be.pointLights.value=pe.state.point,Be.pointLightShadows.value=pe.state.pointShadow,Be.hemisphereLights.value=pe.state.hemi,Be.directionalShadowMap.value=pe.state.directionalShadowMap,Be.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,Be.spotShadowMap.value=pe.state.spotShadowMap,Be.spotLightMatrix.value=pe.state.spotLightMatrix,Be.spotLightMap.value=pe.state.spotLightMap,Be.pointShadowMap.value=pe.state.pointShadowMap,Be.pointShadowMatrix.value=pe.state.pointShadowMatrix),xe.currentProgram=ze,xe.uniformsList=null,ze}function If(O){if(O.uniformsList===null){let ue=O.currentProgram.getUniforms();O.uniformsList=xs.seqWithValue(ue.seq,O.uniforms)}return O.uniformsList}function Df(O,ue){let me=D.get(O);me.outputColorSpace=ue.outputColorSpace,me.batching=ue.batching,me.batchingColor=ue.batchingColor,me.instancing=ue.instancing,me.instancingColor=ue.instancingColor,me.instancingMorph=ue.instancingMorph,me.skinning=ue.skinning,me.morphTargets=ue.morphTargets,me.morphNormals=ue.morphNormals,me.morphColors=ue.morphColors,me.morphTargetsCount=ue.morphTargetsCount,me.numClippingPlanes=ue.numClippingPlanes,me.numIntersection=ue.numClipIntersection,me.vertexAlphas=ue.vertexAlphas,me.vertexTangents=ue.vertexTangents,me.toneMapping=ue.toneMapping}Pt.setAnimationLoop(function(O){Ui&&Ui(O)}),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(O){Ui=O,le.setAnimationLoop(O),O===null?Pt.stop():Pt.start()},le.addEventListener("sessionstart",Ts),le.addEventListener("sessionend",wt),this.render=function(O,ue){if(ue!==void 0&&ue.isCamera!==!0)return void Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(C===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ue.parent===null&&ue.matrixWorldAutoUpdate===!0&&ue.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(ue),ue=le.getCamera()),O.isScene===!0&&O.onBeforeRender(M,O,ue,L),x=ye.get(O,S.length),x.init(ue),S.push(x),T.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),de.setFromProjectionMatrix(T,Kn,ue.reversedDepth),w=this.localClippingEnabled,Q=G.init(this.clippingPlanes,w),v=ve.get(O,_.length),v.init(),_.push(v),le.enabled===!0&&le.isPresenting===!0){let Te=M.xr.getDepthSensingMesh();Te!==null&&Es(Te,ue,-1/0,M.sortObjects)}Es(O,ue,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(ae,re),A=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,A&&J.addToRenderList(v,O),this.info.render.frame++,Q===!0&&G.beginShadows();let me=x.state.shadowsArray;se.render(me,O,ue),Q===!0&&G.endShadows(),this.info.autoReset===!0&&this.info.reset();let xe=v.opaque,pe=v.transmissive;if(x.setupLights(),ue.isArrayCamera){let Te=ue.cameras;if(pe.length>0)for(let Le=0,Ie=Te.length;Le<Ie;Le++)Pf(xe,pe,O,Te[Le]);A&&J.render(O);for(let Le=0,Ie=Te.length;Le<Ie;Le++){let De=Te[Le];Mr(v,O,De,De.viewport)}}else pe.length>0&&Pf(xe,pe,O,ue),A&&J.render(O),Mr(v,O,ue);L!==null&&R===0&&(j.updateMultisampleRenderTarget(L),j.updateRenderTargetMipmap(L)),O.isScene===!0&&O.onAfterRender(M,O,ue),Fe.resetDefaultState(),X=-1,V=null,S.pop(),S.length>0?(x=S[S.length-1],Q===!0&&G.setGlobalState(M.clippingPlanes,x.state.camera)):x=null,_.pop(),v=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(O,ue,me){let xe=D.get(O);xe.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,xe.__autoAllocateDepthBuffer===!1&&(xe.__useRenderToTexture=!1),D.get(O.texture).__webglTexture=ue,D.get(O.depthTexture).__webglTexture=xe.__autoAllocateDepthBuffer?void 0:me,xe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,ue){let me=D.get(O);me.__webglFramebuffer=ue,me.__useDefaultFramebuffer=ue===void 0};let Wb=U.createFramebuffer();this.setRenderTarget=function(O,ue=0,me=0){L=O,P=ue,R=me;let xe=!0,pe=null,Te=!1,Le=!1;if(O){let Ie=D.get(O);if(Ie.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(U.FRAMEBUFFER,null),xe=!1;else if(Ie.__webglFramebuffer===void 0)j.setupRenderTarget(O);else if(Ie.__hasExternalTextures)j.rebindTextures(O,D.get(O.texture).__webglTexture,D.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let ze=O.depthTexture;if(Ie.__boundDepthTexture!==ze){if(ze!==null&&D.has(ze)&&(O.width!==ze.image.width||O.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");j.setupDepthRenderbuffer(O)}}let De=O.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Le=!0);let Oe=D.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(pe=Array.isArray(Oe[ue])?Oe[ue][me]:Oe[ue],Te=!0):pe=O.samples>0&&j.useMultisampledRTT(O)===!1?D.get(O).__webglMultisampledFramebuffer:Array.isArray(Oe)?Oe[me]:Oe,ie.copy(O.viewport),B.copy(O.scissor),q=O.scissorTest}else ie.copy(Z).multiplyScalar(ce).floor(),B.copy(H).multiplyScalar(ce).floor(),q=te;if(me!==0&&(pe=Wb),N.bindFramebuffer(U.FRAMEBUFFER,pe)&&xe&&N.drawBuffers(O,pe),N.viewport(ie),N.scissor(B),N.setScissorTest(q),Te){let Ie=D.get(O.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ie.__webglTexture,me)}else if(Le){let Ie=ue;for(let De=0;De<O.textures.length;De++){let Oe=D.get(O.textures[De]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+De,Oe.__webglTexture,me,Ie)}}else if(O!==null&&me!==0){let Ie=D.get(O.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ie.__webglTexture,me)}X=-1},this.readRenderTargetPixels=function(O,ue,me,xe,pe,Te,Le,Ie=0){if(!O||!O.isWebGLRenderTarget)return void Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=D.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Le!==void 0&&(De=De[Le]),De){N.bindFramebuffer(U.FRAMEBUFFER,De);try{let Oe=O.textures[Ie],ze=Oe.format,Be=Oe.type;if(!E.textureFormatReadable(ze))return void Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!E.textureTypeReadable(Be))return void Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ue>=0&&ue<=O.width-xe&&me>=0&&me<=O.height-pe&&(O.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ie),U.readPixels(ue,me,xe,pe,Re.convert(ze),Re.convert(Be),Te))}finally{let Oe=L!==null?D.get(L).__webglFramebuffer:null;N.bindFramebuffer(U.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(O,ue,me,xe,pe,Te,Le,Ie=0){if(!O||!O.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=D.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Le!==void 0&&(De=De[Le]),De){if(ue>=0&&ue<=O.width-xe&&me>=0&&me<=O.height-pe){N.bindFramebuffer(U.FRAMEBUFFER,De);let Oe=O.textures[Ie],ze=Oe.format,Be=Oe.type;if(!E.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!E.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Xe),U.bufferData(U.PIXEL_PACK_BUFFER,Te.byteLength,U.STREAM_READ),O.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ie),U.readPixels(ue,me,xe,pe,Re.convert(ze),Re.convert(Be),0);let ht=L!==null?D.get(L).__webglFramebuffer:null;N.bindFramebuffer(U.FRAMEBUFFER,ht);let Tt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ox(U,Tt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Xe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Te),U.deleteBuffer(Xe),U.deleteSync(Tt),Te}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,ue=null,me=0){let xe=Math.pow(2,-me),pe=Math.floor(O.image.width*xe),Te=Math.floor(O.image.height*xe),Le=ue!==null?ue.x:0,Ie=ue!==null?ue.y:0;j.setTexture2D(O,0),U.copyTexSubImage2D(U.TEXTURE_2D,me,0,0,Le,Ie,pe,Te),N.unbindTexture()};let jb=U.createFramebuffer(),Xb=U.createFramebuffer();this.copyTextureToTexture=function(O,ue,me=null,xe=null,pe=0,Te=null){let Le,Ie,De,Oe,ze,Be,Xe,ht,Tt;Te===null&&(pe!==0?(as("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=pe,pe=0):Te=0);let xt=O.isCompressedTexture?O.mipmaps[Te]:O.image;if(me!==null)Le=me.max.x-me.min.x,Ie=me.max.y-me.min.y,De=me.isBox3?me.max.z-me.min.z:1,Oe=me.min.x,ze=me.min.y,Be=me.isBox3?me.min.z:0;else{let En=Math.pow(2,-pe);Le=Math.floor(xt.width*En),Ie=Math.floor(xt.height*En),De=O.isDataArrayTexture?xt.depth:O.isData3DTexture?Math.floor(xt.depth*En):1,Oe=0,ze=0,Be=0}xe!==null?(Xe=xe.x,ht=xe.y,Tt=xe.z):(Xe=0,ht=0,Tt=0);let dt=Re.convert(ue.format),Je=Re.convert(ue.type),pt;ue.isData3DTexture?(j.setTexture3D(ue,0),pt=U.TEXTURE_3D):ue.isDataArrayTexture||ue.isCompressedArrayTexture?(j.setTexture2DArray(ue,0),pt=U.TEXTURE_2D_ARRAY):(j.setTexture2D(ue,0),pt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,ue.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,ue.unpackAlignment);let Dt=U.getParameter(U.UNPACK_ROW_LENGTH),qe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ve=U.getParameter(U.UNPACK_SKIP_PIXELS),dn=U.getParameter(U.UNPACK_SKIP_ROWS),gu=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,xt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Oe),U.pixelStorei(U.UNPACK_SKIP_ROWS,ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Be);let qa=O.isDataArrayTexture||O.isData3DTexture,si=ue.isDataArrayTexture||ue.isData3DTexture;if(O.isDepthTexture){let En=D.get(O),Sr=D.get(ue),Vn=D.get(En.__renderTarget),vu=D.get(Sr.__renderTarget);N.bindFramebuffer(U.READ_FRAMEBUFFER,Vn.__webglFramebuffer),N.bindFramebuffer(U.DRAW_FRAMEBUFFER,vu.__webglFramebuffer);for(let wr=0;wr<De;wr++)qa&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,D.get(O).__webglTexture,pe,Be+wr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,D.get(ue).__webglTexture,Te,Tt+wr)),U.blitFramebuffer(Oe,ze,Le,Ie,Xe,ht,Le,Ie,U.DEPTH_BUFFER_BIT,U.NEAREST);N.bindFramebuffer(U.READ_FRAMEBUFFER,null),N.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(pe!==0||O.isRenderTargetTexture||D.has(O)){let En=D.get(O),Sr=D.get(ue);N.bindFramebuffer(U.READ_FRAMEBUFFER,jb),N.bindFramebuffer(U.DRAW_FRAMEBUFFER,Xb);for(let Vn=0;Vn<De;Vn++)qa?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,En.__webglTexture,pe,Be+Vn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,En.__webglTexture,pe),si?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Sr.__webglTexture,Te,Tt+Vn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Sr.__webglTexture,Te),pe!==0?U.blitFramebuffer(Oe,ze,Le,Ie,Xe,ht,Le,Ie,U.COLOR_BUFFER_BIT,U.NEAREST):si?U.copyTexSubImage3D(pt,Te,Xe,ht,Tt+Vn,Oe,ze,Le,Ie):U.copyTexSubImage2D(pt,Te,Xe,ht,Oe,ze,Le,Ie);N.bindFramebuffer(U.READ_FRAMEBUFFER,null),N.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else si?O.isDataTexture||O.isData3DTexture?U.texSubImage3D(pt,Te,Xe,ht,Tt,Le,Ie,De,dt,Je,xt.data):ue.isCompressedArrayTexture?U.compressedTexSubImage3D(pt,Te,Xe,ht,Tt,Le,Ie,De,dt,xt.data):U.texSubImage3D(pt,Te,Xe,ht,Tt,Le,Ie,De,dt,Je,xt):O.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Te,Xe,ht,Le,Ie,dt,Je,xt.data):O.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Te,Xe,ht,xt.width,xt.height,dt,xt.data):U.texSubImage2D(U.TEXTURE_2D,Te,Xe,ht,Le,Ie,dt,Je,xt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Dt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,qe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ve),U.pixelStorei(U.UNPACK_SKIP_ROWS,dn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,gu),Te===0&&ue.generateMipmaps&&U.generateMipmap(pt),N.unbindTexture()},this.initRenderTarget=function(O){D.get(O).__webglFramebuffer===void 0&&j.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?j.setTextureCube(O,0):O.isData3DTexture?j.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?j.setTexture2DArray(O,0):j.setTexture2D(O,0),N.unbindTexture()},this.resetState=function(){P=0,R=0,L=null,N.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),n.unpackColorSpace=nt._getUnpackColorSpace()}}});function yb(t){let e=Math.max(0,(Math.min(1,Math.abs(t))-.6)/.4);return Math.sign(t)*e*e}function xb(t,{x:e,y:n,edgeX:i=0,edgeY:r=0},s){t.position.set(16*e,355-8*n,1476+1.25*n),t.rotation.set(Math.atan2(8*n,1850),Math.atan2(16*e,1800),-.0018*e,"YXZ");let a=i*s.side,o=-r*(r<0?s.up:84),l=t.position.z-s.plateZ;t.translateX(a),t.translateY(o);let c=t.projectionMatrix.copy(s.projection);return c.elements[8]-=a*c.elements[0]/l,c.elements[9]-=o*c.elements[5]/l,t.projectionMatrixInverse.copy(c).invert(),t.updateMatrixWorld(!0),new Ue().multiplyMatrices(c,t.matrixWorldInverse)}function j4(t,e,n,i,r){let s=globalThis.DeviceOrientationEvent;if(!t||!s||!globalThis.isSecureContext||!navigator.maxTouchPoints)return;let a=new un,o=new Qt,l=new W,c=Math.PI/180,u,d;function h(){u=void 0,i()}function p(){clearTimeout(d),globalThis.removeEventListener("deviceorientation",y),t.setAttribute("aria-pressed","false"),h()}function m(v){return Math.sign(v)*Math.min(1,Math.max(0,(Math.abs(v)-.017)/.24))}function y({alpha:v,beta:x,gamma:_}){if(document.hidden||!Number.isFinite(x)||!Number.isFinite(_))return;d&&(clearTimeout(d),d=void 0),a.set(x*c,_*c,(v??0)*c,"ZXY"),o.setFromEuler(a),u??=o.clone().invert(),l.set(0,0,1).applyQuaternion(o).applyQuaternion(u);let S=(screen.orientation?.angle??globalThis.orientation??0)*c,M=Math.cos(S),C=Math.sin(S);n(m(M*l.x+C*l.y),m(C*l.x-M*l.y))}function f(){t.hidden=e.matches,t.hidden&&p()}f(),e.addEventListener("change",f),document.addEventListener("visibilitychange",h),screen.orientation?screen.orientation.addEventListener("change",h):globalThis.addEventListener("orientationchange",h);async function g(){if(s.requestPermission&&await s.requestPermission()!=="granted"){r("Motion access is off. Allow it to use Tilt.");return}e.matches||(h(),t.setAttribute("aria-pressed","true"),globalThis.addEventListener("deviceorientation",y),d=setTimeout(()=>{p(),r("No motion data. Check your browser\u2019s motion settings.")},3500))}t.parentElement.addEventListener("action",async()=>{if(t.getAttribute("aria-pressed")==="true")return p();if(!(t.disabled||e.matches)){t.disabled=!0;try{await g()}catch{p(),r("Tilt is unavailable in this browser.")}finally{t.disabled=!1}}})}function bb(t,e,n,i){let r=matchMedia("(prefers-reduced-motion: reduce)"),s=new Me,a=new Me,o=new Me,l=new Me,c=0;function u(){s.set(0,0),o.set(0,0),r.matches&&(a.copy(s),l.copy(o)),e()}return j4(n,r,(d,h)=>{s.set(d,h).multiplyScalar(.7),o.copy(s),e()},u,i),t.addEventListener("pointermove",d=>{r.matches||d.pointerType!=="mouse"||(s.set(2*d.clientX/innerWidth-1,2*d.clientY/innerHeight-1).clampScalar(-1,1),o.set(yb(s.x),yb(s.y)),e())}),t.addEventListener("pointerleave",d=>{d.pointerType!=="touch"&&u()}),window.addEventListener("blur",u),r.addEventListener("change",u),d=>{let h=Math.min(.05,(d-c)/1e3);c=d;let p=1-Math.exp(-h*7);return a.lerp(s,p),l.lerp(o,p),a.distanceToSquared(s)+l.distanceToSquared(o)<1e-6?(a.copy(s),l.copy(o)):e(),{x:a.x,y:a.y,edgeX:l.x,edgeY:l.y}}}var Tf=Nt(()=>{_r()});function Sb(){let t=[];function e(n,i,r="",s=_b,a=-1){t.push({x:n*St,y:i*St,width:(a<0?15.3:10)*St,label:r,tint:s,pad:a})}for(let n=0;n<8;n++)e(21.25+n*19.25,123.55);for(let n=0;n<25;n++){let i=Math.floor(n/5),r=n===20?[1,.41,.35]:X4[n-10]||_b;e(185.35+n%5*19.25,[26.75,46,65.25,104.3,123.55][i],q4[n],r)}for(let n=0;n<48;n++)e(17.2+n%12*13,150.65+Math.floor(n/12)*13,"",[.88,.885,.89],n);return{size:[282*St,Wa],display:[11.8,20.1,154,85.75].map(n=>n*St),dial:[223.95,170.15,22.25].map(n=>n*St),keys:t}}var St,Bn,Di,Mb,Wa,_b,X4,q4,du=Nt(()=>{St=2.6382978723404253,Bn={lid:2.4,case:16.8,foot:1.8,wheel:12,key:3.1},Di=(Bn.lid+Bn.case)*St,Mb=Di+Bn.foot*St,Wa=207*St,_b=[.154,.158,.17],X4=[[.25,.93,.83],[1,.93,.53],[.88,.57,.92],[.42,.84,.93]],q4=["Instrument|Parameters","Perform","File","Config","Master","Sample|Loader","Sample|Playback","Sample|Editor","Sample|Recorder","Song","Note","Instrument","FX1","FX2","Pattern","Play","Paste/Copy","Home/Insert","\u2191","Backspace/Delete","Rec","Shift","\u2190","\u2193","\u2192"]});function pu(t,e,n,i,r,s){let a=e+i,o=n+r;return t.moveTo(e+s,n),t.lineTo(a-s,n),t.quadraticCurveTo(a,n,a,n+s),t.lineTo(a,o-s),t.quadraticCurveTo(a,o,a-s,o),t.lineTo(e+s,o),t.quadraticCurveTo(e,o,e,o-s),t.lineTo(e,n+s),t.quadraticCurveTo(e,n,e+s,n),t}function Ef({size:[t,e],display:[n,i,r,s],keys:a},o){let l=o?.38:1.2,c=l+(o?0:.52),u=pu(new Li,c,-e+c,t-2*c,e-2*c,10.3-c),d=Bn.lid*St,h=o?d:Di-d;if(o){u.holes.push(pu(new Pi,n-1.08,-i-s-1.08,r+2.16,s+2.16,2.2));for(let m of a){let y=m.width+(m.pad<0?2.35:1.1);u.holes.push(pu(new Pi,m.x-y/2,-m.y-y/2,y,y,m.pad<0?6:1.7))}}let p=new ur(u,{depth:h-2*l,bevelSize:l,bevelThickness:l,bevelSegments:3,curveSegments:5});return p.translate(0,0,l-(o?d:Di)),p}function Af(t){let e=[],n=[],i=[],r=Bn.key/(t?10:15.3),s=t?.044:.125,a=[[.5,-.16,s],[.5,0,s],[.492,r-.042,s],[.489,r-.023,s-.003],[.481,r-.01,s-.011],[.468,r-.002,s-.021],[.461,r,s-.028],[.387,r,s-.031]],o=32;for(let[u,[d,h,p]]of a.entries())for(let m=0;m<o;m++){let y=Math.floor(m/8),f=Math.PI/2*(y+m%8/7),g=(y===0||y===3?1:-1)*(d-p)+p*Math.cos(f),v=(y<2?1:-1)*(d-p)+p*Math.sin(f);if(e.push(g,v,h),i.push(g+.5,v+.5),u){let x=(u-1)*o+m,_=(u-1)*o+(m+1)%o;n.push(x,_,_+o,x,_+o,x+o)}}let l=e.length/3;for(let u=0;u<o;u++)n.push(l-o+u,l-o+(u+1)%o,l);e.push(0,0,r),i.push(.5,.5);let c=new at;return c.setIndex(n),c.setAttribute("position",new Ne(e,3)),c.setAttribute("uv",new Ne(i,2)),c.computeVertexNormals(),c}function wb(){let t=Bn.wheel/22.25,e=[[.28,-.04],[.28,.029],[.95,.029],[.985,.034],[.999,.047],[1,.057],[1,t-.025],[.998,t-.019],[.98,t-.002],[.974,t],[.01,t],[0,t]].map(([i,r])=>new Me(i,r)),n=new ds(e,384);return n.rotateX(Math.PI/2),n.computeVertexNormals(),n}function Tb(t){let[e,n]=t.size,i=document.createElement("canvas"),r=5;i.width=Math.ceil(e*r),i.height=Math.ceil(n*r);let s=i.getContext("2d");s.scale(r*St,r*St),s.fillStyle="white",s.beginPath(),s.arc(14.15,9.65,3.38,0,2*Math.PI),s.fill(),s.globalCompositeOperation="destination-out",s.beginPath(),s.moveTo(12.86,12.15),s.lineTo(12.86,8.06),s.lineTo(14.52,8.06),s.bezierCurveTo(16.6,8.06,16.6,11.09,14.5,11.09),s.lineTo(13.81,11.09),s.closePath(),s.fill(),s.globalCompositeOperation="source-over",s.font='500 6.6px "Helvetica Neue", Arial, sans-serif',s.translate(20.25,0),s.scale(52.55/s.measureText("Polyend Tracker +").width,1),s.fillText("Polyend Tracker +",0,11.95);let a=document.createElement("canvas");a.width=a.height=2048;let o=a.getContext("2d");return o.fillStyle=o.strokeStyle="white",t.keys.slice(0,33).forEach(({label:l},c)=>{if(!l)return;o.save(),o.translate(c%8*256+3,Math.floor(c/8)*256+4);let u="\u2191\u2192\u2193\u2190";if(u.includes(l))o.translate(128,128),o.rotate(u.indexOf(l)*Math.PI/2),o.lineWidth=4.4,o.beginPath(),o.moveTo(0,25),o.lineTo(0,-24),o.moveTo(-20,-4),o.lineTo(0,-24),o.lineTo(20,-4),o.stroke();else{let p=function(m,y,f,g,v=208){o.font=g+'px "Helvetica Neue",Arial,sans-serif',o.fillText(m,y,f,v)},[d,h]=l.split("/");if(h)o.textAlign="right",p(d,233,65,40),o.textAlign="left",p(h,24,214,40);else{let m=d.split("|");m.length>1&&p(m[0],24,167,36),p(m.at(-1),24,214,m[0]==="Instrument"&&m.length===2?36:40)}}o.restore()}),[new or(i),new or(a),Y4()]}function Eb(t){let e=new an;t.add(e),e.rotation.x=Math.PI/2,e.rotation.y=Math.PI,e.position.set(744,0,0);let n=744/980,i=p=>(p-8.5)*n,r=p=>(51.35-p)*n,s=new hn({color:4211016}),a=new hn({color:1645084}),o=new hn({color:197637});function l(p,m,y,f,g){let v=new gt(new ei(y*n,y*n,f+1.2,64),g);v.rotation.x=Math.PI/2,v.position.set(i(p),r(m),f/2-.6),e.add(v)}function c(p,m,y,f,g,v,x){let _=pu(new Li,-y*n/2,-f*n/2,y*n,f*n,v*n),S=new gt(new ur(_,{depth:g+1.2,bevelEnabled:!1}),x);S.position.set(i(p),r(m),-1.2),e.add(S)}for(let p of[107,159.5,211.5,263.5,316])l(p,82.5,11.7,.21,o),l(p,82.5,10.8,1.06,s),l(p,82.5,9.2,1.39,a),l(p,82.5,6,1.41,o);l(924.5,79,12.6,.05,o),l(924.5,79,10.5,1.86,s),l(820.4,79,3,.01,o),c(387.5,88.6,42.5,7.6,.03,1.7,o),c(387.5,88.6,38.7,3.2,1.06,.8,s),c(872.1,87.8,32.5,13.2,.26,6,s),c(872.1,87.8,29.3,10.9,.33,5,o),c(872.1,87.8,21.7,2.5,.38,1,s);let u=document.createElement("canvas");u.width=2940,u.height=60;let d=u.getContext("2d");d.scale(3,3),d.fillStyle="#0b0b0c",d.font="14px Arial",d.textAlign="center";for(let[p,m]of[[107,"Out"],[159.5,"Line In"],[211.5,"Mic"],[263.5,"MIDI Out"],[316,"MIDI In"],[387.5,"Micro SD"],[872.1,"USB"],[924.5,"Power"]])d.fillText(m,p-8.5,15,m==="Micro SD"?74:48);let h=new gt(new Bt(744,20*n),new hn({map:new or(u),transparent:!0,depthWrite:!1}));h.position.set(372,r(105),-.47),e.add(h)}function Y4(){let e=new Uint8Array(1048576),n=808;function i(){return n=Math.imul(n,1664525)+1013904223>>>0,n>>>24}for(let s=0;s<512;s++){let a=i(),o=a;for(let l=0;l<512;l++){let c=4*(l+s*512);e[c]=i(),e[c+1]=i(),i()<10&&(o=i());let u=Math.min(1,(512-l)/12);e[c+2]=.82*(a+(o-a)*u)+.18*i(),e[c+3]=255}}let r=new sr(e,512,512);return r.wrapS=r.wrapT=rs,r.generateMipmaps=!0,r.minFilter=Mn,r.magFilter=jt,r.needsUpdate=!0,r}var Ab=Nt(()=>{_r();du()});var Ms,fu=Nt(()=>{Ms=`
uniform float kitExposure;
uniform vec3 lcdFlow; // intensity, drift, strength
uniform vec2 displayPower; // projected phosphors, room fill
float bell(float x) {return exp(-x*x);}
vec3 ink(vec3 c) {
  vec3 lit=max(vec3(0.),c-vec3(4.,6.,5.)/255.);
  return max(vec3(0.),lit*1.38-.38*vec3(max(max(lit.r,lit.g),lit.b)));
}
vec3 kitLight(sampler2D src) {
  vec3 flux=.35*ink(textureLod(src,vec2(.2,.89),8.).rgb)
           +.36*ink(textureLod(src,vec2(.19,.55),8.).rgb)
           +.29*ink(textureLod(src,vec2(.18,.22),8.).rgb);
  return kitExposure*flux/(.115+max(flux.r,max(flux.g,flux.b)));
}
vec3 bounceLight(sampler2D src, float x, float depth) {
  vec2 uv=vec2(.5+x,.16+.24*depth);
  vec3 strip=ink(textureLod(src,uv,5.6+depth).rgb);
  vec3 haze=ink(textureLod(src,uv,7.4).rgb);
  return .55*kitLight(src)+kitExposure*(1.47*strip+1.42*haze);
}
vec3 coolLight(sampler2D src, float x) {
  vec3 local=textureLod(src,vec2(clamp(x,.06,.94),.56),6.).rgb;
  vec3 average=textureLod(src,vec2(.5),9.).rgb;
  float spill=lcdFlow.x+lcdFlow.y*(clamp(x,0.,1.)-.5);
  return spill*(.6*local+.4*average)*vec3(1.05,3.6,4.15);
}
`});function Cb(t,e,[n,i,r]){let[s,a,o,l]=t.display,c={lcd:{value:e},printing:{value:n},markings:{value:i},aperture:{value:new ot(s+o/2,-a-l/2,o,l)},size:{value:new Me(...t.size)},eye:{value:new W},toPlate:{value:new Ue},finishMap:{value:r},wheelFocus:{value:0},wheelCenter:{value:new Me(t.dial[0],-t.dial[1])}};function u(d,h={}){return new At({uniforms:c,vertexShader:$4,fragmentShader:K4+d,...h})}return{uniforms:c,metal:u(Z4),enclosure:u(J4),caps:u(Q4),encoder:u(eP),screen:u(nP),glass:u(iP,{transparent:!0,depthWrite:!1,blending:dr}),contact:u(tP,{transparent:!0,depthWrite:!1})}}var $4,K4,Z4,J4,Q4,eP,tP,nP,iP,Rb=Nt(()=>{_r();fu();$4=`
  uniform mat4 toPlate;
  varying vec2 tex;
  varying vec3 p, n, local;
  #ifdef USE_INSTANCING
    attribute vec4 status;
    attribute vec3 resin;
    attribute float guide;
    varying float glow;
    varying vec4 key;
    varying vec3 plastic;
  #endif
  void main() {
    vec4 pos = vec4(position, 1.);
    vec3 N = normal;
    #ifdef USE_INSTANCING
      key = status;
      plastic = resin;
      glow = guide;
      pos = instanceMatrix * pos;
      N = mat3(instanceMatrix) * N;
    #endif
    vec4 world = modelMatrix * pos;
    p = (toPlate * world).xyz;
    n = mat3(toPlate * modelMatrix) * N;
    tex = uv;
    local = position;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,K4=Ms+`
  varying vec3 p, n, local;
  varying vec2 tex;
  uniform sampler2D lcd;
  uniform vec4 aperture;
  uniform vec3 eye;
  uniform vec2 size;
  uniform sampler2D finishMap, projectionTex;
  uniform bool studio;

  // Sample one strip of the actual framebuffer next to this surface and
  // widen the footprint with distance. All illumination, including the
  // soft room return, goes to zero when the display goes dark.
  struct Illumination {
    vec3 tint;
    vec3 direction;
    vec3 glimmer;
    float direct;
    float bounce;
    float power;
  };
  Illumination illumination() {
    vec2 delta = p.xy-aperture.xy;
    vec2 edge = clamp(delta,-aperture.zw*.5,aperture.zw*.5);
    float d = length(delta-edge);
    float spread = d/(d+84.);
    // Follow the nearest point on the glass. Shrinking both axes towards
    // the centre here makes the end switches reflect their neighbours.
    vec2 uv = .5 + edge/aperture.zw;
    float inset = .035+.066*spread;
    vec3 strip = textureLod(lcd,clamp(uv,inset,1.-inset),4.7+2.25*spread).rgb;
    vec3 field = textureLod(lcd,mix(uv,vec2(.5),.21),7.15).rgb;
    vec3 room = textureLod(lcd,vec2(.5),9.).rgb;
    vec3 energy = mix(strip,field,.29+.63*spread) + room*.28;
    float peak = max(max(energy.r,energy.g),energy.b);
    float outputLevel = smoothstep(0.,.061,max(max(room.r,room.g),room.b));
    vec3 chroma = energy/max(.001,peak);
    // The shallow angle catches bevels, not a uniform wash on the cap tops.
    vec2 toward = edge-delta-(.045+.22*spread)*edge;
    vec3 direction = normalize(vec3(toward,13.+.08*d));
    float power = outputLevel*(.72+.52*peak/(peak+.13));
    float direct = power * (.36+1.16*peak/(peak+.17)) / (1.+d/36.);
    float bounce = power / (1.+d/107.);
    // Only bright local details add a reflection beyond the diffuse wash.
    vec3 glimmer = max(strip-field,vec3(0.))*exp(-d/50.);
    return Illumination(mix(vec3(.94,.96,1.),chroma,.94-.31*spread),
                        direction,glimmer,direct,bounce,power);
  }

  float boxDistance(vec2 st, vec2 halfSize, float corner) {
    vec2 d = abs(st)-halfSize+corner;
    return length(max(d,0.))+min(max(d.x,d.y),0.)-corner;
  }

  // Texture coordinates stay on the object. Mip filtering avoids sparkle
  // as the pixel density changes between phone and desktop.
  vec3 finishAt(vec2 position) {
    return texture2D(finishMap,position/256.).rgb-.5;
  }
`,Z4=`
  uniform sampler2D printing;
  void main() {
    Illumination lamp = illumination();
    vec3 V = normalize(eye-p);
    vec3 H = normalize(lamp.direction+V);
    vec3 grain = finishAt(p.xy);
    // The milling direction runs across the plate. Stagger long, shallow
    // brush marks under shorter streaks and vary the anisotropic highlight.
    float stroke = finishAt(p.xy*vec2(.19,.67)).b;
    float cut = .71*grain.b+.29*stroke;
    vec3 N = normalize(n+vec3(.015*grain.r,.19*cut,0.));
    float gloss = pow(max(0.,dot(N,H)),12.);
    float rough = max(.2,1.+.46*cut+.28*grain.r);
    float lambert = max(0.,dot(N,lamp.direction));
    float reflection = .062*lamp.bounce+lamp.direct*(.081+.13*lambert+.22*gloss);
    float recess = boxDistance(p.xy-aperture.xy,aperture.zw*.5+vec2(2.1),2.);
    float occlusion = .17+.83*smoothstep(.2,3.,recess);
    float printMask = texture2D(printing,p.xy/size+vec2(0.,1.)).a;
    vec3 metal = (lamp.tint * reflection + .046*lamp.glimmer) * rough * occlusion;
    vec3 silk = mix(lamp.tint,vec3(1.),.34)*(.46*lamp.bounce+.15*lamp.direct);
    float depth=-p.y/544.;
    float strip=(p.x-372.)/969.;
    vec3 bounce=bounceLight(projectionTex,strip,depth);
    vec3 source=kitLight(projectionTex);
    vec3 wall=bounce*(.088+.19*bell(depth/.4)) + displayPower.y*vec3(.015,.020,.027);
    vec3 deck=mix(metal*.59,silk*.81,printMask)+wall*(.64+.48*cut);
    float backRim=exp(-abs(p.y)*.32);
    float sideRim=exp(-min(p.x,744.-p.x)*.31);
    float flank=bell(p.x/77.)+.52*bell((744.-p.x)/102.);
    deck+=source*(backRim*.93+sideRim*.48+.21*flank*bell(depth/.7))*rough;
    deck+=coolLight(lcd,p.x/450.)*.32*exp(-max(recess,0.)/55.)*rough;
    deck+=displayPower.y*vec3(.11,.14,.16)*exp(-abs(p.y+542.)*.4)*(.4+bell((p.x-82.)/100.));
    if(studio){
      float sweep=bell((p.x-216.)/305.)*bell((p.y+28.)/220.);
      deck=mix(vec3(.145,.15,.166)+vec3(.205,.244,.284)*sweep+vec3(.058*cut+.018*grain.r),vec3(.984),printMask);
    }
    float up=smoothstep(.01,.99,N.z);
    float edgeLight=pow(max(0.,1.-abs(dot(N,V))),2.);
    vec3 side=vec3(.021,.027,.031)+.068*bounce;
    side*=.35+.65*smoothstep(-24.,-2.,p.z);
    side+=vec3(.38,.46,.55)*exp(-abs(p.z+1.)*1.1)*.32;
    side+=.035*vec3(.8,.9,1.)*exp(-abs(p.z+20.)*1.6);
    side+=vec3(.05,.069,.073)*exp(-abs(p.z+.8)*.09)*(.5+.5*cos(p.x*.011));
    side*=displayPower.y;
    side+=source*flank*(.114+.77*exp(-abs(p.z+.45)*.92));
    side+=coolLight(lcd,p.x/450.)*.45*exp(-abs(p.z+.74)*1.23)*bell((p.x-175.)/200.);
    side*=1.+.28*finishAt(p.xz).r;
    gl_FragColor=vec4(mix(studio?vec3(.057):side*.47,deck,up)+edgeLight*wall*(studio?.02:.39),1.);
  }
`,J4=`
  void main(){
    vec3 N=normalize(n);
    vec3 V=normalize(eye-p);
    float flank=bell(p.x/49.)+.65*bell((744.-p.x)/53.);
    float edge=pow(1.-clamp(abs(dot(V,N)),0.,1.),3.);
    vec3 key=kitLight(projectionTex);
    float stripe=exp(-abs(p.z+7.6)*.86);
    vec3 base=displayPower.y*vec3(.044,.052,.058)*(.8+.2*cos(p.x*.023));
    base+=key*flank*(.195+.71*edge);
    base+=coolLight(lcd,p.x/465.)*.036*bell((p.x-180.)/155.);
    base+=(key*.225+displayPower.y*vec3(.055,.075,.09))*(.27+flank)*stripe;
    base*=smoothstep(-52.,-22.,p.z)*.74+.26;
    base*=1.+.14*finishAt(p.xz).r;
    if(studio)base=vec3(.29,.305,.328)+.14*bell((p.x-650.)/200.)+.15*edge-.15*stripe;
    gl_FragColor=vec4(base,1.);
  }
`,Q4=`
  uniform sampler2D markings;
  varying float glow;
  varying vec4 key;
  varying vec3 plastic;
  void main() {
    Illumination lamp = illumination();
    vec3 N = normalize(n);
    vec3 V = normalize(eye-p);
    vec3 H = normalize(lamp.direction+V);
    float capZ=key.x<0.?.31:.2026;
    float top = smoothstep(capZ-.054,capZ-.005,local.z);
    float ink = 0.;
    if(key.x>=0.) {
      // Interpolation can turn slot 8 into 7.99999 along a triangle edge.
      float slot=floor(key.x+.5);
      vec2 tile=vec2(mod(slot,8.),7.-floor(slot/8.));
      ink=texture2D(markings,(tile+tex)/8.).a*top;
    }
    // The underside sits inside a black socket. Fine mould texture breaks
    // up the highlight on the LCD-facing shoulder of the switch.
    vec3 grain = finishAt(p.xy-local.xy*7.);
    N = normalize(N+vec3(grain.rg*.095,0.));
    float facing = max(0.,dot(N,lamp.direction));
    float glint = pow(max(0.,dot(N,H)),24.);
    float cavity = smoothstep(-.6,3.7,p.z);
    float edge = pow(1.-clamp(N.z,0.,1.),.65);
    // Occlusion across the shallow dish, plus the strip of light caught
    // by the rounded mould lip. Project in the plane of the key face.
    vec2 toward = normalize(lamp.direction.xy);
    float shoulder = max(0.,dot(local.xy,toward));
    float lip = smoothstep(.31,.48,shoulder)*smoothstep(.055,.11,local.z);
    float roughness = 1.+.22*grain.r+.08*grain.b;
    float direct = lamp.direct * (.14+.64*facing+.26*shoulder);
    float fill = .54*lamp.bounce;
    vec3 coat = mix(lamp.tint,vec3(1.),.23)*plastic;
    vec3 color = coat*(fill+direct)*(.29+.71*cavity)*roughness;
    color += lamp.tint*(.61*glint+.27*edge*facing+.21*lip)*lamp.direct*cavity*roughness;
    color += lamp.glimmer*(.055+.47*lip+.18*glint)*roughness*cavity;
    // Keep the control legends readable in the weak reflected light.
    bool colored = key.x>=17.5 && key.x<21.5;
    bool record = abs(key.x-28.)<.5;
    bool pad = key.x<0.;
    if (colored) color = .76*color + plastic*lamp.power*.088*top;
    if (pad) color *= .83;
    vec3 silk = mix(vec3(1.),lamp.tint,.29)*(.62*lamp.power+.31*lamp.bounce);
    if (colored) silk = mix(vec3(1.),lamp.tint,.17)*lamp.power;
    color += lamp.tint*(.105*key.y+.24*key.z)*top*lamp.power;
    // Diffused pad guides live under the cap. No halo on the plate.
    float diffuser = (.43+.57*exp(-4.8*dot(local.xy,local.xy)))*(.42+.58*top);
    vec3 led = mix(lamp.tint,vec3(1.),.12);
    color += led * glow * diffuser * roughness * lamp.power;
    float depth=-p.y/544.;
    vec3 backlight=bounceLight(projectionTex,(p.x-372.)/1130.,depth);
    vec3 source=kitLight(projectionTex);
    vec3 lcdKey=coolLight(lcd,p.x/463.)*exp(-length(p.xy-clamp(p.xy,vec2(30.,-278.),vec2(440.,-50.)))/109.);
    float shoulderRim=smoothstep(.24,.47,local.y)*smoothstep(.067,.116,local.z);
    float sideRim=smoothstep(.33,.49,abs(local.x))*smoothstep(.05,.12,local.z);
    float dish=pow(max(0.,dot(N,normalize(V+normalize(vec3(.04,1.,.36))))),38.);
    float occluded=.36+.64*bell(depth/.47);
    color*=pad?.36:.39;
    color+=backlight*(.088*top+.32*dish+.06)*cavity*roughness*occluded;
    color+=source*(shoulderRim*.82+sideRim*.29)*roughness*occluded;
    color+=lcdKey*(.24*top+.53*lip+.77*glint)*roughness;
    // In the dark only the LCD-facing shoulder and local bounce are visible.
    vec3 spill=color;
    color+=vec3(.035,.047,.05)*top;
    color+=glow*diffuser*(source*1.4+vec3(.083,.094,.042))*smoothstep(.0,.48,glow);
    color+=vec3(.09,.18,.16)*sideRim*bell((p.x-372.)/155.)*top;
    if(pad) {
      vec3 keylight=kitLight(projectionTex);
      color=.118*vec3(.7,.78,.82)+.235*top*vec3(.95,1.,1.)+.113*backlight*roughness+.23*lcdKey;
      color+=.18*shoulderRim*keylight+.12*sideRim*vec3(.67,.82,.81);
      color+=glow*diffuser*(vec3(.58,.6,.46)+keylight*.88);
      color*=.40+.60*cavity;
    }
    if(colored||record){
      color=plastic*(.41+.29*top+.14*shoulderRim)+color*.32;
      color*=.49+.51*cavity;
    }
    if(studio){
      float light=.86+.14*top+.004*grain.r;
      color=plastic*light*(.74+.26*cavity)+vec3(.083*(N.y-N.x)+.03*grain.r)*top;
      if(!pad&&!record&&!colored)color+=(.061*bell((p.y+82.)/160.)+.018)*top;
      if(record||colored)color=mix(color,vec3(1.),.12);
    }
    vec3 legend=colored?vec3(.065):studio?vec3(.97):mix(silk,vec3(.75,.79,.8),.49);
    color=mix(color,legend,ink);
    if(!studio && displayPower.y<1.) {
      vec3 dim=mix(spill,silk*lamp.bounce,ink);
      color=mix(dim,color,displayPower.y);
    }
    if (key.w>.5) {
      float line = 1.-smoothstep(.005,.029,abs(boxDistance(local.xy,vec2(.424),.09)));
      color += lamp.tint * line * .74;
    }
    gl_FragColor=vec4(color,1.);
  }
`,eP=`
  uniform float wheelFocus;
  uniform vec2 wheelCenter;
  void main() {
    Illumination lamp=illumination();
    vec3 N=normalize(n), V=normalize(eye-p);
    vec3 H=normalize(lamp.direction+V);
    float r=length(local.xy);
    vec2 radial=normalize(p.xy-wheelCenter);
    // Direction of the highlight follows the screen. The concentric tool
    // marks and the index line rotate with the actual encoder instead.
    float along = dot(radial,normalize(H.xy));
    float speck = finishAt(local.xy*66.).g;
    // Filter the lathe rings before they alias at small display sizes.
    float rings = sin(223.*r+speck*.35)*(1.-smoothstep(2.,4.5,223.*fwidth(r)));
    float cut = finishAt(vec2(local.x*12.,85.*r)).b;
    float spoke = pow(abs(along),10.);
    float facing = max(0.,dot(N,lamp.direction));
    float sheen = .11+.19*max(0.,along)+.66*spoke;
    float tool = 1.+.144*cut+.138*speck+.034*rings;
    float face=smoothstep(.512,.537,local.z);
    float radialCut=pow(abs(dot(radial,normalize(vec2(.7,.72)))),9.);
    float diagonal=pow(abs(dot(radial,normalize(vec2(-.79,.67)))),12.);
    float lip=bell((r-.986)/.014);
    float rimLight=.6+.32*radial.y-.26*radial.x;
    vec3 source=kitLight(projectionTex);
    vec3 cool=coolLight(lcd,.84);
    float strip=bell((local.x+.71)/.175)+.58*bell((local.x-.59)/.225);
    vec3 barrel=vec3(.035,.038,.047)+source*(.46*bell((local.x+.90)/.13)+.079*strip)+cool*.24*strip;
    barrel+=source*.25*bell((local.x-.948)/.065);
    barrel+=vec3(.043,.055,.061)*strip;
    barrel*=displayPower.y;
    barrel*=.49+.51*smoothstep(0.,.42,local.z);
    vec3 disc=displayPower.y*vec3(.055,.064,.076)+source*(.135+.68*diagonal)+cool*(.16+.42*radialCut);
    disc+=displayPower.y*vec3(.072,.081,.086)*radialCut;
    if(studio){
      disc=vec3(.086,.093,.109)+vec3(.085,.085,.093)*radialCut+
        vec3(.33,.35,.37)*radialCut*(.65+.33*radial.y)+vec3(.13)*diagonal;
      barrel=vec3(.052,.063,.074)+vec3(.24)*strip;
    }
    vec3 color=mix(barrel,disc*tool,face);
    color+=lip*rimLight*(studio?vec3(.32):1.25*source+.24*cool+.13*displayPower.y)*smoothstep(.492,.528,local.z);
    gl_FragColor=vec4(color,1.);
  }
`,tP=`
  varying vec4 key;
  varying vec3 plastic;
  void main() {
    vec2 xy = local.xy*1.45;
    bool circular = key.x < -1.5;
    vec2 away = normalize(vec2((p.x-295.)/770.,-1.)+.45*normalize(p.xy-aperture.xy));
    float height = mix(1.,.28,key.z);
    vec2 projected = xy-away*(circular ? .125 : .123)*height;
    float d = circular ? length(xy)-.51 : boxDistance(xy,vec2(.535),.14);
    float shade = circular ? length(projected)-.50 : boxDistance(projected,vec2(.51),.13);
    if(key.x<-.5&&!circular)d=boxDistance(xy,vec2(.53),.065);
    float well = 1.-smoothstep(-.012,.014,d);
    float shadow = 1.-smoothstep(-.08,.22,shade);
    gl_FragColor=vec4(vec3(.001),max(.98*well,(studio?.21:.89)*shadow));
  }
`,nP=`
  void main() {
    // Reconstruct one native LCD texel per pixel at 1:1. At a distance take a
    // filtered sample; in close-up resolve the dark matrix between pixels.
    vec2 grid=vec2(800.,480.);
    vec2 at=tex*grid;
    vec2 footprint=max(fwidth(at),vec2(.001));
    vec2 cell=fract(at);
    vec2 snapped=floor(at)+.5+clamp((cell-.5)/footprint,-.5,.5);
    vec3 color=texture2D(lcd,snapped/grid).rgb;
    vec2 separation=smoothstep(vec2(.35),vec2(.5),abs(cell-.5)) *
                    (1.-smoothstep(vec2(.38),vec2(1.),footprint));
    color*=1.-.22*max(separation.x,separation.y);
    vec2 edge=min(tex,1.-tex)*aperture.zw;
    color*=.62+.38*smoothstep(0.,4.,min(edge.x,edge.y));
    gl_FragColor=vec4(studio?color*.89+.053:color*1.44,1.);
  }
`,iP=`
  void main() {
    vec3 view=normalize(eye-p);
    float grazing=pow(max(0.,1.-abs(view.z)),2.);
    vec3 reflected = textureLod(lcd,tex,6.).rgb;
    float rim=boxDistance((tex-.5)*aperture.zw,aperture.zw*.5,1.);
    vec3 tint=textureLod(lcd,tex,3.).rgb;
    vec3 highlight=reflected*(.024+grazing*.4+.3*smoothstep(-1.,0.,rim));
    gl_FragColor=vec4(highlight+tint*.082,1.);
  }
`});function Pb(t,e,n,i,r){let[s,a,o,l]=t.display,[c,u,d]=t.dial,h=new rr,p=new an,m=new an;h.add(p),p.add(m),m.position.set(-372,Wa/2,0);function y(C,P,R=0,L=0,X=0){let V=new gt(C,P);return V.position.set(R,-L,X),m.add(V),V}let f=Cb(t,e,Tb(t)),g=f.uniforms;g.studio={value:r},g.projectionTex={value:n};let v=new hn({color:"#050608"});y(Ef(t,!0),f.metal),y(Ef(t,!1),f.enclosure);for(let C of[20.5,261.5])for(let P of[18,189]){let R=y(new ei(3.15*St,2.4*St,Bn.foot*St,48),v,C*St,P*St,-Di-Bn.foot*St/2);R.rotation.x=Math.PI/2}Eb(m),y(new Jn(o+5,l+5,.4),v,s+o/2,a+l/2,-2.25),y(new Bt(o,l),f.screen,s+o/2,a+l/2,-1.82),y(new Bt(o+1,l+1),f.glass,s+o/2,a+l/2,-.28).renderOrder=2,y(wb(),f.encoder,c,u).scale.setScalar(d);let _=[];function S(C,P,R,L=!1){let X=new Sa(C,P,R.length),V=[],ie=[],B=[];return R.forEach(({x:q,y:ne,width:he,pad:Y,tint:ee,slot:ce},ae)=>{let re=Y>=0&&i.has(Y),Z=L?he*1.45:he,H=new Ue().makeScale(Z,Z,Z);H.setPosition(q,-ne,L?.04:0),X.setMatrixAt(ae,H),V.push(ce,0,0,0),ie.push(...ee),B.push(re?1:0)}),C.setAttribute("status",new Qn(new Float32Array(V),4)),C.setAttribute("resin",new Qn(new Float32Array(ie),3)),C.setAttribute("guide",new Qn(new Float32Array(B),1)),m.add(X),X}t.keys.forEach((C,P)=>_.push({...C,slot:C.pad>=0?-1:P})),S(Af(!1),f.caps,_.slice(0,33));let M=S(Af(!0),f.caps,_.slice(33));return _.push({x:c,y:u,width:2*d,pad:-1,tint:[0,0,0],slot:-2}),S(new Bt(1,1),f.contact,_,!0),{scene:h,pivot:p,root:m,uniforms:g,lights:M.geometry.getAttribute("guide")}}var Lb=Nt(()=>{_r();Ab();Rb();du()});var Cf,Ib,Db,Nb,Ub=Nt(()=>{fu();Cf=Ms+`
float hash(vec2 p) {
  vec3 a = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  a+=dot(a,a.yzx+33.33);
  return fract((a.x+a.y)*a.z);
}
float gauss(float x){return exp(-x*x);}
float rounded(vec2 p,vec2 b,float r){
  vec2 d=abs(p)-b+r;
  return min(0.,max(d.x,d.y))+length(max(d,0.))-r;
}
`,Ib=Cf+`
varying vec2 uv0;
uniform sampler2D signalTex, previousTex;
uniform vec2 extent;
vec3 spot(vec2 uv){
  vec2 spread=(uv-.5)*vec2(.00056,.00033);
  vec3 spot=vec3(texture2D(signalTex,uv+spread).r,texture2D(signalTex,uv).g,texture2D(signalTex,uv-spread).b);
  vec3 memory=texture2D(previousTex,uv).rgb;
  return max(spot, memory*vec3(.064,.155,.054));
}
void main(){
  vec2 p=(uv0-.5)*extent;
  vec2 st=p/vec2(781.,404.);
  // Deflect the raster very slightly. There is no glass or silhouette.
  float d2=dot(st,st);
  vec2 uv=.5+.5*st*(1.+.007*d2);
  vec2 grid=uv*vec2(1920.,1080.);
  vec3 black=vec3(4.,6.,5.)/255.;
  vec3 col;
  {
    vec3 beam=max(spot(uv)-black,vec3(0.));
    vec3 bloom=textureLod(signalTex,uv,2.1).rgb*.16+
               textureLod(signalTex,uv,3.6).rgb*.12+
               textureLod(signalTex,uv,5.25).rgb*.076;
    float power=dot(beam,vec3(.21,.72,.07));
    // The bright parts of the scan open up as the beam current increases.
    float raster=1.-(.265+.09*(1.-power))*(.5+.5*cos(2.513274*grid.y));
    vec3 stripes=1.+.046*cos(grid.x*3.141593+vec3(0.,2.0944,4.1888));
    vec3 emit=(beam*1.16+bloom*.63)*raster*stripes;
    emit.r*=mix(1.,.803,smoothstep(.07,.5,beam.g-beam.b));emit.b*=.985;
    emit=emit/(1.+.22*max(emit-.8,0.));
    col=max(vec3(0.),emit-.22*black)*(1.-.077*d2);
    col+=textureLod(signalTex,uv,6.6).rgb*.085*gauss(d2*.68);
    col+=vec3(.005,.008,.009)*gauss(d2*.63);
    vec3 halo=ink(textureLod(signalTex,uv,6.25).rgb);
    col+=.135*halo*gauss(.75*d2);
  }
  // Feather the excess glow outside the active raster. Otherwise the
  // clamped texture and low-level haze reveal the edge of the plane.
  vec2 fade=smoothstep(vec2(1.),extent/vec2(1562.,808.),abs(st));
  col=max(col,vec3(0.))*(1.-fade.x)*(1.-fade.y);
  // Dither the fade before the 8-bit scene pass can turn it into bands.
  col+=(hash(gl_FragCoord.xy)-.5)*max(fade.x,fade.y)/255.;
  gl_FragColor=vec4(col*displayPower.x,1.);
}`,Db=Cf+`
varying vec3 worldP;
uniform sampler2D signalTex;
void main(){
  vec2 p=worldP.xz;
  // Low, rough dark worktop. Project a widening, broken reflection of
  // the actual lower third of the raster onto the surface behind the unit.
  float noise=hash(floor(p*2.75))-.5;
  float grit=hash(floor(p*vec2(.84,2.2)))-.5;
  float cut=hash(floor(p*vec2(.053,1.8)))-.5;
  float d=rounded(p,vec2(372.,273.),10.);
  float ao=1.-.96*exp(-max(0.,d)/39.);
  float rim=gauss((abs(p.x)-434.)/189.);
  float fade=smoothstep(-400.,-211.,p.y);
  float depth=clamp((p.y+270.)/620.,0.,1.);
  float rx=p.x/(1690.-p.y*.88);
  vec3 light=kitLight(signalTex);
  vec3 wash=bounceLight(signalTex,rx,depth);
  vec2 lookup=vec2(.5+rx+.004*grit,.062+depth*.4+.017*noise);
  vec3 glints=kitExposure*ink(textureLod(signalTex,lookup,4.2+2.2*depth).rgb);
  float pool=gauss((p.y+179.)/276.)*gauss(p.x/985.);
  float scratch=1.+.41*noise+.48*grit+.25*cut;
  vec3 c=(.215*wash+.24*glints)*pool*scratch*fade;
  float track=gauss((abs(p.x)-452.+.14*p.y)/133.);
  float spec=track*gauss((p.y+157.)/220.)*scratch*fade;
  c+=light*spec*vec3(.4,.42,.65);
  c+=displayPower.y*vec3(.032,.069,.088)*spec;
  c*=vec3(1.)/(1.+.85*c.g);
  c*=.39+.61*gauss((abs(p.x)-401.)/262.);
  c+=displayPower.y*vec3(.036,.056,.068)*rim*gauss((p.y-267.)/164.);
  // Oblique reflections extend under the controls, even on an ultrawide display.
  float shoulder=gauss((p.y+44.)/410.)*fade;
  c+=(displayPower.y*vec3(.020,.024,.028)+light*.085*shoulder)*(1.+.36*grit)*fade;
  c+=light*.055*gauss((p.y-366.)/290.)*fade*scratch;
  c+=light*.074*rim*gauss((p.y-167.)/201.);
  gl_FragColor=vec4(c*ao*(1.+noise*.35),1.);
}`,Nb=Cf+`
uniform sampler2D sceneTex, zBuffer, signalTex, sourceLCD;
uniform mat4 worldFromClip;
uniform float blur;
vec3 unproject(vec2 uv,float z){
  vec4 point=worldFromClip*vec4(uv*2.-1.,z*2.-1.,1.);
  return point.xyz/point.w;
}
varying vec2 uv0;
void main(){
  vec2 uv=uv0;
  // Hold the scattering fan at the LCD in world space as we move.
  vec3 anchor=unproject(uv,(4000.-400000./1610.)/3900.);
  vec2 p=vec2(960.,415.)+vec2(anchor.x,355.-anchor.y)*1870./(1476.-anchor.z);
  float z=texture2D(zBuffer,uv).x;
  float distance=100.*4000./(4000.-z*3900.);
  float near=1.-smoothstep(1140.,1750.,distance);
  float soft=max(0.,blur)+near*.58;
  vec3 col=textureLod(sceneTex,uv,soft).rgb;
  vec3 g1=textureLod(sceneTex,uv,2.7+blur).rgb;
  vec3 g2=textureLod(sceneTex,uv,4.55+blur).rgb;
  vec3 g3=textureLod(sceneTex,uv,6.25+blur).rgb;
  col+=max(vec3(0.),g1-.045)*.138+g2*.122+g3*.097;
  // Light scattering between the LCD and the pattern in the air above.
  // Vary the density along rays from each screen column, not in screen space.
  float up=839.-p.y;
  float x=p.x-774.;
  float rise=max(0.,up);
  float radius=236.+1.45*rise;
  float spread=(x-.57*rise)/radius;
  float edge=1.-smoothstep(.5,1.26,abs(spread));
  float thicken=smoothstep(0.,90.,rise);
  float beam=edge*exp(-abs(up)/138.)*(1.-smoothstep(797.,862.,p.y));
  vec3 key=kitLight(signalTex);
  vec3 lcd=coolLight(sourceLCD,.5+.47*spread);
  vec3 caustic=textureLod(sourceLCD,vec2(.5+.47*spread,.54),4.15+1.4*thicken).rgb;
  vec3 pattern=kitExposure*ink(textureLod(signalTex,vec2(.5+.42*spread,.225),5.4+thicken).rgb);
  float fanSlope=(x-38.)/(rise+170.);
  float shafts=.86+.35*textureLod(sourceLCD,vec2(.5+.37*fanSlope,.54),4.3).g;
  vec3 scatter=(.28*lcd+.18*caustic+.27*key+.58*pattern)*beam*shafts;
  // Two soft folds of light drift through a widening cone. Keep the
  // source fixed to the glass; only the scattered light moves.
  float drift=lcdFlow.y*thicken;
  float veil=.23+.61*gauss((spread-drift+.26)/.21)+.42*gauss((spread+.6*drift-.19)/.13);
  scatter+=lcd*lcdFlow.z*veil*edge*exp(-rise/218.)*smoothstep(5.,58.,up)*.56;
  scatter+=key*gauss((up-93.)/109.)*gauss(spread)*.042;
  scatter+=key*.19*gauss((p.x-500.)/457.)*gauss((p.y-786.)/92.);
  scatter+=key*.217*gauss((p.x-1335.)/328.)*gauss((p.y-801.)/75.);
  float haze=gauss((abs(p.x-960.)-414.)/191.)*gauss((p.y-803.)/35.);
  scatter+=(.28*key+.06*lcd)*haze;
  scatter+=lcd*.37*gauss(x/211.)*gauss((up-31.)/22.);
  scatter+=key*.047*gauss((p.y-785.)/229.)*gauss((p.x-766.)/960.);
  // Horizontal flare along the illuminated edge of the aperture.
  scatter+=(lcd+.45*key)*gauss((up-37.)/3.45)*(.24*gauss(x/281.)+.043*gauss(x/675.));
  // Only the raised deck interrupts the haze. On the worktop it recedes
  // smoothly; a distance threshold would draw a line across the table.
  float height=unproject(uv,z).y;
  float inFront=(1.-smoothstep(1755.,1830.,distance))*smoothstep(-54.,-27.,height);
  col+=scatter*(1.-.83*inFront)*(1.-clamp(col,0.,1.));
  // Soft spill in the air outside the luminous field. No screen-sized backdrop.
  float radial=gauss((uv.x-.5)*2.)*gauss((uv.y-.38)*2.);
  col+=key*(.021*radial+.009*gauss((uv.y-.22)*3.))*(1.-clamp(col,0.,1.));
  col*=1.-.19*pow(length(uv-.5)*1.38,3.);
  float grain=hash(gl_FragCoord.xy + vec2(3.5,1.7))+hash(gl_FragCoord.xy+vec2(21.,42.))-1.;
  col+=grain*(.009+.021*sqrt(max(col.g,0.)));
  gl_FragColor=vec4(clamp(col,0.,1.),1.);
}`});function Fb(t,e){let n=new yt;n.anisotropy=4;let i,r=-1/0,s=0,a=1,o=l=>Ii.smoothstep(l,0,1);return function(c,u,d,h){if(i!==void 0&&c.name!==i&&d>=r+s&&(r=d,a=e.value,s=a>.04?360*Math.sqrt(a):0,s)){let v=h;h=n,n=v}i=c.name;let p=d-r,m=(c.samples-u*1470)/44100,y=c.samples/44100-c.fill[0].frame/30,f=Ii.clamp(y*.62,.24,.52),g=p<s;return t.value=g?n:h,e.value=g?a*(1-o(p/s)):o((p-s)/560)*(c.looping?1:o(m/f)),{signal:h,fading:p<s+560}}}function kb(t){let n=new Float32Array(3750),i=7601;function r(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}for(let l=0;l<1250;l++)n.set([(r()-.5)*2360,r()*1600,r()*1180-416],l*3);let s=new at;s.setAttribute("position",new Ot(n,3));let a=new At({uniforms:{...t,seconds:{value:0},pixels:{value:1}},depthWrite:!1,transparent:!0,blending:dr,vertexShader:Ms+`
      uniform sampler2D signalTex, sourceLCD;
      uniform float seconds, pixels;
      varying vec3 tint;
      void main(){
        float a = fract(position.x*.771);
        float b = fract(position.z*.373);
        float phase = 6.283185*a;
        float t = seconds*(.12+.17*b)+phase;
        vec3 p = position;
        p.x += 34.*sin(t)+8.*sin(t*1.71);
        p.z += 21.*cos(t*.83);
        p.y = mod(p.y-seconds*(4.+9.*a)+12.*sin(phase+t*.64),1600.);
        vec4 eye = modelViewMatrix*vec4(p,1.);
        gl_Position = projectionMatrix*eye;

        // A wide pool from the floating image and a narrow cone above the LCD.
        float falloff = bell(p.x/885.)*bell((p.y-105.)/525.)*bell((p.z+120.)/670.);
        float beam = bell((p.x+174.-p.y*.45)/(163.+.85*p.y))*
          bell((p.z+115.)/(162.+p.y*.4))*exp(-p.y/216.);
        vec3 light = kitLight(signalTex)*falloff +
          coolLight(sourceLCD,.5+(p.x+174.)/400.)*beam*1.35;
        float focus = smoothstep(90.,780.,abs(eye.z+1580.));
        float size = (2.8+4.5*b+focus*9.)*pixels;
        gl_PointSize = max(2.,size);
        float glint = .65+.35*pow(.5+.5*sin(t*3.2),4.);
        float gain = (.22+2.65*a*a*a)*glint*(1.-.58*focus);
        tint = light*gain*smoothstep(0.,48.,p.y);
      }`,fragmentShader:`
      varying vec3 tint;
      void main(){
        vec2 d = gl_PointCoord*2.-1.;
        float r = dot(d,d);
        gl_FragColor = vec4(tint,exp(-5.*r)*(1.-smoothstep(.65,1.,r)));
      }`}),o=new wa(s,a);return o.frustumCulled=!1,o.renderOrder=3,o}var Ob=Nt(()=>{_r();fu()});var Bb={};Zb(Bb,{stage:()=>rP});function rP(t,e){let n=new uu({canvas:t,antialias:!1,alpha:!1});t.dataset.engine="webgl";let i=hy(),r=new yt,s=new yt,a=new yt;r.anisotropy=4,a.anisotropy=8;let{scene:o,pivot:l,root:c,uniforms:u,lights:d}=Pb(Sb(),a,r,new Set,!1),h=new kt;l.rotation.x=-Math.PI/2,h.position.set(0,355,1476),l.updateMatrixWorld(!0),u.toPlate.value.copy(c.matrixWorld).invert(),u.eye.value.copy(h.position).applyMatrix4(u.toPlate.value);let p=1870;h.near=100,h.far=4e3;let m={value:1};u.kitExposure={value:1},u.displayPower={value:new Me(1,1)},u.lcdFlow={value:new W(1,0,0)};let y={lcdFlow:u.lcdFlow,sourceLCD:{value:a},signalTex:u.projectionTex,kitExposure:u.kitExposure,displayPower:u.displayPower},f=Fb(y.signalTex,m),g=kb(y);o.add(g);let v=matchMedia("(prefers-reduced-motion: reduce)"),x,_=`varying vec2 uv0; varying vec3 worldP;
void main(){
  uv0=uv;
  worldP=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(worldP,1.);
}`;function S(ce,ae,re){let Z=new gt(ce,new At({vertexShader:_,fragmentShader:ae,uniforms:re}));return o.add(Z),Z}let M=new Me(2060,1100),C=-448,P=(h.position.z-C)/p,R={projection:new Ue,plateZ:C},L=S(new Bt(M.x*P,M.y*P),Ib,{signalTex:{value:r},previousTex:{value:s},extent:{value:M},displayPower:u.displayPower}),X=S(new Bt(24e3,2e3),Db,y);X.rotation.x=-Math.PI/2,X.position.set(0,-Mb,560);let V=new on(1,1,{minFilter:Mn,generateMipmaps:!0,depthTexture:new lr(1,1)}),ie={value:0},B=new rr,q=new gt(new Bt(2,2),new At({uniforms:{...y,blur:ie,worldFromClip:{value:new Ue},sceneTex:{value:V.texture},zBuffer:{value:V.depthTexture}},vertexShader:"varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Nb}));q.frustumCulled=!1,B.add(q);let ne=new Ci;function he(ce,ae,re){let Z=t.clientWidth,H=t.clientHeight,te=ce?2150:1050,de=ce?8:Math.min(156,Z*.12),Q=Math.max(.1,Math.min((Z-de)/(ce?1200:1530),(re-ae)/te)),w=Z/Q,T=H/Q,z=Math.min(devicePixelRatio,Math.sqrt(235e4/(Z*H)),3840/Math.max(Z,H)),F=Math.max(1,Math.round(Z*z)),b=Math.max(1,Math.round(H*z));n.setSize(F,b,!1);let A=Math.min(1.65,Math.sqrt(41e5/(F*b)),4096/Math.max(F,b));V.setSize(Math.ceil(F*A),Math.ceil(b*A)),g.material.uniforms.pixels.value=F*A/w,ie.value=Math.log2(F*A/w),h.aspect=w/T,h.fov=Ii.radToDeg(2*Math.atan(T/2/p)),h.updateProjectionMatrix();let k=(ae+re)/2/Q-te/2+(ce?1525:415);h.projectionMatrix.elements[9]=(k-T/2)/(T/2),R.projection.copy(h.projectionMatrix);let I=p/(1476-Wa/2),E=I-1/P,N=((H+re)/2-12)/Q,$=k+(355+Di)*I;R.side=Ii.clamp((w/2-372*I-12)/E,0,132),R.up=Ii.clamp((N-$-7)/E,0,84);let D=ce?539:12,j=ce?1200:1562,K=ce?2048:808;L.position.set(0,355+D*P,C),L.scale.set(j/1562,K/808,1);let oe=(k-D)*Q;e.place(ce,(Z-j*Q)/2,oe-K*Q/2,j*Q,K*Q),ce&&Ml(t.closest("main"),oe,j*Q,K*Q)}let Y=-1,ee;return{resize:he,draw(ce,ae,re,Z,H,te,de,Q,w){let T=f(ae,re,te,r);u.displayPower.value.set(Q.tube,Q.fill),u.kitExposure.value=m.value*Q.tube,r=T.signal,L.material.uniforms.signalTex.value=r;let z=g.material.uniforms.seconds;(de||w)&&!v.matches&&x!==void 0&&(z.value+=Math.min(.15,(te-x)/1e3));let F=z.value,b=v.matches?0:w?1:.38;u.lcdFlow.value.set(1+b*(.36+.38*Math.sin(1.34*F)+.15*Math.sin(2.21*F)),b*(.28*Math.sin(.85*F)+.1*Math.sin(1.7*F)),b),x=te,r.image&&r.image.width!==ce.width&&r.dispose(),s.image&&s.image.width!==ce.width&&(s.dispose(),Y=-1),(ce!==r.image||ee!==ae)&&(s.image=re>0&&Y===re-1&&ee===ae?r.image:ce,s.needsUpdate=!0,r.image=ce,r.needsUpdate=!0);let A=i(ae,re,Z);A&&(a.image=A,a.needsUpdate=!0),Y=re,ee=ae;let k=re*1470+735;d.array.fill(0);for(let[E,N,$]of ae.notes){let D=k-E;if(D<-734||D>=7350||N<36||N>=84)continue;let j=N-36;if(ae.mix.mask&1<<Math.floor(j/6))continue;let K=(3-Math.floor(j/12))*12+j%12,oe=Math.min(1,1.38-D/5370)*Math.sqrt($/127);d.setX(K,Math.max(w?0:oe*Q.fill,d.getX(K)))}d.needsUpdate=!0;let I=xb(h,H,R);return u.eye.value.copy(h.position).applyMatrix4(u.toPlate.value),q.material.uniforms.worldFromClip.value.copy(I).invert(),n.setRenderTarget(V),n.render(o,h),n.setRenderTarget(null),n.render(B,ne),T.fading}}}var zb=Nt(()=>{_r();Lb();du();Ub();Tf();Ob();Dd();Id()});var Jb=Object.defineProperty,st=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(i){throw n=[i],i}},Bg=(t,e)=>{for(var n in e)Jb(t,n,{get:e[n],enumerable:!0})};function Wi(t,e,n){let i=t.style.getPropertyValue(e),r=t.style.getPropertyPriority(e);t.style.setProperty(e,n);let s=t.style.getPropertyValue(e);return()=>{t.style.getPropertyValue(e)===s&&(i?t.style.setProperty(e,i,r):t.style.removeProperty(e))}}function zg(t){if(!(typeof CSS>"u"||!CSS.registerProperty)){for(let e of t)if(!Ku.has(e)){Ku.add(e);try{CSS.registerProperty({name:e,syntax:"*",inherits:!1})}catch{}}}}function Qb(t){if(oo.has(t))return oo.get(t);let e;for(let i=t;i&&!e;i=i.defaultView?.frameElement?.ownerDocument)e=i.head?.querySelector('meta[property="csp-nonce"]');if(!e)return null;let n=e.nonce||e.getAttribute("nonce")||"";return oo.set(t,n),n}function $i(t,e,n){if(!t.head)return;let i=t.defaultView,r=Qb(t);r===""&&i&&"adoptedStyleSheets"in t?(t.getElementById(e)?.remove(),t_(t,i,e,n)):e_(t,e,n,r)}function e_(t,e,n,i){let r=t.getElementById(e);if(r&&(!i||r.nonce===i)){if(lo.get(r)===n)return;r.textContent!==n&&(r.textContent=n),lo.set(r,n);return}let s=t.createElement("style");if(s.id=e,i&&(s.nonce=i),s.textContent=n,lo.set(s,n),r){r.replaceWith(s);return}let a=t.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');a.length?a[a.length-1].after(s):t.head.prepend(s)}function t_(t,e,n,i){let r=Zu().get(t);r||Zu().set(t,r=new Map);let s=r.get(n);s||r.set(n,s={sheet:new e.CSSStyleSheet,css:""}),s.css!==i&&(s.sheet.replaceSync(i),s.css=i),t.adoptedStyleSheets.includes(s.sheet)||(t.adoptedStyleSheets=[...t.adoptedStyleSheets,s.sheet])}function Vg(t){$i(t,"ui-sdk-hidden",Gg)}function Oh(t){typeof window>"u"||(performance.getEntriesByType("paint").length?Cs?Cs.push(t):(Cs=[t],(window.requestIdleCallback??setTimeout)(()=>{let e=Cs;Cs=void 0,e.forEach(n=>n())})):t())}function n_(t){let e,n=requestAnimationFrame(()=>{e=setTimeout(t)});return()=>{cancelAnimationFrame(n),clearTimeout(e)}}var Ku,Zu,oo,lo,Gg,Cs,Qs,Bh,qt=st(()=>{Ku=new Set,Zu=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,oo=new WeakMap,lo=new WeakMap,Gg='@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }',Qs=new WeakSet,Bh="position:absolute;inset:0;width:1px;height:1px;margin:0;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap"});function He(t,e,n,i){return t.addEventListener(e,n,i),()=>t.removeEventListener(e,n,i)}function i_(t,e,n,i=!1){let r=Ju.get(t);r||Ju.set(t,r=new Map);let s=i?`${e} capture`:e,a=r.get(s);if(!a){let u=new Set;a={listeners:u,dispatch:d=>{for(let h of[...u])if(u.has(h))try{h(d)}catch(p){typeof reportError=="function"?reportError(p):setTimeout(()=>{throw p})}}},r.set(s,a),t.addEventListener(e,a.dispatch,i)}let{listeners:o,dispatch:l}=a,c=n;return o.add(c),()=>{o.delete(c),!o.size&&r.get(s)===a&&(r.delete(s),t.removeEventListener(e,l,i))}}function zr(t){let e="nativeEvent"in t?t.nativeEvent:t;return e.isComposing===!0||e.keyCode===229}var Ju,Ht=st(()=>{Ju=new WeakMap}),Hg={};Bg(Hg,{announce:()=>Wg,prepareAnnouncements:()=>s_,setAnnouncer:()=>r_});function r_(t){Po=t}function Qu(t,e){let n=eh.get(t);n||eh.set(t,n={});let i=n[e];if(i?.isConnected)return i;let r=t.createElement("div");return r.setAttribute("role",e==="assertive"?"alert":"status"),r.setAttribute("aria-live",e),r.setAttribute("aria-atomic","true"),r.setAttribute("data-ui-sdk-announcer",e==="assertive"?"assertive":""),r.style.cssText=`${Bh};position:fixed`,t.body.append(r),n[e]=r,r}function s_(t){Po||!t.body||(Qu(t,"polite"),Qu(t,"assertive"))}function Wg(t,{priority:e="polite",doc:n=typeof document>"u"?void 0:document}={}){if(!t)return;if(Po)return Po(t,e);if(!n?.body)return;let i=Qu(n,e);i.textContent="";let r=th.get(i)??{};th.set(i,r),clearTimeout(r.pending),clearTimeout(r.clearing),r.pending=setTimeout(()=>{i.textContent=t,r.clearing=setTimeout(()=>{i.textContent=""},7e3)},100)}var eh,Po,th,jg=st(()=>{qt(),eh=new WeakMap,th=new WeakMap});function Lo(){return vt&&(/iP(hone|ad|od)/.test(navigator.platform)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)}function a_(){return vt&&/Android/i.test(navigator.userAgent)}function zh(t){return!!t&&vt&&getComputedStyle(t).direction==="rtl"}function Xg(t,e){return typeof CSS<"u"&&typeof CSS.supports=="function"&&CSS.supports(t,e)}var vt,Wt=st(()=>{vt=typeof window<"u"&&typeof document<"u"});function Vh(t,e=!1){return t==="start"||t==="inline-start"?e?"right":"left":t==="end"||t==="inline-end"?e?"left":"right":t}var qg,Gh,Hh=st(()=>{qg=t=>t==="start"||t==="end"||t==="inline-start"||t==="inline-end",Gh={top:"bottom",bottom:"top",left:"right",right:"left"}});function Yg(t){return t.towardMore?!t.atLargest&&t.expandOnScroll?"sheet":"scroll":t.scrollAtStart?"sheet":"scroll"}var $g=st(()=>{});function o_(t,e){return t*e/(1-e)}function Of(t){let{extent:e,velocity:n,candidates:i}=t;if(Math.abs(n)<t.minFlingVelocity)return Nr(i,e);let r=e+o_(n,t.rate),s=l_(i,e,Math.sign(n)),a=Nr(i,r);return(n>0?i[a]<=e+.5:i[a]>=e-.5)&&s!==-1&&(a=s),!t.skipSnapPoints&&s!==-1&&(a=n>0?Math.min(a,s):Math.max(a,s)),a}function Nr(t,e){let n=0;for(let i=1;i<t.length;i++)Math.abs(t[i]-e)<Math.abs(t[n]-e)&&(n=i);return n}function l_(t,e,n){if(n>0)return t.findIndex(i=>i>e+.5);for(let i=t.length-1;i>=0;i--)if(t[i]<e-.5)return i;return-1}var Wh=st(()=>{});function Bf(t,e,n=rl){return t<=0?0:(1-1/(t*n/e+1))*e}function nh(t,e,n=rl){return t<=0?0:(1/(1-Math.min(t/e,.999999))-1)*e/n}function c_(t,e,n=rl){if(t<=0)return 1;let i=t*n/e+1;return n/(i*i)}var rl,u_=st(()=>{rl=.55});function jh(t,e,n,i){let r=2*Math.PI/(t*1e3),s=e;return Math.abs(s-1)<1e-6?d_(r,n,i):s<1?h_(r,s,n,i):p_(r,s,n,i)}function h_(t,e,n,i){let r=e*t,s=t*Math.sqrt(1-e*e),a=(i+r*n)/s;return{position:o=>Math.exp(-r*o)*(n*Math.cos(s*o)+a*Math.sin(s*o)),velocity:o=>{let l=Math.cos(s*o),c=Math.sin(s*o);return Math.exp(-r*o)*((a*s-r*n)*l-(n*s+r*a)*c)}}}function d_(t,e,n){let i=n+t*e;return{position:r=>Math.exp(-t*r)*(e+i*r),velocity:r=>Math.exp(-t*r)*(i-t*(e+i*r))}}function p_(t,e,n,i){let r=Math.sqrt(e*e-1),s=-t*(e+r),a=-t*(e-r),o=(i-s*n)/(a-s),l=n-o;return{position:c=>o*Math.exp(a*c)+l*Math.exp(s*c),velocity:c=>o*a*Math.exp(a*c)+l*s*Math.exp(s*c)}}function Kg(t,{positionTolerance:e=.5,velocityTolerance:n=.02,step:i=1,limit:r=1e4}={}){for(let s=0;s<=r;s+=i)if(Math.abs(t.position(s))<=e&&Math.abs(t.velocity(s))<=n)return s;return r}function Zg(t,e,n,i,r=1e3/120){let s=n-e;if(Math.abs(s)<1e-6)return"linear";let a=[];for(let o=0;o<i;o+=r)a.push(f_(1+t.position(o)/s));return a.push("1"),`linear(${a.join(", ")})`}function f_(t){return String(Math.round(t*1e4)/1e4)}var Xh=st(()=>{});function Gt(t,e){return{phase:"idle",extent:t,restingIndex:e}}function Jg(t,e,n){switch(e.type){case"down":return m_(t,e,n);case"move":return g_(t,e,n);case"up":return x_(t,e,n);case"settled":return b_(t);case"rest":return __(t,e,n);case"snap-to":return M_(t,e,n);case"nudge":return S_(t,e,n);case"close":return li(t,n,{targetIndex:-1,motion:qh(t,e.time),time:e.time,reason:"imperative",outcome:{type:"dismiss",reason:"imperative"}})}}function qh(t,e){if(t.phase!=="settling")return{extent:t.extent,velocity:0};let n=jh(t.response,t.dampingRatio,t.from-t.to,t.velocity),i=Math.max(0,e-t.startTime);return{extent:t.to+n.position(i),velocity:n.velocity(i)}}function m_(t,e,n){let i=e.pointer==="mouse"?n.physics.mouseSlop:n.physics.touchSlop;if(t.phase==="idle"&&t.restingIndex>=0)return{state:{...t,phase:"pending",originX:e.x,originY:e.y,slop:i},effects:Xt};if(t.phase!=="settling")return{state:t,effects:Xt};let{extent:r}=qh(t,e.time);return{state:{phase:"dragging",extent:r,restingIndex:t.restingIndex,anchorY:e.y,anchorExtent:w_(r,n),lastY:e.y,isScrollingContent:!1,resume:t.targetIndex>=0?{index:t.targetIndex,x:e.x,y:e.y,slop:i}:void 0},effects:[{type:"move",extent:r}]}}function g_(t,e,n){return t.phase==="pending"?v_(t,e,n):t.phase==="scrolling"&&n.contentScroll?n.contentScroll.move(t,e):t.phase==="dragging"?y_(t,e,n):{state:t,effects:Xt}}function v_(t,e,n){let i=e.x-t.originX,r=e.y-t.originY;if(Math.max(Math.abs(i),Math.abs(r))<t.slop)return{state:t,effects:Xt};if(Math.abs(i)>Math.abs(r))return{state:Gt(t.extent,t.restingIndex),effects:Xt};let s=n.contentScroll?.claim(t,e,r<0,n);if(s)return{state:s,effects:Xt};let a={...Qg(t,t.originY+Math.sign(r)*t.slop),lastY:e.y},o=e0(a.anchorExtent+(a.anchorY-e.y),n);return{state:{...a,extent:o},effects:[{type:"move",extent:o}]}}function Qg(t,e){return{phase:"dragging",extent:t.extent,restingIndex:t.restingIndex,anchorY:e,anchorExtent:t.extent,lastY:e,isScrollingContent:!1}}function y_(t,e,n){let{resume:i}=t,r=i&&Math.max(Math.abs(e.x-i.x),Math.abs(e.y-i.y))>=i.slop?{...t,resume:void 0}:t,s=r.lastY-e.y,a=r.isScrollingContent?{anchorY:r.lastY,anchorExtent:r.extent}:r,o=a.anchorExtent+(a.anchorY-e.y),l=n.contentScroll?.drag(r,e,s,o,n);if(l)return l;let c=e0(o,n);return{state:{...r,anchorY:a.anchorY,anchorExtent:a.anchorExtent,extent:c,lastY:e.y,isScrollingContent:!1},effects:[{type:"move",extent:c}]}}function x_(t,e,n){if(t.phase==="pending"||t.phase==="scrolling")return{state:Gt(t.extent,t.restingIndex),effects:Xt};if(t.phase!=="dragging")return{state:t,effects:Xt};if(t.resume)return li({...t,restingIndex:t.resume.index},n,{targetIndex:t.resume.index,motion:{extent:t.extent,velocity:0},time:e.time,reason:"imperative"});let i=n.contentScroll?.release(t,e,n);if(i)return i;let r=-e.velocity*T_(t.extent,n),s=[0,...t0(n)],a=n.physics,o={candidates:s,rate:a.projectionRate,minFlingVelocity:a.minFlingVelocity,skipSnapPoints:a.skipSnapPoints},l=Of({...o,extent:t.extent,velocity:r}),c={motion:{extent:t.extent,velocity:r},time:e.time,reason:"swipe"};if(n.dismissible)return l>0?li(t,n,{...c,targetIndex:l-1}):li(t,n,{...c,targetIndex:-1,outcome:{type:"dismiss",reason:"swipe"}});let u=t.anchorExtent+(t.anchorY-t.lastY),d=Of({...o,extent:u,velocity:-e.velocity})===0,h=Math.max(0,l-1);return d?li(t,n,{...c,targetIndex:0,outcome:{type:"attempt-dismiss",reason:"swipe"}}):li(t,n,{...c,targetIndex:h})}function b_(t){return t.phase!=="settling"?{state:t,effects:Xt}:{state:Gt(t.to,t.targetIndex),effects:Xt}}function __(t,e,n){if(e.extent<1&&n.dismissible)return{state:Gt(0,-1),effects:[{type:"dismiss",reason:"swipe"}]};let i=Nr(t0(n),e.extent),r=i===t.restingIndex?[]:[{type:"snap",id:n.snapPoints[i].id,reason:"swipe"}];return{state:Gt(e.extent,i),effects:r}}function M_(t,e,n){let i=n.snapPoints.findIndex(r=>r.id===e.id);return i===-1||t.phase==="dragging"?{state:t,effects:Xt}:li(t,n,{targetIndex:i,motion:qh(t,e.time),time:e.time,reason:e.reason})}function S_(t,e,n){return t.phase!=="idle"||t.restingIndex<0?{state:t,effects:Xt}:li(t,n,{targetIndex:t.restingIndex,motion:{extent:t.extent,velocity:-n0},time:e.time,reason:"imperative"})}function li(t,e,n){let{targetIndex:i,motion:r,time:s,reason:a}=n,o=e.physics,l=i<0?0:e.snapPoints[i].extent,c=Math.abs(r.velocity)>=o.minFlingVelocity?o.momentumDampingRatio:o.dampingRatio,u={phase:"settling",extent:r.extent,restingIndex:t.restingIndex,targetIndex:i,from:r.extent,to:l,velocity:r.velocity,response:o.response,dampingRatio:c,startTime:s},d=[{type:"settle",from:r.extent,to:l,velocity:r.velocity,response:o.response,dampingRatio:c}];return i>=0&&i!==t.restingIndex&&d.push({type:"snap",id:e.snapPoints[i].id,reason:a}),n.outcome&&d.push(n.outcome),{state:u,effects:d}}function e0(t,e){let n=zs(e),{coefficient:i,dimension:r}=Yh(e);if(t>n)return n+Bf(t-n,r,i);if(e.dismissible)return Math.max(0,t);let s=e.snapPoints[0].extent;return t<s?s-Bf(s-t,r,i):t}function w_(t,e){let n=zs(e),{coefficient:i,dimension:r}=Yh(e);if(t>n)return n+nh(t-n,r,i);let s=e.snapPoints[0].extent;return!e.dismissible&&t<s?s-nh(s-t,r,i):t}function Yh(t){return{coefficient:t.physics.rubberBand,dimension:t.physics.rubberBandDimension??t.dimension}}function T_(t,e){let{coefficient:n,dimension:i}=Yh(e),r=zs(e),s=e.snapPoints[0].extent,a=t>r?t-r:!e.dismissible&&t<s?s-t:0;return a<=0?1:c_(nh(a,i,n),i,n)}function zs(t){return t.snapPoints[t.snapPoints.length-1].extent}function t0(t){return t.snapPoints.map(e=>e.extent)}var Xt,n0,$h=st(()=>{Wh(),u_(),Xh(),Xt=[],n0=1}),_u,i0,E_=st(()=>{$g(),$h(),_u=[],i0={claim(t,e,n,i){if(!(!e.scroll||Yg({towardMore:n,scrollAtStart:e.scroll.atStart,atLargest:t.extent>=zs(i)-.5,expandOnScroll:i.expandOnScroll})!=="scroll"))return{phase:"scrolling",extent:t.extent,restingIndex:t.restingIndex,lastY:e.y}},move(t,e){return e.y>t.lastY&&e.scroll?.atStart?{state:Qg(t,e.y),effects:_u}:{state:{...t,lastY:e.y},effects:_u}},drag(t,e,n,i,r){let s=e.scroll;if(!s)return;if(t.isScrollingContent&&(n>0?!s.atEnd:!s.atStart)){let l=[{type:"scroll",delta:n}];return{state:{...t,lastY:e.y},effects:l}}let a=zs(r);if(!(n>0&&i>a&&t.extent<=a&&!s.atEnd))return;let o=[{type:"scroll",delta:i-a}];return t.extent!==a&&o.unshift({type:"move",extent:a}),{state:{...t,extent:a,anchorY:e.y,anchorExtent:a,lastY:e.y,isScrollingContent:!0},effects:o}},release(t,e,n){if(!t.isScrollingContent)return;let i=n.snapPoints.length-1,r=[{type:"fling-scroll",velocity:-e.velocity}];return t.restingIndex!==i&&r.push({type:"snap",id:n.snapPoints[i].id,reason:"swipe"}),{state:Gt(t.extent,i),effects:r}}}}),co,A_=st(()=>{co={ios:{response:.34,dampingRatio:1,momentumDampingRatio:.88,projectionRate:.99,minFlingVelocity:.5,skipSnapPoints:!0,rubberBand:1.9,rubberBandDimension:24,touchSlop:8,mouseSlop:4,dim:.2,velocityHorizon:70}}});function C_(t){return String(t)}function R_(t,e){if(typeof t=="number")return t<=1?t*e.container:t;if(t==="content")return e.content;let n=parseFloat(t);return t.endsWith("rem")?n*e.rootFontSize:t.endsWith("%")?n/100*e.container:t.endsWith("px")?n:NaN}function P_(t,e){let n=t.map((r,s)=>({value:r,index:s,extent:Math.min(R_(r,e),e.content)})).filter(r=>r.extent>0).sort((r,s)=>r.extent-s.extent||r.index-s.index),i=[];for(let r of n){let s=C_(r.value),a=i[i.length-1];if(a&&r.extent-a.extent<1){a.ids.push(s),r.index>a.index&&Object.assign(a,{id:s,value:r.value,index:r.index}),a.extent=Math.max(a.extent,r.extent);continue}i.push({id:s,value:r.value,extent:Math.round(r.extent*100)/100,ids:[s],index:r.index})}return i.map(({index:r,...s})=>s)}function Pr(t,e){if(e==null)return-1;let n=String(e);return t.findIndex(i=>i.ids.includes(n))}function L_(t,e,n){let i=Pr(t,n),r=Pr(t,e);return i>=0&&r>=0&&r<=i}var I_=st(()=>{});function zf(t){let e=t;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e?.tagName?e.isContentEditable||e.tagName==="TEXTAREA"||e.tagName==="IFRAME"?!0:e.tagName==="INPUT"&&!r0.has(e.type):!1}var r0,D_=st(()=>{r0=new Set(["button","checkbox","color","file","hidden","image","radio","range","reset","submit"])});function N_(t){let e={width:0,height:0},n=t.matchMedia?.("(any-pointer: coarse)"),i=t.matchMedia?.("(pointer: fine)"),r=t.outerHeight;return(s,a)=>{let o={width:s.width*s.scale,height:s.height*s.scale};t.outerHeight!==r&&(r=t.outerHeight,i?.matches&&Math.abs(o.width-e.width)<=1&&(e=o));let l=a?.type==="focusout"&&zf(a.relatedTarget);return n&&!n.matches?0:!zf(t.document.activeElement)&&!l?(a?.type.startsWith("focus")||(e=o),0):(Math.abs(o.width-e.width)>1&&(e={width:o.width,height:s.layoutHeight*s.scale}),Math.max(0,Math.round((e.height-o.height)/s.scale)))}}function U_(t,e,n){return n>0||s0(t,e,0)>0}function s0(t,e,n){let i=Math.max(0,e.layoutHeight-e.offsetTop-e.height);return Math.abs(e.height-e.layoutHeight)<=1&&ih.set(t,e.scale),n>0?Math.round(Math.min(n,i)):e.scale>(ih.get(t)??1)+.01?0:Math.round(i)}function a0(t,e){let n=t.ownerDocument.defaultView,i=n?.visualViewport;if(!n||!i)return()=>{};let r=null,s=(c,u)=>{let d=`${u}px`;t.style.getPropertyValue(c)!==d&&t.style.setProperty(c,d)},a=(c,u)=>{let d=s0(n,c,0),h=r!==null&&d!==r;r=d,h&&e?.before(),s("--keyboard-inset",d),s("--visual-viewport-width",Math.round(c.width)),s("--visual-viewport-height",Math.round(c.height)),s("--visual-viewport-top",Math.round(c.offsetTop)),t.toggleAttribute("data-keyboard",U_(n,c,u)),h&&e?.after()},o=Ns.get(n),l=k_(n,a,o&&o.layoutHeight-o.offsetTop-o.height<=1?o:sl(n,i));return()=>{l();for(let c of["--keyboard-inset","--visual-viewport-width","--visual-viewport-height","--visual-viewport-top"])t.style.removeProperty(c);t.removeAttribute("data-keyboard")}}function sl(t,e){return{width:e.width,layoutHeight:t.innerHeight,height:e.height,offsetTop:e.offsetTop,scale:e.scale}}function o0(t){let e=t.visualViewport;return e?sl(t,e):{width:t.innerWidth,layoutHeight:t.innerHeight,height:t.innerHeight,offsetTop:0,scale:1}}function F_(t,e){let n=new Set,i=N_(t),r={followers:n,height:0,stop:()=>{}},s=(c,u)=>{let d=i(c,u);r.height=d;for(let h of n)h(c,d,u)},a=c=>s(o0(t),c),o=t.visualViewport,l=o?B_(t,o,s):()=>{};return t.addEventListener("resize",a),t.document.addEventListener("focusin",a),t.document.addEventListener("focusout",a),r.stop=()=>{l(),t.removeEventListener("resize",a),t.document.removeEventListener("focusin",a),t.document.removeEventListener("focusout",a),Io.delete(t)},r.height=i(e),Io.set(t,r),r}function k_(t,e,n=o0(t)){let i=Io.get(t)??F_(t,n),{followers:r,stop:s}=i;return r.add(e),e(n,i.height),()=>{r.delete(e)&&!r.size&&s()}}function O_(t,e){let n=new Set,i=s=>{let a=sl(t,e);for(let o of n)o(a,s)};e.addEventListener("resize",i),e.addEventListener("scroll",i);let r={followers:n,stop:()=>{e.removeEventListener("resize",i),e.removeEventListener("scroll",i),Do.delete(e)}};return Do.set(e,r),r}function B_(t,e,n){let{followers:i,stop:r}=Do.get(e)??O_(t,e);return i.add(n),()=>{i.delete(n)&&!i.size&&r()}}function z_(t){let e=t?.visualViewport;!t||!e||Ns.has(t)||(Ns.set(t,sl(t,e)),setTimeout(()=>Ns.delete(t)))}var ih,Io,Do,Ns,Kh=st(()=>{D_(),ih=new WeakMap,Io=new WeakMap,Do=new WeakMap,Ns=new WeakMap});function Vf(t,e){return Vh(t,qg(t)?zh(e):!1)}function Tr(t,e,n,i){let r=vn(t);return i.y=(r?n:e)*Zh(t),i.x=r?e:n,i}function Ya(t,e){let n=`${Math.round(e*Zh(t)*100)/100}px`;return vn(t)?`0 ${n}`:`${n} 0`}function V_(t,e){return vn(e)?t.offsetHeight:t.offsetWidth}function G_(t,e,n){let i=l0(t,e,n);if(!i)return null;let{start:r,end:s}=W_(i,n);return{atStart:r,atEnd:s,area:i}}function l0(t,e,n){let i=e.ownerDocument.defaultView;if(!i||!(t instanceof Element)||!e.contains(t))return null;let r=vn(n);for(let s=t;s&&s!==e.parentElement;s=s.parentElement){if(!(r?s.scrollHeight>s.clientHeight+1:s.scrollWidth>s.clientWidth+1)||!(s instanceof HTMLElement))continue;let a=r?i.getComputedStyle(s).overflowY:i.getComputedStyle(s).overflowX;if(/auto|scroll/.test(a))return s}return null}function H_(t,e){if(vn(e)){let s=t.scrollHeight-t.clientHeight;return{position:e==="bottom"?t.scrollTop:s-t.scrollTop,max:s}}let n=t.scrollWidth-t.clientWidth,i=Math.abs(t.scrollLeft),r=zh(t)?n-i:i;return{position:e==="right"?r:n-r,max:n}}function W_(t,e){let{position:n,max:i}=H_(t,e);return{start:n<=.5,end:n>=i-1}}function Gf(t,e,n){if(vn(e))t.scrollTop+=e==="bottom"?n:-n;else{let i=e==="right"?n:-n;t.scrollLeft+=zh(t)?-i:i}}var vn,Zh,c0=st(()=>{Wt(),Hh(),vn=t=>t==="bottom"||t==="top",Zh=t=>t==="bottom"||t==="right"?1:-1});function Jh(t,e){e>performance.now()?t.pause():t.startTime=e}function u0(t,e){t.requestAnimationFrame(()=>t.requestAnimationFrame(e))}function Mu(t){return t==="bottom"?-rn:-32}function h0(t,e){let n=[];for(let i=0;i<t.duration;i+=1e3/60)n.push(e(t.extentAt(i)));return n.push(e(t.extentAt(t.duration))),n}function d0(t,e,n){let i=n?f0:p0,r=o=>1-(1-o)**3,s=o=>Math.min(1,Math.max(0,o/i)),a=Math.max(t,e);return{duration:i,easing:"cubic-bezier(0.33, 1, 0.68, 1)",extentAt:n?o=>{let l=s(o);return l===1?e:a*(t<e?l:1-l)}:o=>t+(e-t)*r(s(o))}}function Vs(t,e){let n=Object.entries(e).map(([i,r])=>Wi(t,i,r));return()=>n.forEach(i=>i())}var Qh,rn,p0,f0,al=st(()=>{qt(),Qh=1e3,rn=120,p0=200,f0=150});function j_(t,e,n=-1){let i=n<0?0:e[n],r=n<0?e[0]:e[n+1];return r===void 0||r<=i?t>i?1:0:ol((t-i)/(r-i))}function X_(t,e){let n=e[e.length-1],i=e.length>1?e[e.length-2]:0;return n<=i?t>=n?1:0:ol((t-i)/(n-i))}function q_(t,e){let n=e[e.length-1];return n>0?ol(t/n):0}var ol,Y_=st(()=>{ol=t=>Math.max(0,Math.min(1,t))});function m0(t){let e=t.defaultView?.CSS;if(!(Uo.has(t)||!e?.registerProperty)){Uo.add(t);for(let n of No)try{e.registerProperty({name:n,syntax:"<number>",inherits:!1,initialValue:"0"})}catch{}}}function $_(){typeof document<"u"&&!Uo.has(document)&&Oh(()=>m0(document))}function K_(t){m0(t.sheet.ownerDocument);let e=[1],n=-1,i=[],r=new Map,s={dim:0,progress:0,expand:0},a;function o(P){e=P.snapExtents.length?P.snapExtents:[1],n=P.undimmedIndex}function l(P,R=s){return R.dim=Us(j_(P,e,n)),R.progress=Us(q_(P,e)),R.expand=Us(X_(P,e)),R}let c=!1;function u(P,{rest:R=!1}={}){if(!c){S(),l(P),d(s.dim),m(t.sheet,s),p(s.progress);for(let L of t.outlets())m(L.el,s),L.keyframes&&y(L,s.expand,R);R&&t.themeColor?.(s.dim)}}function d(P){let R=t.backdrop();R&&(R.style.opacity=String(P));let L=h();L&&(L.currentTime=P*1e3)}function h(){return!t.dimmed||a||(a=t.dimmed.animate({opacity:[0,1]},{...sh,duration:1e3,fill:"both"}),a.pause(),a.currentTime=0),a}function p(P){let R=t.ancestors();for(let L=0;L<R.length;L++)R[L].style.setProperty("--drawer-stack",String(L+P))}function m(P,{dim:R,progress:L,expand:X}){P.style.setProperty("--drawer-progress",String(L)),P.style.setProperty("--drawer-dim",String(R)),P.style.setProperty("--drawer-expand",String(X))}function y(P,R,L){let X=r.get(P.el);X||(X=P.el.animate(ah(P.keyframes),{duration:1e3,fill:"both"}),X.pause(),r.set(P.el,X)),X.currentTime=R*1e3,L&&(X.commitStyles?.(),X.cancel(),r.delete(P.el))}function f(P){if(c)return;if(S(),M(),!ll())return u(P.type==="settle"?P.extentAt(P.duration):0,{rest:!0});let R=x(P);h();let L=P.type==="settle"?{duration:Math.max(1,P.duration),fill:"both"}:{timeline:P.timeline,fill:"both"},X=(q,ne,he,Y)=>{let ee=q.animate(ne,{...L,...Y,easing:Z_(he)});P.type==="settle"&&Jh(ee,P.startTime),i.push(ee)},V=t.backdrop();V&&X(V,{opacity:[0,1]},R.dim),t.dimmed&&X(t.dimmed,{opacity:[0,1]},R.dim,sh),g(t.sheet,R,X),t.ancestors().forEach((q,ne)=>X(q,{"--drawer-stack":[ne,ne+1]},R.progress));for(let q of t.outlets())g(q.el,R,X),q.keyframes&&X(q.el,ah(q.keyframes),R.expand);if(P.type!=="settle")return;let ie=P.extentAt(P.duration);v(ie);let B=i;B[0]&&(B[0].onfinish=()=>i===B&&S())}function g(P,R,L){L(P,{"--drawer-progress":[0,1]},R.progress),L(P,{"--drawer-dim":[0,1]},R.dim),L(P,{"--drawer-expand":[0,1]},R.expand)}function v(P){let R=l(P,{dim:0,progress:0,expand:0});d(R.dim),m(t.sheet,R),p(R.progress);for(let L of t.outlets())if(m(L.el,R),!!L.keyframes)for(let[X,V]of Object.entries(L.keyframes)){let ie=V[R.expand>=.5?V.length-1:0];L.el.style.setProperty(Hf(X),String(ie))}t.themeColor?.(R.dim)}function x(P){let R={dim:[],progress:[],expand:[]},L={dim:0,progress:0,expand:0},X=P.type==="settle"?Math.max(2,Math.ceil(P.duration/rh)+1):61;for(let V=0;V<X;V++){let ie=V/(X-1),B=P.type==="settle"?P.extentAt(Math.min(P.duration,V*rh)):P.extentAt(ie);l(B,L),R.dim.push(L.dim),R.progress.push(L.progress),R.expand.push(L.expand)}return R}function _(P){for(let R of i)R.startTime=P}function S(){if(i.length){for(let P of i)P.cancel();i=[]}}function M(){for(let P of r.values())P.cancel();r.clear()}function C(){c=!0,S(),M(),t.backdrop()?.style.removeProperty("opacity"),a?.cancel();for(let P of No.slice(0,3))t.sheet.style.removeProperty(P);for(let P of t.outlets()){for(let R of No.slice(0,3))P.el.style.removeProperty(R);for(let R of Object.keys(P.keyframes??{}))P.el.style.removeProperty(Hf(R))}}return{configure:o,compute:l,apply:u,play:f,sync:_,follow:f,stop:S,destroy:C}}function Z_(t){return`linear(${t.map(Us).join(", ")})`}function Hf(t){return t.startsWith("--")?t:t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}var rh,No,Uo,ll,Us,sh,ah,cl=st(()=>{Y_(),Wt(),qt(),al(),rh=1e3/60,No=["--drawer-progress","--drawer-dim","--drawer-expand","--drawer-stack"],Uo=new WeakSet,ll=()=>Xg("animation-timing-function","linear(0, 1)"),Us=t=>Math.round(t*1e4)/1e4,sh={pseudoElement:"::backdrop"},ah=t=>t});function J_(t,e,n=0,i=t.length){let r=i-n;if(r<2)return 0;let s=t[i-1];if(r<4)return Wf(t,e,n,i);let a=0,o=0,l=0,c=0,u=0,d=0,h=0,p=0;for(let y=n;y<i;y++){let f=t[y]-s,g=e[y],v=f*f;a+=1,o+=f,l+=v,c+=v*f,u+=v*v,d+=g,h+=g*f,p+=g*v}let m=a*(l*u-c*c)-o*(o*u-c*l)+l*(o*c-l*l);return Math.abs(m)<1e-9?Wf(t,e,n,i):(a*(h*u-c*p)-d*(o*u-c*l)+l*(o*p-h*l))/m}function Wf(t,e,n,i){let r=0,s=0,a=i-n;for(let c=n;c<i;c++)r+=t[c]/a,s+=e[c]/a;let o=0,l=0;for(let c=n;c<i;c++){let u=t[c]-r;o+=u*(e[c]-s),l+=u*u}return l>0?o/l:0}function Q_(t={}){let{horizon:e,staleAfter:n,maxSpeed:i,capacity:r}={...g0,...t},s=new Float64Array(r),a=new Float64Array(r),o=new Float64Array(r),l=new Float64Array(r),c=0,u=-1;function d(m,y){c>0&&m<=s[u]||(u=(u+1)%r,s[u]=m,a[u]=y,c=Math.min(c+1,r))}function h(m){if(c<2)return 0;let y=s[u];if(m-y>n)return 0;let f=0;for(let v=c-1;v>=0;v--){let x=(u-v+r)%r;y-s[x]>e||(o[f]=s[x],l[f]=a[x],f++)}let g=J_(o,l,0,f);return Math.max(-i,Math.min(i,g))}function p(){c=0,u=-1}return{add:d,velocity:h,reset:p}}var g0,eM=st(()=>{g0={horizon:70,staleAfter:40,maxSpeed:8,capacity:20}});function tM(t,e=!1,n,i=[]){let r=t.defaultView??window,s=u=>n===void 0||!("pointerId"in u)||u.pointerId===n,a=u=>{s(u)&&(i.some(d=>d.contains(u.target))||(u.preventDefault(),u.stopPropagation()),t.removeEventListener("click",a,!0),t.removeEventListener("auxclick",a,!0))},o=()=>{t.removeEventListener("click",a,!0),t.removeEventListener("auxclick",a,!0),t.removeEventListener("pointerdown",l,!0),t.removeEventListener("pointerup",c,!0),t.removeEventListener("pointercancel",c,!0)},l=u=>s(u)&&o(),c=u=>s(u)&&r.setTimeout(o);if(t.addEventListener("click",a,!0),t.addEventListener("auxclick",a,!0),t.addEventListener("pointerdown",l,!0),!e)return r.setTimeout(o);t.addEventListener("pointerup",c,!0),t.addEventListener("pointercancel",c,!0)}var jf,uo,nM=st(()=>{jf=new WeakSet,uo=t=>jf.has(t)});function iM(t){let{sheet:e}=t,n=e.ownerDocument,i=n.defaultView??window,r=Gt(0,-1),s=0,a=null,o=0,l=0,c=null,u=null,d=null,h=null,p=null,m=null,y=null,f=!1,g=!1,v=null,x=null,_=null,S={x:0,y:0},M=Q_({horizon:t.config().physics.velocityHorizon}),C=[He(n,"touchstart",ae,{capture:!0,passive:!0}),He(n,"touchmove",re,{capture:!0,passive:!1}),He(n,"touchend",H,{capture:!0,passive:!0}),He(n,"touchcancel",H,{capture:!0,passive:!0}),He(e,"pointerdown",de)],P=!1;function R(b){P||(e.style.translate=Ya(t.side(),t.size()-b),s=b)}function L(b,A){if(P)return;let k=Jg(r,b,t.config());r=k.state;let I="time"in b?b.time:performance.now();for(let N of k.effects)X(N,I,A);let E=r.phase==="dragging";E!==f&&(f=E,t.onDragChange(f))}function X(b,A,k){switch(b.type){case"move":c?(B(),R(b.extent),t.onFrame(b.extent)):(a=b.extent,ne());return;case"settle":return V(b,A);case"scroll":return o+=b.delta,ne();case"fling-scroll":return p&&(h={velocity:b.velocity,startTime:A,startScroll:0,area:p}),ne();case"snap":return x=b.id,t.onSnap(b.id,b.reason,k);case"dismiss":return b.reason!=="swipe"?void 0:(d="swipe",t.onDismiss(k));case"attempt-dismiss":return t.onDismissAttempt(k)}}function V(b,A){B(),a=null;let k=t.closedExtent(),I=b.from<=0?k:b.from,E=b.to<=0?k:b.to,N=t.reducedMotion()&&(I===k||E===k),$=t.reducedMotion()?d0(I,E,N):ie(I,E,b);if(R(N?Math.max(I,E):E),Math.abs(E-I)<.5&&b.velocity===0||$.duration===0)return q();let D=t.size(),j=t.side();c=N?e.animate({opacity:I===k?[0,1]:[1,0]},{duration:$.duration,fill:"both"}):Math.abs(E-I)<1||!ll()?e.animate({translate:h0($,oe=>Ya(j,D-oe))},{duration:$.duration,fill:"backwards"}):e.animate({translate:[Ya(j,D-I),Ya(j,D-E)]},{duration:$.duration,easing:$.easing,fill:"backwards"}),N&&(u=c);let K=c;c.onfinish=()=>{c===K&&q()},Jh(c,A),t.onMotion({type:"settle",extentAt:$.extentAt,startTime:A,duration:$.duration})}function ie(b,A,k){let I=jh(k.response,k.dampingRatio,b-A,k.velocity),E=Kg(I);return{duration:E,easing:Zg(I,b,A,E),extentAt:N=>A+I.position(N)}}function B(){c?.cancel(),c=null,u&&(u.cancel(),u=null)}function q(){if(B(),L({type:"settled"}),r.phase==="idle"){if(r.restingIndex<0)return d=null,x=null,R(t.closedExtent()),t.onRest(null);x=t.config().snapPoints[r.restingIndex].id,t.onRest(x)}}function ne(){l||=i.requestAnimationFrame(he)}function he(b){l=0,o&&p&&(Gf(p,t.side(),o),o=0),h&&Y(b),a!==null&&(R(a),a=null,t.onFrame(s))}function Y(b){if(!h)return;let A=Math.max(0,b-h.startTime),k=h.velocity*(ho**A-1)/Math.log(ho);Gf(h.area,t.side(),k-h.startScroll),h.startScroll=k,Math.abs(h.velocity*ho**A)<.01?h=null:ne()}function ee(b){return b instanceof Element&&b.closest(v0)!==null}function ce(b){let A=G_(b,e,t.side());return p=A?.area??null,A&&{atStart:A.atStart,atEnd:A.atEnd}}function ae(b){let A=v!==null&&uo(v);if(v=null,m||b.touches.length>1||d||u||A||!t.owns(b.target)||ee(b.target))return;let k=b.changedTouches[0];m={id:k.identifier,originX:k.clientX,originY:k.clientY},h=null,M.reset(),Tr(t.side(),k.clientX,k.clientY,S),M.add(b.timeStamp,S.y),L({type:"down",time:b.timeStamp,x:S.x,y:S.y,pointer:"touch"},b)}function re(b){let A=te(b.changedTouches);if(!A)return;Tr(t.side(),A.clientX,A.clientY,S),M.add(b.timeStamp,S.y);let k=r.phase==="dragging",I=ce(b.target);if(L({type:"move",time:b.timeStamp,x:S.x,y:S.y,scroll:I},b),r.phase==="pending")return Z(b,A,I);r.phase==="dragging"&&(b.cancelable?b.preventDefault():!k&&p&&(p.style.overscrollBehavior="none"))}function Z(b,A,k){if(!b.cancelable||!m)return;let I=Tr(t.side(),m.originX,m.originY,{x:0,y:0});if(Math.abs(S.y-I.y)<Math.abs(S.x-I.x))return;let E=t.config().snapPoints.at(-1)?.extent??0;(k?Yg({towardMore:S.y<I.y,scrollAtStart:k.atStart,atLargest:s>=E-.5,expandOnScroll:t.config().expandOnScroll}):"sheet")==="sheet"&&b.preventDefault()}function H(b){if(!te(b.changedTouches))return;m=null,p&&p.style.removeProperty("overscroll-behavior");let A=b.type==="touchcancel"?0:M.velocity(b.timeStamp);L({type:"up",time:b.timeStamp,velocity:A},b)}function te(b){if(!m)return null;for(let A=0;A<b.length;A++)if(b[A].identifier===m.id)return b[A];return null}function de(b){if(v=b,b.pointerType==="touch"||b.button!==0||y!==null||d||u)return;let A=b.target;if(!t.owns(A)||ee(A)||!(A instanceof Element)||!t.canMouseDrag(A))return;y=b.pointerId,g=!1,_=r.phase==="settling"&&r.targetIndex>=0?x:null,h=null,M.reset(),Tr(t.side(),b.clientX,b.clientY,S),M.add(b.timeStamp,S.y),Q=[He(n,"pointermove",w,{capture:!0}),He(n,"pointerup",T,{capture:!0}),He(n,"pointercancel",T,{capture:!0})];let k=b.pointerType==="pen"?"pen":"mouse";L({type:"down",time:b.timeStamp,x:S.x,y:S.y,pointer:k},b)}let Q=[];function w(b){if(b.pointerId!==y)return;if(v&&uo(v))return z(b,0,_);let A=b.getCoalescedEvents?.();for(let k of A?.length?A:[b])M.add(k.timeStamp,Tr(t.side(),k.clientX,k.clientY,S).y);if(Tr(t.side(),b.clientX,b.clientY,S),L({type:"move",time:b.timeStamp,x:S.x,y:S.y,scroll:ce(b.target)},b),!(r.phase!=="dragging"||g)){g=!0,n.getSelection()?.removeAllRanges(),e.style.userSelect="none";try{e.setPointerCapture(b.pointerId)}catch{}}}function T(b){if(b.pointerId===y){if(v&&uo(v))return z(b,0,_);z(b,b.type==="pointercancel"?0:M.velocity(b.timeStamp))}}function z(b,A,k=null){y=null,v=null,Q.forEach(N=>N()),Q=[],e.style.removeProperty("user-select");let I=b.timeStamp,E=t.config().snapPoints.findIndex(N=>N.id===k);k!==null&&E>=0?(r=Gt(r.extent,E),L({type:"snap-to",time:I,id:k,reason:"imperative"})):L({type:"up",time:I,velocity:A},b),g&&tM(n)}let F=()=>{let b=vn(t.side())?/height|block-size/:/width|inline-size/;return!!e.getAnimations?.().some(A=>"transitionProperty"in A&&b.test(A.transitionProperty))};return{open(b,A){d=null,x=b,B();let k=t.config().snapPoints.findIndex(E=>E.id===b);if(!A&&k>=0)return r=Gt(t.config().snapPoints[k].extent,k),R(r.extent),t.onRest(b);r=Gt(0,-1),R(t.closedExtent()),L({type:"snap-to",time:performance.now()+Qh,id:b,reason:"imperative"});let I=c;I&&u0(i,E=>{c!==I||r.phase!=="settling"||(I.startTime=E,r={...r,startTime:E},t.onMotionStart(E))})},close(){let b=d;d="close",b||L({type:"close",time:performance.now()})},snapTo(b,A){d!=="close"&&(d=null,L({type:"snap-to",time:performance.now(),id:b,reason:A}),r.phase==="settling"&&(x=t.config().snapPoints[r.targetIndex]?.id??x))},nudge(){!d&&!t.reducedMotion()&&L({type:"nudge",time:performance.now()})},relayout(b,A){let k=t.config().snapPoints;if(d||x===null||r.phase==="dragging"||r.phase==="pending")return R(s);let I=k.findIndex(j=>j.id===x),E=k.findIndex(j=>j.id===A),N=I>=0?I:E>=0?E:Nr(k.map(j=>j.extent),s),{id:$,extent:D}=k[N];if(r.phase==="idle"){let j=Math.min(s,t.size());if(r=Gt(j,I),b||F()||Math.abs(D-j)<.5){if(r=Gt(D,N),R(D),!b&&$===x){t.onFrame(D);return}return $!==x&&X({type:"snap",id:$,reason:"content-resize"},performance.now()),t.onRest($)}}L({type:"snap-to",time:performance.now(),id:$,reason:"content-resize"})},target:()=>d?null:x,isMoving:()=>r.phase!=="idle",destroy(){P=!0,B(),l&&i.cancelAnimationFrame(l),C.forEach(b=>b()),Q.forEach(b=>b()),f&&t.onDragChange(!1);for(let b of["translate","user-select","opacity"])e.style.removeProperty(b)}}}var ho,v0,rM=st(()=>{$g(),$h(),Wh(),Xh(),eM(),Ht(),nM(),c0(),al(),cl(),ho=.998,v0='input, textarea, select, [contenteditable]:not([contenteditable="false"]), [data-drawer-no-drag]'});function sM(t){let e=-1/0,n=!1;return{wheel(i,r){let s=i.shiftKey&&!i.deltaX,a=s?i.deltaY:i.deltaX,o=s?0:i.deltaY;return(r?o:a)?(e=performance.now(),!0):!1},holds(){return n=performance.now()-e<t,n},held:()=>n}}var aM=st(()=>{});function oM(t){let{sheet:e,host:n}=t,i=e.ownerDocument,r=i.defaultView??window,s=Gt(0,-1),a=0,o=[],l=null,c=null,u=!1,d=!1,h=!1,p=0,m=sM(Er),y=!1,f=!1,g=null,v,x=0,_=0,S=null,M=new Map,C=new Map,P=null,R=Vs(n,{inset:`0 0 calc(var(--keyboard-inset, 0px) - ${rn}px) 0`,display:"block","overflow-y":"scroll","overflow-x":"hidden","scroll-snap-type":"y mandatory","scrollbar-width":"none","overscroll-behavior":"contain","pointer-events":"auto"}),L=Vs(e,{position:"absolute",left:"0",right:"0"}),X="onscrollend"in n,V=r.ScrollTimeline,ie=[He(n,"scroll",re,{passive:!0}),...X?[He(n,"scrollend",w)]:[],He(n,"touchstart",()=>{u=!0,y=!1,l&&!g&&F()},{passive:!0}),He(n,"touchend",de,{passive:!0}),He(n,"touchcancel",de,{passive:!0}),He(n,"touchmove",H,{passive:!0}),He(n,"wheel",Z,{passive:!0})],B=Lo()?1:rn+1,q=new IntersectionObserver(T,{root:n,rootMargin:`0px 0px -${B}px 0px`,threshold:0});q.observe(e);let ne=()=>t.config().dimension,he=()=>t.config().snapPoints.at(-1)?.extent??0,Y=()=>he()+y0-a,ee=()=>Math.min(n.scrollTop+a,he());function ce(){let D=t.config();a=D.dismissible?-rn:D.snapPoints[0].extent,e.style.top=`${ne()-a}px`;for(let K of o)K.remove();let j=D.snapPoints.map(K=>K.extent);o=(D.dismissible?[a,...j]:j).map(K=>ae(K-a,"start")),o.push(ae(Y()+n.clientHeight-1,"none")),n.append(...o);for(let K of M.keys())e.contains(K)||(M.delete(K),C.delete(K));for(let K of cM(e))M.has(K)||M.set(K,[K.style.getPropertyValue("overflow-y"),K.style.getPropertyPriority("overflow-y")]),!C.has(K)&&!lM(K,e)&&C.set(K,Wi(K,"overscroll-behavior","auto"))}function ae(D,j){let K=i.createElement("div");return K.setAttribute("aria-hidden","true"),K.style.cssText=`position:absolute;left:0;width:1px;height:1px;top:${D}px;scroll-snap-align:${j};pointer-events:none`,K}function re(){l||g||((u||h)&&(d=!0),P&&u&&Math.abs(n.scrollTop-P.offsetTop)>1&&b(),u&&!f&&Q(!0),V||(_||=r.requestAnimationFrame(te)),r.clearTimeout(x),(!X||m.held())&&!u&&(x=r.setTimeout(w,Er)))}function Z(D){m.wheel(D,!0)&&H()}function H(){h=!0,r.clearTimeout(p),u||(p=r.setTimeout(()=>h=!1,Er))}function te(){_=0,t.onFrame(ee())}function de(){if(u=!1,h&&H(),Q(!1),P){b();let D=t.config().snapPoints,j=Nr(D.map(K=>K.extent),ee());return $(D[j].id,"swipe")}!t.config().dismissible&&n.scrollTop<-2&&t.onDismissAttempt(),(y||!X)&&(x=r.setTimeout(w,Er)),y=!1}function Q(D){f!==D&&(f=D,t.onDragChange(D))}function w(){if(u){y=!0;return}if(l||g)return;if(m.holds()){r.clearTimeout(x),x=r.setTimeout(w,Er);return}let D=t.config(),j=D.snapPoints.find(oe=>oe.id===S);if(!d&&j&&ee()<D.snapPoints[0].extent-1)return A(j.extent,ee(),performance.now(),()=>E(j.id));if(D.dismissible&&S!==null&&n.scrollTop+a<=x0-rn)return z();let K=Jg(s,{type:"rest",extent:ee()},D);s=K.state;for(let oe of K.effects)oe.type==="snap"&&(S=oe.id,t.onSnap(oe.id,oe.reason));s.restingIndex>=0&&E(D.snapPoints[s.restingIndex].id)}function T(D){D[D.length-1].isIntersecting||!d||l||g||S===null||!t.config().dismissible||z()}function z(){g="swipe",S=null,t.onDismiss()}function F(){if(!l)return;let D=Math.max(0,l.extentAt(performance.now()-l.startTime)-a);I(),P=ae(D,"start"),n.append(P),n.scrollTop=D,te(),N()}function b(){P?.remove(),P=null}function A(D,j,K,oe){I();let fe=t.reducedMotion(),be=fe&&Math.min(j,D)<=-rn,Ee=be?Math.max(j,D):D,_e=Math.max(a,Ee);n.scrollTop=_e-a;let Ce=fe?d0(j,D,be):k(j,D),ve=Ce.easing===null,ye=e.animate(be?{opacity:j<D?[0,1]:[1,0]}:{translate:ve?h0(Ce,G=>`0 ${_e-G}px`):[`0 ${_e-j}px`,`0 ${_e-D}px`]},{duration:Ce.duration,easing:be?"linear":Ce.easing??"linear",fill:"both"});Jh(ye,K),l={animation:ye,to:D,extentAt:be?()=>Ee:Ce.extentAt,startTime:K,isFade:be},t.onMotion({type:"settle",extentAt:Ce.extentAt,startTime:K,duration:Ce.duration}),ye.onfinish=()=>{if(l?.animation===ye){if(l=null,oe(),D<=-rn){c=ye;return}if(ye.cancel(),Lo()){let{minHeight:G}=e.style;e.style.minHeight=`${e.offsetHeight+1}px`,n.scrollHeight,e.style.minHeight=G}}}}function k(D,j){let K=t.config().physics,oe=jh(K.response,K.dampingRatio,D-j,0),fe=Math.max(1,Kg(oe)),be=Math.abs(j-D)<.5;return{duration:fe,easing:be?"linear":ll()?Zg(oe,D,j,fe):null,extentAt:Ee=>j+oe.position(Math.max(0,Ee))}}function I(){l?.animation.cancel(),l=null,c?.cancel(),c=null}function E(D){let j=t.config(),K=j.snapPoints.findIndex(fe=>fe.id===D);s=Gt(j.snapPoints[K].extent,K),S=D,d=!1,n.style.pointerEvents=t.isInteractive(D)?"none":"auto";let oe=K===j.snapPoints.length-1;for(let[fe,[be,Ee]]of M)oe?fe.style.setProperty("overflow-y",be,Ee):fe.style.overflowY="hidden";t.onRest(D),N()}function N(){if(!V)return;let D=Y(),j=new V({source:n,axis:"block"});t.onMotion({type:"timeline",timeline:j,extentAt:K=>Math.min(he(),K*D+a)})}function $(D,j){let K=t.config().snapPoints.find(fe=>fe.id===D);if(!K||g==="close")return;g=null,D!==S&&(S=D,t.onSnap(D,j));let oe=l?l.extentAt(performance.now()-l.startTime):ee();A(K.extent,oe,performance.now(),()=>E(D))}return{open(D,j){g=null,I(),v?.(),S=D,ce();let K=t.config().snapPoints.find(fe=>fe.id===D);if(!K)return;if(!j)return n.scrollTop=K.extent-a,E(D);A(K.extent,-rn,performance.now()+Qh,()=>E(D));let oe=l;u0(r,fe=>{!oe||l!==oe||(oe.animation.startTime=fe,oe.startTime=fe,t.onMotionStart(fe))})},close(){let D=g;if(g="close",D)return;S=null,v=Wi(n,"overflow-y","hidden");let j=l?l.extentAt(performance.now()-l.startTime):ee();A(-rn,j,performance.now(),()=>t.onRest(null))},snapTo:$,nudge(){if(g||t.reducedMotion()||S===null)return;let D=t.config().snapPoints.find(j=>j.id===S);D&&A(D.extent,D.extent-20,performance.now(),()=>E(D.id))},relayout(D,j){if(g||u)return;let K=t.config().snapPoints,oe=K.findIndex(Ce=>Ce.id===S),fe=K.findIndex(Ce=>Ce.id===j),be=oe>=0?oe:fe>=0?fe:Nr(K.map(Ce=>Ce.extent),ee()),Ee=a;ce();let _e=K[be];if(_e.id!==S&&(S=_e.id,t.onSnap(_e.id,"content-resize")),l){let Ce=l,ve=performance.now();(Ce.to!==_e.extent||a!==Ee)&&(A(_e.extent,Ce.isFade?-rn:Ce.extentAt(ve-Ce.startTime),Ce.isFade?Ce.startTime:Math.max(ve,Ce.startTime),()=>E(_e.id)),l=Object.assign(Ce,l));return}n.scrollTop=_e.extent-a,E(_e.id)},target:()=>g?null:S,isMoving:()=>!!l||f,destroy(){I(),b(),r.clearTimeout(x),r.clearTimeout(p),_&&r.cancelAnimationFrame(_),q.disconnect(),ie.forEach(D=>D());for(let D of o)D.remove();for(let[D,[j,K]]of M)D.style.setProperty("overflow-y",j,K);C.forEach(D=>D()),f&&t.onDragChange(!1),e.style.removeProperty("top"),v?.(),L(),R()}}}function lM(t,e){let n=t.closest("[popover]");return!!n&&n!==e&&e.contains(n)}function cM(t){let e=t.ownerDocument.defaultView??window;return Array.from(t.querySelectorAll("*")).filter(n=>/auto|scroll/.test(e.getComputedStyle(n).overflowY))}var Er,y0,x0,uM=st(()=>{$h(),Wh(),aM(),Xh(),Ht(),Wt(),qt(),al(),cl(),Er=120,y0=24,x0=2});function hM(t){for(let e=t.parent;e;e=e.parent){let n=Fo.get(e);if(n)return n}}var Fo,dM=st(()=>{Fo=new WeakMap});function pM(t){let e=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(t);return e?[e[1],e[2],e[3]].map(Number):null}function fM(t,e){let n=Array.from(t.querySelectorAll('meta[name="theme-color"]')),i=n.map(l=>l.content),r=i.map(l=>pM(mM(t,l))),s=-1;function a(l){let c=Math.round(l*e*100)/100;c!==s&&(s=c,n.forEach((u,d)=>{let h=r[d];h&&(u.content=c?`rgb(${h.map(p=>Math.round(p*(1-c))).join(" ")})`:i[d])}))}function o(){n.forEach((l,c)=>l.content=i[c]),s=-1}return{write:a,restore:o}}function mM(t,e){let n=t.createElement("span");n.style.color=e,n.style.display="none",t.body.append(n);let i=t.defaultView?.getComputedStyle(n).color??e;return n.remove(),i}var gM=st(()=>{});function vM(t){return{side:()=>"bottom",snapPoints:()=>["content"],snapPoint:()=>null,dismissible:()=>!0,modalAbove:()=>{},driver:()=>"auto",expandOnScroll:()=>!0,physics:()=>{},backdrop:()=>{},hostBackdrop:!1,outlets:()=>[],parent:()=>{},themeColor:()=>!1,preventEdgeSwipe:()=>!1,canMouseDrag:b0,onSnap:Ar,onRest:Ar,onDismissAttempt:Ar,onDragChange:Ar,onLayout:Ar,...yM(t)}}function yM(t){return Object.fromEntries(Object.entries(t).filter(([,e])=>e!==void 0))}function xM(t){for(let e=t instanceof Element?t:null;e;){if(ko.has(e))return e;let n=e.getRootNode();e=e.parentElement??(n instanceof ShadowRoot?n.host:null)}return null}function bM(t,e){let n=t.closest("[popover]");return!!n&&n!==e&&e.contains(n)}function _M(t,e){let n=e.driver();return n!=="auto"?n==="scroll-snap":e.modalAbove()===void 0&&e.expandOnScroll()&&!!t.matchMedia?.("(hover: none) and (pointer: coarse)").matches}function MM(t,e){let n=vM(e),{host:i}=n,r=t.ownerDocument,s=r.defaultView??window,a=s.matchMedia?.("(prefers-reduced-motion: reduce)"),o=Vf(n.side(),t),l=[],c=0,u,d=co.ios,h,p,m={snapPoints:[],dimension:0,dismissible:!0,expandOnScroll:!0,physics:d,contentScroll:i0},y=o==="bottom"&&_M(s,n);ko.add(t);let f=lh(i,o,t),g=[Xf(i,o,f),SM(t,y)],v=[],x=K_({sheet:t,backdrop:n.backdrop,dimmed:n.hostBackdrop?i:void 0,outlets:n.outlets,ancestors:()=>v,themeColor:Q=>h?.write(Q)});function _(){let Q=n.physics();return Q!==u&&(u=Q,d=Q?{...co.ios,...Q}:co.ios),m.physics=d,m.dismissible=n.dismissible(),m.expandOnScroll=n.expandOnScroll(),m}let S=!1;function M(){S=!0;let Q=Vf(n.side(),t),w=lh(i,Q,t);(Q!==o||w!==f)&&(o=Q,f=w,g[0](),g[0]=Xf(i,o,f));let T=i.clientHeight-(y?rn:0),z=i.clientWidth,F=vn(o)?T:z;t.style.setProperty("--available-height",`${T}px`),t.style.setProperty("--available-width",`${z}px`),q??=s.visualViewport?.height,c=V_(t,o);let b=parseFloat(s.getComputedStyle(r.documentElement).fontSize)||16,A=P_(n.snapPoints(),{container:F,content:c,rootFontSize:b});A.length||A.push({id:"content",value:"content",extent:c,ids:["content"]});let k=F!==m.dimension||A.length!==l.length||A.some((I,E)=>I.id!==l[E].id||Math.abs(I.extent-l[E].extent)>=.5);return l=A,m.dimension=F,m.snapPoints=l.map(({id:I,extent:E})=>({id:I,extent:E})),x.configure({snapExtents:m.snapPoints.map(I=>I.extent),undimmedIndex:Pr(l,n.modalAbove())}),k&&X(),k}let C=!1,P=Q=>Q===null?null:l.find(w=>w.id===Q)?.value??null,R={sheet:t,host:i,side:()=>o,config:_,size:()=>c,closedExtent:()=>Mu(o),reducedMotion:()=>!!a?.matches,owns:Q=>xM(Q)===t,canMouseDrag:n.canMouseDrag,onSnap:(Q,w,T)=>{let z=P(Q);z!==null&&n.onSnap(z,w,T)},onRest(Q){if(C)return;let w=l.find(T=>T.id===Q);x.apply(w?.extent??Mu(o),{rest:!0}),n.onRest(P(Q)),ae&&Q!==null&&Z(),ae=!1},onDismiss:n.onDismiss,onDismissAttempt:n.onDismissAttempt,onDragChange:n.onDragChange,isInteractive:Q=>de.isInteractiveAt(P(Q)),onFrame:Q=>C||x.apply(Q),onMotion:Q=>C||x.play(Q),onMotionStart:Q=>C||x.sync(Q)},L=!0;function X(){if(!L)return n.onLayout({side:o,snapPoints:l});queueMicrotask(()=>C||n.onLayout({side:o,snapPoints:l}))}_();let V=y?oM(R):iM(R);t.setAttribute("data-driver",y?"scroll-snap":"pointer"),L=!1;let ie=new ResizeObserver(()=>{H(!1)});ie.observe(t),ie.observe(i);let B=0,q,ne=null,he=[a0(i,{before:()=>B=t.getBoundingClientRect().top,after:Y}),...n.preventEdgeSwipe()?[He(r,"touchstart",ee,{capture:!0,passive:!1})]:[],...Lo()?[He(r,"touchend",ce,{capture:!0,passive:!1})]:[],He(t,"focusin",re)];function Y(){H(!0),Z();let Q=s.visualViewport?.height;if(Q===q)return;q=Q,ne?.cancel(),ne=null;let w=B-t.getBoundingClientRect().top;Math.abs(w)<1||a?.matches||(ne=i.animate({translate:[`0 ${w}px`,"0 0"]},_0))}function ee(Q){if(!Q.cancelable)return;let w=Q.touches[0];if(!w||w.clientX>oh&&w.clientX<s.innerWidth-oh)return;let T=Q.target;T&&(i.contains(T)||n.backdrop()?.contains(T))&&Q.preventDefault()}function ce(Q){let w=Q.target;(w instanceof HTMLInputElement||w instanceof HTMLTextAreaElement)&&(!t.contains(w)||w===r.activeElement||V.isMoving()||!Q.cancelable||(Q.preventDefault(),w.focus({preventScroll:!0})))}let ae=!1;function re(){V.isMoving()?ae=!0:Z()}function Z(){let Q=r.activeElement;if(!(Q instanceof HTMLElement)||!t.contains(Q)||Q===t||bM(Q,t))return;let w=l0(Q,t,"bottom");if(!w)return;let T=s.visualViewport,z=Math.min(w.getBoundingClientRect().bottom,T?T.offsetTop+T.height:s.innerHeight),{top:F,bottom:b}=Q.getBoundingClientRect(),A=16,k=w.getBoundingClientRect().top,I=b+A>z?b+A-z:F-A<k?F-A-k:0;I&&w.scrollBy({top:I,behavior:a?.matches?"instant":"smooth"})}function H(Q){let w=!S;M()&&!w&&V.relayout(Q,l[Pr(l,n.snapPoint())]?.id)}function te(Q){let w=Pr(l,Q);return l[w>=0?w:0]?.id}let de={element:t,parent:n.parent,open(Q){if(C)return;v=[];for(let T=n.parent();T;T=T.parent())v.push(T.element);M(),_(),n.themeColor()&&(h??=fM(r,d.dim)),Q&&x.apply(Mu(o)),p?.();let w=n.backdrop();p=w&&Vs(w,{"will-change":"opacity"}),V.open(te(n.snapPoint()),Q)},close:()=>C||V.close(),snapTo(Q,w){let T=Pr(l,Q);T>=0&&l[T].id!==V.target()&&V.snapTo(l[T].id,w)},nudge:()=>V.nudge(),snapPoints:()=>l,target:()=>P(V.target()),isInteractiveAt:Q=>L_(l,Q,n.modalAbove()),refresh(){H(!1)},destroy(){C=!0,ie.disconnect(),ne?.cancel(),he.forEach(Q=>Q()),V.destroy(),x.destroy(),p?.(),h?.restore(),g.forEach(Q=>Q()),t.style.removeProperty("--available-height"),t.style.removeProperty("--available-width"),t.removeAttribute("data-driver"),ko.delete(t)}};return de}function Xf(t,e,n){let i=vn(e);return Vs(t,{position:"fixed",inset:"0 0 var(--keyboard-inset, 0px) 0",width:"auto",height:"auto","max-width":"none","max-height":"none",margin:"0",padding:"0",border:"0",background:"transparent",color:"inherit",overflow:"visible",display:"flex","flex-direction":i?"column":"row","justify-content":n?"flex-end":"flex-start","pointer-events":"none"})}function SM(t,e){return Vs(t,{"pointer-events":"auto","overscroll-behavior":e?"auto":"contain","will-change":"translate"})}var qf,b0,Ar,ko,oh,_0,lh,wM=st(()=>{E_(),A_(),I_(),Ht(),Kh(),Wt(),c0(),al(),cl(),rM(),uM(),gM(),qf='a[href], button, label, summary, [tabindex]:not([tabindex="-1"]), [role="button"], [role="checkbox"], [role="link"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"], [role="radio"], [role="slider"], [role="switch"], [role="tab"], [role="treeitem"]',b0=t=>!t.closest(qf),Ar=()=>{},ko=new WeakSet,oh=24,_0={duration:250,easing:"cubic-bezier(0.38, 0.7, 0.125, 1)"},lh=(t,e,n)=>vn(e)?e==="bottom":e==="right"!=(n.ownerDocument.defaultView?.getComputedStyle(t).direction==="rtl")}),M0={};Bg(M0,{prepareVariables:()=>$_,presentSheet:()=>CM});function TM(t){let e=t.getAttribute("data-slot");e&&$i(t.ownerDocument,`ui-sdk-sheet-${e}`,`@layer ui-sdk { :where([data-slot="${e}"])::backdrop { background: var(--sheet-backdrop, rgb(0 0 0 / 0.2)); pointer-events: auto } }`)}function EM(t,e){let n=[],i=r=>{for(let s of Array.from(r.children))e.includes(s)||(e.some(a=>a&&s.contains(a))?i(s):s instanceof HTMLElement&&n.push(Wi(s,"display","none")))};return i(t),()=>n.forEach(r=>r())}function AM(t,e,n){let i,r=e.bind(t,{...n,position:void 0,inline:!0,onShow(){let[s,a]=n.drillIn();return s&&(i=EM(s,[t,a])),()=>i?.()},onClose(){i?.(),i=Wi(t,"display","none")}});return()=>{r(),i?.()}}function CM(t,e,n){if(n.drillIn)return AM(t,e,n);let i=n.host?.()??t.parentElement;if(!i)return;TM(i);let r;return e.bind(t,{...n,position:void 0,host:()=>i,onShow(s){let a=RM(t,i,e,n,s);return r=a.sheet,()=>{a.hide(),r=void 0}},onClose:()=>r?.close()})}function RM(t,e,n,i,r){let s=null,a=hM(r),o=!i.backdrop?.(),l=MM(t,{host:e,snapPoints:()=>i.snapPoints??["content"],snapPoint:()=>s,backdrop:i.backdrop,hostBackdrop:o,dismissible:i.dismissible,onDismissAttempt:i.onDismissAttempt,parent:()=>a?.(),onSnap:d=>s=d,onDismiss(d){n.requestClose("swipe",d),requestAnimationFrame(()=>{let h=s??l.snapPoints()[0]?.value;r.active()&&h!==void 0&&l.snapTo(h,"imperative")})}});Fo.set(r,()=>l),i.onSheet?.(l);let c=He(t,"focusin",d=>{let h=l.snapPoints().at(-1);h&&l.snapPoints().length>1&&d.target.matches("input, textarea")&&l.snapTo(h.value,"imperative")}),u=o?getComputedStyle(t).getPropertyValue("--sheet-backdrop"):"transparent";return u&&e.style.setProperty("--sheet-backdrop",u),r.active()&&l.open(n.opener()!=="initial"),{sheet:l,hide(){c(),Fo.delete(r),l.destroy(),i.onSheet?.(void 0),e.style.removeProperty("--sheet-backdrop")}}}var PM=st(()=>{Ht(),qt(),wM(),dM(),cl()}),LM=4,ui=(t,e)=>!!(t.compareDocumentPosition(e)&LM),S0=(t,e)=>ui(t,e)?-1:1,IM=16,Yf=32;function Oo(t){let e=t.length;if(e<=1)return t;let n=t[0].el.parentNode;if(n){let r=!0,s=!0;for(let a=1;a<e;a++){let o=t[a].el;if(o.parentNode!==n){r=!1;break}s&&t[a-1].el.nextElementSibling!==o&&(s=!1)}if(r){if(s)return t;if("firstElementChild"in n){let a=new Map;for(let c=0;c<e;c++)a.set(t[c].el,t[c]);let o=[],l=e*Yf;for(let c=n.firstElementChild;c&&l--;c=c.nextElementSibling){let u=a.get(c);if(u&&o.push(u)===e)return o}}}}let i=e<IM?null:n;for(;i;){let r=!0;for(let s=0;s<e;s++)if(!i.contains(t[s].el)){r=!1;break}if(r)break;i=i.parentNode}if(i){let r=new Map;for(let l=0;l<e;l++)r.set(t[l].el,t[l]);let s=[],a=t[0].el.ownerDocument.createTreeWalker(i,1),o=e*Yf;for(let l=i;l&&o--;l=a.nextNode()){let c=r.get(l);if(c&&s.push(c)===e)return s}}return t.sort((r,s)=>S0(r.el,s.el))}function DM(){let t=new Map,e,n=[],i=!1,r,s=new Set,a=u=>t.get(u.key)===u;function o(u,d){r??=new MutationObserver(()=>e=void 0);let h=d[d.length-1]?.el;for(let{el:p}of u)for(let m=p.parentNode;m&&!s.has(m)&&(s.add(m),r.observe(m,{childList:!0}),!m.contains(h));m=m.parentNode);}function l(){let u=[];for(let h of t.values())h.el.isConnected&&u.push(h);let d=Oo(u);return d.length<t.size?d:(typeof MutationObserver<"u"&&(r?.disconnect(),s.clear(),o(d,d)),e=d)}function c(u){let d=n.filter(a);if(d.some(p=>!p.el.isConnected))return;let h=u.filter(a);if(!(d.length*Math.log2(h.length+2)>h.length)){for(let p of d){let m=0,y=h.length;for(;m<y;){let f=m+y>>1;ui(h[f].el,p.el)?m=f+1:y=f}h.splice(m,0,p)}return r&&o(d,h),h}}return{list(){return r?.takeRecords().length&&(e=void 0),e&&(n.length||i)&&(e=c(e)),n=[],i=!1,e??l()},add(u){return e&&t.has(u.key)&&(i=!0),t.set(u.key,u),e&&n.push(u),()=>{a(u)&&(t.delete(u.key),i=!0,t.size||(r?.disconnect(),s.clear(),e=void 0))}},get:u=>t.get(u),size:()=>t.size}}var ul=t=>t.isTrusted;qt();Ht();function NM(t){return Object.getOwnPropertyDescriptor(Object.getPrototypeOf(t),"value")}function UM(t){let e=t.ownerDocument;return e.defaultView?e:globalThis.document??e}function FM(t,e){setTimeout(()=>{t.defaultPrevented||e()})}function kM(t,e){return i_(UM(t),"reset",n=>{n.target===t.form&&FM(n,e)},!0)}var po=new Set;function OM(t,e){if(po.has(t))return e();po.add(t);try{e()}finally{po.delete(t)}}function w0(t){for(let e=t;e;e=e.parentElement)if(po.has(e))return!0;return!1}function BM(t,e,n){n?.asUser&&!w0(t)?(NM(t).set.call(t,e),t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))):t.value!==e&&(t.value=e)}function zM(t,e){return t!==void 0&&e===void 0}var ed=new WeakMap,fo=new WeakMap;function VM(t,e){return fo.set(t,e),()=>{fo.get(t)===e&&fo.delete(t)}}function GM(t){let e=fo.get(t);e?e():t.focus()}var Su=new WeakSet;function HM(t,e){let n=e??t.ownerDocument;Su.has(n)||(Su.add(n),setTimeout(()=>Su.delete(n)),GM(t))}function WM(t,e,n){ed.set(t,{internals:e,bind:n})}function T0(t){return t?ed.get(t)?.internals:void 0}var wu=new Map;function jM(t){if(typeof document>"u")return"";if(!wu.has(t)){let e=t==="select"?document.createElement("select"):Object.assign(document.createElement("input"),{type:t});e.name="message",e.required=!0,wu.set(t,e.validationMessage)}return wu.get(t)}var XM=new Set;function E0(t){XM.forEach(e=>e(t))}function qM(t,e=["input","change"]){!t||w0(t)||queueMicrotask(()=>{t.isConnected&&(e.includes("input")&&t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),e.includes("change")&&t.dispatchEvent(new Event("change",{bubbles:!0})))})}function YM(t){for(let e=t.parentElement;e;e=e.parentElement)if(!(!(e instanceof HTMLFieldSetElement)||!e.disabled)&&!e.querySelector(":scope > legend")?.contains(t))return!0;return!1}var A0=`${Bh};opacity:0;pointer-events:none`,pP=`@layer ui-sdk{:where(:is(input,textarea)[data-slot][aria-hidden="true"][tabindex="-1"]){${A0}}}`;function $M(t,e){let n=kM(t,()=>{e.reset(),e.write()}),i=()=>e.focus();t.addEventListener("focus",i);let r=()=>`${t.checked} ${t.value}`,s,a=()=>{if(s)return;let l=r();t.style.inset="auto",s=e.subscribe(()=>{(r()!==l||t.validity.valid)&&(s?.(),s=void 0,t.style.inset="0")})};t.addEventListener("invalid",a);let o=C0(t,e.disabled);return()=>{n(),s?.(),t.removeEventListener("focus",i),t.removeEventListener("invalid",a),o()}}var ch=new WeakMap;function C0(t,e){let n,i,r=!0,s=()=>{let o=null,l=!1;for(let c=t.parentElement;c;c=c.parentElement)c instanceof HTMLFieldSetElement&&(o=c,!l&&c.disabled&&(c.querySelector(":scope > legend")?.contains(t)||(l=!0)));if(o&&typeof MutationObserver<"u"){i??=new MutationObserver(s),i.disconnect();for(let c=t.parentElement;c&&(i.observe(c,{childList:!0,attributeFilter:["disabled"]}),c!==o);c=c.parentElement);}else i?.disconnect();l!==n&&e(n=l)},a=()=>{r&&(s(),ch.set(t,s))};return t.isConnected?a():queueMicrotask(a),()=>{r=!1,i?.disconnect(),ch.delete(t)}}var KM=t=>ch.get(t)?.(),Lt=t=>t.disabled||t.formDisabled,ZM=(t,e)=>C0(t,n=>e.set({formDisabled:n}));function JM(t,e){let n=()=>BM(t,e.value());n();let i=s=>{!ul(s)||t.value===e.value()||(e.autofill?.(t.value),n())};t.addEventListener("change",i);let r=[e.subscribe(n),$M(t,{...e,write:n}),()=>t.removeEventListener("change",i)];return()=>r.forEach(s=>s())}function QM(t,e){let n=ed.get(t);return n?n.bind(t,n.internals,e):()=>{}}var eS=globalThis[Symbol.for("ui-sdk.label-ids@1")]??={count:0};function tS(t,e=t){return T0(t)?R0(e,()=>td(t),t):()=>{}}function td(t){let e=[],n=t.closest("label");return n?.control===t&&e.push(n),t.id&&t.getRootNode().querySelectorAll(`label[for="${CSS.escape(t.id)}"]`).forEach(i=>{i!==n&&i.control===t&&e.push(i)}),e.sort(S0)}function R0(t,e,n=t){let i,r=()=>{let s=t.getAttribute("aria-labelledby");if(s!==null&&s!==i)return;if(t.hasAttribute("aria-label")){i!==void 0&&t.removeAttribute("aria-labelledby"),i=void 0;return}let a=e();for(let l of a)l.id||(l.id=`ui-sdk-native-label-${++eS.count}`);let o=a.map(l=>l.id).join(" ");if(!o){i!==void 0&&t.removeAttribute("aria-labelledby"),i=void 0;return}i=o,s!==o&&t.setAttribute("aria-labelledby",o)};return queueMicrotask(r),n.addEventListener("focusin",r),()=>n.removeEventListener("focusin",r)}var Ye=!1;function nS(t,e){return t}function iS(t){t()}var rS=()=>!1,sS=["escape-key","outside-press","focus-out","window-blur","back","swipe"];function P0(t){return sS.includes(t)}var aS=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),ci,oS,Fs;function L0(t,e){if(ci==="agent")return oS??ci;if(aS.has(t))return t==="imperative"&&Fs?Fs:"programmatic";if(e){let n=e();return n==="programmatic"&&ci?ci:n}return ci??"programmatic"}function hl(t,e){let n=ci,i=Fs;ci=t,Fs=void 0;try{return e()}finally{ci=n,Fs=i}}function I0(t,e,n=!0){if(!n)return{...t,source:e};let i=!1;return{...t,source:e,cancel:()=>{i=!0},get canceled(){return i}}}var lS="Loading",cS=1e3,D0=new WeakSet,N0=t=>(D0.add(t),t),uS=t=>!!t&&typeof t.then=="function"&&!D0.has(t),U0=Symbol("canceled action");function F0(t,e,n){let i=a=>{n.failed(a)},r=()=>hl(e,n.done),s;try{s=t({source:e})}catch(a){return i(a)}if(s!==U0){if(!uS(s))return r();n.pending(!0),s.then(()=>{n.pending(!1),r()},a=>{n.pending(!1),i(a)})}}function k0(t,e){let n=()=>{let a=t.options().pendingAnnouncement??lS;Promise.resolve().then(()=>(jg(),Hg)).then(({announce:o})=>r&&o(a),()=>{})},i,r=!1,s=t.store.subscribe(()=>{let a=e();a!==r&&(r=a,clearTimeout(i),a&&(i=setTimeout(n,cS)))});t.onDestroy(()=>{r=!1,clearTimeout(i),s()})}var O0=t=>["INPUT","TEXTAREA","SELECT"].includes(t.tagName)||!!t.isContentEditable,B0=(t,e)=>t.tagName==="BUTTON"||O0(t)||t.matches("a[href]")&&(e==="Enter"||t.getAttribute("role")!=="button");function z0(t,e){let n=()=>typeof e.click=="function"?e.click():e.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0}));ul(t)?hl("keyboard",n):n()}function hS(t,e){t.target!==e||B0(e,t.key)||(t.key==="Enter"?(t.preventDefault(),t.repeat||z0(t,e)):t.key===" "&&t.preventDefault())}function dS(t,e){t.target===e&&t.key===" "&&!B0(e," ")&&z0(t,e)}function V0(t){return t.tagName==="BUTTON"?"button":t.matches("a[href], [role=link]")?"link":"other"}function pS(t){return{role:(e,n)=>t(e,n)==="other"?"button":void 0,roles:["button"]}}function G0(t,{links:e=!1}={}){let n=V0(t);n==="button"||O0(t)||n==="link"&&!e||(t.hasAttribute("role")||t.setAttribute("role","button"),n==="other"&&!t.hasAttribute("tabindex")&&(t.tabIndex<0||t.localName==="a")&&t.setAttribute("tabindex","0"))}function fS(t,e){let n=t==="button",i=t==="unknown",r=n||i,s=e.disabled&&!e.focusable,a=s&&!r?"-1":t==="other"?"0":void 0;return{type:e.type,disabled:r&&s?"":void 0,"aria-disabled":e.disabled&&(i||!(n&&s))?"true":void 0,tabindex:e.tabindex??a}}function nd(t,e){if(t==null)return"";if(e)return e(t);if(typeof t=="string")return t;if(typeof t=="object"){let n=t.value??t.id;if(n!=null&&typeof n!="object")return String(n)}return String(t)}var ea=new WeakMap,hi,mS=!1,$f=0;function gS(t){$f++;try{t()}finally{$f--}}function vS(t){let e=hi,n={starts:[]};hi=n;let i;try{i=t()}finally{hi=e}return ea.set(i,n),e?e.starts.push(()=>(Kf(i),()=>H0(i))):!mS&&typeof document<"u"&&Kf(i),i}function dl(t){hi&&hi.starts.push(t)}function yS(t,e){let n=hi,i={starts:[]};hi=i;try{e()}finally{hi=n}let r=ea.get(t);if(r){r.starts.push(...i.starts);for(let s of r.stops?i.starts:[]){let a=s();a&&r.stops.push(a)}}}function Kf(t){let e=ea.get(t);if(!e||e.stops)return;let n=e.stops=[];for(let i of e.starts){let r=i();r&&n.push(r)}}function H0(t){let e=ea.get(t),n=e?.stops;n&&(e.stops=void 0,n.forEach(i=>i()))}function xS(t){H0(t),ea.delete(t)}var bS=Symbol.for("ui-sdk.controller.attach"),_S=Symbol.for("ui-sdk.controller.detach");function Zf(t,e){t?.[bS]?.(e)}function Jf(t,e){t?.[_S]?.(e)}function MS(t,e){let n=t.options().controller,i=!1;dl(()=>(i=!0,Zf(n,e),()=>{i=!1,Jf(n,e)})),t.onOptions(({controller:r})=>{r!==n&&(Jf(n,e),n=r,i&&Zf(r,e))})}var Bo=new WeakMap;function W0(t,e){let n=Bo.get(t);n||Bo.set(t,n=[]),n.push(e)}function id(t,e,n){W0(t.store,{from:"options",keys:e,derive:n})}function SS(t,e,n,{live:i=!0}={}){let{store:r}=t;W0(r,{from:"state",keys:e,derive:n}),r.subscribe(s=>{if(s&&!i)return;let a=n(r.get());a&&r.set(a)})}function wS(t,e,n,i){let r=Bo.get(t);if(!r)return n;let s=n??{},a=!n,o=!!n;for(let l=0;l<r.length;l++){let c=r[l];if(!n&&c.from==="state")continue;let u=o?{...i,...s}:i,d=c.from==="state"?t.view(u,()=>c.derive(u)):c.derive(s,i,e);if(!(!d&&c.from==="options")){a||(s={...s},a=!0);for(let h=0;h<c.keys.length;h++){let p=c.keys[h];d&&p in d?(s[p]=d[p],o=!0):c.from==="state"&&(s[p]=u[p],o=!0)}}}return o?s:void 0}var TS=t=>Bo.has(t),mo=new Set,ks=!1;function pl(t){mo.add(t),ks||(ks=!0,queueMicrotask(j0))}function j0(){ks=!1;try{for(let t of mo)mo.delete(t),t()}finally{mo.size&&!ks&&(ks=!0,queueMicrotask(j0))}}function Gs(t){return t==="button"||t==="submit"||t==="reset"}function X0(t){return t==="button"||t==="input"||t.includes("-")}qt();Ht();var zo=new WeakSet;function gn(t,e){return Object.is(t,e)?!0:!Array.isArray(t)||!Array.isArray(e)||t.length!==e.length||zo.has(t)||zo.has(e)?!1:t.every((n,i)=>Object.is(n,e[i]))}var Qf=t=>{if(typeof t!="object"||t===null)return!1;let e=Object.getPrototypeOf(t);return e===Object.prototype||e===null};function ES(t,e){return uh(t,e,void 0)}function uh(t,e,n){if(Object.is(t,e))return!0;let i=Array.isArray(t)&&Array.isArray(e);if(!i&&!(Qf(t)&&Qf(e)))return!1;if(n){for(let s=0;s<n.length;s+=2)if(n[s]===t&&n[s+1]===e)return!0}let r=n??[];r.push(t,e);try{if(i){let l=t,c=e;if(l.length!==c.length||zo.has(l)||zo.has(c))return!1;for(let u=0;u<l.length;u++)if(!uh(l[u],c[u],r))return!1;return!0}let s=t,a=e,o=Object.keys(s);if(o.length!==Object.keys(a).length)return!1;for(let l of o)if(!(l in a)||!uh(s[l],a[l],r))return!1;return!0}finally{r.length-=2}}function AS(t,e){let n=t,i,r,s=!1,a,o=new Set,l=new Map,c,u={state:t,renders:0,writes:0,touch:()=>p([],n,!1,!1),skipping:l},d={get(){return a??h()},set(m,y=!1){if(i&&!y&&!s){let x=h();if(x!==n){let _={...x};for(let S in m)delete _[S];d.set(_,!0)}}let f;for(let x in m)gn(n[x],m[x])||(f??=[]).push(x);if(!f)return;let g=n;n={...n,...m},u.state=n;let v=e.length>0;if(v){for(let x=0;x<f.length;x++)if(!e.includes(f[x])){v=!1;break}}p(f,g,v,y)},subscribe(m){return o.add(m),()=>{o.delete(m)}},setFanout(m){c=m},follow(m){i=m},view(m,y){let f=a;a=m;try{return y()}finally{a=f}}};function h(){if(!i||s)return n;s=!0;let m;try{m=i(n)}finally{s=!1}if(!m)return n;if(r?.state===n&&r.over===m)return r.result;let y=n;for(let f in m)if(!gn(n[f],m[f])){y={...n,...m};break}return r={state:n,over:m,result:y},y}function p(m,y,f,g){f||u.renders++,g||u.writes++;for(let v of o)v(f,g,m);for(let[v,x]of l){let _=!m.length;if(!_){for(let S=0;S<m.length;S++)if(!Object.hasOwn(v,m[S])){_=!0;break}}if(_)for(let S of x)S(f,g,m)}c?.(m,y,f,g)}return ji.set(d,u),d}var ji=new WeakMap;function q0(t,e,n){return CS(ji.get(t).skipping,e,n)}function CS(t,e,n){let i=t.get(e);return i||t.set(e,i=new Set),i.add(n),()=>{i.delete(n),!i.size&&t.get(e)===i&&t.delete(e)}}var $a=t=>ji.get(t).state,Y0=t=>ji.get(t).renders,RS=(t,e)=>{ji.set(t,ji.get(e))},PS=t=>ji.get(t).touch(),Ka=t=>typeof t=="object"&&t!==null&&!Array.isArray(t),em=new WeakMap;function LS(t){let e=em.get(t);if(e)return e;let n={selectors:new Map,selecting:new Map};return em.set(t,n),t.setFanout((i,r,s,a)=>{let o=t.get(),l=i,c,u=d=>{let h=c?.get(String(d));if(typeof h=="function")h(s,a,l);else if(h)for(let p of h)p(s,a,l)};for(let d=0;d<i.length;d++){let h=i[d],p=n.selecting.get(h);if(!p)continue;c=n.selectors.get(h);let m=r[h];for(let[y,{naming:f}]of p)if(y(m,o[h],u)===!0)for(let g of f)g(s,a,l)}}),n}function IS(t){return typeof t=="string"?`s${t.length}:${t}`:typeof t=="number"?`n:${t}`:typeof t=="boolean"?t?"t":"f":t===null?"0":t===void 0?"u":`o:${String(t)}`}function DS(t){let e=Object.entries(t).filter(([,a])=>Ka(a)||typeof a=="function"||a.length>0),n=(a,o)=>Ka(a)?a.values(o):typeof a=="function"?a(o):a,i=a=>{let o=t[a];return Ka(o)?o.moved:Tu},r=a=>{let o=`${a.length}:`;for(let l=0;l<a.length;l++)l&&(o+=","),o+=IS(a[l]);return o},s=e.length?e.every(([,a])=>Array.isArray(a))?e.map(([a,o])=>`${String(a)}=${r(o)}`).join("|"):void 0:"";return{reading(a,o,l){let c=Object.hasOwn(t,l)?t[l]:void 0;return c===void 0||Ka(c)?void 0:typeof c=="function"?c(Rn(a,o)):c},selection(a,o){if(s!==void 0)return s;let l=Rn(a,o),c="";for(let u=0;u<e.length;u++){let[d,h]=e[u];u&&(c+="|"),c+=`${String(d)}=${r(n(h,l))}`}return c},subscribe(a,o,l){let{store:c}=a,u=q0(c,t,o);if(!e.length)return u;let d=LS(c),h=Rn(a,l),p=[];for(let y=0;y<e.length;y++){let[f,g]=e[y],v=n(g,h),x=i(f);p.push([f,v,x]);for(let _=0;_<v.length;_++)NS(d,f,v[_],o,x);x!==Tu&&$0(d,f,x,o)}let m=!0;return()=>{if(m){m=!1,u();for(let y=0;y<p.length;y++){let[f,g,v]=p[y];for(let x=0;x<g.length;x++)US(d,f,g[x],o,v);v!==Tu&&K0(d,f,v,o)}}}}}}function NS(t,e,n,i,r){$0(t,e,r);let s=t.selectors.get(e);s||t.selectors.set(e,s=new Map);let a=String(n),o=s.get(a);o?typeof o=="function"?o!==i&&s.set(a,new Set([o,i])):o.add(i):s.set(a,i)}function US(t,e,n,i,r){let s=t.selectors.get(e),a=String(n),o=s?.get(a);o===i?s.delete(a):typeof o=="object"&&(o.delete(i),o.size||s.delete(a)),s&&!s.size&&t.selectors.delete(e),K0(t,e,r)}function $0({selecting:t},e,n,i){let r=t.get(e);r||t.set(e,r=new Map);let s=r.get(n);s||r.set(n,s={held:0,naming:new Set}),s.held++,i&&s.naming.add(i)}function K0({selecting:t},e,n,i){let r=t.get(e),s=r?.get(n);!r||!s||(i&&s.naming.delete(i),!--s.held&&(r.delete(n),r.size||t.delete(e)))}function Tu(t,e,n){if(t==null?t=tm(e,t):e==null&&(e=tm(t,e)),hh(t)&&hh(e)){for(let s in t)(!Object.hasOwn(e,s)||!Object.is(t[s],e[s]))&&n(s);for(let s in e)Object.hasOwn(t,s)||n(s);return}if(!Array.isArray(t)||!Array.isArray(e)){n(t),n(e);return}let i=0,r=0;for(;i<t.length&&t[i]===e[i];)i++;for(;r<t.length-i&&r<e.length-i&&t[t.length-1-r]===e[e.length-1-r];)r++;for(let s=i;s<t.length-r;s++)n(t[s]);for(let s=i;s<e.length-r;s++)n(e[s])}var hh=t=>!!t&&Object.getPrototypeOf(t)===Object.prototype,FS=[],kS={},tm=(t,e)=>Array.isArray(t)?FS:hh(t)?kS:e,fP=Object.freeze({}),OS=Object.freeze({}),BS=Object.freeze({}),Os=Symbol(),Ki=t=>t.owner,yn=t=>Ki(t).slots[t.slot],zS=class{slot;key;mapKey;id;store;props;el=void 0;owner;leases=0;constructor(t,e,n,i,r,s,a){this.slot=t,this.key=e,this.mapKey=n,this.id=i,this.store=r,this.props=s,this.owner=a}get api(){return this.owner.api}},VS=class{id;key;props;[Os];constructor(t,e){this.id=t.id,this.key=t.key,this.props=e,this[Os]=t}get api(){return ad(this[Os])}},GS=class{el;id;key;props;store;#e;constructor(t,e){this.el=t.el,this.id=t.id,this.key=t.key,this.props=e,this.store=t.store,this.#e=t}get api(){return ad(this.#e)}};function Rn(t,e){let n=t;if(n.owner.sleeping)return new VS(n,e);let i=n.view;if(i&&i.props===e&&i.api===t.api)return i;let r={id:t.id,key:t.key,props:e,api:t.api};return e===t.props&&(n.view=r),r}var nm=(t,e=t.props)=>Ki(t).sleeping?new GS(t,e):{el:t.el,id:t.id,key:t.key,props:e,store:t.store,api:t.api};function Z0(t){t.dropped&&!t.owner.parts.has(t.mapKey)&&(rd(t),t.dropped=!1),t.leases++;let e=!0;return()=>{if(!e||(e=!1,--t.leases))return;let{owner:n}=t;n.released?n.released.push(t):(n.released=[t],queueMicrotask(()=>J0(n)))}}function HS(t){let{owner:e}=t;e.released?e.released.push(t):(e.released=[t],queueMicrotask(()=>J0(e)))}function J0(t){let e=t.released;if(e){t.released=void 0;for(let n=0;n<e.length;n++){let i=e[n];if(!i.leases&&t.parts.get(i.mapKey)===i){t.parts.delete(i.mapKey);let r=t.keyed.get(i.slot);r===i?t.keyed.delete(i.slot):r instanceof Map&&r.get(i.key)===i&&r.delete(i.key),i.dropped=!0}}}}function Ur(t){let{parts:e}=t;if(t.unordered){t.unordered=!1;let n=0,i=!0;for(let r of e.values()){if(r.rank<n){i=!1;break}n=r.rank}if(!i){let r=[...e.values()].sort((s,a)=>s.rank-a.rank);e.clear();for(let s of r)e.set(s.mapKey,s)}}return e}function rd(t){let{owner:e}=t,{parts:n,keyed:i}=e;t.rank=++e.rank,n.set(t.mapKey,t);let r=i.get(t.slot);if(!r)i.set(t.slot,t);else if(r instanceof Map)r.set(t.key,t);else if(r.key===t.key)i.set(t.slot,t);else{let s=new Map;s.set(r.key,r),s.set(t.key,t),i.set(t.slot,s)}}function Xi(t,e=t.props,n=t.store.get()){let i=Ki(t),r=i.slots[t.slot],s=r.role,a=r.attrs||typeof s=="function"||Ye&&r.live?Rn(t,e):void 0,o=r.attrs?.(n,a),l=typeof s=="function"?s(n,a):s;if(Ye&&(t.slot,i.label,t.id,r.live?.read(n,a)),o){let h=Bs.get(r);if(h===void 0)Bs.set(r,ph(o));else{let p=h|ph(o);p!==h&&Bs.set(r,p)}}let c=e.id;t.made=c===void 0||o?.id!==c?o?.id??null:void 0;let u=i.slotNames[t.slot]??(i.slotNames[t.slot]=t.slot==="root"?i.name:`${i.name}-${t.slot}`),d=s===void 0?{"data-slot":u,...o}:{"data-slot":u,role:l,...o};return s!==void 0&&(d.role=l),t.el?.localName&&Gs(d.type)&&!X0(t.el.localName)&&(d.type=void 0),s1(t,d)}var Ir=new Set(["for","aria-label","aria-labelledby","aria-description","aria-roledescription","aria-valuetext","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function WS(t,e,n){let i;for(let r in t)t[r]!==void 0&&Ir.has(r)&&e(r)&&((i??={...t})[r]=void 0);return Fr(t["aria-labelledby"])&&e("aria-label")&&(!n||jS(n("aria-label")))&&((i??={...t})["aria-labelledby"]=void 0),i??t}var jS=t=>typeof t!="string"||t.trim()!=="",Fr=t=>typeof t=="string"&&t.split(/\s+/).every(e=>e.startsWith("ui-sdk-"));function im(t,e=t.props,n=t.store.get()){let i=yn(t).present;return i?i(n,Rn(t,e)):!0}function XS(t){return yn(t).present!==void 0}function qS(t,e=t.props){let n=yn(t).live;return n?s1(t,n.read(t.store.get(),Rn(t,e))):OS}var rm=(t,e=t.props)=>yn(t).selects?.selection(t,e)??"",YS={};function sd(t,e,n=t.props){let i=yn(t).selects,r=Z0(t),s=i?i.subscribe(t,e,n):q0(t.store,YS,e);return()=>{r(),s()}}function $S(t){let e=t,n=yn(t);if(e.handlersFor===n&&e.handlers)return e.handlers;let{on:i,press:r}=n,s=dh(n);if(!i&&typeof r!="function"&&!s)return e.handlersFor=n,e.handlers=BS;let a={};for(let o in i){let l=i[o];a[o]=c=>{c.defaultPrevented||o1(c)||l(c,nm(t))}}return typeof r=="function"&&(a.click??=o=>{o.defaultPrevented||(e.owner.sleeping?.wake(),r(nm(t),o))}),s&&KS(e,a),e.handlersFor=n,e.handlers=a}var dh=t=>t.role==="button"||!!t.roles?.includes("button")||t.role===void 0&&typeof t.press=="function";function KS(t,e){let{keydown:n,keyup:i}=e,r=()=>{let o=yn(t).role;return typeof o=="function"?o(t.store.get(),Rn(t,t.props)):o??t.el?.getAttribute("role")},s=o=>o.target===t.el&&!o1(o)&&r()==="button",a=!1;e.keydown=o=>{n?.(o);let l=o.defaultPrevented||!s(o);o.key===" "&&(a=!l),l||hS(o,t.el)},e.keyup=o=>{i?.(o),!(o.key!==" "||!a)&&(a=!1,!o.defaultPrevented&&s(o)&&dS(o,t.el))}}function ZS(t,e){let n=t[Os];if(!n)return;let i;for(let r of Ur(n.owner).values())if(r.slot===e){if(r.el?.isConnected)return r.key;i??=r.key}return i}var Q0=t=>Ur(Ki(t)).values();function JS(t,e,n){for(let i of Ur(Ki(t)).values())if(i.slot===e&&i.key!==n&&i.el?.isConnected)return i.key}function e1(t,e){let n=t[Os];if(!n)return;let i;for(let r of Ur(n.owner).values())if(r.slot===e){if(r.el?.isConnected)return r.props;i??=r.props}return i??{}}function QS(t){t.propsListeners?.forEach(e=>e())}function ad(t){return Ki(t).sleeping?.wake(),t.api}function od(t,e){let n=t.propsListeners??=new Set;return n.add(e),()=>{n.delete(e)}}var t1=1,n1=2,i1=4,ph=t=>("hidden"in t?t1:0)|("id"in t?n1:0)|(Gs(t.type)?i1:0);function ew(t,e,n){if(X0(e.localName)){if(n.by==="framework"&&!e.hasAttribute("type")){let i=Xi(t).type;i&&e.setAttribute("type",String(i))}}else{let i=e.type;(i===void 0||Gs(i))&&e.removeAttribute("type")}}var Bs=new WeakMap,sm=new WeakMap;function tw(t){let e=sm.get(t);return e||(e=new Set(t),sm.set(t,e)),e}function nw(t){let e=yn(t),n=Bs.get(e);if(n===void 0){let i=e.attrs?.(t.store.get(),Rn(t,t.props));n=i?ph(i):0,Bs.set(e,n)}return n}function iw(t,e,n={by:"core"}){let i=t,{owner:r}=i,s=t.el?i:r.parts.get(i.mapKey);s?!t.el&&s===i&&i.rank!==r.rank&&(i.rank=++r.rank,r.unordered=!0):rd(i);let a=yn(t);if(Ye){rw(t,t.el,e);let{focus:h}=a;typeof h=="function"&&h(t.store.get(),Rn(t,t.props)),t.slot,r.label,t.id}let o={};t.el=e,i.binding=o;let l=[Z0(i)],c=nw(t);if(c&i1&&e.localName&&ew(t,e,n),c&t1&&Vg(e.ownerDocument),(n.by==="core"||n.attaches!=="all")&&(a.on||typeof a.press=="function"||dh(a))){let h=n.by==="framework"&&n.attaches!=="all"?tw(n.attaches):void 0,p=n.by==="core";if(h){for(let m in a.on)if(!h.has(m)){p=!0;break}!p&&(typeof a.press=="function"&&!h.has("click")||dh(a)&&!(h.has("keydown")&&h.has("keyup")))&&(p=!0)}if(p){let m=$S(t);for(let y in m)(!h||!h.has(y))&&l.push(He(e,y,m[y]))}}a.live&&l.push(a.live.attach(t,e)),n.by==="framework"&&a.direct&&l.push(a.direct.attach(t,e));let u=a.asleep?.(e,t);u&&l.push(u);let{sleeping:d}=r;if(d&&a.bind){let h=()=>{let p=a.bind?.(e,t);p&&l.push(p)};d.binds.add(h),l.push(()=>d.binds.delete(h))}else if(a.bind){let h=a.bind(e,t);h&&l.push(h)}return c&n1&&typeof MutationObserver<"u"&&l.push(ow(i,e)),()=>{for(let h=0;h<l.length;h++)l[h]();i.binding===o&&(t.el=i.binding=void 0,i.own!==void 0&&Vo(i))}}function rw(t,e,n){!t.key||!e||e===n||queueMicrotask(()=>{if(t.el!==n||!e.isConnected||!n.isConnected)return;let{parts:i,label:r}=Ki(t);for(let s of i.values())if(s.el===e)return;`${t.slot}${t.key}`,t.id})}var sw=(t,e)=>yn(t).connect?.(e)??(()=>{}),fh=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],r1=t=>yn(t).attrs?.(t.store.get(),Rn(t,{...t.props,id:void 0})).id;function s1(t,e){let{owner:n}=t;if(!n.named?.size||!fh.some(s=>e[s]))return e;let i=aw(n,t.store);if(!i.size)return e;let r={...e};for(let s of fh){let a=r[s];a&&(r[s]=a.split(" ").map(o=>i.get(o)??o).join(" "))}return r}function aw(t,e){let n=Y0(e);if(t.aliases?.version===n)return t.aliases.map;let i=new Map;for(let r of t.named){let s=r1(r);s!==void 0&&s!==r.own&&i.set(s,r.own)}return t.aliases={version:n,map:i},i}function ow(t,e){let n=a1(e);(t.own!==void 0||n&&n!==t.made)&&Vo(t);let i=ki.get(e);i?i instanceof Set?i.add(t):i!==t&&ki.set(e,new Set([i,t])):(ki.set(e,t),cw().observe(e,lw)),am++;let r=!0;return()=>{if(!r)return;r=!1;let s=ki.get(e);s===t?ki.delete(e):s instanceof Set&&(s.delete(t),s.size||ki.delete(e)),!--am&&Dr&&(Dr.disconnect(),Dr=void 0)}}var lw={attributeFilter:["id"]},ki=new WeakMap,Dr,am=0;function cw(){return Dr||(Dr=new MutationObserver(t=>{for(let{target:e}of t){let n=ki.get(e);if(n instanceof Set)for(let i of n)Vo(i);else n&&Vo(n)}})),Dr}function Vo(t){let{owner:e}=t;e.unread||(e.unread=new Set,pl(()=>uw(e,t.store))),e.unread.add(t)}function uw(t,e){let n=t.unread;t.unread=void 0;let i=t.renamed===!0;t.renamed=void 0;for(let r of n)i=hw(r,r.el&&a1(r.el))||i;i&&PS(e)}function a1(t){let e=t.id;return e&&typeof e=="object"?t.getAttribute("id"):e}function hw(t,e){let n=r1(t),i=e&&e!==n?e:void 0;if(i===t.own)return!1;let{owner:r}=t;return t.own=i,r.named??=new Set,i===void 0?r.named.delete(t):r.named.add(t),r.aliases=void 0,n!==void 0}function o1(t){return(t.type==="keydown"||t.type==="keyup")&&(typeof t.key!="string"||zr(t))}var Hs={},Rs=new Set,dw=new WeakMap;function pw(t,e,n,i){dl(()=>{let r,s,a;if(Hs.add)r=Hs.add(t,e,n,i);else if(typeof document<"u"&&(Rs.add(s=new WeakRef(t)),a={parts:e,definition:n,options:i},dw.set(t,a),Rs.size%1e3===0))for(let o of Rs)o.deref()||Rs.delete(o);return()=>{(r??a?.unwatch)?.(),r=void 0,a&&(a.unwatch=void 0),s&&(Rs.delete(s),s=void 0)}})}function ld(t){let e=t.slots(l=>l),n=Object.values(e).some(l=>Object.values(l.props??{}).some(c=>(typeof c=="object"?c.kind:c)==="key")),i=t.name,r=t.label??i,s={};for(let l in e)s[l]=l==="root"?i:`${i}-${l}`;let a=l=>{let c=l,u=l.id,d=t.state(c),h=t.sync?.(c),p=h?{...d,...h}:d,m=t.live??mw,y=AS(p,m),f,g,v=Ye?{component:r,id:u}:void 0,x=Ye?(t.controlled??["open","value","checked"]).filter(H=>H in y.get()):om,_=Ye&&(t.formField||t.options&&"form"in t.options)?x.filter(H=>H==="value"||H==="checked"):om,S=Ye?nS(e,v):e,M;function C(H){M?.has(H)||(M||(M=new Set,P.slots=Object.create(S)),M.add(H),Object.assign(P.slots,H.slots),(H.extend||Object.values(H.slots).some(te=>!te.asleep))&&(Y(),H.extend?.(q)))}let P={name:i,label:r,slots:S,slotNames:s,parts:new Map,keyed:new Map,rank:0},{parts:R}=P;function L(H={}){return H.id??(H.value==null?"":String(H.value))}let X;function V(H,te={},de=!1){let Q=L(te),w=P.keyed.get(H),T=w instanceof Map?w.get(Q):w?.key===Q?w:void 0;if(T){if(de)return T}else{let z=`${H}:${Q}`;T=P.sleeping?new zS(H,Q,z,u,y,te,P):{slot:H,key:Q,mapKey:z,id:u,api:q,store:y,props:te,el:void 0,owner:P,leases:0},rd(T),de&&HS(T)}return T.props=te,QS(T),T}function ie(H,te){if(te===void 0){for(let Q of Ur(P).values())if(Q.slot===H&&Q.el?.isConnected)return Q.el;return}let de=R.get(`${H}:${te}`)?.el;return de?.isConnected?de:void 0}let B={id:u,label:r,store:y,options:()=>c,onOptions:H=>{(g??=[]).push(H)},onDestroy:H=>{(f??=[]).push(H)},parts:()=>Ur(P).values(),element:ie,props:(H,te="")=>{let de=X?.[H];return de&&L(de)===te?de:R.get(`${H}:${te}`)?.props}},q;function ne(){if(q=t.api(B),n){let H=q.internal??={};H.keyOf??=te=>nd(te)}if(P.api=q,MS(B,q),Ye)for(let H of t.agent?.actions??[])typeof q[H]!="function"&&`${H}`}let he=!1;function Y(){let{sleeping:H}=P;if(!(!H||he)){he=!0,yS(Z,ne),P.sleeping=void 0;for(let te of[...H.binds])te()}}t.asleep?.(c)?P.sleeping={wake:Y,binds:new Set}:ne();let ee=!1,ce=!1,ae=!1,re=(H,te)=>wS(y,H,t.sync?.(H),te),Z={types:void 0,name:i,id:u,get:y.get,subscribe:y.subscribe,get api(){return Y(),q},part:V,use:C,preview(H,te=!1){let de=re({...H,id:u},y.get()),Q=y.get();for(let w in de)if(!(te&&m.includes(w))&&!gn(Q[w],de[w]))return{...Q,...de}},get derives(){return TS(y)},view(H,te,de){let Q=X;X=de;try{return y.view(H,te)}finally{X=Q}},setOptions(H){let te=$a(y),de=H.id===u?H:{...H,id:u},Q=Ye&&ce?re(de,te):void 0;c=de,P.sleeping&&!t.asleep(c)&&Y();let w=re(c,te);Ye&&Q&&fw(Q,w,te).length&&{...v};let T;ee=!0,mh++;try{if(g)for(let F of g)T=F(c,w)??T;let z=$a(y)===te?w:re(c,$a(y));z&&hl(T,()=>y.set(z,!0))}finally{ee=!1,mh--}},startState:H=>t.state({...H,id:u}),follow(H){ce=!0;let te,de,Q=(w=$a(y),T)=>{if(T)return re({...T,id:u},w);if(ae)return de;let z=H();if(te?.options!==z||te.state!==w){let F=re({...z,id:u},w);de=te?.options===z?yw(w,de,F):F,te={options:z,state:w}}return de};return y.follow(Q),Ye&&y.subscribe((w,T,z)=>{ee&&!T&&!rS()&&{...v,keys:[...z]}}),Q},destroy(){ae||(ae=!0,xS(Z),f&&gS(()=>{for(let H=0;H<f.length;H++)f[H]()}),Ye&&{...v})}};return RS(Z,y),pw(Z,R,t,B.options),Ye&&{...v},Z},o=l=>vS(()=>a(l));return Object.defineProperty(o,"name",{value:i}),Object.assign(o,{options:t.options,slots:e})}function fw(t,e,n){let i=t,r=e??{},s=n;return[...new Set([...Object.keys(i),...Object.keys(r)])].filter(a=>!gn(a in i?i[a]:s[a],a in r?r[a]:s[a]))}var mw=[],om=[],lm=new WeakMap;function gw(t){let e=lm.get(t);if(!e){let{options:n,slots:i={}}=t;e={options:{debug:"boolean",...n},slots:Object.fromEntries(Object.entries(i).map(([r,s])=>[r,s.props??{}]))},lm.set(t,e)}return e}var mh=0,vw=()=>mh>0,Eu=t=>Y0(t);function yw(t,e,n){if(!e||!n)return n;let i=n;for(let r in n)t[r]!==n[r]&&t[r]===e[r]&&ES(t[r],n[r])&&(i===n&&(i={...n}),i[r]=t[r]);return i}var xw=t=>`${t[0].toUpperCase()}${t.slice(1)}`,l1=(t,e)=>`on${xw(t)}${e}`;function c1(t,e,n,i,r){Ye&&t.options().debug&&console.debug(`[ui-sdk] ${t.label}#${t.id} ${e}: ${String(n)} (${i}, ${r})`)}function bw(t,e){let{store:n,options:i}=t,r=new Map,s=new Map,a=new Map;return t.onOptions((o,l)=>{if(!l)return;let c;for(let[u,d]of r)u in l&&(gn(l[u],d.value)&&(c=d.source),r.delete(u));return c}),Ye&&t.onDestroy(()=>{}),(o,l,c)=>{if(a.has(o)&&gn(a.get(o),l))return!1;let u=(s.get(o)??0)+1;s.set(o,u);let d=n.get()[o];if(gn(d,l))return!1;let{reason:h,event:p}=c,m=I0(c,c.source??e(h,p));Ye&&(t.label,t.id),c1(t,o,l,h,m.source);let y=i(),f=y[o]!==void 0,g=a.has(o),v=a.get(o);a.set(o,l);try{hl(m.source,()=>{let x=l1(o,"Change"),_=y[x];if(typeof _=="function"){let M=Ye&&!!p?.defaultPrevented;_(l,m),Ye&&(t.label,t.id)}let S=s.get(o)!==u;!m.canceled&&!f&&!S&&n.set({[o]:l})})}finally{g?a.set(o,v):a.delete(o)}return Ye&&(t.label,t.id,m.source,m.canceled),m.canceled?(Hs.cancel?.(t.id,o,m.source),!1):(Hs.change?.(t.id,o,l,m,d),f&&(r.set(o,{value:l,source:m.source}),Ye&&(t.label,t.id,m.source)),!0)}}function Go(t,e,n,i){let r=i.source??L0(i.reason);Ye&&(t.label,t.id,i.reason),c1(t,e,n,i.reason,r)}var cd="pointer",cm=new WeakSet,um=!1,hm=!1,dm=!1,ud=!1,Ws="mouse",gh=!1,_w=()=>gh=!1,u1=new WeakMap,Ho=null,Mw=()=>Ho=null;function h1(t){t.key!=="Enter"&&t.key!==" "||(Ho=t.target,setTimeout(Mw))}function Sw(t){h1(t),ud=!1;let e=t.metaKey||t.ctrlKey||t.altKey||/^(Meta|Control|Alt|Shift)$/.test(t.key);(t.key==="Tab"||!e)&&(cd="keyboard")}function pm(t){if(cd="pointer",ud=!1,!("pointerType"in t)){gh||(Ws="touch");return}gh=!0,setTimeout(_w);let e=t.pointerType;Ws=d1(t)?"virtual":e==="touch"||e==="pen"?e:"mouse"}function ww(t){let e=t.relatedTarget;e&&u1.set(t.composedPath()[0],new WeakRef(e))}function Tw(t,e){let n=new Set,i=t;for(;i&&e(i)&&!n.has(i);)n.add(i),i=u1.get(i)?.deref();return i&&!e(i)?i:void 0}function js(t=typeof document>"u"?void 0:document){if(!t||cm.has(t))return;cm.add(t),t.addEventListener("keydown",Sw,!0),t.addEventListener("keyup",h1,!0),t.addEventListener("pointerdown",pm,!0),t.addEventListener("focusin",ww,!0),t.addEventListener("touchstart",pm,{capture:!0,passive:!0});let e=t.defaultView;e?.addEventListener("blur",n=>{n.target===e&&(ud=!0)})}function hd(t){if(t){js(t.ownerDocument);return}um||(um=!0,queueMicrotask(()=>js()))}function d1(t){return t.type==="pointermove"?!1:t.width===0&&t.height===0&&t.pressure===0?!0:t.pointerType==="mouse"&&typeof navigator<"u"&&navigator.maxTouchPoints>0&&t.width===1&&t.height===1&&t.pressure===0&&t.detail===0}function Ew(t){return t.detail>0?Ws:Ho&&Ho.contains(t.target)?"keyboard":"virtual"}function Aw(t){let{pointerType:e}=t;return t.type==="contextmenu"&&t.button!==2&&!t.ctrlKey&&e!=="touch"&&e!=="pen"}var fm=()=>cd==="keyboard"?"keyboard":Ws;function fl(t){if(js(),!t)return fm();if(!ul(t))return"programmatic";if(t.type.startsWith("key")||Aw(t))return"keyboard";if(t.type.startsWith("touch"))return"touch";if(t.type==="click")return Ew(t);let e=t.pointerType;return e==="mouse"||e==="touch"||e==="pen"?d1(t)?"virtual":e:"button"in t?Ws:fm()}function Cw(t){js(t.ownerDocument),hm=!0;try{t.focus({preventScroll:!0})}finally{hm=!1}}function Au(t){js(t.ownerDocument),dm=!0;try{t.focus({preventScroll:!0})}finally{dm=!1}}var Rw=t=>/^(pointer|touch|hover|mouse|pen)$/.test(t)?"pointer":"keyboard";function Pw(t,e,n){let i=e,r,s=u=>{i=u,t.getAttribute("data-modality")!==u&&t.setAttribute("data-modality",u)};s(e);let a=u=>{let{metaKey:d,ctrlKey:h,key:p}=u;if(d||h||/^(Meta|Control|Alt|Shift)$/.test(p))return;let m=u.composedPath();(m.includes(t)||n?.().some(y=>y&&m.includes(y)))&&s("keyboard")},o=u=>{fl(u)!=="virtual"&&s("pointer")},l=u=>{let d={x:u.clientX,y:u.clientY},h=r&&Math.hypot(d.x-r.x,d.y-r.y)>2;r=d,h&&i!=="pointer"&&s("pointer")},c=n?new Set([t.getRootNode(),t.ownerDocument]):[t];return c.forEach(u=>u.addEventListener("keydown",a,!0)),t.addEventListener("pointerdown",o,!0),t.addEventListener("pointermove",l,!0),()=>{c.forEach(u=>u.removeEventListener("keydown",a,!0)),t.removeEventListener("pointerdown",o,!0),t.removeEventListener("pointermove",l,!0),t.removeAttribute("data-modality")}}var ta=(t,e)=>L0(t,e&&(()=>fl(e)));function p1(){return hd(),ta}function f1(t,e=p1()){return bw(t,e)}function Lw(t){let{store:e,options:n}=t,i=p1(),r=(s,a,o)=>{gn(e.get()[s],a)||(e.set({[s]:a}),Go(t,s,a,{reason:"action",source:o}))};return k0(t,()=>e.get().pending),{internal:{press(s,a=o=>n().action?.(s,o)){let o=e.get();if(Lt(o)||o.pending)return s?.preventDefault();let l=i("action",s);r("error",void 0,l),F0(a,l,{pending:c=>r("pending",c,l),done:()=>{},failed:c=>r("error",c,l)})}}}}var Iw=Lw,Dw=ld({name:"button",options:{disabled:"boolean",focusableWhenDisabled:"boolean",type:"string",pendingAnnouncement:"string",action:"action"},state:t=>({disabled:!!t.disabled,formDisabled:!1,focusableWhenDisabled:!!t.focusableWhenDisabled,type:t.type??"button",element:"unknown",pending:!1,error:void 0}),sync:t=>({disabled:!!t.disabled,focusableWhenDisabled:!!t.focusableWhenDisabled,type:t.type??"button"}),api:t=>Iw(t),slots:t=>({root:t({...pS(e=>e.element),focus:"tab-stop",state:e=>({disabled:Lt(e),pending:e.pending,error:e.error}),attrs:e=>({...fS(e.element,{type:e.type,disabled:Lt(e),focusable:e.focusableWhenDisabled}),...e.pending&&!Lt(e)&&{"aria-disabled":"true"},"aria-busy":e.pending?"true":void 0,"data-disabled":Lt(e)?"":void 0,"data-pending":e.pending?"":void 0}),press:({api:e},n)=>e.internal.press(n),bind(e,{store:n}){return n.set({element:V0(e)}),ZM(e,n)}})})}),Nw=Dw;function di(t,e){let n=[...t.parts()].filter(i=>i.slot===e&&!!i.el?.isConnected);return Oo(n).map(({el:i,key:r,props:s})=>({el:i,key:r,props:s}))}Wt();function vh(){return vt&&typeof HTMLElement.prototype.showPopover=="function"}var Wo=new Set;function Uw(t){let e=new WeakRef(t);return Wo.add(e),()=>{Wo.delete(e)}}function m1(t){if(t){for(let e of Wo){let n=e.deref();n?n(t):Wo.delete(e)}return t}return vt&&!vh()?document.body:null}var g1=new WeakMap;function Fw(t,e){g1.set(t,e)}function mm(t,e){let n=e;for(;n&&!t.contains(n);){let i=g1.get(n)?.();n=i?.isConnected?i:n.parentNode??n.host}return!!n}function ft(t=document){let e=t.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function ml(t){let e=[t],n=t;for(;n;){let i=n.assignedSlot??n.parentNode??n.host;i&&i!==n.parentNode&&e.push(i),n=i}return e}function Et(t,e){return ml(e).some(n=>t.contains(n))}function dd(t,e){for(let n of ml(t)){let i=n.closest?.(e);if(i)return i}return null}var yh,kw;function fi(){return yh?yh==="apple":kw??=vt&&/Mac|iPhone|iPad|iPod/.test(navigator.platform||navigator.userAgent)}function Ow(){return yh==="apple"}var gm={alt:"Alt",option:"Alt",opt:"Alt",shift:"Shift",ctrl:"Control",control:"Control",cmd:"Meta",command:"Meta",meta:"Meta",backspace:"Backspace",delete:"Delete",del:"Delete",enter:"Enter",return:"Enter",escape:"Escape",esc:"Escape",tab:"Tab",space:"Space",up:"ArrowUp",down:"ArrowDown",left:"ArrowLeft",right:"ArrowRight",arrowup:"ArrowUp",arrowdown:"ArrowDown",arrowleft:"ArrowLeft",arrowright:"ArrowRight",home:"Home",end:"End",pageup:"PageUp",pagedown:"PageDown"};function gl(t,e){return t.split("+").map(n=>{let i=n.toLowerCase();return i==="mod"?e?"Meta":"Control":gm[i]?gm[i]:n.length>1?n[0].toUpperCase()+n.slice(1):n.toUpperCase()}).join("+")}function pd(t,e=fi()){return fd(t).map(n=>gl(n,e)).join(" ")}var Bw={Meta:"\u2318",Control:"\u2303",Alt:"\u2325",Shift:"\u21E7",Backspace:"\u232B",Delete:"\u2326",Enter:"\u21A9",Escape:"\u238B",Tab:"\u21E5",Space:"\u2423",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",PageUp:"\u21DE",PageDown:"\u21DF",Home:"\u2196",End:"\u2198"},vm=["Control","Alt","Shift","Meta"],ym=t=>{let e=vm.indexOf(t);return e===-1?vm.length:e},zw={Control:"Ctrl",Delete:"Del",Escape:"Esc",ArrowUp:"Up",ArrowDown:"Down",ArrowLeft:"Left",ArrowRight:"Right"};function v1(t,e=fi()){let n=gl(fd(t)[0]??"",e);if(!n)return"";let i=n.split("+");return`\u2066${e?i.sort((r,s)=>ym(r)-ym(s)).map(r=>Bw[r]??r).join(""):i.map(r=>zw[r]??r).join("+")}\u2069`}function Vw(t,e){let n=t.key.length===1?t.key.toLowerCase():t.key;return e==="Space"?n===" ":/^[A-Z0-9]$/.test(e)?n===e.toLowerCase()?!0:/^[a-z0-9]$/.test(n)?!1:t.code===(/\d/.test(e)?`Digit${e}`:`Key${e}`):n.toLowerCase()===e.toLowerCase()}var Gw={",":["Comma","<"],".":["Period",">"],"/":["Slash","?"],";":["Semicolon",":"],"'":["Quote",'"'],"[":["BracketLeft","{"],"]":["BracketRight","}"],"-":["Minus","_"],"=":["Equal","+"],"`":["Backquote","~"],"\\":["Backslash","|"]};function Hw(t,e){let n=Gw[e];return!n||t.code!==n[0]?!1:t.key===n[1]||!/^[!-~]$/.test(t.key)}var Ww=[new Map,new Map],xm=new Map;function fd(t){return t.split(/\s+/).filter(Boolean)}function jw(t,e,n){let i=Ww[+n],r=i.get(e);r||i.set(e,r=gl(e,n).split("+"));let s=r.at(-1),a=r.includes("Shift"),o=r.includes("Alt"),l=!a&&s.length===1&&!/\d/.test(s)&&s.toLowerCase()===s.toUpperCase(),c=Vw(t,s);return(c||(a||o)&&Hw(t,s))&&t.metaKey===r.includes("Meta")&&t.ctrlKey===r.includes("Control")&&t.altKey===o&&(c&&l||t.shiftKey===a)}function Xw(t,e,n=fi()){if(typeof t.key!="string")return;let i=xm.get(e);return i||xm.set(e,i=fd(e)),i.find(r=>jw(t,r,n))}function bm(t){return/(^|\+)(Meta|Control|Alt)(\+|$)/.test(gl(t,!0))}function Cu(t,e,n,i){if(e==="first")return 0;if(e==="last")return n-1;let r=t+e;return i?(r%n+n)%n:Math.max(0,Math.min(n-1,r))}function qw(t,e,n,i,r=0,s=0){return n-r<t?Math.max(0,n-r):n+i+s>t+e?Math.max(0,n+i+s-e):t}Wt();function Yw(t,e){if(!vt)return()=>{};let n=t?.ownerDocument??document,i=!0,r=!1,s=setTimeout(()=>{r=!0}),a=()=>{i=!1,clearTimeout(s),n.removeEventListener("focusin",l,!0),n.removeEventListener("focusout",u,!0),n.removeEventListener("pointerdown",c,!0),n.removeEventListener("keydown",c,!0)},o=(d,h)=>{i&&(a(),e(d,h))},l=d=>o(d.target,d),c=d=>o(null,d),u=d=>{r&&t&&d.target===t&&!d.relatedTarget&&queueMicrotask(()=>{t.isConnected&&n.activeElement!==t&&o(null)})};return n.addEventListener("focusin",l,!0),n.addEventListener("focusout",u,!0),n.addEventListener("pointerdown",c,!0),n.addEventListener("keydown",c,!0),a}function y1(t){try{return Intl.getCanonicalLocales(t?t.split(/[.@]/)[0].replaceAll("_","-"):[])[0]}catch{}}function x1(){if(!(typeof navigator>"u"))return y1(navigator.languages?.[0]??navigator.language)}function $w(t){if(typeof document>"u")return;let e=(t??document.documentElement).closest("[lang]")?.getAttribute("lang");return y1(e)??x1()}function Kw(t,e){let n=()=>e($w(t)??null);t.isConnected?n():queueMicrotask(n)}var _m=t=>t.locale??t.pageLocale??"en-US",Zw="abcdefghijklmnopqrstuvwxyz",Jw=/\p{Diacritic}/gu,Qw=/\p{Script=Latin}/u,eT=/^[\u0000-\u007f]*$/,tT=/^(tr|az|lt)\b/i;function nT(t){let e=new Intl.Collator(t,{sensitivity:"base",usage:"search"}),n=tT.test(t??"")?o=>o.toLocaleLowerCase(t):o=>o.toLowerCase(),i=new Map,r=new Map;function s(o){let l=i.get(o);if(l!==void 0)return l;let c=n(o);if(o<"\x80")return i.set(o,c),c;let u=n(o.normalize("NFD").replace(Jw,""));return u.length===o.length&&u!==c&&e.compare(o,u)===0?l=u:Qw.test(o)&&(l=[...Zw].find(d=>e.compare(o,d)===0)),l??=c.length===o.length?c:o,i.set(o,l),l}function a(o){let l=r.get(o);if(l!==void 0)return l;if(eT.test(o))l=n(o);else{l="";for(let c of o)l+=s(c)}return r.size>5e4&&r.clear(),r.set(o,l),l}return{locale:t,fold:a}}var go,Mm=0,Sm=!1;function iT(){return go||(!Sm&&typeof window<"u"&&typeof window.addEventListener=="function"&&(Sm=!0,window.addEventListener("languagechange",()=>{Mm++,go=void 0})),Mm++,go=nT(x1()))}var qi=t=>(go??iT()).fold(t);function b1(t){let e=0;for(;e<t.length&&t.charCodeAt(e)<=32;)e++;return e}var rT=(()=>{let t=new Uint8Array(128);for(let e of" -_/.:,()[]@#")t[e.charCodeAt(0)]=1;return t})(),sT=(t,e)=>e===0||rT[t.charCodeAt(e-1)]===1;function aT(t,e,n){let i=qi(e.trim());if(!i)return[];let r=qi(t),s=r.indexOf(i);if(n==="startsWith"){let a=b1(r);return r.startsWith(i,a)?[{start:a,end:a+i.length}]:[]}if(s!==-1){let a=n==="fuzzy"?oT(r,i,s):s;return[{start:a,end:a+i.length}]}return n==="fuzzy"?lT(r,i):[]}function oT(t,e,n){for(let i=n;i!==-1;i=t.indexOf(e,i+1))if(sT(t,i))return i;return n}function lT(t,e){let n=[],i=0;for(let r of e){if(r===" ")continue;let s=t.indexOf(r,i);if(s===-1)return[];let a=s+r.length,o=n.at(-1);o&&o.end===s?o.end=a:n.push({start:s,end:a}),i=a}return n}function cT(t,e){if(!e.length)return[{text:t,match:!1}];let n=[],i=0;for(let{start:r,end:s}of e)r>i&&n.push({text:t.slice(i,r),match:!1}),n.push({text:t.slice(r,s),match:!0}),i=s;return i<t.length&&n.push({text:t.slice(i),match:!1}),n}function wm(t){let e=qi(t),n=e.length;if(!n)return e;let i=e.charCodeAt(0),r=e.charCodeAt(n-1);return i>32&&i<127&&r>32&&r<127?e:e.trim()}function Tm(t){return t.key.length===1&&!t.ctrlKey&&!t.metaKey&&!t.altKey}function _1(t){let e="";for(let n=t.firstChild;n;n=n.nextSibling)if(n.nodeType===3)e+=n.nodeValue;else if(n.nodeType===1){let i=n;if(i.hasAttribute("hidden")||i.hasAttribute("aria-hidden")&&i.getAttribute("aria-hidden")==="true")continue;e+=i.firstElementChild?_1(i):i.textContent??""}return e}function M1(t){return t.hasAttribute("aria-hidden")&&t.getAttribute("aria-hidden")==="true"?"":t.firstElementChild?_1(t):t.textContent??""}function uT(t){return M1(t).replace(/\s+/g," ").trim()||(t.getAttribute("aria-label")??"")}function Em(t,e){return e.length===1?t+1:Math.max(t,0)}function hT(t=500){let e="",n="",i=!1,r;function s(){e="",n="",i=!1,clearTimeout(r)}function a(l,c,u){let d=l.length;for(let h=0;h<d;h++){let p=((u+h)%d+d)%d;if(wm(l[p]).startsWith(c))return p}return-1}function o(l,c,u){if(l.length!==1||l===" "&&!e)return-1;clearTimeout(r),r=setTimeout(s,t);let d=wm(l)||l;if(i=d===n&&(i||e.length===1),n=d,e+=d,i){let h=a(c,e,Math.max(u,0));return h!==-1?h:a(c,d,Em(u,d))}return a(c,e,Em(u,e))}return Object.assign(o,{reset:s,active:()=>e.length>0})}function kr(t){return typeof t=="string"?{value:t,label:t}:t}var na=t=>typeof t=="object"&&"type"in t&&t.type==="group",Or=t=>typeof t=="object"&&"type"in t&&t.type==="separator";function dT(t,e){let n=[],i=e,r=!1;for(let s of t){if(i<=0){r=!0;break}if(na(s)){let a=s.items.slice(0,i);i-=a.length,r||=a.length<s.items.length,n.push(r?{...s,items:a}:s)}else n.push(s),i-=Or(s)?0:1}if(!r)return t;for(;n.length&&Or(n[n.length-1]);)n.pop();return n}function pT(t,e){let n=[];for(let i=0;i<t.length;i++){let r=t[i];if(!Or(r)){if(na(r)){let s=`group-${i}`;for(let a=0;a<r.items.length;a++)n.push(Am(kr(r.items[a]),e,s));continue}n.push(Am(kr(r),e))}}return n}function Am(t,e,n){return{key:e(t.value),value:t.value,label:t.label,keywords:t.keywords,disabled:!!t.disabled,group:n}}function S1(t,e){for(let n=t.parentElement;n;n=n.parentElement){let i=getComputedStyle(n);if(/(auto|scroll)/.test(i.overflowY)&&n.scrollHeight>n.clientHeight){let r=n.getBoundingClientRect(),s=n.offsetHeight,a=s>0&&r.height>0&&Math.abs(s-r.height)>.5?s/r.height:1,o=(t.getBoundingClientRect().top-r.top)*a-n.clientTop+n.scrollTop,l=parseFloat(i.scrollPaddingTop)||0,c=parseFloat(i.scrollPaddingBottom)||0,u=qw(n.scrollTop,n.clientHeight,o,t.offsetHeight,l,c),d=Math.min(u,n.scrollHeight-n.clientHeight);d!==n.scrollTop&&(n.scrollTop=d);return}if(n===e)return}}function fT(t,e){let n=t.ownerDocument,i=n.activeElement,r=i?.getAttribute("aria-controls")?.split(/\s+/),s=!!e&&!!i&&(e.contains(i)||!!e.id&&!!r?.includes(e.id)),a=n.defaultView;if(!s||!a)return;let{top:o,bottom:l}=t.getBoundingClientRect();(o<0||l>a.innerHeight)&&t.scrollIntoView?.({block:"nearest",inline:"nearest"})}function mT(t,e){let{store:n}=t,i=typeof t.focus=="function"?t.focus:()=>t.focus,r=DM(),s=new Map,a=hT(),o=new Set,l,c,u,d,h=0,p=0,m=(G,se)=>{let J=t.toKey(G.value),ge=!!G.disabled;return{key:J,value:G.value,label:G.label,keywords:G.keywords,get disabled(){return ge||!!r.get(J)?.meta().disabled},group:se}};function y(G){let se=[];for(let J=0;J<G.length;J++){let ge=G[J];if(!Or(ge)){if(na(ge)){let Se=`group-${J}`;for(let Pe=0;Pe<ge.items.length;Pe++)se.push(m(kr(ge.items[Pe]),Se));continue}se.push(m(kr(ge)))}}return se}let f=(G,se)=>{if(se?.data===G)return se;let J=y(G),ge=new Map;for(let Se=0;Se<J.length;Se++)ge.set(J[Se].key,J[Se]);return{data:G,flat:J,byKey:ge}},g,v;function x(G,se){if(g!==G){g=G,v=new Map;for(let J=0;J<G.length;J++){let ge=G[J].key;v.has(ge)||v.set(ge,J)}}return v.get(se)??-1}function _(){let G=t.items();if(G)return l=f(G,l)}function S(){let G=t.emptyItems?.();return G&&(c=f(G,c))}function M(){if(!(!t.items()||!(t.showEmpty?.()??!t.query().trim())))return S()}function C(G){return _()?.byKey.get(G)??S()?.byKey.get(G)}function P(){let G=M()??_();if(!G)return;let se=t.query(),J=t.filter(),ge=t.rank?.()??!1,Se=t.maxVisible?.();if(u?.data!==G.data||u.query!==se||u.filter!==J||u.rank!==ge||u.maxVisible!==Se){let Pe=e.data(G.data,se,J,{rank:ge}),Re=Se===void 0?Pe:dT(Pe,Math.max(0,Se));u={data:G.data,query:se,filter:J,rank:ge,maxVisible:Se,list:Re,flat:Re===G.data?G.flat:y(Re)}}return u}function R(){let G=t.query().trim()||t.maxVisible?.()!==void 0?P():void 0;return G&&(G.keys??=new Set(G.flat.map(({key:se})=>se)))}let L=(G,se=R())=>!se||se.has(G)||!C(G);function X(G,se){let J=r.get(G)?.el;if(!J||J===se||!J.isConnected)return;let ge=se.getAttribute("data-slot")??"";`${G}`,ge.replace(/-item$/,"")}function V(G,se){let J=se.meta(),ge=J.label??uT(se.el);if(J.pinned)return ge;let Se=s.get(G);return Se?.label!==ge&&(s.set(G,{...Se,label:ge,value:J.value}),h++),ge}function ie(G,se){let J=se.meta();return{key:G,value:J.value,label:V(G,se),keywords:J.keywords,get disabled(){return!!se.meta().disabled},group:J.group,pinned:J.pinned}}let B=new Map,q=new Set,ne=new Set,he=(G,se)=>_()?L(G):ee(G,se);function Y(G,se){B.set(G,se),se.index!==void 0?q.add(G):q.size&&q.delete(G);let J=he(G,se);return J?ne.size&&ne.delete(G):ne.add(G),J}function ee(G,se){let J=r.get(G),ge=se.label??(J?V(G,J):s.get(G)?.label||(typeof se.value=="string"?se.value:""));return e.matches({value:se.value,label:ge,keywords:se.keywords},t.query(),t.filter())}function ce(G){if(!o.size)return G;let se=G.length?r.get(G[0].key)?.el:void 0,J=[],ge=[];for(let Se of o){let Pe=r.get(Se);Pe?.el.isConnected&&(se?.isConnected&&ui(Pe.el,se)?J:ge).push(ie(Se,Pe))}return J.length||ge.length?[...J,...G,...ge]:G}function ae(G,se){if(se===-1||!o.size||!P())return se;if(G[se].pinned)return-1;let J=0;for(;G[J].pinned;)J++;return se-J}function re(){let G=r.list(),se=t.query(),J=t.filter();if(d?.order===G&&d.query===se&&d.filter===J&&d.version===h)return d.list;let ge=J!==!1&&J!==void 0&&!!se.trim(),Se=[];for(let Pe=0;Pe<G.length;Pe++){let Re=G[Pe],Fe=ie(Re.key,Re);(!ge||Fe.pinned||e.matches({value:Fe.value,label:Fe.label,keywords:Fe.keywords},se,J))&&Se.push(Fe)}return d={order:G,query:se,filter:J,version:h,list:Se},Se}function Z(){let G=P();return G?ce(G.flat):re()}let H=G=>G.disabled||!!t.blocked?.(G);function te(G){if(G===null)return;let se=C(G);if(se)return se;let J=r.get(G);if(J)return ie(G,J);let ge=s.get(G);if(ge)return{key:G,value:ge.value,label:ge.label,disabled:!1}}let de=0;function Q(G,se,J=!1){if(i()==="real"&&se&&t.active()&&G.focus({preventScroll:!0}),t.keepInView?.()!==!1){if(J&&typeof requestAnimationFrame=="function"){de||=requestAnimationFrame(()=>{de=0;let ge=n.get().highlighted,Se=ge===null?void 0:r.get(ge)?.el;Se?.isConnected&&Q(Se,!1)});return}S1(G,(t.scrollRoot??t.container)?.()),fT(G,t.container?.())}}let w=null,T,z;function F(G,{focus:se=!0,event:J}={}){if(n.set({highlighted:G}),t.onHighlight||t.onLastReached){let Se=Z(),Pe=G===null?-1:x(Se,G);if(t.onHighlight?.(G,ae(Se,Pe),J),t.onLastReached&&Pe!==-1){let Re=Se.length-1;if(t.skipDisabled)for(;Re>0&&Se[Re].disabled;)Re--;Pe===Re&&t.onLastReached()}}if(G===null)return;let ge=r.get(G)?.el;if(ge?.isConnected){w=G;let Se=t.query(),Pe=t.items(),Re=Se!==T||Pe!==z;T=Se,z=Pe,Q(ge,se,Re)}}function b(G,{loop:se=t.loop()&&Math.abs(Number(G))===1}={}){let J=Z(),ge=J.length;if(!ge)return;let Se=n.get().highlighted;if(!t.skipDisabled){let U=Se===null?-1:x(J,Se);return U!==-1||typeof G!="number"?J[Cu(U,G,ge,se)].key:J[G>0?0:ge-1].key}if(G==="first"){for(let U=0;U<ge;U++)if(!J[U].disabled)return J[U].key;return}if(G==="last"){for(let U=ge-1;U>=0;U--)if(!J[U].disabled)return J[U].key;return}let Pe=Se===null?-1:x(J,Se);if(Pe===-1){if(G>0){for(let U=0;U<ge;U++)if(!J[U].disabled)return J[U].key}else for(let U=ge-1;U>=0;U--)if(!J[U].disabled)return J[U].key;return}if(G===1){for(let U=Pe+1;U<ge;U++)if(!J[U].disabled)return J[U].key;if(se){for(let U=0;U<=Pe;U++)if(!J[U].disabled)return J[U].key;return}if(!J[Pe].disabled)return J[Pe].key;for(let U=0;U<Pe;U++)if(!J[U].disabled)return J[Pe].key;return}if(G===-1){for(let U=Pe-1;U>=0;U--)if(!J[U].disabled)return J[U].key;if(se){for(let U=ge-1;U>=Pe;U--)if(!J[U].disabled)return J[U].key;return}if(!J[Pe].disabled)return J[Pe].key;for(let U=Pe+1;U<ge;U++)if(!J[U].disabled)return J[Pe].key;return}let Re=[],Fe=-1,We=0;for(let U=0;U<ge;U++)J[U].disabled||(U===Pe?Fe=Re.length:U<Pe&&We++,Re.push(J[U]));if(Re.length)return Fe!==-1?Re[Cu(Fe,G,Re.length,se)].key:!se&&We===(G>0?Re.length:0)?J[Pe].key:Re[Cu(G>0?We-1:We,G,Re.length,se)].key}function A(G,se){let J=b(G);J!==void 0&&F(J,{event:se})}function k(G,se){let J=Z().filter(Se=>!Se.pinned),ge=a(G,J.map(Se=>H(Se)?"":Se.label),J.findIndex(Se=>Se.key===se));return ge===-1?void 0:J[ge]}function I(G){let se=G.ownerDocument;return!se.activeElement||se.activeElement===se.body}let E,N;function $(G){typeof MutationObserver>"u"||(E||(E=new MutationObserver(D)),N||(N=new WeakSet),N.has(G)||(N.add(G),E.observe(G,{childList:!0})))}function D(){let G=n.get().highlighted,se=G===null?void 0:r.get(G)?.el;se?.isConnected&&I(se)&&Q(se,!0)}let j,K;function oe(){let G=j;if(j=void 0,!!G)for(let se=0;se<G.length;se++){let J=G[se];r.get(J.key)!==J||!J.el.isConnected||(V(J.key,J),n.get().highlighted===J.key&&w!==J.key&&(w=J.key,Q(J.el,!1)),J.el.parentNode&&$(J.el.parentNode))}}function fe(){let G=K;if(K=void 0,!!G)for(let se=0;se<G.length;se++)ve(G[se][0],G[se][1])}let be,Ee=!1;t.onDestroy?.(()=>{Ee=!0,be?.()});function _e(G,se){let J=()=>n.get().highlighted===G&&t.active();i()!=="real"||!J()||se.ownerDocument.activeElement===se||queueMicrotask(()=>{J()&&se.isConnected&&(be?.(),Q(se,!0))})}function Ce(G,se,J){p++,Ye&&X(G,se),T===void 0&&(T=t.query(),z=t.items());let ge={key:G,el:se,meta:J},Se=r.add(ge),Pe=J();if(Pe.index!==void 0&&q.add(G),Pe.pinned)o.add(G);else{let Re=s.get(G);Pe.label!==void 0&&Re?.label!==Pe.label&&h++,s.set(G,{...Re,label:Pe.label??Re?.label??"",value:Pe.value,keywords:Pe.keywords,group:Pe.group})}return j?j.push(ge):(j=[ge],queueMicrotask(oe)),t.onRegister?.(G),_e(G,se),()=>{r.get(G)===ge&&(Se(),p++,o.delete(G),r.size()||(E?.disconnect(),N=void 0),t.onRegister?.(G),K?K.push([G,se]):(K=[[G,se]],queueMicrotask(fe)))}}function ve(G,se){if(Ee||r.get(G)||n.get().highlighted!==G)return;let J=i()==="real"&&t.active()&&I(se);if(C(G)){J&&ye(G,se);return}n.set({highlighted:null}),t.onHighlight?.(null,-1),J&&t.container?.()?.focus({preventScroll:!0})}function ye(G,se){be?.(),be=Yw(se,()=>{be=void 0,n.get().highlighted===G&&(n.set({highlighted:null}),t.onHighlight?.(null,-1))})}return{entries:Z,visibleData:P,dataItems:()=>_()?.flat,find:te,disabled:H,isItemDisabled:G=>!!te(G)?.disabled,highlight:F,move:A,stepKey:b,firstEnabled:()=>Z().find(G=>!G.pinned&&!H(G))?.key,search:k,register:Ce,typing:()=>a.active(),resetTyping:()=>a.reset(),labelOf(G){let se=C(G);if(se)return se.label;let J=r.get(G);return J?V(G,J):s.get(G)?.label},valueOf(G){let se=C(G);return se?se.value:r.get(G)?.meta().value??s.get(G)?.value},matches:Y,listing(G,se,J){let ge=_()?R():void 0,Se=!!ge||!_()&&!!t.query().trim();if(!Se&&(!G||se!==void 0)){if(!q.size&&(!se||!se.length))return gT;let le={};if(q.size){let we=String(Z().length),Ze=se?.length?new Set(se):void 0;for(let ut of q)(B.get(ut)??r.get(ut)?.meta())?.index!==void 0?le[ut]=Ze?.has(ut)?`${we}s`:we:q.delete(ut)}if(se)for(let we=0;we<se.length;we++){let Ze=se[we];typeof le[Ze]!="string"&&(le[Ze]="s")}return le}let Pe={},Re=new Set,Fe,We=Se&&!ge?new Set(re().map(le=>le.key)):void 0,U=(le,we,Ze)=>{if(Re.has(le))return;Re.add(le);let ut=r.get(le),zn=Ze?we:ut?.meta()??we,Tn=(ge?L(le,ge):!We||We.has(le)||!ut?.el.isConnected&&ee(le,zn))?"":"-";zn.index!==void 0&&(Tn+=Fe??=Z().length),G&&(Tn+=G(le,zn.value)),(Tn||ne.size&&ne.delete(le)&&typeof J?.[le]!="string")&&(Pe[le]=Tn)};for(let[le,we]of B)U(le,we,!0);for(let[le,we]of s)U(le,we,!1);let it=_()?.flat;if(it)for(let le=0;le<it.length;le++){let we=it[le];U(we.key,we,!1)}let lt=S()?.flat;if(lt)for(let le=0;le<lt.length;le++){let we=lt[le];U(we.key,we,!1)}return Pe},listingInputs:()=>[t.items()?o.size:p,t.items()?0:h,t.query(),t.filter(),t.items(),t.emptyItems?.(),t.showEmpty?.(),t.rank?.(),t.maxVisible?.()],selectable(G){let se=[];for(let J of Z())J.pinned||J.disabled||G!==void 0&&(r.get(J.key)?.meta().group??J.group)!==G||se.push(J.key);return se},count(){let G=0;for(let se of Z())se.pinned||G++;return G},groupMatches(G){return _()||!t.query().trim()?!0:r.list().some(se=>se.meta().group===G&&ee(se.key,se.meta()))},element:G=>r.get(G)?.el,labelsVersion:()=>h,remember(G,se,J,ge){let Se=s.get(G),Pe=Se?.keywords,Re=Se?.label===se&&(!ge||Pe?.length===ge.length&&ge.every((Fe,We)=>Fe===Pe[We]));if(Se&&Re){Se.value!==J&&s.set(G,{...Se,value:J});return}s.set(G,{...Se,label:se,value:J,...ge&&{keywords:ge}}),h++}}}var gT=Object.freeze({});function jo(t,e,n){let i=qi(t);return n==="startsWith"?i.startsWith(e,b1(i)):i.includes(e)}function md(t,e,n){if(jo(t.label,e,n))return!0;let i=t.keywords;if(i){for(let r=0;r<i.length;r++)if(jo(i[r],e,n))return!0}return!1}function vT(t,e,n){if(n===!1||n===void 0||!e.trim())return 1;if(typeof n=="function"){let r=n(t,e);return typeof r=="number"?Math.max(0,r):r?1:0}let i=qi(e.trim());return!i||md(t,i,n)?1:0}function yT(t,e,n){return vT(t,e,n)>0}function xT(t,e,n,{rank:i=!1}={}){if(n===!1||n===void 0)return t;let r=e.trim();if(!r)return t;if(i)return bT(t,e,r,n);let s=typeof n=="function"?"":qi(r);if(typeof n!="function"&&!s)return t;let a=u=>{if(typeof n=="function"){let d=n(kr(u),e);return typeof d=="number"?d>0:!!d}return typeof u=="string"?jo(u,s,n):md(u,s,n)},o=[],l,c=u=>{l&&o.length&&o.push(l),l=void 0,o.push(u)};for(let u=0;u<t.length;u++){let d=t[u];if(Or(d)){l=d;continue}if(na(d)){let h=[];for(let p=0;p<d.items.length;p++){let m=d.items[p];a(m)&&h.push(m)}h.length&&c({...d,items:h});continue}a(d)&&c(d)}return o}var Cm=(t,e)=>e.score-t.score;function bT(t,e,n,i){let r=typeof i=="function"?"":qi(n),s=h=>{if(typeof i=="function"){let p=i(kr(h),e);return typeof p=="number"?Math.max(0,p):p?1:0}return r?(typeof h=="string"?jo(h,r,i):md(h,r,i))?1:0:1},a=[],o=!0,l=1/0,c,u=(h,p)=>{p>l&&(o=!1),l=p,a.push({entry:h,score:p,separator:a.length?c:void 0}),c=void 0};for(let h=0;h<t.length;h++){let p=t[h];if(Or(p)){c=p;continue}if(na(p)){let y=[],f=!0,g=1/0;for(let x=0;x<p.items.length;x++){let _=p.items[x],S=s(_);S>0&&(S>g&&(f=!1),g=S,y.push({entry:_,score:S}))}if(!y.length)continue;f||y.sort(Cm);let v=[];for(let x=0;x<y.length;x++)v.push(y[x].entry);u({...p,items:v},y[0].score);continue}let m=s(p);m>0&&u(p,m)}if(!o){a.sort(Cm);let h=[];for(let p=0;p<a.length;p++)h.push(a[p].entry);return h}let d=[];for(let h=0;h<a.length;h++){let p=a[h];p.separator&&d.push(p.separator),d.push(p.entry)}return d}var _T={data:xT,matches:yT};function MT(t){return mT(t,_T)}function ST(t,e){return n=>{if(n!==null)return n==="false"?!1:t.includes(n)?n:e}}function Vr(t){return{"data-open":t?"":void 0,"data-closed":t?void 0:""}}function wT(t){return{"data-checked":t===!0?"":void 0,"data-unchecked":t===!1?"":void 0,"data-indeterminate":t==="indeterminate"?"":void 0}}var TT=/[\s%]/;function vl(t){return TT.test(t)?t.replace(/[\s%]/g,encodeURIComponent):t}var Xs="\0select-all",ET=t=>t===void 0?Xs:`${Xs}:${t}`,w1=t=>t.startsWith(Xs);function T1(t,e){return e.startsWith("\0")?`${t}-${e.slice(1).replace(/[^\w-]/g,"-")}`:`${t}-option-${vl(e)}`}var AT={};function CT(t,e,n){let i;SS({store:t},["listing"],r=>{let s=[...e.listingInputs(),...n?.inputs()??[]];if(!i||!gn(s,i.inputs)){let a=e.listing(n?.entry,n?.selectedKeys?.(),r.listing);i={inputs:s,listing:RT(r.listing,a)?r.listing:a}}return{listing:i.listing}},{live:!1})}function RT(t,e){for(let n in t)if(t[n]!==e[n])return!1;for(let n in e)if(typeof t[n]!="string")return!1;return!0}var Ru=new WeakMap;function gd(t,e){let n=Ru.get(t);if(n)return void n.push(e);let i=[e];Ru.set(t,i),pl(()=>{Ru.delete(t);let r={};for(let s of i)s(r);t.set(r)})}function PT(t,e,n){let i=a=>gd(t,o=>{o[e]=a(o[e]??t.get()[e])}),r=!0,s=!1;return i(a=>r?(s=!0,[...a,n]):a),()=>{r=!1,i(a=>{if(!s)return a;let o=a.indexOf(n);return o===-1?a:a.filter((l,c)=>c!==o)})}}function yl(t,e,{now:n=!1}={}){let i=r=>n?t.set({[e]:r}):gd(t,s=>s[e]=r);return i(!0),()=>i(!1)}function E1(t,e){gd(t,n=>{n[e]===void 0&&t.get()[e]===null&&(n[e]=!1)})}Wt();qt();var vo=new WeakMap,Yi=new Map,qs=[],Ys;function yo(t,e){if(vo.get(t)?.(),Qs.delete(t))t.setAttribute("data-starting-style",""),LT(t);else{let s=t.getAnimations?.({subtree:!0}).filter(xh);t.setAttribute("data-starting-style",""),s?.every(a=>Xo(a)!==t)&&xl(t.getAnimations({subtree:!0}).filter(a=>xh(a)&&!s.some(o=>NT(a,o))))}let n,i,r=requestAnimationFrame(()=>i=setTimeout(()=>{t.removeAttribute("data-starting-style"),e&&(n=P1(t,e))}));return()=>{Yi.delete(t),cancelAnimationFrame(r),clearTimeout(i),n?.(),t.removeAttribute("data-starting-style")}}function LT(t){let e=t.ownerDocument?.defaultView?.MutationObserver;if(!e)return xl(vd(t,0,new Map));Yi.size||queueMicrotask(IT),Ys??=new e(n=>qs.push(...n)),A1(),Ys.observe(t,{attributes:!0,childList:!0,subtree:!0}),Yi.set(t,qs.length)}function A1(){qs.push(...Ys?.takeRecords()??[])}function C1(){A1();let t=new Map;return qs.forEach((e,n)=>{(e.type==="attributes"?[e.target]:e.addedNodes).forEach(i=>t.set(i,n))}),t}function IT(){let t=C1();Ys?.disconnect(),Ys=void 0;let e=[...Yi].map(([n,i])=>vd(n,i,t));Yi.clear(),qs=[],e.forEach(xl)}function vd(t,e,n){return(t.getAnimations?.({subtree:!0})??[]).filter(i=>{let r=Xo(i);for(;r&&r!==t;r=r.parentNode)if((n.get(r)??-1)>=e)return!1;return xh(i)})}function xl(t){for(let e of t)try{e.finish()}catch{}}function DT(t,e){return Qs.add(t),yo(t,e)}var xh=t=>"transitionProperty"in t,Xo=t=>t.effect?.target,NT=(t,e)=>Xo(t)===Xo(e)&&t.transitionProperty===e.transitionProperty;function Rm(t){return t.split(",").map(e=>{let n=parseFloat(e)||0;return e.trim().endsWith("ms")?n/1e3:n})}function UT(t){return Math.max(Pm(getComputedStyle(t)),Pm(getComputedStyle(t,"::backdrop")))}function Pm(t){let e=(n,i,r="1")=>{let s=Rm(n),a=Rm(i),o=r.split(",").map(l=>l.trim()==="infinite"?1:parseFloat(l)||1);return s.map((l,c)=>(l*(o[c%o.length]??1)+(a[c%a.length]??0))*1e3)};return Math.max(0,...e(t.transitionDuration,t.transitionDelay),...e(t.animationDuration,t.animationDelay,t.animationIterationCount))}function FT(t){let e=0;for(let n of t){let i=n.effect?.getComputedTiming(),r=Number(i?.endTime);if(!i||!Number.isFinite(r))continue;let s=r-(Number(i.localTime)||0);e=Math.max(e,s+(OT(n)?kT:0))}return e}var kT=1e3,OT=t=>t.playState==="paused"&&t.startTime===null&&!Number(t.currentTime),R1=t=>!t.timeline||!("source"in t.timeline),BT=t=>t.playState==="paused"||t.pending&&Number(t.currentTime)>0,zT=t=>R1(t)&&!BT(t)&&(t.pending||typeof t.startTime!="number"||t.startTime+2>=Number(t.timeline?.currentTime??1/0));function P1(t,e,n=R1){let i=!1,r=t.getAnimations?.({subtree:!0}).filter(n)??[],s=()=>{i||(i=!0,clearTimeout(a),e())},a=r.length?setTimeout(s,Math.max(UT(t),FT(r))+50):void 0;return r.length?Promise.allSettled(r.map(o=>o.finished)).then(s):Ye?iS(s):s(),()=>{i=!0,clearTimeout(a)}}function Lm(t,e){t.toggleAttribute("data-open",e),t.toggleAttribute("data-closed",!e)}function VT(t,e){let n=t.length,i=!1,r=[],s=t.map(a=>HT(a,(o,l)=>{r.push(o),i||=l,!(--n>0)&&(r.forEach(c=>c(i)),e())}));return()=>s.forEach(a=>a())}var GT=t=>({"data-ending-style":t?"":void 0});function HT(t,e){vo.get(t)?.();let n=Yi.get(t);n!==void 0&&(Yi.delete(t),xl(vd(t,n,C1()))),t.removeAttribute("data-starting-style"),t.setAttribute("data-ending-style","");let i=t.hasAttribute("inert");i||t.setAttribute("inert","");let r=t.ownerDocument?.defaultView?.MutationObserver,s=!1,a=r&&new r(()=>s=!0);a?.observe(t,{attributeFilter:["inert"]});let o=0,l=!1,c=()=>{l||(l=!0,cancelAnimationFrame(o),vo.delete(t),t.removeAttribute("data-ending-style"),s||=!!a?.takeRecords().length,a?.disconnect(),s||t.toggleAttribute("inert",i))},u=p=>{if(!p)return c();vo.set(t,c),o=requestAnimationFrame(()=>{o=requestAnimationFrame(c)})},d=!1,h=P1(t,()=>e(u,d),zT);return d=!0,()=>{h(),c()}}var Im=new Map;function Dm(t,{maxLabels:e,getMoreLabel:n}={},i="en-US"){if(e===void 0)return t.join(", ");let r=t.length>e?[...t.slice(0,e),(n??(o=>`${o} more`))(t.length-e)]:t;if(typeof Intl.ListFormat!="function")return r.join(", ");let s=n?i:"en-US",a=Im.get(s);return a||Im.set(s,a=new Intl.ListFormat(s,{type:"conjunction"})),a.format(r)}function xo(t){return Array.isArray(t)?t:t==null?[]:[t]}var WT=(t,e)=>Array.isArray(e)?gn(t.values,e):t.value===e;function jT(t){let{store:e,options:n,listbox:i,toKey:r,onDestroy:s}=t,a,o=!1,l=!1,c=[],u=0,d,h,p=!1,m=!1,y=e.get().value,f,g=B=>x(B).keys.join(`
`),v=e.subscribe(()=>{let{value:B}=e.get();if(B===y)return;let q=f??=g(y);f=g(B),y=B,!p&&f!==q&&(m=!0,v())});s(_),s(v),id({store:e},["value","initial"],(B,q,ne)=>{if(B.multiple===void 0||B.multiple===q.multiple)return;let he=Y=>B.multiple?xo(Y):Array.isArray(Y)?Y[0]??null:Y;return{initial:he(q.initial),...ne.value===void 0&&{value:he(q.value)}}});function x(B){let q=n(),{itemToValue:ne}=q,he=d?.value===B?d:void 0,Y=a?.restoring===he?a:void 0;if(Y&&Y.value===B&&Y.options===q)return Y;if(Y&&Y.itemToValue===ne&&WT(Y,B))return Y.value=B,Y.options=q,Y;let ee=[...xo(B)],ce=ee.map((ae,re)=>he?.keys.get(re)??r(ae));return a={value:B,options:q,itemToValue:ne,values:ee,keys:ce,set:new Set(ce),restoring:he}}function _(){h?.(),h=d=void 0}function S(){let B=d;if(!B)return;if(e.get().value!==B.value)return _();let q=[...xo(B.value)],ne=new Map(B.keys);for(let[Y,ee]of B.keys){let ce=i.valueOf(ee);ce!==void 0&&(q[Y]=ce,ne.delete(Y))}if(ne.size===B.keys.size)return;let he=Array.isArray(B.value)?q:q[0];ne.size?d={value:he,keys:ne}:_(),p=!0;try{e.set({value:he})}finally{p=!1}}let M=()=>x(e.get().value).values,C=()=>x(e.get().value).keys;function P(B,q){let ne=n().isItemEqualToValue;return ne&&q!==void 0?M().some(he=>ne(q,he)):x(e.get().value).set.has(B)}function R(B){let q=n().itemToLabel;if(q)return q(B);let ne=i.labelOf(r(B));return ne!==void 0?ne:typeof B=="string"?B:r(B)}function L(){o||(o=!0,queueMicrotask(()=>{o=!1,e.set({labels:i.labelsVersion()+u})}))}function X(){if(!n().itemToLabel)return;let B=c;queueMicrotask(()=>{V()!==B&&(u++,e.set({labels:i.labelsVersion()+u}))})}function V(){let B=M().map(R);return(B.length!==c.length||B.some((q,ne)=>q!==c[ne]))&&(c=B),c}let ie=()=>C().filter(B=>i.labelOf(B)===void 0);return{values:M,keys:C,keysOf:B=>x(B).keys,isSelected:P,isChanged:()=>m,labelOf:R,labels:V,relabel:X,queueLabels:L,learn(B){if(n().itemToLabel)return!1;let q=new Set(C().filter(Y=>!i.element(Y)));if(!q.size)return!1;let ne=i.labelsVersion();for(let{value:Y,label:ee}of B(q))i.remember(r(Y),ee,Y);let he=i.labelsVersion()!==ne;return he&&l&&L(),l=!0,he},needsItems:B=>ie().length>0||B&&C().length>0,toggled(B,q){return P(B,q)?M().filter(ne=>r(ne)!==B):[...M(),q]},without:B=>M().filter(q=>r(q)!==B),empty:()=>e.get().multiple?[]:null,restore(B,q){_();let ne=[];try{let Z=JSON.parse(B);Array.isArray(Z)&&(ne=Z)}catch{}let{multiple:he}=e.get();he||(ne=ne.slice(0,1));let Y=new Map,ee=ne.map((Z,H)=>{let te=i.valueOf(Z);return te===void 0&&Y.set(H,Z),te??Z}),ce=he?ee:ee[0]??null;if(!Y.size)return q(ce);let ae={value:ce,keys:Y};if(d=ae,q(ce),d!==ae)return;let re=e.get().value;if(!gn(re,ce))return _();d={value:re,keys:Y},h=e.subscribe(S)},stopRestoring:_,isFilling:()=>p}}var XT=[],Pu=["ArrowDown","ArrowUp","PageDown","PageUp","ctrl+n","ctrl+p"],Lu=t=>Lt(t)||t.readOnly,bh=t=>({"data-disabled":Lt(t)?"":void 0,"data-readonly":t.readOnly?"":void 0,"data-required":t.required?"":void 0});function qT(t,e,n){let i=t.ownerDocument.createDocumentFragment(),r=()=>{e()&&i.childNodes.length?t.append(i):!e()&&t.childNodes.length&&i.append(...Array.from(t.childNodes))};r();let s=n(r);return()=>{s(),i.childNodes.length&&t.append(i)}}function L1(t,e,n,i=()=>!1){vt&&setTimeout(()=>{!t.isConnected||i()||t.getAttribute("aria-labelledby")||t.getAttribute("aria-label")||td(t).length},300)}function YT(t,e){return t===void 0?{}:{"aria-posinset":String(t+1),"aria-setsize":String(e.entries().length)}}function $T(t,{api:e,key:n,props:i}){return e.internal.listbox.register(n,t,()=>{let r=e.internal.itemProps(n)??i;return{value:r.value,label:r.label,keywords:r.keywords,disabled:r.disabled,group:r.group,index:r.index}})}function KT(t,{api:e,key:n,props:i}){let r=$T(t,{api:e,key:n,props:i});return e.internal.selection.isSelected(n,i.value)&&e.internal.selection.queueLabels(),r}function ZT(){return{props:{id:"id"},role:"group",attrs:(t,{id:e,key:n,api:i})=>({"aria-labelledby":JT(t,e,n),hidden:i.internal.listbox.groupMatches(n)?void 0:""})}}var JT=(t,e,n)=>t.groupLabels.includes(n)?`${e}-group-${vl(n)}`:void 0;function QT(){return{role:"none",attrs:(t,{api:e})=>({"aria-hidden":"true",hidden:e.internal.filterQuery()&&!t.items?"":void 0})}}function e2(){let t=(e,n)=>n.internal.isEmpty(e);return{props:{stash:"boolean"},state:(e,{api:n})=>({loading:e.status==="loading",empty:t(e,n),query:e.query}),role:"status",attrs:(e,{api:n})=>({"aria-live":"polite","aria-atomic":"true","data-empty":t(e,n)?"":void 0,"data-loading":e.status==="loading"?"":void 0}),bind(e,{api:n,store:i,props:r}){if(r.stash)return qT(e,()=>t(i.get(),n),i.subscribe)}}}function t2(){return{state:(t,{api:e})=>({status:t.status,loading:t.status==="loading",count:e.internal.itemCount()}),role:"status",attrs:t=>({"aria-live":"polite","aria-atomic":"true","data-loading":t.status==="loading"?"":void 0})}}function n2({focusOnSelfClick:t}){return{attrs:e=>({...bh(e),...Vr(e.open)}),bind:(e,n)=>i2(e,n,{focusOnSelfClick:t})}}function i2(t,{api:e,store:n},{focusOnSelfClick:i}){let{selection:r}=e.internal,s=QM(t,{value:()=>{let l=r.keys();return n.get().multiple?l:l[0]??null},name:()=>n.get().name,state:()=>JSON.stringify(r.keys()),restore:e.internal.restore,valueMissing:()=>n.get().required&&r.keys().length===0,message:()=>jM("select"),anchor:e.internal.controlElement,focus:e.focus,reset:e.internal.reset,disabled:e.internal.setFormDisabled,subscribe:n.subscribe}),a=()=>{};queueMicrotask(()=>{let l=e.internal.controlElement();l&&(a=tS(t,l))});let o=l=>{l.target===t&&e.focus()};return i&&t.addEventListener("click",o),()=>{s(),a(),t.removeEventListener("click",o)}}function r2(t){return{attrs:(e,{id:n,api:i})=>{let r=i.internal.selection.keysOf(e.value);return{id:`${n}-${t}`,name:e.multiple?void 0:e.name,value:e.multiple?r.join(","):r[0]??"",form:e.form,autocomplete:e.autoComplete,required:e.required?"":void 0,disabled:e.disabled?"":void 0,"aria-hidden":"true",tabindex:"-1",style:A0}},bind:(e,{api:n,store:i})=>JM(e,{value:()=>{let r=n.internal.selection.keys();return i.get().multiple?r.join(","):r[0]??""},subscribe:i.subscribe,focus:n.focus,autofill:n.internal.autofill,reset:n.internal.reset,disabled:n.internal.setFormDisabled})}}function s2(){return{props:{value:"string"},attrs:(t,{props:e})=>({type:"hidden",name:t.name,value:e.value,form:t.form,disabled:Lt(t)?"":void 0})}}function a2(){return{props:{item:{kind:"string",from:"item.value",required:!0},keepMounted:"boolean",id:"id"},present:(t,{props:e,api:n})=>!!e.keepMounted||n.internal.selection.isSelected(e.item),state:(t,{props:e,api:n})=>({selected:n.internal.selection.isSelected(e.item)}),attrs:(t,{props:e,api:n})=>({"aria-hidden":"true","data-selected":n.internal.selection.isSelected(e.item)?"":void 0}),bind:(t,{api:e,props:n})=>e.internal.selection.isSelected(n.item)&&e.internal.selection.isChanged()?DT(t):void 0}}function o2(){return{props:{id:{kind:"string",from:"group.id",required:!0},group:{kind:"string",from:"group.id",required:!0}},attrs:(t,{id:e,props:n})=>({id:`${e}-group-${vl(n.group)}`}),bind:(t,{store:e,props:n})=>PT(e,"groupLabels",n.group)}}function l2(){return{present:t=>t.presentation!=="sheet",state:t=>({open:t.open}),attrs:t=>({"aria-hidden":"true",...Vr(t.open)}),bind(t,{api:e}){e.internal.popup.checkPlacement()}}}jg();function c2(t){return t.type==="removed"?`${t.label} removed`:t.loading?"Loading":t.count?t.count===1?"1 result":`${t.count} results`:"No results"}function u2(t){return t==="contains"||t==="startsWith"||t==="fuzzy"?t:void 0}var h2=t=>({segments:[{text:t,match:!1}],matched:!1});function d2(){let t=new WeakMap,e=(n,i,r)=>{let{matchQuery:s,matchMode:a}=n.internal,o=a()?s():"",l=t.get(n);l||t.set(n,l=new Map);let c=l.get(i);if(c&&c.text===r&&c.query===o)return c.state;let u=o.trim()?aT(r,o,a()):[],d=u.length?{segments:cT(r,u),matched:!0}:c&&!c.state.matched&&c.text===r?c.state:h2(r);return l.set(i,{text:r,query:o,state:d}),d};return{props:{text:"string",write:"boolean",id:"id"},state:(n,{api:i,key:r,props:s})=>e(i,r,s.text),attrs:(n,{api:i,key:r,props:s})=>({"data-matched":e(i,r,s.text).matched?"":void 0}),bind(n,{api:i,key:r,props:s,store:a}){if(!s.write)return;let o,l=()=>{let u=e(i,r,s.text);u!==o&&(o=u,n.replaceChildren(...u.segments.map(({text:d,match:h})=>{if(!h)return d;let p=n.ownerDocument.createElement("mark");return p.textContent=d,p})))};l();let c=a.subscribe(l);return()=>{c(),n.textContent=s.text}}}}var p2=t=>!!t&&ul(t)&&fl(t)==="virtual",f2=500;function m2({store:t,query:e,count:n,loading:i,shown:r,silent:s,empty:a,announcement:o,onDestroy:l}){let c,u=e(),d=i(),h=!1,p=()=>{if(c=void 0,!r()||s()||!e().trim())return;let m={type:"results",count:n(),query:e(),loading:i()};if(!m.count&&!m.loading&&a()){h=!1;return}let y=(o()??c2)(m);y&&Wg(y),h=m.loading};t.subscribe(()=>{let m=e(),y=i(),f=m!==u,g=d&&!y&&h;u=m,d=y,!(!f&&!g)&&(clearTimeout(c),c=setTimeout(p,f2))}),l(()=>clearTimeout(c))}function g2({count:t,query:e,status:n,onLoadMore:i}){let r=-1,s="";function a(){let l=i(),c=n();!l||c==="loading"||t()===r&&e()===s&&c!=="error"||(r=t(),s=e(),l())}function o(l){let c=u=>{let d=u.target;d instanceof HTMLElement&&d.scrollTop+d.clientHeight>=d.scrollHeight-40&&a()};return l.addEventListener("scroll",c,{capture:!0,passive:!0}),()=>l.removeEventListener("scroll",c,{capture:!0})}return{reached:a,bind:o}}function v2(t,e=t.query??t.defaultQuery??""){let n=()=>t.multiple?[]:null,i=t.value!==void 0?t.value:t.defaultValue??n();return{open:t.defaultOpen??!1,mounted:t.open??t.defaultOpen??!1,payload:void 0,titled:!1,described:!1,modal:!1,value:i,initial:t.defaultValue??n(),highlighted:null,trigger:null,prepared:!1,listed:!1,multiple:!!t.multiple,disabled:!!t.disabled,readOnly:!!t.readOnly,required:!!t.required,name:t.name,form:t.form,formDisabled:!1,items:t.items,labels:0,icons:0,pageLocale:null,query:e,composingFrom:null,focusInList:!1,status:t.status??"idle",mounts:0,settled:!1,presentation:"popover",groupLabels:[],listing:AT}}function y2(t){return{multiple:!!t.multiple,disabled:!!t.disabled,readOnly:!!t.readOnly,required:!!t.required,name:t.name,form:t.form,items:t.items,status:t.status??"idle",...t.defaultValue===void 0?{}:{initial:t.defaultValue},...t.open===void 0?{}:{open:t.open},...t.value===void 0?{}:{value:t.value},...t.query===void 0?{}:{query:t.query}}}function x2(t,e){let{id:n,store:i,options:r,element:s}=t,a=f1(t),o=g=>nd(g,r().itemToValue),l=g2({count:()=>u.count(),query:e.query,status:()=>i.get().status,onLoadMore:()=>r().onLoadMore}),c=!1,u=MT({store:i,onDestroy:t.onDestroy,focus:e.focus,items:()=>i.get().items,emptyItems:()=>r().emptyItems,showEmpty:e.showEmpty,toKey:o,filter:e.filter,rank:()=>typeof r().filter=="function",query:e.query,loop:()=>r().loop??!0,skipDisabled:!0,active:()=>i.get().open,blocked:e.blocked?g=>e.blocked(g,d):void 0,onHighlight:(g,v,x)=>r().onHighlight?.(g===null||w1(g)||e.skip?.(g)?null:u.valueOf(g)??null,{index:v,event:x}),onLastReached:l.reached,container:e.container??(()=>s("list")??e.contentElement()),scrollRoot:e.contentElement,onRegister(){c||(c=!0,pl(()=>{c=!1,i.set({mounts:i.get().mounts+1})}))}}),d=jT({store:i,options:r,listbox:u,toKey:o,onDestroy:t.onDestroy});t.onOptions(d.relabel);let h=()=>{let g=s("root");return T0(g)?g:s("form-input")};function p(g,{reason:v="imperative",event:x}={}){let _=i.get();if(v!=="reset"&&(Lt(_)||_.readOnly))return!1;d.stopRestoring();let S=a("value",g,{reason:v,event:x});return S&&v!=="reset"&&v!=="restore"&&qM(h()),S}let m=()=>t.props("value-icon")!==void 0,y=()=>i.get().items||r().itemToLabel?m()&&d.keys().length>0:d.needsItems(m()),f={options:r,listbox:u,selection:d,store:i,changeValue:p,hasValueIcon:m,needsList:y,loadMore:l,matchMode:()=>u2(r().filter??"contains"),isEmpty:g=>(!!g.items||g.settled)&&u.count()===0,itemCount:()=>u.count(),activeDescendant(g){let{highlighted:v}=g;if(!(!g.open||g.focusInList||v===null)&&u.element(v)?.isConnected)return T1(n,v)},formElement:h,keyOf:o,isSelected:d.isSelected,labels:d.labels,queueLabels:d.queueLabels,serialized:d.keys,arrowElement:()=>s("arrow"),adoptValue:g=>i.set({value:g}),setFormDisabled(g){i.set({formDisabled:g})},restore(g){d.restore(g,v=>a("value",v,{reason:"restore"}))}};return{change:a,toKey:o,loadMore:l,listbox:u,selection:d,formElement:h,setValue:p,hasValueIcon:m,needsList:y,internal:f}}function I1(t,e,n,i){let r=t.element(e);if(r?.matches("a[href]"))return r.click();n(e,i)}var Nm=10;function b2(t,{apple:e}){let{key:n}=t;if(n==="ArrowDown")return t.metaKey?"last":1;if(n==="ArrowUp")return t.metaKey?"first":-1;if(n==="PageDown")return Nm;if(n==="PageUp")return-Nm;let i=e&&t.ctrlKey&&!t.metaKey&&!t.altKey&&!t.shiftKey;if(i&&n==="n")return 1;if(i&&n==="p")return-1}Ht();Ht();function _2(t,e){let{x:n,y:i}=t,{borders:r}=e,s=n>=r.left&&n<e.width-r.right&&i>=r.top&&i<e.height-r.bottom,a=n>=e.clientLeft&&n<e.clientLeft+e.clientWidth&&i>=e.clientTop&&i<e.clientTop+e.clientHeight;return s&&!a}function M2(t,e){if(!(e instanceof Element))return!1;let n=e.ownerDocument;if(e===n.documentElement)return t.clientX>=e.clientWidth||t.clientY>=e.clientHeight;if(e.clientWidth===0&&e.clientHeight===0)return!1;let i=e.getBoundingClientRect(),r=getComputedStyle(e);return _2({x:t.clientX-i.left,y:t.clientY-i.top},{width:i.width,height:i.height,clientLeft:e.clientLeft,clientTop:e.clientTop,clientWidth:e.clientWidth,clientHeight:e.clientHeight,borders:{top:parseFloat(r.borderTopWidth)||0,right:parseFloat(r.borderRightWidth)||0,bottom:parseFloat(r.borderBottomWidth)||0,left:parseFloat(r.borderLeftWidth)||0}})}var _t=globalThis[Symbol.for("ui-sdk.layers@2")]??={stack:[],listening:new Map};function D1(){return _t.persistent??=new Set}function N1(t){for(let e of D1())if(Et(e,t))return!0;return!1}function S2(){return[...D1()].filter(t=>t.isConnected)}function w2(){return _t.pushed??0}function Iu(t){return Gr().some(e=>(e.order??0)>t)}function Gr(){return _t.stack.filter(t=>t.active())}function Cr(){return Gr()}function T2(){return _t.escapeAt??-1/0}function bo(t,e,n){return U1(t,ml(e),n)}function U1(t,e,n){return e.some(i=>t.contains(i,n))?!0:Gr().some(i=>i.parent===t&&(e.some(r=>i.covers?.(r))||U1(i,e,n)))}function E2(t,e){let n=!1,i,r;function s(h,p,m){let y=[],f=!1;if(N1(p))return{dismissed:y,consume:f};for(let g of[..._t.stack].reverse())if(g.active()){if(bo(g,p,h)||g.shield&&f||(g.modal!==!1&&(f=!0),y.push(g),g.shield))break}else if(g.exiting?.()){if(bo(g,p,h))break;if(g.modal===!1)continue;g.overBackdrop?.(m.x,m.y)&&(f=!0);break}return{dismissed:y,consume:f}}function a(h,p,m){let{dismissed:y,consume:f}=s(h,p,m);for(let g of y)g.onOutsidePress?.(h);return f}let o=He(e,"pointerdown",h=>{n=!1;let p=h.composedPath()[0];if(h.pointerType==="touch"){i={x:h.clientX,y:h.clientY,target:p};return}if(i=void 0,r=void 0,M2(h,p))return;let m={x:h.clientX,y:h.clientY},{dismissed:y,consume:f}=s(h,p,m);if(y[0]?.outsidePress==="click"){if(h.button!==0)return;r={layer:y[0],target:p,point:m},f&&(h.preventDefault(),n=!0);return}f&&(h.preventDefault(),n=!0);for(let g of y)g.onOutsidePress?.(h)},{capture:!0}),l=He(e,"pointerup",h=>{let p=r;r=void 0,!(!p||!p.layer.active())&&(bo(p.layer,h.composedPath()[0],h)||a(h,p.target,p.point))},{capture:!0}),c=He(e,"click",h=>{if(n&&h.detail){n=!1,h.preventDefault(),h.stopPropagation();return}if(n=!1,!i)return;let p=i;i=void 0,!(Math.hypot(h.clientX-p.x,h.clientY-p.y)>10)&&a(h,p.target,{x:p.x,y:p.y})&&(h.preventDefault(),h.stopPropagation())},{capture:!0}),u=He(t,"keydown",h=>k1(t,h)),d=He(e,"blur",h=>{for(let p of Gr().reverse())p.onBlur?.(h)});return()=>{if(o(),l(),u(),d(),!n)return c();let h=()=>(c(),p(),m()),p=He(e,"pointerdown",h,{capture:!0}),m=He(e,"click",h,{capture:!0})}}function Za(t,e){return bo(t,e)}function Ls(t){let e=ml(t);return Gr().reverse().find(n=>e.some(i=>n.contains(i)))}function A2(t){_t.closed=t,setTimeout(()=>{_t.closed===t&&(_t.closed=void 0)})}function Um(){return _t.closed}function Fm(){Ye&&_t.stack.map(t=>({component:t.component??"popup",id:t.id??"",modal:t.modal,blocking:!!t.blocking,el:t.el}))}function C2(t){let e=t.defaultView;if(!e)return()=>{};let n=_t.listening.get(t);n||_t.listening.set(t,n={layers:0,stop:E2(t,e)});let i=n;return i.layers++,()=>{--i.layers>0||(_t.listening.delete(t),i.stop())}}function yd(t){return t.el?.ownerDocument??document}function F1(t){return Gr().reverse().find(e=>yd(e)===t&&e.takesEscape?.()!==!1)}function k1(t,e,n){if(e.key!=="Escape"||e.defaultPrevented||zr(e))return;let i=F1(t);!i?.onEscape||n&&i!==n||(_t.escapeAt=performance.now(),i.onEscape(e))}function R2(t,e=document){let n=F1(e);return!!n?.onEscape&&(n.order??0)>t}function P2(t,e){k1(yd(t),e,t)}function L2(t){_t.pushed=(_t.pushed??0)+1,t.order=_t.pushed,_t.stack.push(t);let e=C2(yd(t));Fm();let n=!1;return()=>{if(n)return;n=!0;let i=_t.stack.indexOf(t);i!==-1&&_t.stack.splice(i,1),e(),Fm()}}Ht();Wt();qt();var mn=globalThis[Symbol.for("ui-sdk.modal@2")]??={holders:new WeakMap,thaw:new WeakMap,inert:new WeakMap},Rr=mn.watches??=new WeakMap;function I2(t=document,e){let n={},i=mn.holders.get(t);i||mn.holders.set(t,i=new Set),i.size||mn.thaw.set(t,N2(t)),i.add(n);let r=e&&Lo()?H2(e):void 0;return()=>{i.delete(n)&&(r?.(),!i.size&&(mn.thaw.get(t)?.(),mn.thaw.delete(t)))}}function D2({scrollbar:t,gutter:e,padding:n}){let i={overflow:"hidden","scroll-behavior":"auto"};return t>0&&(e?i["scrollbar-gutter"]="stable":i["padding-right"]=`${n+t}px`),i}function N2(t){let{scroller:e,viewport:n,gutter:i,padding:r}=_o.get(t)??O1(t),s=D2({scrollbar:i,gutter:Xg("scrollbar-gutter","stable"),padding:r}),a=Object.entries(s).map(([o,l])=>Wi(n&&o==="scrollbar-gutter"?t.documentElement:e,o,l));return i>0&&a.push(Wi(t.documentElement,"--scrollbar-width",`${i}px`)),()=>a.forEach(o=>o())}var _o=new WeakMap;function U2(t){_o.has(t)||(_o.set(t,O1(t)),setTimeout(()=>_o.delete(t)))}function O1(t){let e=t.defaultView??window,n=t.documentElement,i=F2(t,e),r=i===n||e.getComputedStyle(n).overflowY==="visible",s=e.getComputedStyle(i);return{scroller:i,viewport:r,gutter:r?e.innerWidth-n.clientWidth:k2(i,s),padding:parseFloat(s.paddingRight)||0}}function F2(t,e){let{body:n,documentElement:i}=t;if(!n)return i;let r=e.getComputedStyle(n),s=e.getComputedStyle(i),a=r.overflowY;return s.overflowY==="visible"?a!=="visible"&&s.overflowX==="visible"&&!km(r)&&!km(s)?n:i:/auto|scroll/.test(a)?n:i}var km=t=>!!t.contain&&t.contain!=="none"||!!t.contentVisibility&&t.contentVisibility!=="visible";function k2(t,e){let n=(parseFloat(e.borderLeftWidth)||0)+(parseFloat(e.borderRightWidth)||0);return t.offsetWidth-t.clientWidth-n}function O2(t,e){let n=e.getComputedStyle(t),i=/auto|scroll/.test(n.overflowY)&&t.scrollHeight>t.clientHeight,r=/auto|scroll/.test(n.overflowX)&&t.scrollWidth>t.clientWidth;return i||r}function B2(t,e){let{body:n,documentElement:i}=t.ownerDocument;for(let r=t;r&&r!==n&&r!==i;r=r.parentElement??(r.parentNode instanceof ShadowRoot?r.parentNode.host:null))if(O2(r,e))return!0;return!1}function z2(t){return t.fingers>1||t.zoomed?"browser":t.scroller||t.slider||t.selecting?"element":"page"}var V2="@layer ui-sdk { [data-scroll-guard], [data-scroll-guard] * { overscroll-behavior: contain } }",G2=8;function H2(t){let e=t.ownerDocument,n=e.defaultView??window;$i(e,"ui-sdk-scroll-guard",V2);let i=!t.hasAttribute("data-scroll-guard");i&&t.setAttribute("data-scroll-guard","");let r="browser",s={x:0,y:0},a=!1,o=!0,l=He(e,"touchstart",d=>{let[h]=d.composedPath(),p=h instanceof Element?h:null,m=d.touches[0];s={x:m?.clientX??0,y:m?.clientY??0},a=!1,o=!0,r=z2({fingers:d.touches.length,zoomed:(n.visualViewport?.scale??1)!==1,scroller:!!p&&B2(p,n),slider:!!p?.closest('input[type="range"]'),selecting:e.getSelection()?.type==="Range"})},{capture:!0,passive:!0}),c=He(e,"touchmove",d=>{let h=d.touches[0];(!h||Math.hypot(h.clientX-s.x,h.clientY-s.y)>G2)&&(o=!1),r==="page"&&d.cancelable&&(d.preventDefault(),a=!0)},{passive:!1}),u=He(e,"touchend",d=>{let[h]=d.composedPath();d.defaultPrevented||!a||!o||!d.cancelable||!(h instanceof n.Element)||(d.preventDefault(),h.closest("input, textarea, select, [contenteditable]")?.focus(),h instanceof n.HTMLElement?h.click():h.dispatchEvent(new n.MouseEvent("click",{bubbles:!0,cancelable:!0,composed:!0})))},{passive:!1});return()=>{l(),c(),u(),i&&t.removeAttribute("data-scroll-guard")}}var W2=['[aria-live]:not([data-slot="carousel-content"]):not([data-slot="calendar-heading"])','[role="status"]','[role="alert"]','[role="log"]',"output"].map(t=>`${t}:not([aria-live="off"])`).join(",");function Om(t){let e=t.parentNode;return e instanceof ShadowRoot?e.host:e}function Bm(t){let e=t[0]?.ownerDocument??document,n=[...t,...Array.from(e.querySelectorAll(W2)),...S2()],i=n.filter(a=>!n.some(o=>o!==a&&o.contains(a))),r=new Set;for(let a of i)for(let o=a;o;o=Om(o))r.add(o);let s=[];for(let a of i)for(let o=a;o&&o!==e.body;o=Om(o))for(let l of Array.from(o.parentNode?.children??[])){if(r.has(l)||!(l instanceof HTMLElement))continue;let c=mn.inert.get(l)??(l.inert?1/0:0);c!==1/0&&(c===0&&(Rr.get(l)?.(),Rr.delete(l),l.inert=!0),Rr.has(l)||j2(l),mn.inert.set(l,c+1),s.push(l))}return Object.assign(()=>{for(let a of s){let o=mn.inert.get(a);if(o!==void 0)if(o<=1){let l=Rr.get(a)?.();Rr.delete(a),a.inert=!!l,mn.inert.delete(a)}else mn.inert.set(a,o-1)}},{changed:s})}function j2(t){let e=t.ownerDocument.defaultView?.MutationObserver;if(!e)return;let n=!1,i=!1,r=a=>{n||=a.length>0,i||=a.some(o=>o.oldValue===null)},s=new e(r);s.observe(t,{attributeFilter:["inert"],attributeOldValue:!0}),Rr.set(t,()=>(r(s.takeRecords()),s.disconnect(),n&&!i&&t.hasAttribute("inert")))}function X2(t){let e=t,n=Bm(e),i=!1,r=t[0]?.ownerDocument.defaultView?.MutationObserver,s=c=>c.isConnected&&!e.some(u=>u.contains(c)),a=r&&new r(c=>{let u=c.some(h=>h.addedNodes.length)&&n.changed.some(h=>e.some(p=>p.contains(h))),d=c.some(h=>[...h.removedNodes].some(s));(u||d)&&l(e)}),o=()=>{a?.disconnect();for(let c of e)a?.observe(c,{childList:!0,subtree:!0})},l=c=>{let u=n;e=c,n=Bm(c),u(),o()};return o(),Object.assign(()=>{i||(i=!0,a?.disconnect(),n())},{keep(c){return i?()=>{}:(l([...e,c]),()=>{i||l(e.filter(u=>u!==c))})}})}Wt();qt();var Gn={tab:"close",blur:"always",outsidePress:"pointerdown",shield:!1,keepTrigger:!0,focusOnMount:!1,dismissOnFocusLoss:!0,closeWatcher:!1,blocking:!1,movesFocus:!0},zm=t=>t.trapFocus?"trap":"flow",q2={menu:{...Gn,closeWatcher:!0},select:{...Gn,closeWatcher:!0},combobox:{...Gn,tab:"native",closeWatcher:!0},popover:{...Gn,tab:zm,blur:"iframe",closeWatcher:!0},dialog:{...Gn,tab:zm,blur:"never",outsidePress:"click",shield:!0,keepTrigger:!1,focusOnMount:!0,dismissOnFocusLoss:!1,closeWatcher:!0,blocking:t=>t.inertAndLock},tooltip:{...Gn,tab:"native",movesFocus:!1},hoverCard:{...Gn,tab:"flow"},navigationMenu:{...Gn,tab:"flow",blur:"never"}};function Y2(t,e){let n={...q2[t]};for(let i of Object.keys(Gn)){let r=e[i];r!==void 0&&Object.assign(n,{[i]:r})}return n}var B1=()=>globalThis[Symbol.for("ui-sdk.popup-elements@1")]??=new WeakMap;function bl(t){let e=B1();e.set(t,(e.get(t)??0)+1);let n=!1;return()=>{if(n)return;n=!0;let i=(e.get(t)??1)-1;i>0?e.set(t,i):e.delete(t)}}function $2(t){let e=B1();for(let n=t;n;n=n.parentNode??n.host??null)if(e.has(n))return!0;return!1}function K2(t,e,n=`[data-slot="${t.getAttribute("data-slot")}"]`){return e.target.closest(n)===t}Ht();var z1=["a[href]","area[href]","button","input:not([type='hidden'])","select","textarea","iframe","summary","audio[controls]","video[controls]","[contenteditable]:not([contenteditable='false'])","[tabindex]"].join(",");function $s(t){return!(t instanceof HTMLElement)||t.tabIndex<0||t.matches(":disabled")||t.closest("[inert]")||(t.checked?[]:V1(t)).some(e=>e.checked&&$s(e))?!1:typeof t.checkVisibility=="function"?t.checkVisibility({visibilityProperty:!0}):t.getClientRects().length>0&&getComputedStyle(t).visibility!=="hidden"}function V1(t){return!(t instanceof HTMLInputElement)||t.type!=="radio"||!t.name?[]:(t.form?Array.from(t.form.elements):Array.from(t.getRootNode().querySelectorAll(`input[name="${CSS.escape(t.name)}"]`))).filter(e=>e instanceof HTMLInputElement&&e.type==="radio"&&e.name===t.name&&e.form===t.form)}function Is(t){return Array.from(t.querySelectorAll(z1)).filter($s)}function qo(t){let e=r=>[...r.filter(s=>s.index>0).sort((s,a)=>s.index-a.index),...r.filter(s=>s.index<=0)].flatMap(s=>s.stops),n=(r,s)=>{for(let a of r){let o=a.hasAttribute("tabindex")?a.tabIndex:0;if(a.hasAttribute("inert")||a.shadowRoot&&o<0)continue;let l=a.matches(z1)&&!a.shadowRoot?.delegatesFocus&&$s(a)?[a]:[],c=a instanceof HTMLSlotElement?a.assignedElements():[];if(a.shadowRoot||c.length){let u=[];n(a.shadowRoot?.children??c,u),s.push({index:o,stops:[...l,...e(u)]})}else s.push({index:o,stops:l}),n(a.children,s)}},i=[];return n(t.children,i),i.flatMap(r=>r.stops)}function Z2(t,e){let n=i=>{for(let r=i;r&&r!==e;r=r.parentElement)if(r.assignedSlot)return!0;return!1};return t.filter(i=>i.tabIndex>0&&!n(i)).sort((i,r)=>i.tabIndex-r.tabIndex)}function J2(t,e){let n=t.ownerDocument??document;return Is(n.body).find(i=>!i.contains(t)&&!e?.contains(i)&&ui(t,i))}var Q2="position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;outline:none";function eE(t,e){let n=t.ownerDocument,i,r=[],s=()=>{r.forEach(h=>h.remove()),r=[],i=void 0},a=()=>{let h=n.createElement("span");return h.tabIndex=0,h.setAttribute("aria-hidden","true"),h.style.cssText=Q2,h},o=()=>{let h=ft(n);r.length||!e()||!(h instanceof HTMLIFrameElement)||!Et(t,h)||(i=h,r=[a(),a()],h.before(r[0]),h.after(r[1]))},l=()=>{o(),setTimeout(o)},c=He(n.defaultView??window,"blur",l),u=He(n,"focusout",l),d=He(n,"focusin",h=>{let p=r.indexOf(h.composedPath()[0]),m=i;if(s(),p<0||!m)return;let y=qo(t),f=p===0?-1:1;(y.at((y.indexOf(m)+f)%y.length)??t).focus({preventScroll:!0})});return()=>{c(),u(),d(),s()}}var Mo=t=>t===t.ownerDocument.body||!t.isConnected||t.matches(":disabled")||dd(t,"[inert]")!==null||t.checkVisibility?.({visibilityProperty:!0})===!1;function _h(t){return{consumeOutsidePress:t===!0||t==="pointer",trapFocus:t===!0||t==="trap-focus",inertAndLock:t===!0}}var tE={mouse:"pointer",pen:"pointer",touch:"touch",keyboard:"keyboard",virtual:"keyboard",programmatic:"imperative",agent:"imperative"},G1=t=>t?tE[fl(t)]:"imperative",nE=new Set;function iE(t){return t==="initial"||t==="hover"?"none":t==="touch"?"popup":"auto"}function rE(t){return t.focusable&&!t.consumed?!1:t.type==="pointerdown"?"later":!0}var sE=new Set(["text","search","url","tel","email","password"]);function aE(t){t.localName==="input"&&sE.has(t.type)&&t.value&&t.getAttribute("aria-expanded")!=="true"&&t.select()}function Vm(t,e){for(let n of t){let i=n();if(i&&e(i))return i}}function H1(t,e,n){id(t,e,(i,r)=>"open"in i&&i.open!==r.open?n(!!i.open,r):void 0)}function W1(t,e,n,i="",r){let s=t.trigger==null||t.trigger===i,a=t.open&&s;return{id:(t.trigger??r??i)===i?`${e}-trigger`:void 0,"aria-haspopup":n,"aria-expanded":String(a),"aria-controls":s&&t.mounted?`${e}-content`:void 0,...Vr(a)}}function j1(t){let e=t.disabled&&t.focusableWhenDisabled;return{disabled:t.disabled&&!e?"":void 0,"aria-disabled":e?"true":void 0,"data-disabled":t.disabled?"":void 0}}function X1(t){return{hidden:t.mounted?void 0:"",...Vr(t.open),...GT(!t.open&&t.mounted)}}function q1(t,e){return{id:`${e}-content`,tabindex:"-1",...X1(t)}}var oE="a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]";function lE(t,e){return typeof t=="function"?t()??void 0:typeof t=="string"?e.querySelector(t)??void 0:t}function Du(t){return t.isConnected&&!dd(t,"[inert]")}function Gm(t){let e=t.getRangeAt(0).cloneRange(),n=!e.collapsed&&t.anchorNode===e.endContainer&&t.anchorOffset===e.endOffset;return{range:e,backward:n}}function Ja(){let t=ft();return!t||Mo(t)}function Nu(t,e){return t.x<e.left||t.x>e.right||t.y<e.top||t.y>e.bottom}function Hm(t){return t.getRootNode().activeElement}var Wm=()=>globalThis[Symbol.for("ui-sdk.popover-reset@2")]??=new WeakMap;function Y1(t,e){let n=Wm().get(t);n||Wm().set(t,n={selectors:new Set,css:""});let i=n.selectors;if(!e.every(r=>i.has(r))){e.forEach(o=>i.add(o));let r=o=>o.map(l=>`${l}[popover]`).join(", "),s=[...i].filter(o=>/-(backdrop|viewport)"\]$/.test(o)),a=s.length?` :where(${r(s)}) { inset: 0 }`:"";n.css=`@layer ui-sdk { :where(${r([...i])}) { inset: auto; width: auto; height: auto; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: visible; color: inherit; background: none }${a} }`}n.css&&$i(t,"ui-sdk-popover-reset",n.css)}var jm=new WeakSet;function Xm(t){!vt||jm.has(t)||(jm.add(t),Oh(()=>{Y1(document,t),Vg(document)}))}var Qa;function cE(t){let e=globalThis.CloseWatcher;if(!e||!/Android/.test(navigator.userAgent))return;let n,i=!1,r=()=>{if(i)return;try{n=new e}catch{return}let s=!1;n.addEventListener("cancel",a=>{let o=!Qa;if(o){let l=Qa=[];setTimeout(()=>{Qa=void 0;for(let c of l.reverse())c()})}o&&performance.now()-T2()>=100?(s=!0,t(a)&&a.preventDefault()):a.preventDefault()}),n.addEventListener("close",()=>{s||Qa?.push(r)})};return r(),()=>{i=!0,n?.destroy()}}var qm=new WeakSet,Ym=new WeakMap,$m=new WeakMap,So=new WeakSet,Uu=new WeakMap;function Km(t,e){for(let n=t;n;n=n.parent)if(n===e||So.has(n)&&(n.order??0)>(e.order??0))return!0;return!1}function uE(t){let e=Y2(t.preset,t),n=()=>typeof e.tab=="function"?e.tab(t.modal()):e.tab,{store:i}=t,r,s,a,o=!1,l,c,u,d,h=i.get().open?"initial":"imperative",p=e.focusOnMount&&i.get().open,m=!1,y=!1,f=!1,g=!0,v=!1,x,_,S,M=!1,C,P=i.get().open,R=()=>{},L=[],X=t.returnTrigger??t.trigger,V,ie,B,q,ne=(E,N)=>t.onOpenChangeComplete?.(E,N),he=E=>E||!!s?.el&&vt;H1({store:i},["mounted"],E=>he(E)===E?{mounted:E}:void 0);function Y(E){let N=ft();if(!(!N||N===N.ownerDocument.body))return E?Tw(N,$=>Et(E,$)):N}function ee(E){x=E;let N=E?.isContentEditable?E.ownerDocument.getSelection():null;C=N?.rangeCount&&E.contains(N.anchorNode)?Gm(N):void 0;let $=x&&Ls(x),D=$?void 0:Um();R=$?.returnTarget??(()=>D)}function ce(){if(ae(),_=void 0,!vt||r||!e.movesFocus)return;let E=new Map,N=D=>{let j=D;for(;j&&!E.has(j);)E.set(j,[j.scrollTop,j.scrollLeft]),j=j.parentElement??j.getRootNode().host};N(t.trigger()??x??document.scrollingElement);let $=D=>N(D instanceof Element?D:D.host);S={watch:$,stop:Uw($)},_=E}function ae(){S?.stop(),S=void 0}let re=i.get().open;i.subscribe(()=>{let{open:E}=i.get();if(E===re)return;if(re=E,E){if(q?.(!0),t.onOpenChange?.(!0),l?.(),l=c=void 0,s)for(let U of[s.el,s.backdrop])U&&Lm(U,!0);let Re=t.trigger();v=h==="imperative"&&!!Re&&nE.has(Re),p=!v,m=!0,g=!0,ee(vt?Y(r?.el):void 0),ce();let Fe=X();P=h==="imperative"||f&&!!x&&!Ls(x)&&!Um()&&!(Fe&&Et(Fe,x));let We=!!s;i.set({mounted:!0}),r?(We&&A(),z()):vt||(m=!1,ne(!0));return}ae();let N=e.movesFocus&&!v&&g;g=!0,p=!1,m=!1,h="imperative",f=!1;let $=q?.(!1);o=$?.reason==="outside-press";let D=s?.el;u?.(),u=void 0,a&&A2(te());let j=R,K=C;if(C=void 0,!D||!vt){t.onOpenChange?.(!1,$),i.set({mounted:!1}),ne(!1,$);return}let oe=ft(),fe=t.trigger(),be=!oe||oe===D.ownerDocument.body||Et(D,oe)||!!a&&Za(a,oe)&&!(fe&&Et(fe,oe));t.onOpenChange?.(!1,$),r?.config.onClose?.();let Ee=w2(),_e=t.finalFocus?.()??"trigger",Ce=[D,...s?.backdrop?[s.backdrop]:[]];Ce.forEach(Re=>Lm(Re,!1));let ve=N===!0&&be&&vw(),ye=!1,G,se=()=>{ye=!0,l=c=void 0,i.set({mounted:!1}),A(),ne(!1,$)},J=VT(Ce,()=>{ve?G=se:se()});if(!ye){let Re=()=>{G=void 0,J()};l=Re,c=()=>{Re(),se()}}if(d?.(),d=void 0,!N||!be)return;if(N===!0){let Re=Fe=>{Q(D,j,!1,K,Fe);let We=ft();setTimeout(()=>{We&&!We.isConnected&&Ja()&&!Iu(Ee)&&Q(D,j,!1,void 0,Fe)})};ve?queueMicrotask(()=>{Iu(Ee)||Re(t.finalFocus?.()??_e),ve=!1,G?.()}):Re(_e);return}if(N==="unless-moved"){queueMicrotask(()=>{let Re=ft();!(Re&&Re!==D.ownerDocument.body&&!Et(D,Re))&&!Iu(Ee)&&Q(D,j,!1,K,_e)});return}let ge=()=>{Se(),clearTimeout(Pe),setTimeout(()=>{let Re=ft();(Ja()||Re&&Et(D,Re))&&Q(D,j,!1,K,_e)})},Se=He(window,"pointerup",ge,{capture:!0}),Pe=setTimeout(ge,1e3)});function Z(E,N,$=R,D=!1){let j=()=>$(N,D),K=()=>de(E,D);return P?[()=>x,j,X,K,t.trigger]:[X,()=>x,j,K,t.trigger]}let H=!1;function te(E=Du,N=!1){if(!H){H=!0;try{return Vm(Z(s?.el,E,R,N),E)}finally{H=!1}}}function de(E,N=!1){let $=L[0]?.node;if($?.isConnected&&!E?.contains($)){for(let ve of[...L.slice(1).map(ye=>ye.node),$.ownerDocument.body]){let ye=Is(ve).filter(se=>!E?.contains(se)),G=ye.find(se=>ui($,se)&&!$.contains(se))??ye.filter(se=>ui(se,$)).pop();if(G)return G}return}let D=L.findIndex((ve,ye)=>!ve.node.isConnected&&L[ye+1]?.node.isConnected);if(D===-1)return;let j=L[D],K=j.next?.deref(),oe=j.previous?.deref(),fe=L[D+1].node,be=ve=>!!ve?.isConnected&&ve.parentNode===fe,Ee=be(K)?K.previousElementSibling===(j.previous?oe:null):!j.next&&(j.previous?be(oe)&&!oe.nextElementSibling:!fe.firstElementChild);if(N&&!Ee)return;let _e=(ve,ye)=>ve.contains(ye)||ui(ve,ye),Ce=be(K)?ve=>_e(K,ve):be(oe)?ve=>ui(oe,ve)&&!oe.contains(ve):ve=>_e(fe,ve);for(let{node:ve}of L.slice(D+1)){let ye=Is(ve).filter(J=>!E?.contains(J)),G=be(oe)?ye.filter(J=>!_e(oe,J)||oe.contains(J)).pop():void 0,se=ye.find(Ce)??G??ye[0];if(se)return se}}function Q(E,N,$=!1,D,j=t.finalFocus?.()??"trigger"){if(j==="none")return;let K=fe=>{if(!Du(fe)||E.contains(fe))return!1;let be=fe.ownerDocument.getSelection(),Ee=D&&fe===x?be?.rangeCount&&fe.contains(be.anchorNode)?Gm(be):D:void 0;if(Cw(fe),ft()!==fe)return!1;if(Ee&&fe.contains(Ee.range.startContainer)){let{startContainer:_e,startOffset:Ce,endContainer:ve,endOffset:ye}=Ee.range;Ee.backward?be?.setBaseAndExtent(ve,ye,_e,Ce):be?.setBaseAndExtent(_e,Ce,ve,ye)}return!0},oe=Z(E,K,N,$);j!=="trigger"&&oe.unshift(()=>lE(j,E.ownerDocument)),Vm(oe,K)}function w(E,N){if(!p||!s||!i.get().open||!e.movesFocus)return;p=!1;let $=iE(h),D=h==="initial"&&e.focusOnMount||$==="popup"&&N?.()?"auto":$;if(D==="none")return;let j=()=>{if(!s||!i.get().open)return;let K=D==="popup"?s.el:E?.();if(!K||(Au(K),!s||!i.get().open))return;let oe=ft();if(!oe||!Et(K,oe)&&!Et(s.el,oe)){Au(s.el);return}aE(K)};y?requestAnimationFrame(()=>{let K=ft();(!s||!K||!Et(s.el,K))&&j()}):j()}function T(E,N,$){let D=[],j=t.trigger(),K=N.host?.()??E;ae(),h==="initial"&&!x&&ee(Y(E));let oe=E.hasAttribute("hidden");E.removeAttribute("hidden"),K.removeAttribute("hidden");let fe=s?.backdrop;if(fe){let le=F(fe,N.inline);D.push(()=>{le(),b(fe)})}if(!N.inline){K.setAttribute("popover","manual");try{K.showPopover()}catch{}let le=_&&ft();if(le&&Et(E,le))for(let[we,[Ze,ut]]of _)we.scrollTo({top:Ze,left:ut,behavior:"instant"})}if(_=void 0,($||oe)&&Qs.add(E),N.position&&t.position){let le=t.position(()=>N.anchor?.()??t.trigger(),E,N.position,()=>t.close("anchor-hidden",{focus:!1}));V=le.place,ie=le.follow,D.push(le,()=>V=ie=void 0),N.rendered&&D.push(N.rendered(le.follow))}!N.inline&&!vh()&&!K.style.zIndex&&(K.style.zIndex="2147483000"),D.push(yo(E,m?()=>{m=!1,ne(!0)}:void 0)),hd(E);let be=v?_h(!1):t.modal(),Ee=e.blur,_e=t.persistent?.()??[],Ce=(le,we)=>le===E&&!!we&&"clientX"in we&&Nu({x:we.clientX,y:we.clientY},E.getBoundingClientRect()),ve=X()??(!j&&x?.isConnected?x:void 0);(ve||!j)&&(L=[]);for(let le=ve??null;le&&le!==E.ownerDocument.body;le=le.parentElement){let{nextElementSibling:we,previousElementSibling:Ze}=le;L.push({node:le,next:we&&new WeakRef(we),previous:Ze&&new WeakRef(Ze)})}let ye={parent:t.parent?.()??(j?Ls(j):Cr().reverse().find(le=>{let we=$m.get(le)??le.el;return!!we&&mm(we,E)})),active:()=>i.get().open,exiting:()=>!i.get().open&&i.get().mounted,modal:be.consumeOutsidePress,blocking:typeof e.blocking=="function"?e.blocking(be):e.blocking,outsidePress:e.outsidePress,shield:e.shield,component:t.owner?.component,id:t.owner?.id,el:E,covers:le=>K.contains(le),contains:(le,we)=>E.contains(le)&&!Ce(le,we)||_e.some(Ze=>Ze.contains(le))||(t.contains?t.contains(le,we):!!t.trigger()?.contains(le)),overBackdrop:(le,we)=>o&&!!s?.backdrop&&!Nu({x:le,y:we},s.backdrop.getBoundingClientRect())&&Nu({x:le,y:we},E.getBoundingClientRect()),returnTarget:te,onOutsidePress:le=>{let we=le.composedPath()[0];t.close("outside-press",{event:le,focus:rE({type:le.type,focusable:!!we?.closest?.(oE),consumed:be.consumeOutsidePress})})},takesEscape:t.takesEscape,onEscape:k,onBlur:Ee==="never"?void 0:Ee==="always"?le=>t.close("window-blur",{event:le,focus:!1}):(le=>setTimeout(()=>{let we=Hm(E)??E.ownerDocument.activeElement;we?.tagName==="IFRAME"&&!E.contains(we)&&t.close("focus-out",{event:le,focus:!1})}))};a=ye,Ym.set(ye,[E,...fe?[fe]:[]]),$m.set(ye,K),D.push(L2(ye)),Uu.set(ye,{inside:le=>mm(le,E)||!!j&&le.contains(j),again:()=>{let le=ft();A();for(let we of[K,fe])try{we?.hidePopover()}catch{}z(),le&&le!==ft()&&le.focus({preventScroll:!0})}}),be.inertAndLock&&So.add(ye);for(let le of[t.onShow,N.onShow]){let we=le?.(ye);we&&D.push(we)}let G,se,J,ge=()=>{let le=[E,...s?.backdrop?[s.backdrop]:[],..._e];j&&e.keepTrigger&&le.push(j);for(let Ze of Cr())Ze!==ye&&Km(Ze,ye)&&le.push(...Ym.get(Ze)??[]);G=I2(E.ownerDocument,E);let we=X2(le);ye.keep=we.keep,u=se=we},Se=()=>{J?.(),se?.(),G?.(),u===se&&(u=void 0),se=G=ye.keep=void 0};be.inertAndLock&&(J=n_(()=>{if(J=void 0,!i.get().open)return;let le=ft();ge(),n()==="trap"&&le&&!Du(le)&&(p=!0,w(N.initialFocus,N.chosenFocus))})),B=()=>{let le=v?_h(!1):t.modal();ye.modal=le.consumeOutsidePress,ye.blocking=typeof e.blocking=="function"?e.blocking(le):e.blocking,le.inertAndLock?So.add(ye):So.delete(ye),le.inertAndLock&&!be.inertAndLock&&i.get().open?ge():!le.inertAndLock&&be.inertAndLock&&Se(),be=le},D.push(Se,()=>B=void 0);let Pe=new Set(Cr());for(let le=ye.parent;le;le=le.parent)Pe.add(le);Pe.delete(ye);for(let le of Pe)if(le.keep&&Km(ye,le))for(let we of[E,...fe?[fe]:[]])D.push(le.keep(we));if(n()==="flow"&&e.dismissOnFocusLoss){let le;D.push(He(E.ownerDocument,"mousedown",we=>{le=we,M=!1,setTimeout(()=>{le===we&&(le=void 0)})},{capture:!0}),He(E.ownerDocument,"focusin",we=>{M=!1;let Ze=Hm(E)??we.target;!i.get().open||Za(ye,Ze)||le&&ye.contains(Ze,le)||t.close("focus-out",{event:we,focus:!1})}),He(E,"focusout",we=>{!M||we.relatedTarget||setTimeout(()=>{let Ze=ft(E.ownerDocument);i.get().open&&!(Ze&&Za(ye,Ze))&&t.close("focus-out",{event:we,focus:!1})})}))}if(e.movesFocus){let le,we,Ze=wt=>{clearTimeout(we),we=setTimeout(()=>{let Pt=ft(E.ownerDocument);i.get().open&&Mo(wt)&&(!Pt||Mo(Pt))&&Au(E)})},ut=new MutationObserver(wt=>{if(!le)return;let Pt=le,Es=wt.some(Mr=>Mr.type==="attributes"&&Mr.target!==E&&Et(Mr.target,Pt));(!le.isConnected||Es&&Mo(le))&&(Ze(le),le=void 0)}),zn={childList:!0,subtree:!0,attributes:!0},Tn=wt=>{le=wt;for(let Pt=wt.getRootNode();Pt instanceof ShadowRoot&&Pt!==E.getRootNode();Pt=Pt.host.getRootNode())ut.observe(Pt,zn)};ut.observe(E,zn);let Ui=ft(E.ownerDocument);Ui&&Et(E,Ui)&&Tn(Ui);let Ts=wt=>qm.has(wt)?!1:(qm.add(wt),!0);D.push(He(E,"focusin",wt=>{Ts(wt)&&Tn(wt.composedPath()[0])}),He(E,"focusout",wt=>{Ts(wt)&&(le=void 0,wt.relatedTarget||Ze(wt.composedPath()[0]))}),()=>{ut.disconnect(),clearTimeout(we)})}if(D.push(eE(E,()=>n()==="trap")),e.closeWatcher){let le=cE(we=>(t.close("back",{event:we,focus:!0}),i.get().open));le&&(d=le,D.push(()=>{le(),d===le&&(d=void 0)}))}let Re,Fe=(le,we=le.target)=>{Re=le;let Ze=le.submitter,ut=Ze?.getAttribute("formmethod")??we.getAttribute("method");le.defaultPrevented||ut?.toLowerCase()!=="dialog"||Ls(we)!==ye||(le.preventDefault(),t.close("close-press",{event:le,focus:!0,returnValue:Ze?.value||void 0}))},We,U=le=>{let we=le.target;We=setTimeout(()=>Re!==le&&Fe(le,we))},it=E.getRootNode();it.addEventListener("submit",Fe),E.addEventListener("submit",U,!0),D.push(()=>{it.removeEventListener("submit",Fe),E.removeEventListener("submit",U,!0),clearTimeout(We)}),i.get().open&&!p&&n()==="trap"&&Ja()&&(p=!0);let lt=()=>{let le=Cr().filter(we=>we!==ye&&(we.order??0)<(ye.order??0)&&Uu.get(we)?.inside(K));for(let we of le){let Ze=Uu.get(we);le.some(ut=>ut!==we&&ut.el instanceof HTMLElement&&Ze.inside(ut.el))||Ze.again()}};return lt(),queueMicrotask(()=>a===ye&&lt()),queueMicrotask(()=>w(N.initialFocus,N.chosenFocus)),()=>{if(D.forEach(le=>le()),a===ye&&(a=void 0),!i.get().mounted&&(E.toggleAttribute("hidden",!0),!N.inline))try{K.hidePopover()}catch{}}}function z(E=!1){if(!r||s)return;let{el:N,config:$}=r;s={el:N,cleanup:()=>{},backdrop:$.backdrop?.()},s.cleanup=T(N,$,E)}function F(E,N=!1){if(E.removeAttribute("hidden"),N)return yo(E);E.setAttribute("popover","manual");try{E.showPopover()}catch{}return!vh()&&!E.style.zIndex&&(E.style.zIndex="2147483000"),yo(E)}function b(E){if(!i.get().mounted){E.toggleAttribute("hidden",!0);try{E.hidePopover()}catch{}}}function A(){if(!s)return;let{cleanup:E}=s;s=void 0,E()}function k(E){E.preventDefault(),t.onEscape?t.onEscape(E):t.close("escape-key",{event:E,focus:!0})}function I(E){if(M=E.key==="Tab",E.key==="Escape"&&a)return P2(a,E);if(E.key==="Escape"&&i.get().open&&!Cr().length&&!E.defaultPrevented&&!zr(E))return k(E);let N=s?.el;if(E.key!=="Tab"||!N)return;let $=n();if($==="native")return;if($==="close")return t.close("focus-out",{event:E,focus:!1});let D=Is(N),j=qo(N),K=j[0],oe=j.at(-1),fe=ft(),be=!K||fe===K||fe===N,Ee=!oe||fe===oe,_e=$==="trap"?Z2(D,N):[];if(_e.length){let ve=[..._e,...D.filter(Se=>!_e.includes(Se))],ye=ve.indexOf(fe),G=fe===N?ve.at(E.shiftKey?-1:0):ve.at((ye+(E.shiftKey?-1:1))%ve.length),se=_e.includes(fe)||!!G&&_e.includes(G),J=fe?.shadowRoot,ge=!E.shiftKey&&!!J&&Is(J).length>0;if(fe!==N&&(ye<0||!se||ge))return;E.preventDefault(),G?.focus({preventScroll:!0});return}if($==="trap"){if(E.shiftKey?be:Ee){E.preventDefault(),((E.shiftKey?oe:K)??N).focus({preventScroll:!0});return}let ve=D.indexOf(fe),ye=ve<0?void 0:D[ve+(E.shiftKey?-1:1)],G=ye&&!ye.checked?V1(ye):[];if(G.some(se=>se.checked)&&!G.includes(fe)){E.preventDefault(),ye?.focus({preventScroll:!0});return}setTimeout(()=>{let se=ft(N.ownerDocument);s?.el===N&&!(se&&(Et(N,se)||a&&Za(a,se)))&&((E.shiftKey?oe:K)??N).focus({preventScroll:!0})});return}let Ce=t.trigger()??(x?.isConnected?x:void 0);if(Ce){if(E.shiftKey&&be)E.preventDefault(),Ce.focus({preventScroll:!0});else if(!E.shiftKey&&Ee){let ve=J2(Ce,N);if(!ve)return;E.preventDefault(),ve.focus()}}}return{bind(E,N={}){let $=!1,D=bl(E),j=()=>{r={el:E,config:N},i.get().mounted&&(s&&s.el!==E&&A(),z(!0))};return E.isConnected?j():queueMicrotask(()=>{!$&&E.isConnected&&j()}),()=>{$=!0;let K=t.finalFocus?.()??"trigger";if(D(),r?.el===E&&(r=void 0,s?.el===E)){let oe=ft(),fe=i.get().open&&e.movesFocus&&!v&&(!oe||oe===E.ownerDocument.body||Et(E,oe)),be=R;if(c?.(),A(),fe){let Ee=C;C=void 0,queueMicrotask(()=>{!r&&!E.isConnected&&Ja()&&Q(E,be,!0,Ee,K)})}}}},keydown:I,triggerKeydown(E){let N=s?.el;E.key!=="Tab"||E.shiftKey||!N||!i.get().open||n()==="flow"&&(E.preventDefault(),(qo(N)[0]??N).focus({preventScroll:!0}))},opening(E,N){h=E,y=N?.type==="pointerdown",f=N?.type==="keydown"},opener:()=>h,observe(E){q=E},requestClose:(E,N)=>t.close(E,{event:N,focus:!0}),returnFocus(E){g=E},initialFocus:w,place:()=>V?.(),checkPlacement:()=>ie?.(),updateModal:()=>B?.(),layer:()=>a,element:()=>s?.el,mountedAs:he,backdrop(E){if(!s||s.backdrop===E)return()=>{};let{el:N}=s,$=r?.config.host?.()??N,D=!!r?.config.inline;s.backdrop=E;let j=F(E,D),K=ft();if(!D)try{$.hidePopover(),$.showPopover()}catch{}K&&K!==ft()&&K.focus({preventScroll:!0});let oe=a?.keep?.(E);return()=>{oe?.(),j(),s?.backdrop===E&&(s.backdrop=void 0),b(E)}}}}function hE(t){let e=t.labels;return e&&typeof e.item=="function"?[...e]:[]}function Zm(t,e){return N0(Promise.resolve({reason:t,source:ta(t,e)}))}function dE(t){let{popup:e,store:n,rules:i={}}=t,r="imperative",s="trigger-press",a,o,l;e.observe(g=>{let v=g?void 0:o??{reason:r,source:"programmatic"};if(o=void 0,!!v)return a?.resolve(v),a=void 0,v}),t.onDestroy(()=>{a?.resolve({reason:"unmount",source:"programmatic"}),a=void 0});function c(g){if(!a){let v;a={promise:N0(new Promise(x=>v=x)),resolve:v}}if(g&&!g.aborted){let v=()=>e.requestClose("imperative");g.addEventListener("abort",v,{once:!0}),a.promise.then(()=>g.removeEventListener("abort",v))}return a.promise}let u,d=(g,v)=>{let x=u;u=g;try{return t.change(g,v)}finally{u=x}};function h(g={},v){return p(g,v).result}function p(g,v){let{event:x,signal:_}=g;if(_?.aborted)return{opened:!1,result:Zm(r)};let S=g.reason??(x?s:r),M=v??S,C={...g,reason:M,payloadReason:S},P=!1,R=(L=g.by??"imperative")=>{l=g.anchor;let X=t.payload?.opening(g.trigger,g.payload,{reason:S,event:x});return e.opening(L,x),P=d(!0,{reason:M,event:x}),P||X?.(),P};return n.get().open?(e.opener()==="hover"&&g.by!=="hover"&&e.opening(g.by??"imperative",x),g.trigger===void 0&&t.payload?.reopening(g,{reason:S})&&g.anchor&&(l=g.anchor),i.reopen?.(C,R),{opened:P,result:c(_)}):(i.open?i.open(C,R):R(),{opened:P,result:P?c(_):Zm(M,x)})}function m(g={}){if(!n.get().open)return!1;let{event:v,returnValue:x}=g,_=g.reason??r;if(t.dismissal&&!t.dismissal.allows(_,v))return!1;let S=!1,M=()=>{o={reason:_,source:ta(_,v),returnValue:x},e.returnFocus(g.focus??t.returnFocus??!0);let C=d(!1,{reason:_,event:v,...x!==void 0&&{returnValue:x}});return C||(e.returnFocus(!0),o=void 0),S=C,C};return i.close?i.close({...g,reason:_},M):M(),S}function y({trigger:g,payload:v,anchor:x,reason:_,event:S}){l=x,t.payload?.handOver(g,v,{reason:_,event:S})}let f=(g,v)=>p({reason:r,event:v},g).opened;return{api:{isOpen:()=>n.get().open,setOpen:(g,{reason:v,event:x}={})=>g!==(u??n.get().open)&&(g?f(v,x):m({reason:v,event:x})),open:(g={})=>h({...g,reason:g.reason??r}),close:({reason:g,event:v,returnValue:x}={})=>m({reason:g,event:v,returnValue:x}),toggle:({reason:g,event:v}={})=>n.get().open?m({reason:g,event:v}):f(g,v)},show:h,attempt:p,hide:m,takeOver:y,result:c,anchor:()=>l}}function $1(t,e){let n=t,{store:i,element:r,options:s}=n,{preset:a}=e,o=e.slot??"content",l=e.trigger??"trigger",c=f1(n),u=Y=>Y!==void 0&&n.props(o,Y)||di(n,o)[0]?.props||n.props(o)||{},d=()=>{if(v?.trigger)return v.trigger();let Y=i.get().trigger;return Y!==null&&r(l,Y)||r(l)},h=null,p,m=()=>{let Y=i.get().trigger;if(v?.trigger||Y===null||Y===h)return d();let ee=p??di(n,l).length<=1;return r(l,Y)??(ee?r(l):void 0)},y=i.get().open;i.subscribe(()=>{let{open:Y,trigger:ee}=i.get();Y!==y&&(y=Y,Y&&(h=ee!==null&&!r(l,ee)?ee:null,p=di(n,l).length<=1))});function f(Y){for(let ee of n.parts())if(ee.slot===l&&ee.key!==Y&&ee.el?.isConnected)return ee.key}let g={label:n.label,role:e.role??a.role,store:i,options:s,onOptions:n.onOptions,onDestroy:n.onDestroy,element:r,parts:n.parts,preset:a,get popup(){return B},get control(){return q},triggerElement:d,triggerSlot:l,nextTrigger:f,firstTrigger(){for(let Y of n.parts())if(Y.slot===l)return f()??Y.key},triggerDisabled:Y=>!!n.props(l,Y)?.disabled,contentProps:u},v=g.rules=e.rules?.(g),x=a.dismissal?.(s,v),_=a.presentation?.(g,x),S=a.press?.(g),M=a.group?.(g),C=a.hover?.(g,M),P=a.focus?.(g),R=a.triggerName?.(g),L=a.modality?.(g);a.resetStyles?.prepare(n.label,o),a.placement?.prepare();function X(Y,ee){if(a.modal!==void 0)return{modal:Y.modal??(ee.presentation==="sheet"?!0:a.modal)}}function V(){let Y=X(s(),i.get());Y&&i.set(Y)}function ie(Y,ee){v?.dismiss?v.dismiss(Y,ee):q.hide({reason:Y,...ee})}let B=uE({...e.behavior,preset:a.behavior,position:a.placement?.position,owner:{component:n.label,id:n.id},store:i,trigger:d,returnTrigger:m,contains:(Y,ee)=>v?.contains?v.contains(Y,ee):!!d()?.contains(Y)||!!S?.contains(Y,ee),close:ie,modal:()=>v?.modal?.()??_h(i.get().modal),parent:()=>v?.parent?.(),persistent:()=>v?.persistent?.()??[],finalFocus:()=>u().finalFocus,takesEscape:v?.takesEscape,onEscape:Y=>v?.onEscape?v.onEscape(Y):ie("escape-key",{event:Y,focus:!0}),onShow(Y){let ee=v?.onShow?.(Y),ce=L&&B.element();if(!ce)return ee;let ae=L(ce);return()=>{ee?.(),ae()}},onOpenChange(Y,ee){if(v?.onOpenChange?.(Y,ee),M?.change(Y),C?.change(Y),Y){_?.open(),V();return}C?.clear(),P?.clear()},onOpenChangeComplete(Y,ee){v?.onOpenChangeComplete?.(Y,ee),s().onOpenChangeComplete?.(Y)}}),q=dE({dismissal:x,popup:B,store:i,payload:a.payload?.(i,(Y,ee)=>c("payload",Y,ee)),change:(Y,ee)=>c("open",Y,{...ee,...v?.details?.()}),onDestroy:n.onDestroy,get returnFocus(){return v?.returnFocus},rules:{open(Y,ee){C?.clear(),M?.opening(Y.event),v?.open?v.open(Y,ee):ee()},reopen(Y){if(C?.clear(),v?.reopen)return v.reopen(Y);let{trigger:ee,payload:ce,payloadReason:ae,event:re}=Y;ee!==void 0&&ee!==i.get().trigger&&q.takeOver({trigger:ee,payload:ce,reason:ae,event:re})},close(Y,ee){return C?.closing(),v?.close?v.close(Y,ee):ee()}}});V(),id(n,["modal"],(Y,ee,ce)=>X(ce,{...ee,...Y}));let ne=i.get().modal;i.subscribe(()=>{let{modal:Y}=i.get();Y!==ne&&(ne=Y,B.updateModal())});let he={dismissal:x,presentation:_,press:S,group:M,hover:C,focus:P,triggerName:R,rules:v};return{...q.api,getPayload:()=>i.get().payload,focus:()=>d()?.focus(),internal:Object.assign(g,he)}}function xd(t,e={}){let n=()=>t().dismissible!==!1,i=(r,s)=>t().onDismissAttempt?.({reason:r,event:s});return{allows(r,s){let a=e.refusal?.(r)??(P0(r)&&!n()?"attempt":void 0);return a?(a==="attempt"&&r!=="focus-out"&&r!=="window-blur"&&(i(r,s),e.refused?.(r)),!1):!0},sheet:{dismissible:n,onDismissAttempt:r=>i("swipe",r)}}}Wt();Hh();var Jm;function pE(){return Jm??=typeof CSS<"u"&&typeof CSS.supports=="function"&&["position-anchor: --a","position-try-fallbacks: flip-y","position-visibility: always"].every(t=>CSS.supports(t)),Jm}var K1=t=>{let e=document.documentElement;return!t.x&&!t.y&&Math.abs(t.width-e.clientWidth)<1&&Math.abs(t.height-e.clientHeight)<1};function fE(t,e,n,i,r){if(!pE()||t.getRootNode()!==n.getRootNode()||!(e.width||e.height)||!K1(r))return!1;let s=a=>a.split(",").some(o=>parseFloat(o)>0);return!s(i.transitionDuration)&&(i.animationName==="none"||!s(i.animationDuration))}function mE(t,e,n,i,r){let{sideOffset:s,alignOffset:a,collisionPadding:o}=i,l=e==="top"||e==="bottom",[c,u]=l?["left","right"]:["top","bottom"],d=l?r.width:r.height,h=n==="start"?`anchor(${c}) + ${a}px`:n==="end"?`anchor(${u}) - ${d+a}px`:`anchor(center) - ${d/2-a}px`,p=Gh[e];return{[p]:`round(anchor(${e}), 1px)`,[e]:"auto",[`margin-${p}`]:`${s}px`,[`margin-${e}`]:`${o}px`,[c]:`round(min(max(${h}, min(${o}px, anchor(${u}))), max(100% - ${d+o}px, anchor(${c}) - ${d}px)), 1px)`,"position-anchor":t,"position-try-fallbacks":l?"flip-y":"flip-x","position-visibility":"always"}}var Mh=new WeakMap,gE=globalThis[Symbol.for("ui-sdk.anchor-names@1")]??={count:0};function Qm(t){let e=Mh.get(t);if(e||(e=`--ui-anchor-${++gE.count}`,Mh.set(t,e)),!t.style.getPropertyValue("anchor-name").split(",").some(n=>n.trim()===e)){let n=getComputedStyle(t).getPropertyValue("anchor-name");t.style.setProperty("anchor-name",n&&n!=="none"?`${n}, ${e}`:e)}return e}function vE(t){let e=Mh.get(t),n=t.style.getPropertyValue("anchor-name").split(",").map(i=>i.trim()).filter(i=>i&&i!==e);n.length?t.style.setProperty("anchor-name",n.join(", ")):t.style.removeProperty("anchor-name"),t.getAttribute("style")||t.removeAttribute("style")}var Lr=new Map,Z1=()=>{},Fu=Z1,J1=t=>Lr.forEach((e,n)=>t.target instanceof Node&&e?.contains(t.target)||n()),Q1=t=>Lr.forEach((e,n)=>t.some(i=>i.attributeName!="aria-activedescendant"&&!e?.contains(i.target))&&n());function yE(){let t=new AbortController,e={capture:!0,passive:!0,signal:t.signal},n=[[document,["scroll","load","input","pointermove","focusin","transitionstart","animationstart"]],[window,["resize"]],[window.visualViewport,["resize","scroll"]],[document.fonts,["loadingdone"]]];for(let[r,s]of n)for(let a of s)r?.addEventListener(a,J1,e);let i=new MutationObserver(Q1);return i.observe(document,{subtree:!0,childList:!0,attributes:!0,characterData:!0}),()=>{t.abort(),i.disconnect()}}var eo=new Map;function xE(t){let e=new AbortController,n={capture:!0,passive:!0,signal:e.signal};for(let r of["scroll","load","transitionstart","animationstart"])t.addEventListener(r,J1,n);let i=new MutationObserver(Q1);return i.observe(t,{subtree:!0,childList:!0,attributes:!0,characterData:!0}),()=>{e.abort(),i.disconnect()}}function bE(t){let e=[];for(let n=t;n;)n.nodeType===11&&"host"in n?(e.push(n),n=n.host):n=n.assignedSlot??n.parentNode;return e}function _E(t){let e=[...t];for(let n of e){let i=eo.get(n)??{count:0,stop:xE(n)};i.count++,eo.set(n,i)}return()=>{for(let n of e.splice(0)){let i=eo.get(n);--i.count||(i.stop(),eo.delete(n))}}}function ME(t,e){Lr.size||(Fu=yE());let n=typeof ResizeObserver=="function"?new ResizeObserver(t):void 0;return e&&n?.observe(e),Lr.set(t,n&&e),()=>{n?.disconnect(),Lr.delete(t),!Lr.size&&(Fu(),Fu=Z1)}}Hh();qt();function SE(t){let e=t;if(!t.getClientRects().length&&(getComputedStyle(t).display!=="contents"||(e=t.ownerDocument.createRange(),e.selectNodeContents(t),!e.getClientRects().length)))return;let{x:n,y:i,width:r,height:s}=e.getBoundingClientRect();return{x:n,y:i,width:r,height:s}}function wE(t){let e="getBoundingClientRect"in t?t.getBoundingClientRect():{width:0,height:0,...t};return{x:e.x,y:e.y,width:e.width,height:e.height,left:e.x,top:e.y,right:e.x+e.width,bottom:e.y+e.height}}var Oi=t=>t==="top"||t==="bottom";function eg(t,e,n,i,r){let{sideOffset:s,alignOffset:a}=r,o=n==="top"||n==="bottom",l=0,c=0;return n==="bottom"&&(c=t.y+t.height+s),n==="top"&&(c=t.y-e.height-s),n==="right"&&(l=t.x+t.width+s),n==="left"&&(l=t.x-e.width-s),o?(i==="start"&&(l=t.x+a),i==="center"&&(l=t.x+t.width/2-e.width/2+a),i==="end"&&(l=t.x+t.width-e.width-a)):(i==="start"&&(c=t.y+a),i==="center"&&(c=t.y+t.height/2-e.height/2+a),i==="end"&&(c=t.y+t.height-e.height-a)),{x:l,y:c}}function ku(t,e,n,i,r){return t==="bottom"?e.y+n.height-(i.y+i.height-r):t==="top"?i.y+r-e.y:t==="right"?e.x+n.width-(i.x+i.width-r):i.x+r-e.x}function TE(t,e,n,i){let{sideOffset:r,collisionPadding:s}=i,a=t==="bottom"?n.y+n.height-s-(e.y+e.height+r):t==="top"?e.y-r-s-n.y:n.height-s*2,o=t==="right"?n.x+n.width-s-(e.x+e.width+r):t==="left"?e.x-r-s-n.x:n.width-s*2;return{width:Math.max(0,o),height:Math.max(0,a)}}var ev=(t,e,n=!1)=>n&&Oi(t)&&e!=="center"?e==="start"?"end":"start":e,ai=(t,e,n)=>Math.min(Math.max(t,e),Math.max(e,n));function to(t,e,n,i){let r={x:0,y:0,...n},s={...i,side:Vh(i.side,i.rtl)},a=ev(s.side,s.align,s.rtl),o=s.side,l=eg(t,e,o,a,s),c=ku(o,l,e,r,s.collisionPadding);if(c>0){let p=Gh[o],m=eg(t,e,p,a,s);ku(p,m,e,r,s.collisionPadding)<c&&(o=p,l=m)}let u=s.collisionPadding,d=TE(o,t,r,s),h=!1;if(ku(o,l,e,r,u)>0&&((o==="top"||o==="bottom")&&e.height&&(t.height>=e.height||s.inside)?(h=!0,l.y=ai(ai(l.y,r.y+u,r.y+r.height-e.height-u),t.y,t.y+t.height-e.height),d.height=Math.max(0,r.height-u*2)):(o==="left"||o==="right")&&e.width&&(t.width>=e.width||s.inside)&&(h=!0,l.x=ai(ai(l.x,r.x+u,r.x+r.width-e.width-u),t.x,t.x+t.width-e.width),d.width=Math.max(0,r.width-u*2))),o==="top"||o==="bottom"){let p=ai(l.x,r.x+u,r.x+r.width-e.width-u);l.x=p===l.x?p:ai(p,t.x-e.width,t.x+t.width)}else{let p=ai(l.y,r.y+u,r.y+r.height-e.height-u);l.y=p===l.y?p:ai(p,t.y-e.height,t.y+t.height)}return{...l,side:o,align:s.align,available:d,inside:h}}var EE=3,AE=500,tv=["--available-height","--available-width"],tg=!1;function CE(){tg||(tg=!0,Oh(()=>zg(tv)))}function ng(t){let e=new Map,n=(i,r)=>e.get(i)===r?!1:(e.set(i,r),!0);return{style(i,r){n(`style:${i}`,r)&&t.style.setProperty(i,r)},attribute(i,r){n(i,r)&&(r===null?t.removeAttribute(i):t.setAttribute(i,r))},reset:()=>e.clear()}}function RE(){let t=window.visualViewport;return{x:t?.offsetLeft??0,y:t?.offsetTop??0,width:t?.width??document.documentElement.clientWidth,height:t?.height??document.documentElement.clientHeight}}function PE(t,e,n={},i){let r=()=>typeof n=="function"?n():n,s=()=>typeof t=="function"?t():t,a=ce=>({side:ce.side??"bottom",align:ce.align??"start",sideOffset:Number(ce.sideOffset??4),alignOffset:Number(ce.alignOffset??0),collisionPadding:Number(ce.collisionPadding??8)});zg(tv),Object.assign(e.style,{position:"fixed",inset:"auto",margin:"0",left:"0",top:"0"});let o=ng(e),l=getComputedStyle(e),c,u="",d="",h=!1,p,m=!1,y=!1,f=[],g=()=>{},v=!1,x,_={left:"0",top:"0"},S,M=new Set;function C(ce={left:"0",top:"0"}){x&&vE(x.anchor),x=void 0;for(let ae of M)o.style(ae,"");M.clear(),u="",o.style("inset","auto"),o.style("margin","0"),o.style("left",ce.left),o.style("top",ce.top)}function P(){if(y)return!1;let ce=r(),ae=a(ce),re=Number(ce.arrowPadding??6),Z=s();if(!Z)return!1;let H="nodeType"in Z?Z:void 0,te=H&&SE(H);if(H&&h&&(!H.isConnected||!te))return x&&C(_),H.isConnected&&p===H&&(p=void 0,i?.()),!1;p=te?H:void 0;let de=H?bE(H):[];(de.length!==f.length||de.some((U,it)=>U!==f[it]))&&(g(),f=de,g=_E(de)),m=!H&&"getBoundingClientRect"in Z;let Q=RE();if(x&&(H!==x.anchor||!K1(Q))&&C(),v)x&&Qm(x.anchor);else if(v=!0,H&&te&&fE(H,te,e,l,Q))x={anchor:H,name:Qm(H)};else for(let U of LE)e.style.getPropertyValue(U)&&e.style.removeProperty(U);let w=!h,T=w&&Qs.has(e),z=e.style.transition;w&&!T&&(e.style.transition="none");let F=wE(te??Z),b={width:e.offsetWidth,height:e.offsetHeight},A=Ou(ce),k=A?{width:A.offsetWidth,height:A.offsetHeight}:void 0,I=`${F.x},${F.y},${F.width},${F.height},${Q.x},${Q.y},${Q.width},${Q.height},${ae.side},${ae.align},${ae.sideOffset},${ae.alignOffset},${ae.collisionPadding}`,E=`${e.scrollWidth},${e.scrollHeight}`,N=`${I},${b.width},${b.height},${E},${k?.width??""},${k?.height??""},${re}`;if(N===u&&(!A||A===c?.el))return!1;u=N;let $={left:e.clientLeft,top:e.clientTop,width:e.clientWidth,height:e.clientHeight},D=l.direction==="rtl",j=rg(l,b);if(x){let U=Vh(ae.side,D),it=mE(x.name,U,ev(U,ae.align,D),ae,j);for(let[lt,le]of Object.entries(it))M.add(lt),o.style(lt,le)}let K=DE(e.getBoundingClientRect(),j,l),{scale:oe}=K,fe={width:j.width*oe.x,height:j.height*oe.y},be={...ae,inside:d===I,sideOffset:ae.sideOffset*(Oi(ae.side)?oe.y:oe.x),alignOffset:ae.alignOffset*(Oi(ae.side)?oe.x:oe.y),rtl:D},Ee={x:F.x,y:F.y,width:F.width,height:F.height},_e=to(Ee,fe,Q,be),Ce=Oi(_e.side),ve=Ce?"height":"width",ye=Ce?"--available-height":"--available-width",G=e.style.getPropertyValue(ye),se=!1;if(j[ve]>=parseFloat(G)-1){let U=to(Ee,{...fe,[ve]:fe[ve]+1},Q,be);if(U.side!==_e.side){let it=Ce?oe.y:oe.x;e.style.setProperty(ye,`${U.available[ve]/it}px`);let lt=rg(l,{width:e.offsetWidth,height:e.offsetHeight});e.style.setProperty(ye,G);let le={...fe,[ve]:lt[ve]*it},we=to(Ee,le,Q,be);we.side!==_e.side&&(fe=le,_e=we,se=!0)}}d=_e.inside?I:"";let J=S;S=Ee;let ge=U=>Math.abs(K.x-U.x)<=1&&Math.abs(K.y-U.y)<=1;if(x){let U=ge(_e),it=!U&&(se||!!J&&ge(to(J,fe,Q,be)));if(!U&&!it)return C(),T||(e.style.transition=z),P();it&&(u=""),_={left:`${parseFloat(l.left)+parseFloat(l.marginLeft)}px`,top:`${parseFloat(l.top)+parseFloat(l.marginTop)}px`}}else{let U={x:K.x-(parseFloat(l.left)||0)*oe.x,y:K.y-(parseFloat(l.top)||0)*oe.y},it=e.ownerDocument.defaultView?.devicePixelRatio||1,lt=le=>Math.round(le*it)/it;o.style("left",`${lt((_e.x-U.x)/oe.x)}px`),o.style("top",`${lt((_e.y-U.y)/oe.y)}px`)}let Se=Oi(_e.side)?oe.x:oe.y;w&&(h=!0,T||(l.left,e.style.transition=z)),o.attribute("data-side",_e.side),o.attribute("data-align",_e.align),o.style("--available-height",`${_e.available.height/oe.y}px`),o.style("--available-width",`${_e.available.width/oe.x}px`),o.style("--anchor-width",`${F.width/oe.x}px`),o.style("--anchor-height",`${F.height/oe.y}px`);let[Pe,Re]=FE(_e.side,_e.align,D,F,fe,_e);o.style("--transform-origin",`${Math.round(Pe/oe.x)}px ${Math.round(Re/oe.y)}px`);let Fe={x:_e.x+$.left*oe.x,y:_e.y+$.top*oe.y,width:$.width*oe.x,height:$.height*oe.y},We=UE(F,Fe,_e.side,re*Se);if(o.style("--arrow-offset",`${Math.round(We/Se)}px`),A&&k){let U={...Fe,...fe},it={width:k.width*oe.x,height:k.height*oe.y},lt=NE(F,U,it,_e.side,re*Se),le=Math.round(lt.offset/Se);c?.el!==A&&(c={el:A,write:ng(A)});let{write:we}=c;we.style("position","absolute"),we.style("left",Oi(_e.side)?`${le}px`:""),we.style("top",Oi(_e.side)?"":`${le}px`),we.attribute("data-side",_e.side),we.attribute("data-align",_e.align),we.attribute("data-arrow-clamped",lt.clamped?"":null)}return!0}let R=0,L=0;function X(){R=0,L=P()?0:L+1,(L<EE||m)&&(R=requestAnimationFrame(X))}function V(){L=0,R||=requestAnimationFrame(X)}let ie=ME(V,e),B=setInterval(()=>R||P()&&V(),AE);P(),V();let q=()=>{cancelAnimationFrame(R),clearInterval(B),ie(),g(),f=[],y=!0},ne=r(),he=ig(ne),Y=Ou(ne);function ee(){let ce=r(),ae=ig(ce),re=Ou(ce);ae===he&&re===Y||(he=ae,Y=re,V())}return Object.assign(q,{follow:ee,place(){h=!1,u="",o.reset(),c?.write.reset(),P()}})}var LE=["position-anchor","position-try-fallbacks","position-visibility"],Ou=t=>typeof t.arrow=="function"?t.arrow():t.arrow,ig=t=>[t.side,t.align,t.sideOffset,t.alignOffset,t.collisionPadding,t.arrowPadding].join();function rg(t,e){let n=o=>parseFloat(t.getPropertyValue(o))||0,i=(o,l)=>t.boxSizing==="border-box"?0:n(`padding-${o}`)+n(`padding-${l}`)+n(`border-${o}-width`)+n(`border-${l}-width`),r=parseFloat(t.width)+i("left","right"),s=parseFloat(t.height)+i("top","bottom"),a={width:Math.abs(r-e.width)<1,height:Math.abs(s-e.height)<1};return{width:a.width?r:e.width,height:a.height?s:e.height,exact:a}}var IE=t=>{let e=parseFloat(t)||0;return t.endsWith("turn")?e*2*Math.PI:t.endsWith("grad")?e*Math.PI/200:t.endsWith("rad")?e:e*Math.PI/180},no=(t,e,n=!1)=>e>.01&&Math.abs(t-e)>=(n?.05:1)?t/e:1;function DE(t,e,n){let i=!!n.translate&&n.translate!=="none",r=!!n.rotate&&n.rotate!=="none",s=!!n.scale&&n.scale!=="none",a=!!n.transform&&n.transform!=="none";if(!i&&!r&&!s&&!a)return{x:t.x,y:t.y,scale:{x:no(t.width,e.width,e.exact?.width),y:no(t.height,e.height,e.exact?.height)}};let[o=0,l=0]=n.transformOrigin.split(" ").map(z=>parseFloat(z)||0),c=(z,F)=>z?z.endsWith("%")?parseFloat(z)/100*F:parseFloat(z)||0:0,u=i?n.translate.split(" "):[],d=c(u[0],e.width),h=c(u[1],e.height),p=r?n.rotate.split(" "):[],m={x:[1,0,0],y:[0,1,0],z:[0,0,1]}[p[0]],[y,f,g]=m??(p.length===4?p.slice(0,3).map(parseFloat):[0,0,1]),v=Math.hypot(y,f,g)||1,[x,_,S]=[y/v,f/v,g/v],M=p.length?IE(p[p.length-1]):0,[C,P]=[Math.cos(M),Math.sin(M)],R=[C+(1-C)*x*x,(1-C)*x*_-P*S,(1-C)*x*_+P*S,C+(1-C)*_*_],[L=1,X=L]=s?n.scale.split(" ").map(parseFloat):[],V=a?/^matrix(3d)?\((.*)\)$/.exec(n.transform):null,ie=V?.[2].split(",").map(parseFloat)??[],[B,q,ne,he,Y,ee,ce,ae,re]=V?V[1]?[ie[0],ie[1],ie[4],ie[5],ie[12],ie[13],ie[3],ie[7],ie[15]]:[...ie,0,0,1]:[1,0,0,1,0,0,0,0,1],Z=(z,F)=>{let[b,A]=[z-o,F-l],k=ce*b+ae*A+re||1,I=L*(B*b+ne*A+Y)/k,E=X*(q*b+he*A+ee)/k;return[o+d+R[0]*I+R[1]*E,l+h+R[2]*I+R[3]*E]},H=[Z(0,0),Z(e.width,0),Z(0,e.height),Z(e.width,e.height)],te=H.map(([z])=>z),de=H.map(([,z])=>z),Q=Math.min(...te),w=Math.min(...de),T={x:no(t.width,Math.max(...te)-Q,e.exact?.width),y:no(t.height,Math.max(...de)-w,e.exact?.height)};return{x:t.x-T.x*Q,y:t.y-T.y*w,scale:T}}function NE(t,e,n,i,r){let s=i==="top"||i==="bottom",a=s?n.width:n.height,o=(s?t.x+t.width/2-e.x:t.y+t.height/2-e.y)-a/2,l=(s?e.width:e.height)-a-r,c=Math.max(r,Math.min(o,l));return{offset:Math.round(c),clamped:Math.abs(c-o)>.5}}function UE(t,e,n,i){let r=n==="top"||n==="bottom",s=r?t.x+t.width/2-e.x:t.y+t.height/2-e.y,a=r?e.width:e.height;return Math.round(Math.min(Math.max(s,i),Math.max(i,a-i)))}function FE(t,e,n,i,r,s){if(t==="top"||t==="bottom"){let o=n?i.right-s.x:i.left-s.x,l=n?i.left-s.x:i.right-s.x,c=e==="center"?i.left+i.width/2-s.x:e==="start"?o:l;return s.inside?[c,t==="bottom"?0:r.height]:[c,(t==="bottom"?i.bottom:i.top)-s.y]}let a=e==="center"?i.top+i.height/2-s.y:e==="start"?i.top-s.y:i.bottom-s.y;return s.inside?[t==="right"?0:r.width,a]:[(t==="right"?i.right:i.left)-s.x,a]}var kE=new WeakMap;function OE(t){return kE.get(t)?.()}function BE(t,e){let n=t.ownerDocument.defaultView?.getComputedStyle(t).display;return!!n&&n!=="inline"&&(!n.startsWith("inline")||!!e.trim())}var zE=[["button","button"],["a[href]","link"],["input[type=checkbox][switch]","switch"],["input[type=checkbox]","checkbox"],["input[type=radio]","radio"],["input[type=range]","slider"],["dialog","dialog"],["h1, h2, h3, h4, h5, h6","heading"]],VE=new Set(["button","cell","checkbox","columnheader","gridcell","heading","link","menuitem","menuitemcheckbox","menuitemradio","option","radio","row","rowheader","switch","tab","treeitem"]);function GE(t){return t.getAttribute("role")?.trim().split(/\s+/)[0]||(zE.find(([n])=>t.matches(n))?.[1]??"")}function sg(t){if(t.hasAttribute("hidden")||t.getAttribute("aria-hidden")==="true")return!0;let e=t.ownerDocument.defaultView?.getComputedStyle(t);return e?.display==="none"||e?.visibility==="hidden"}function HE(t,e){return t.getRootNode().getElementById?.(e)??null}function nv(t){return(t.getAttribute("aria-labelledby")??"").split(/\s+/).map(e=>e&&HE(t,e)).filter(e=>!!e).map(e=>e.getAttribute("aria-label")??ia(e,!0)).join(" ")}function iv(t){if(t.localName==="img")return t.getAttribute("alt")??"";if(t.localName==="fieldset"){let e=[...t.children].find(n=>n.localName==="legend");return e?ia(e):""}return t.localName!=="svg"?"":[...t.children].find(e=>e.localName==="title")?.textContent??""}function WE(t,e,n){if(t.matches("input, select, textarea"))return"";let i=!e&&nv(t)||t.getAttribute("aria-label")?.trim()||iv(t);if(i)return` ${i} `;if(t.localName==="svg")return"";let r=ia(t,e,n),s=t.getAttribute("title");return r||(s?` ${s} `:"")}function ia(t,e=!1,n){let i="";for(let r of t.childNodes)if(r.nodeType===Node.TEXT_NODE)i+=r.nodeValue;else if(r.nodeType===Node.ELEMENT_NODE){if(n??=sg(t),!n&&sg(r))continue;let s=WE(r,e,n);i+=BE(r,s)?` ${s} `:s}return i}var jE=t=>t.replace(/\s+/g," ").trim(),XE=t=>hE(t).map(e=>ia(e)).join(" "),qE=t=>t.getAttribute("aria-label")??"",YE=t=>VE.has(GE(t))?ia(t):"",$E=t=>t.getAttribute("title")??"",KE=[nv,qE,XE,iv,YE,$E];function ZE(t,e){for(let n of e){let i=jE(n(t));if(i)return i}return""}function rv(t){return ZE(t,KE)}function sv(t,e="auto",n){if(e!=="none"){if(e==="content")return t;if(e==="auto"){let i=qo(t)[0],r=i&&OE(i);return n?.()??(r&&Et(t,r)?r:i)??t}return typeof e=="function"?e()??t:typeof e=="string"?t.querySelector(e)??t:vt&&e instanceof HTMLElement?e:t}}function av(t,e,n){if(typeof e!="string")return e??n();let i=t.getRootNode();return(i===t.ownerDocument?null:i.querySelector(e))??t.ownerDocument.querySelector(e)}function ov(t,e,n){return{side:t.side??e.side??"bottom",align:t.align??e.align,sideOffset:t.sideOffset??e.sideOffset??4,alignOffset:t.alignOffset??e.alignOffset??0,collisionPadding:t.collisionPadding,arrow:n,arrowPadding:t.arrowPadding}}var JE={position:PE,prepare:()=>dl(CE),anchor:av,options:ov};function lv(t){let{store:e,preset:n}=t;function i(r,s,a){if(s.disabled)return;let o=G1(a);if(!e.get().open)return t.control.show({event:a,by:o,reason:"trigger-press",trigger:r,payload:s.payload});let l=e.get().trigger;if(l!==null&&l!==r)return t.control.takeOver({trigger:r,payload:s.payload,reason:"trigger-press",event:a});if(t.popup.opener()==="hover")return t.control.show({event:a,by:o});t.control.hide({reason:"trigger-press",event:a})}return{press:i,contains:(r,s)=>!!s&&di(t,t.triggerSlot).some(({el:a,props:o})=>a.contains(r)&&!o.disabled),initialFocus:sv,contentAttrs:(r,s,a)=>({"aria-labelledby":a?r.titled?`${s}-title`:r.named?void 0:`${s}-trigger`:void 0,"aria-describedby":r.described?`${s}-description`:void 0,"aria-modal":(a==="dialog"||a==="alertdialog")&&r.modal===!0?"true":void 0,"data-presentation":n.presentation&&r.presentation}),triggerAttrs(r,s,a,o,l){let c=l==="menu"||l==="listbox"?l:l&&"dialog";return{...W1(r,s,c??"",a,t.firstTrigger()),"aria-haspopup":c,type:"button",...j1(o)}}}}var QE=t=>t&&rv(t)||void 0;function cv(t){return{contentAttrs:(e,n)=>({"aria-labelledby":e.titled!==!1?`${n}-title`:void 0,"aria-label":e.titled===!1?QE(t.triggerElement()):void 0,"aria-modal":e.modal===!0?"true":void 0})}}var ag=new Map;function og(t,e){let n=`${t}-${e}`,i=ag.get(n);return i||(i=[`[data-slot="${n}"]`,`[data-slot="${t}-backdrop"]`],ag.set(n,i)),i}var bd={prepare(t,e){let n=og(t,e);dl(()=>Xm(n))},prepareClient(t,e){Xm(og(t,e))},bind(t){Y1(t.ownerDocument,[`[data-slot="${t.getAttribute("data-slot")}"]`])}};function eA(t){return e=>Pw(e,Rw(t.popup.opener()),()=>t.rules?.modalityKeys?t.rules.modalityKeys():[t.triggerElement()])}function uv(t,e){return{opening(n,i,r){let s={trigger:t.get().trigger,payload:t.get().payload};return n!==void 0&&t.set({trigger:n}),e(i,r),()=>{t.set({trigger:s.trigger}),e(s.payload,r)||t.set({payload:s.payload})}},handOver(n,i,r){t.set({trigger:n}),e(i,r)},reopening(n,i){return"payload"in n&&e(n.payload,i)}}}Wt();var hv,lg=()=>hv??=Promise.resolve().then(()=>(PM(),M0)),dv=t=>vt&&typeof matchMedia=="function"&&matchMedia(t).matches;function tA(){return dv("(max-width: 640px) and (pointer: coarse)")}function nA(t,e,n,i,r){let s=()=>{let l=n();return l==="sheet"||l==="auto"&&tA()?"sheet":i},a=()=>t.set({presentation:s()}),o=n();return o==="sheet"&&a(),vt&&!hv&&(o==="sheet"||o==="auto"&&dv("(pointer: coarse)"))&&(window.requestIdleCallback??setTimeout)(()=>lg().then(l=>l.prepareVariables())),{open:a,resolve:s,bind(l,c){let u=e();if(n()==="auto"&&u.opener()==="initial"&&t.get().open&&queueMicrotask(a),t.get().presentation!=="sheet")return u.bind(l,c);let d,h=!1,p=()=>l.hidden||(l.hidden=!0),m=new MutationObserver(p),y=g=>{m.disconnect(),h||(d=g())};lg().then(({presentSheet:g})=>y(()=>g(l,u,{...r?.sheet,...c})),()=>y(()=>u.bind(l,c))),p(),m.observe(l,{attributeFilter:["hidden"]});let f=bl(l);return()=>{h=!0,m.disconnect(),f(),d?.()}}}}function pv(t,e){let n=t.preset.behavior==="dialog";return n&&t.store.set({presentation:"dialog"}),nA(t.store,()=>t.popup,()=>t.rules?.presentation?t.rules.presentation():t.options().presentation,n?"dialog":"popover",e)}var iA={payload:uv,behavior:"dialog",role:"dialog",dismissal:xd,modal:!0,presentation:pv,press:lv,triggerName:cv,resetStyles:bd},rA={payload:uv,behavior:"dialog",role:"alertdialog",dismissal:xd,press:lv,triggerName:cv,resetStyles:bd},sA={behavior:"select",modal:"pointer",dismissal:xd,placement:JE,presentation:pv,modality:eA};qt();var cg=new WeakMap;function ug(t,e){let n=cg.get(t);return n||cg.set(t,n={}),n[e]=(n[e]??0)+1,n[e]===1&&t.setAttribute(e,""),()=>{n[e]--,n[e]===0&&t.removeAttribute(e)}}var aA="@layer ui-sdk{:where([data-mirror][aria-hidden]){display:inline-block}:where([data-mirror][aria-hidden]:dir(rtl)){scale:-1 1}}";function oA(t){$i(t,"ui-sdk-mirror",aA)}function lA(t,e,n,i){let r,s,a,o=!0,l=()=>{let u=t.parentElement?.closest(e.item);if(!u)return!1;if(r||(r=ug(u,"data-has-icon"),i(u)),!e.list)return!0;let d=u.parentElement?.closest(e.list);return d&&(s=ug(d,"data-has-icons")),!!d},c=()=>{l()&&(a?.(),a=void 0)};return l()||queueMicrotask(()=>{o&&!l()&&(a=n(c))}),()=>{o=!1,a?.(),r?.(),s?.()}}function cA(t){return{props:{mirror:"boolean",id:"id",item:{kind:"string",from:"item.value"}},state:(e,{props:n})=>({mirror:!!n.mirror}),attrs:(e,{props:n})=>({"aria-hidden":"true","data-mirror":n.mirror?"":void 0}),bind(e,{api:n,props:i,id:r,store:s}){oA(e.ownerDocument);let a=u=>Ye&&queueMicrotask(()=>{u.isConnected&&t.component}),o=t.subscribe?.(n),l=lA(e,t,u=>{let d=[s.subscribe(u),o?.(u)];return()=>d.forEach(h=>h?.())},a),c=t.register?.(e,{api:n,props:i});return()=>{l(),c?.()}}}}function uA(t){let e=new Map,n=!1,i=()=>{n||(n=!0,queueMicrotask(()=>{n=!1,t.set({icons:t.get().icons+1})}))};return{get:r=>e.get(r),register(r,s,a){return e.set(r,s),i(),()=>{e.get(r)===s&&a&&e.set(r,a(s))}}}}function hA(t){return{slots:{"item-icon":cA(t),"value-icon":mA()},extend(e){e.internal.hooks.icons=uA(e.internal.store)}}}var dA=t=>t.cloneNode(!0),pA={item:'[role="option"]',list:'[role="listbox"]'};function fA(t,{api:e,props:n}){return n.item===void 0?()=>{}:e.internal.icons.register(n.item,t,dA)}function Bu(t){let e=t.internal.selection.keys();return e.length===1?t.internal.icons.get(e[0]):void 0}function hg(t,e){e.replaceChildren(...Array.from(t?.childNodes??[],n=>n.cloneNode(!0))),e.toggleAttribute("data-mirror",!!t?.hasAttribute("data-mirror"))}function mA(){return{present:(t,{api:e})=>Bu(e)!==void 0,attrs:()=>({"aria-hidden":"true"}),bind(t,{api:e,store:n}){let i,r,s=()=>{let o=Bu(e);if(o===i)return;i=o,hg(o,t),r?.disconnect();let l=o?.isConnected?o.ownerDocument.defaultView:null;o&&l?.MutationObserver&&(r??=new l.MutationObserver(()=>{Bu(e)===i?hg(i,t):s()}),r.observe(o,{childList:!0,subtree:!0,characterData:!0,attributes:!0}))};s();let a=n.subscribe(s);return()=>{a(),r?.disconnect()}}}}Ht();Wt();var gA=/[\u1100-\u11ff\u3130-\u318f\uac00-\ud7af]/;function vA(t,e,n){let i=!!e&&zr(e)&&!a_()&&!gA.test(e.data??""),r=t.get().composingFrom!==null;return i&&!r?t.set({composingFrom:n()}):!i&&r&&t.set({composingFrom:null}),i}function yA(t,e,n,i,r){if(e.get().composingFrom===null)return;e.set({composingFrom:null});let s=I0({reason:"input-change",event:r,composing:!1},ta("input-change",r));Go(t,n,i,s);let a=t.options()[l1(n,"Change")];typeof a=="function"&&a(i,s),Hs.change?.(t.id,n,i,s,i)}var xA='input, textarea, select, [contenteditable]:not([contenteditable="false"])';function Yo(t,{el:e}){let n=t.target.closest(xA);n&&!n.contains(e??null)||t.preventDefault()}var bA={pointerdown:Yo,mousedown:Yo};function _A(t,e,n,i,r){let{aligned:s}=r,a=!0;pl(()=>a&&n.set({settled:!0}));let o=i.loadMore.bind(t),l=i.presentation.bind(t,{snapPoints:r.snapPoints,anchor:()=>av(t,i.contentProps(e).anchor,()=>s?.()||r.anchor()),position:()=>{let c=i.contentProps(e),u=s?.()?{...c,side:"bottom",align:"start",sideOffset:0}:c;return ov(u,{align:"start"},i.arrowElement())},rendered:c=>od(r.part,c),initialFocus:i.initialFocus,chosenFocus:i.chosenFocus});return()=>{a=!1,o(),l(),n.set({settled:!1})}}var fv=(t,e)=>(t==="aria-labelledby"||t==="for")&&Fr(e);function $o(t){return{read:t,attach(e,n){let i=`live:${e.id}`,r=()=>pg(n,qS(e),i);r();let s=sd(e,r);return()=>{s(),pg(n,{},i)}}}}function dg(t){let e=new WeakMap;return{names:t,attach:(n,i)=>{let r=Xi(n),s=e.get(i);if(s){for(let[o,l]of s)r[o]===void 0&&i.getAttribute(o)===l&&i.removeAttribute(o);s.clear()}let a=o=>{for(let l=0;l<t.length;l++){let c=t[l],u=o[c];if(u===void 0){r[c]!==void 0&&i.getAttribute(c)===r[c]&&i.removeAttribute(c);continue}let d=i.getAttribute(c);if(c==="aria-labelledby"&&Fr(u)){let h=i.getAttribute("aria-label");if(h?.trim()&&h!==o["aria-label"]){d!==null&&d===r[c]&&i.removeAttribute(c);continue}}d!==u&&(Ir.has(c)&&d!==null&&d!==r[c]||(i.setAttribute(c,u),s||e.set(i,s=new Map),s.set(c,u)))}r=o};return a(r),sd(n,()=>a(Xi(n)))}}}var mi=new WeakMap,zi=new WeakMap,wo;function pg(t,e,n="render"){Md(t,e,n,!1)}function MA(t,e,n=[]){let i=mi.get(t)?.[e],r={};for(let s of n)r[s]=i?.get(s);Md(t,r,e,!0)}function _d(t,e){if(t!==wo){for(let n of Object.values(mi.get(t)??{}))n.delete(e);for(let n of Object.values(zi.get(t)??{}))n.delete(e)}}function SA(t,e){let n=t.getAttribute(e);if(n===null)return!1;for(let i of Object.values(mi.get(t)??{}))if(i.get(e)===n)return!1;return!0}function Md(t,e,n,i,r){let s=wo;wo=t;try{r&&!mi.get(t)?.[n]&&r(t,e,n,mi.get(t)),wA(t,e,n,i)}finally{wo=s}}function wA(t,e,n,i){let r=mi.get(t);if(!r&&!i){TA(t,e,n);return}EA(t,e,n,i,r)}function TA(t,e,n){let i=new Map;if(e.style!==void 0)for(let[s,a]of vv(e.style))i.set(`style:${s}`,a),t.style.getPropertyValue(s)!==a&&t.style.setProperty(s,a);let r=Fr(e["aria-labelledby"])&&!!t.getAttribute("aria-label")?.trim();for(let[s,a]of Object.entries(e)){if(a===void 0||s==="style")continue;let o=t.getAttribute(s);if(!(s==="id"&&mv(o,{},n))){if(s==="aria-labelledby"&&r){Fr(o)&&(Ks(t,n,s,o),t.removeAttribute(s));continue}o!==null&&o!==a&&Ir.has(s)&&!fv(s,o)||(i.set(s,a),o!==null&&Ks(t,n,s,o),o!==a&&(s==="value"&&gv(t)&&t.value!==a&&(t.value=a),t.setAttribute(s,a)))}}mi.set(t,{[n]:i})}function EA(t,e,n,i,r){let s=r?.[n],a=!1,o=!1;for(let y in e)e[y]!==void 0&&(a=!0,Ir.has(y)&&(o=!0));if(!s&&!a){i&&delete zi.get(t)?.[n];return}r||mi.set(t,r={});let l=new Map,c=e.style===void 0?void 0:vv(e.style);if(c)for(let y=0;y<c.length;y++)l.set(`style:${c[y][0]}`,c[y][1]);for(let y in e){let f=e[y];f!==void 0&&y!=="style"&&l.set(y,f)}let u=l.has("id")||s?.has("id")?t.getAttribute("id"):null,d=mv(u,r,n);if(d&&l.delete("id"),!o&&s){for(let y of s.keys())if(Ir.has(y)){o=!0;break}}let h,p;if(o){h=new Set,p=new Map;let y=f=>{if(!Ir.has(f)||p.has(f))return;let g=t.getAttribute(f);if(p.set(f,g),!(g===null||g===l.get(f)||fv(f,g))){for(let v in r)if(r[v].get(f)===g)return;h.add(f)}};for(let f of l.keys())y(f);if(s)for(let f of s.keys())y(f);for(let f of h)l.delete(f)}let m=l.get("aria-labelledby");if(m!==void 0&&Fr(m)&&SA(t,"aria-label")&&t.getAttribute("aria-label")?.trim()&&l.delete("aria-labelledby"),s)for(let y of s.keys()){if(l.has(y)||h?.has(y)||y==="id"&&d)continue;if(y.startsWith("style:")){t.style.removeProperty(y.slice(6));continue}if(!i){t.removeAttribute(y),Ks(t,n,y,null);continue}let f=t.getAttribute(y);if(f!==s.get(y))continue;let g=zi.get(t)?.[n]?.get(y);g===void 0?t.removeAttribute(y):f!==g&&t.setAttribute(y,g)}if(c)for(let y=0;y<c.length;y++){let[f,g]=c[y];t.style.getPropertyValue(f)!==g&&t.style.setProperty(f,g)}for(let y in e){let f=e[y];if(f===void 0||!l.has(y))continue;let g=y==="id"?u:p?.has(y)?p.get(y):t.getAttribute(y);g!==(s?.get(y)??null)&&Ks(t,n,y,g),g!==f&&(y==="value"&&gv(t)&&t.value!==f&&(t.value=f),t.setAttribute(y,f))}if(l.size?r[n]=l:delete r[n],i){let y=zi.get(t)?.[n];for(let[f,g]of y??[])!s?.has(f)&&!t.hasAttribute(f)&&t.setAttribute(f,g);for(let f of y?[...y.keys()]:[])l.has(f)||y.delete(f)}}function Ks(t,e,n,i){let r=i==null||n==="id"?void 0:fh.includes(n)?AA(i):i;if(r===void 0)return void zi.get(t)?.[e]?.delete(n);let s=zi.get(t);s||zi.set(t,s={}),(s[e]??=new Map).set(n,r)}var AA=t=>t.split(/\s+/).filter(e=>e&&!e.startsWith("ui-sdk-")).join(" ")||void 0;function mv(t,e,n){if(t===null||t===e[n]?.get("id"))return!1;if(!t.startsWith("ui-sdk-"))return!0;for(let i in e)if(e[i].get("id")===t)return!0;return!1}var gv=t=>t.localName==="textarea"||t.localName==="input"&&t.type!=="file";function vv(t){let e=[];for(let n of t.split(";")){let i=n.indexOf(":");i>0&&e.push([n.slice(0,i).trim(),n.slice(i+1).trim()])}return e}var CA=t=>t===Xs?void 0:t.slice(Xs.length+1);function yv({listbox:t,selection:e,limit:n},i){let r=t.selectable(CA(i)),s=0;for(let l of r)e.isSelected(l)&&s++;let a=n?.(),o=a===void 0||e.keys().length+r.length-s<=a;return{keys:r,selected:s,fits:o}}function fg(t,e,n){let{keys:i,selected:r,fits:s}=yv(t.internal,e),a=i.length>0&&r===i.length;return{checked:a,indeterminate:r>0&&!a,highlighted:n===e,disabled:!i.length||!a&&!s}}function RA(t,e){let{listbox:n,selection:i}=t.internal,{keys:r,selected:s,fits:a}=yv(t.internal,e);if(!r.length)return;if(s===r.length){let l=new Set(r);return i.values().filter(c=>!l.has(i.keysOf([c])[0]))}if(!a)return;let o=r.filter(l=>!i.isSelected(l));for(let l of o){let c=n.find(l);c&&n.remember(l,c.label,c.value)}return[...i.values(),...o.map(l=>n.valueOf(l))]}function PA({focus:t}){return{slots:{"select-all":LA({focus:t})},extend(e){e.internal.hooks.choose=(n,i)=>{let r=RA(e,n);r&&e.internal.changeValue(r,{reason:"item-press",event:i})}}}}function LA({focus:t}){return{present:e=>e.multiple,state:(e,{api:n,key:i})=>fg(n,i,e.highlighted),role:"option",focus:t,attrs:(e,{id:n,api:i,key:r})=>{let{checked:s,indeterminate:a,disabled:o}=fg(i,r,e.highlighted);return{id:T1(n,r),tabindex:t==="roving"||e.focusInList?"-1":void 0,"aria-selected":String(s),"aria-checked":s?"true":a?"mixed":"false","aria-disabled":o?"true":void 0,"data-disabled":o?"":void 0,...wT(a?"indeterminate":s)}},live:$o((e,{key:n})=>({"data-highlighted":e.highlighted===n?"":void 0})),on:{...bA,pointermove:(e,{api:n,key:i})=>n.internal.hover(i,e)},press:({api:e,key:n},i)=>e.internal.choose(n,i),bind:(e,{api:n,key:i})=>n.internal.listbox.register(i,e,()=>({value:i,label:M1(e),pinned:!0}))}}Wt();Ht();function IA(t,e,n=()=>!1,i=()=>!1){if(!t)return 0;let r=typeof t=="function"?t():t;if(!r||!r.isConnected)return null;if(n(r))return 1/0;let s=e(r);return s?s.order??0:i(r)?null:0}function DA(t,e){return t===null?!1:e===void 0||t>=e}function NA(t){if(!t||!t.tagName)return!1;let e=t;if(e.isContentEditable||e.tagName==="TEXTAREA"||e.tagName==="SELECT")return!0;if(e.tagName!=="INPUT")return!1;let n=e.type;return!/^(button|checkbox|radio|submit|reset|range|color|file|image)$/.test(n)}function UA(t,e){if(e!=="Enter"&&e!==" "||!t?.tagName)return!1;let n=t;if(n.tagName==="BUTTON"||n.tagName==="SUMMARY")return!0;if(n.tagName==="A"||n.tagName==="AREA")return e==="Enter"&&n.hasAttribute("href");if(n.tagName!=="INPUT")return!1;let i=n.type;return/^(button|submit|reset|image|file|color)$/.test(i)||e===" "&&/^(checkbox|radio)$/.test(i)}var FA=new WeakMap,kA=t=>(typeof t=="function"?t():t)?.ownerDocument??document,Ps=t=>(typeof t.keys=="function"?t.keys():t.keys)||void 0;function mg(t){return pd(t,!0).split(" ").map(e=>e.split("+").sort().join("+"))}function OA(){let t=[],e=new Set,n=0,i=new Map;function r(){return Cr().filter(c=>c.blocking).at(-1)?.order}function s(c,u){let{scope:d,when:h,layer:p}=c.options;if(d!==void 0&&!e.has(d)||h&&!h())return null;let m=IA(p,Ls,N1,$2);return DA(m,u)?m:null}function a(c){if(c.defaultPrevented||zr(c))return;let u,d,h=fi(),p=c.target,m=p?.ownerDocument??p;for(let y of t){if(m&&y.doc&&y.doc!==m)continue;let f=Ps(y),g=f&&Xw(c,f,h);if(!g)continue;u??={typing:NA(c.composedPath()[0]),activates:UA(c.composedPath()[0],c.key),blocking:r()};let v=y.options.allowInInput??"modifier";if(u.typing&&!(v==="modifier"?bm(g):v)||u.activates&&!bm(g))continue;let x=s(y,u.blocking);x!==null&&(!d||x>d.order||x===d.order&&y.id>d.entry.id)&&(d={entry:y,order:x})}if(!(!d||c.repeat&&!d.entry.options.repeat||c.key==="Escape"&&R2(d.order,d.entry.doc)))return d.entry}function o(c){let u=a(c);u&&(c.preventDefault(),u.handler(c))}let l={register(c,u,d={}){let h=Ye&&typeof c=="string"&&!d.when?mg(c).find(y=>t.some(f=>typeof f.keys=="string"&&mg(f.keys).includes(y)&&f.options.scope===d.scope&&f.options.layer===d.layer&&!f.options.when)):void 0;Ye&&h&&`${c}`;let p=vt?kA(d.layer):void 0,m={keys:c,handler:u,options:d,id:n++,doc:p};return t.push(m),p&&!i.has(p)&&i.set(p,He(p,"keydown",o)),()=>{let y=t.indexOf(m);y!==-1&&t.splice(y,1),p&&!t.some(f=>f.doc===p)&&(i.get(p)?.(),i.delete(p))}},list(){let c=vt?r():void 0,u=fi();return t.filter(d=>!!Ps(d)&&s(d,c)!==null).map(d=>({keys:Ps(d),hint:v1(Ps(d),u),ariaKeyshortcuts:pd(Ps(d),u),description:d.options.description,scope:d.options.scope}))},setScope(c,u){u?e.add(c):e.delete(c)},isScopeActive:c=>e.has(c),destroy(){t.length=0,e.clear(),i.forEach(c=>c()),i.clear()}};return FA.set(l,c=>!!a(c)),l}var BA=globalThis[Symbol.for("ui-sdk.shortcuts@1")]??=OA();function gg(t,e){return t?v1(t,e):""}function xv(t){queueMicrotask(()=>t.get().apple!==fi()&&t.set({apple:fi()}))}function zA(t,e,n,i,r){let s,a,o=()=>{let c=t()||void 0;c!==s&&(a?.(),s=c,c?(r&&xv(r),a=BA.register(c,e,n)):a=void 0)};o();let l=i(o);return()=>{l(),a?.()}}function bv(t,e,n,{beside:i=!1}={}){let r="parts"in t?t:{parts:()=>Q0(t)};return di(r,e).find(s=>s.el.contains(n)||i&&!!n.parentElement?.contains(s.el))?.props?.shortcut}function VA(t,e){return t({props:{shortcut:"string"},state:(n,i)=>({text:gg(i.props.shortcut??e(n),n.apple)}),attrs:()=>({"aria-hidden":"true",translate:"no"}),asleep(n,i){let{store:r,props:s}=i;if(xv(r),n.childNodes.length)return;let a=()=>{let l=r.get();n.textContent=gg(s.shortcut??e(l,n,i),l.apple)};a();let o=r.subscribe(a);return()=>{o(),n.textContent=""}}})}Ht();Ht();var GA=200,HA=4;function WA({store:t,listbox:e,selection:n,show:i,hide:r,choose:s,setValue:a,prepare:o,searchElement:l,popupKeyDown:c}){let u=!1;function d(_){let S=t.get();if(S.multiple||S.readOnly||Lt(S))return!1;let M=e.search(_.key,n.keys()[0]??null);if(!M)return _.key!==" ";let C=e.find(M.key)??M;return e.remember(C.key,C.label,C.value),a(C.value,{reason:"list-navigation",event:_}),!0}function h(_,S){let{open:M,virtualFocus:C,searchable:P,focusInList:R}=t.get();if(M){C&&!P&&!R&&m(_,S);return}if(_.key===" "&&e.typing()&&(_.preventDefault(),d(_)))return;let L=jA(_.key);if(L){_.preventDefault(),i({event:_,by:"keyboard",focus:L});return}if(S?.tagName!=="BUTTON"&&(_.key==="Enter"||_.key===" ")){_.preventDefault(),i({event:_,by:"keyboard"});return}Tm(_)&&_.key!==" "&&(o(),d(_)&&_.preventDefault())}function p(_){_.target!==l()&&m(_)}function m(_,S){let{highlighted:M}=t.get();if(_.altKey&&_.key==="ArrowDown")return;if(_.altKey&&_.key==="ArrowUp")return f(_);let C=_v(_,{field:!1});if(C!==void 0)return y(_,C);switch(_.key){case"Tab":return S?r({reason:"focus-out",event:_,focus:!1}):c(_);case"Escape":return c(_);case"Enter":case" ":return g(_,M)}Tm(_)&&v(_,M)}function y(_,S){_.preventDefault(),e.move(S,_)}function f(_){let{highlighted:S,multiple:M}=t.get();_.preventDefault(),S!==null&&!M?s(S,_):r({reason:"item-press",event:_})}function g(_,S){if(_.key===" "&&e.typing()){if(v(_,S))return;e.resetTyping()}_.preventDefault(),S!==null&&I1(e,S,s,_)}function v(_,S){let M=e.search(_.key,S);return M?(_.preventDefault(),e.highlight(M.key,{event:_}),!0):!1}function x(_,S){u=!0;let M=!t.get().open;M?i({event:S,by:"pointer"}):r({reason:"trigger-press",event:S});let C={x:S.clientX,y:S.clientY},P=He(_.ownerDocument,"pointerup",R=>{P();let L=R.composedPath()[0];if(Et(_,L)||(u=!1),!M)return;let X=R.timeStamp-S.timeStamp>=GA,V=Math.hypot(R.clientX-C.x,R.clientY-C.y)>HA;if(!X&&!V||Et(_,L))return;let ie=dd(L,'[role="option"]'),B=ie&&e.entries().find(q=>e.element(q.key)===ie);B&&s(B.key,R)})}return{onTriggerKeyDown:h,onContentKeyDown:p,pointerPress:x,consumePressClick(){let _=u;return u=!1,_}}}function _v(t,{field:e}){return t.key==="PageUp"||!e&&t.key==="Home"?"first":t.key==="PageDown"||!e&&t.key==="End"?"last":b2(t,{apple:fi()})}function jA(t){if(t==="ArrowDown"||t==="ArrowUp")return"selected";if(t==="Home")return"first";if(t==="End")return"last"}var To=t=>(t.searchable||t.virtualFocus)&&!t.focusInList;function XA(t){return{...v2(t),labeled:null,autoComplete:t.autoComplete,placeholder:t.placeholder,searchable:!1,virtualFocus:!!t.virtualFocus}}function qA(t){return{...y2(t),virtualFocus:!!t.virtualFocus,autoComplete:t.autoComplete,placeholder:t.placeholder}}function YA(t){let{id:e,store:n,options:i,element:r}=t;H1(t,["highlighted","prepared"],re=>re?void 0:{highlighted:null,prepared:!0});let s="selected",a,o=()=>r("trigger"),l=re=>o()?.focus(re),c=()=>P.element()??r("content"),u=()=>r("input"),d=()=>To(n.get()),h=()=>{let{searchable:re,mounted:Z,query:H,composingFrom:te}=n.get();return re&&Z?te??H:""},p=NaN,m=NaN,y=x2(t,{focus:()=>d()?"virtual":"real",showEmpty:()=>n.get().searchable&&n.get().mounted&&!(n.get().composingFrom??n.get().query).trim(),filter:()=>n.get().searchable?i().filter??"contains":void 0,query:h,contentElement:c}),{change:f,listbox:g,selection:v,setValue:x,needsList:_}=y;CT(n,g,{entry:(re,Z)=>v.isSelected(re,Z)?"s":"",selectedKeys:()=>i().isItemEqualToValue?void 0:v.keys(),inputs:()=>[n.get().value]});let S={},M=$1(t,{preset:sA,rules:()=>({dismiss(re,{event:Z,focus:H}){if(re==="focus-out")return o()?.focus({preventScroll:!0}),X({reason:re,event:Z,focus:!1});X({reason:re,event:Z,focus:H})},onOpenChange(re){if(re){a=void 0;return}g.resetTyping(),n.set({highlighted:null})},onOpenChangeComplete(re,Z){Z&&(n.set({focusInList:!1}),n.get().query&&q("",Z.reason))},onShow(){n.get().presentation==="sheet"&&queueMicrotask(V)},open(re,Z){let{event:H,by:te}=re;if(Lt(n.get()))return;s=re.focus??"selected";let de=p2(H);n.set({focusInList:de}),Z(de?"keyboard":te??G1(H))}})}),{control:C,popup:P}=M.internal,R=M.internal.presentation,{show:L,hide:X}=C;function V(){let re=g.entries().find(H=>v.isSelected(H.key,H.value)),Z=re&&g.element(re.key);Z&&S1(Z,c())}let ie=()=>(M.internal.contentProps().initialFocus??"auto")!=="auto";function B(){let re=g.entries().filter(T=>!T.pinned&&!g.disabled(T)),Z=re.find(T=>v.isSelected(T.key,T.value)),H=s==="last"?re.at(-1):s==="first"?re[0]:Z??re[0];s="selected";let te=M.internal.contentProps().initialFocus??"auto",de=c(),Q=te==="auto"||!de?null:sv(de,te),w=(Q&&re.find(T=>g.element(T.key)?.contains(Q)))??H;return w&&g.highlight(w.key,{focus:!1}),Q!==null?Q:d()?u()??(n.get().virtualFocus?o():void 0)??c():H?g.element(H.key)??c():c()}function q(re,Z,H,te=!1){return f("query",re,{reason:Z,event:H,composing:te})?(ne(H),!0):!1}function ne(re){if(!n.get().open)return;let Z=g.firstEnabled()??null;S.settling?.(!0);try{n.get().highlighted!==Z&&g.highlight(Z,{focus:!1,event:re})}finally{S.settling?.(!1)}S.onHighlightFirst?.(Z)}function he(re,Z){let H=n.get();if(w1(re)){!Lt(H)&&!H.readOnly&&S.choose?.(re,Z);return}let te=g.find(re);if(!(!te||g.disabled(te)||Lt(H)||H.readOnly)){if(g.remember(re,te.label,te.value),H.multiple){x(v.toggled(re,te.value),{reason:"item-press",event:Z});return}x(te.value,{reason:"item-press",event:Z}),X({reason:"item-press",event:Z})}}function Y(){n.get().prepared||n.set({prepared:!0})}let ee=WA({store:n,listbox:g,selection:v,show:L,hide:X,choose:he,setValue:x,prepare:Y,searchElement:u,popupKeyDown:re=>P.keydown(re)});function ce(re){let Z=o();if(!Z||P.opener()==="touch")return null;let H=g.entries().find(F=>v.isSelected(F.key,F.value)),te=H&&g.element(H.key);if(!te)return null;let de=Z.getBoundingClientRect(),Q=re.getBoundingClientRect(),w=te.getBoundingClientRect();a??=w.top-Q.top+w.height/2;let T=de.top+de.height/2-a,z=re.ownerDocument.documentElement;return T<8||T+Q.height>z.clientHeight-8?null:{getBoundingClientRect:()=>({x:de.x,y:T,width:de.width,height:0})}}let ae=n.get().value;return n.subscribe(()=>{let{value:re,prepared:Z}=n.get();re!==ae&&(ae=re,!Z&&_()&&n.set({prepared:!0}))}),{id:e,...M,getValue:()=>n.get().value,setValue:(re,{reason:Z,event:H}={})=>x(re,{reason:Z,event:H}),clear:({reason:re,event:Z}={})=>x(v.empty(),{reason:re,event:Z}),getQuery:()=>n.get().query,setQuery:(re,{reason:Z="imperative",event:H}={})=>q(re,Z,H),focus:()=>l(),internal:{...y.internal,context:t,focusTrigger:l,hooks:S,get icons(){return S.icons},popup:P,presentation:R,show:L,hide:X,choose:he,prepare:Y,initialFocus:B,chosenFocus:ie,searchElement:u,filterQuery:h,matchQuery:h,setQuery:q,highlightFirst:ne,hover(re,Z){let{open:H,highlighted:te}=n.get();if(Z.pointerType==="touch")return;let de=p!==Z.clientX||m!==Z.clientY;if(p=Z.clientX,m=Z.clientY,!H||g.isItemDisabled(re)||!de&&te!==null)return;let Q=g.element(re),w=d()||Q?.ownerDocument.activeElement===Q;(te!==re||!w)&&g.highlight(re,{event:Z})},alignedAnchor:ce,triggerElement:o,controlElement:o,onContentKeyDown:ee.onContentKeyDown,onTriggerKeyDown:ee.onTriggerKeyDown,pointerPress:ee.pointerPress,consumePressClick:ee.consumePressClick,learnLabels:v.learn,scrollElement:()=>r("list")??c(),itemProps:re=>t.props("item",re),contentProps:re=>M.internal.contentProps(re),reset(){zM(i().value,i().defaultValue)||x(n.get().initial,{reason:"reset"})},autofill(re){let Z=re.toLowerCase(),H=g.entries().find(te=>te.key.toLowerCase()===Z||te.label.toLowerCase()===Z);H&&!n.get().multiple&&x(H.value,{reason:"item-press"})}}}}var $A=YA,KA=.5;function ZA(t,e,n){let i=t.ownerDocument.defaultView,r=0,s=0,a=()=>{i.cancelAnimationFrame(r),r=0},o=()=>{let h=(e<0?n.scrollTop:n.scrollHeight-n.clientHeight-n.scrollTop)<1;t.hidden!==h&&(t.hidden=h),h&&a()},l=h=>{n.scrollTop+=e*KA*(s?h-s:16),s=h,r=i.requestAnimationFrame(l)},c=h=>{h.pointerType!=="touch"&&!r&&(s=0,r=i.requestAnimationFrame(l))};o();let u=typeof ResizeObserver>"u"?void 0:new ResizeObserver(o);u?.observe(n);let d=new MutationObserver(o);return d.observe(n,{childList:!0,subtree:!0,attributeFilter:["hidden"]}),n.addEventListener("scroll",o,{passive:!0}),t.addEventListener("pointerenter",c),t.addEventListener("pointerleave",a),()=>{a(),u?.disconnect(),d.disconnect(),n.removeEventListener("scroll",o),t.removeEventListener("pointerenter",c),t.removeEventListener("pointerleave",a)}}function vg(t){return{attrs:()=>({"aria-hidden":"true"}),bind(e,{api:n}){let i,r=!0;return queueMicrotask(()=>{let s=n.internal.scrollElement();r&&s&&(i=ZA(e,t,s))}),()=>{r=!1,i?.()}}}}var Sd=t=>xo(t.value).length>0;function yg(t,e){return{open:t.open,disabled:Lt(t)||!!e.disabled,readOnly:t.readOnly,required:t.required,placeholder:!Sd(t)}}function xg(t,e,n,i){return{highlighted:t.highlighted===e,selected:i.internal.selection.isSelected(e,n.value),disabled:!!n.disabled}}function Mv(t,{api:e}){return{open:t.open,presentation:t.presentation,multiple:t.multiple,items:e.internal.listbox.visibleData()?.list??XT,status:t.status}}function Sv(t,e,n){if(t.labeled)return{"aria-labelledby":`${e}-label`};let i=t.open&&t.labeled===!1?n.internal.triggerElement():void 0,r=i&&rv(i)||void 0;return{"aria-labelledby":r?void 0:`${e}-trigger`,"aria-label":r}}var JA={open:[],mounted:[],value:[],initial:[],trigger:[],prepared:[],listed:[],labeled:[],multiple:[],disabled:[],readOnly:[],required:[],name:[],form:[],autoComplete:[],formDisabled:[],placeholder:[],items:[],labels:[],icons:[],pageLocale:[],query:[],composingFrom:[],searchable:[],focusInList:[],virtualFocus:[],status:[],mounts:[],settled:[],presentation:[],groupLabels:[],payload:[],titled:[],named:[],described:[],modal:[]},QA=t=>t.searchable&&!t.focusInList,e3=t=>({root:t(n2({focusOnSelfClick:!0})),label:t({attrs:(e,{id:n})=>({id:`${n}-label`,...bh(e)}),press:({api:e})=>e.focus(),bind:(e,{store:n})=>yl(n,"labeled")}),trigger:t({role:"combobox",focus:"native",keys:e=>e.virtualFocus?[...Pu,"Home","End","Enter"," ","Tab","typeahead"]:["ArrowDown","ArrowUp","Home","End","Enter"," ","typeahead"],props:{disabled:"boolean",named:{kind:"boolean",from:"field"}},state:(e,{props:n})=>yg(e,n),attrs:(e,{id:n,props:i})=>{let{disabled:r,placeholder:s}=yg(e,i);return{id:`${n}-trigger`,type:"button","aria-haspopup":"listbox","aria-expanded":String(e.open),"aria-controls":e.mounted?`${n}-${e.listed?"list":"content"}`:void 0,"aria-labelledby":e.labeled||e.labeled===null&&!i.named?`${n}-label`:void 0,"aria-readonly":e.readOnly?"true":void 0,"aria-required":e.required?"true":void 0,disabled:r?"":void 0,"data-placeholder":s?"":void 0,...Vr(e.open),...bh(e),"data-disabled":r?"":void 0}},direct:dg(["aria-labelledby"]),live:$o((e,{api:n})=>({"aria-activedescendant":e.virtualFocus&&!e.searchable?n.internal.activeDescendant(e):void 0})),on:{keydown:(e,{api:n,el:i})=>n.internal.onTriggerKeyDown(e,i),pointerdown(e,{api:n,el:i,props:r,store:s}){e.button!==0||e.pointerType==="touch"||r.disabled||Lt(s.get())||n.internal.pointerPress(i,e)},pointerenter:(e,{api:n})=>n.internal.prepare(),focusin:(e,{api:n})=>n.internal.prepare()},press({api:e,props:n,store:i},r){n.disabled||e.internal.consumePressClick()||(i.get().open?e.internal.hide({reason:"trigger-press",event:r}):e.internal.show({event:r,reason:"trigger-press"}))},bind(e,{api:n,id:i,store:r}){E1(r,"labeled"),Kw(e,s=>r.set({pageLocale:s})),queueMicrotask(()=>n.internal.needsList()&&n.internal.prepare()),Ye&&L1(e,"The trigger has no accessible name. Add a SelectLabel, a Field label or an aria-label.",{component:"select",id:i},()=>!!r.get().labeled)}}),value:t({props:{placeholder:"string",maxLabels:"number",getMoreLabel:"value",text:"boolean"},state:(e,{api:n,props:i})=>{let r=n.internal.selection.labels();return{value:e.value,label:Dm(r,i,_m(e)),labels:r,placeholder:r.length===0}},attrs:(e,{id:n})=>({id:`${n}-value`,"data-placeholder":Sd(e)?void 0:""}),bind(e,{api:n,store:i,props:r}){if(!r.text)return;let s=()=>{let a=n.internal.selection.labels(),o=a.length?Dm(a,r,_m(i.get())):r.placeholder??i.get().placeholder??"";e.textContent!==o&&(e.textContent=o)};return s(),i.subscribe(s)}}),content:t({props:{side:"string",align:"string",sideOffset:"number",alignOffset:"number",collisionPadding:"number",arrowPadding:"number",container:"value",anchor:"string",alignItemWithTrigger:"boolean",initialFocus:"string",finalFocus:"string",keepMounted:"boolean"},connect:bl,state:Mv,present:(e,{props:n})=>e.mounted||!!n.keepMounted||e.prepared,role:e=>e.listed?void 0:"listbox",roles:["listbox"],keys:e=>QA(e)?[...Pu,"Enter","Tab"]:[...Pu,"Home","End","Enter"," ","Tab","typeahead"],attrs:(e,{id:n,api:i})=>({...q1(e,n),"aria-multiselectable":!e.listed&&e.multiple?"true":void 0,...e.listed?void 0:Sv(e,n,i),"aria-busy":!e.listed&&e.status==="loading"?"true":void 0,"data-presentation":e.presentation}),on:{keydown(e,{api:n,el:i}){K2(i,e)&&n.internal.onContentKeyDown(e)}},bind(e,n){let{internal:i}=n.api;return _A(e,n.key,n.store,i,{part:n,anchor:i.triggerElement,aligned:()=>!!i.contentProps(n.key).alignItemWithTrigger&&i.alignedAnchor(e)})}}),viewport:t({present:e=>e.presentation==="sheet"}),item:t({role:"option",focus:e=>To(e)?"active-descendant":"roving",props:{label:"string",disabled:"boolean",index:"number",value:"key",group:{kind:"string",from:"group.id"}},selects:DS({highlighted:({key:e})=>[e],listing:({key:e})=>[e],...JA}),state:(e,{key:n,props:i,api:r})=>xg(e,n,i,r),attrs:(e,{id:n,key:i,props:r,api:s})=>{let{selected:a,disabled:o}=xg(e,i,r,s);return{id:`${n}-option-${vl(i)}`,tabindex:"-1","aria-selected":String(a),"aria-disabled":o?"true":void 0,...YT(r.index,s.internal.listbox),hidden:s.internal.listbox.matches(i,r)?void 0:"","data-selected":a?"":void 0,"data-disabled":o?"":void 0}},direct:dg(["hidden"]),live:$o((e,{key:n})=>({"data-highlighted":e.highlighted===n?"":void 0})),on:{pointermove:(e,{api:n,key:i})=>n.internal.hover(i,e),pointerdown:(e,n)=>To(n.store.get())&&Yo(e,n),mousedown:(e,n)=>To(n.store.get())&&Yo(e,n)},press:({api:e,key:n},i)=>e.internal.choose(n,i),bind(e,n){return KT(e,n)}}),group:t(ZT()),"group-label":t(o2()),separator:t(QT()),"scroll-up-arrow":t(vg(-1)),"scroll-down-arrow":t(vg(1)),"form-input":t(r2("form-input")),"value-input":t(s2())}),gi=t=>t,bg={slots:{list:gi({role:"listbox",keys:{none:"The content around it handles them."},state:Mv,attrs:(t,{id:e,api:n})=>({id:`${e}-list`,"aria-multiselectable":t.multiple?"true":void 0,...Sv(t,e,n),"aria-busy":t.status==="loading"?"true":void 0}),bind:(t,{store:e})=>yl(e,"listed")}),input:gi({role:"combobox",focus:"native",keys:{none:"The content around it handles them as they bubble from the field."},state:t=>({open:t.open,disabled:Lt(t)}),attrs:(t,{id:e})=>({id:`${e}-input`,type:"text",value:t.query,autocomplete:"off",autocapitalize:"none",spellcheck:"false","aria-autocomplete":"list","aria-expanded":String(t.open),"aria-controls":`${e}-list`,disabled:Lt(t)?"":void 0}),live:$o((t,{api:e})=>({"aria-activedescendant":e.internal.activeDescendant(t)})),on:{keydown(t,{api:e,store:n}){if(zr(t))return;let{highlighted:i,multiple:r}=n.get();if(t.altKey&&t.key==="ArrowUp"){t.preventDefault(),i!==null&&!r?e.internal.choose(i,t):e.internal.hide({reason:"item-press",event:t});return}let s=_v(t,{field:!0});if(s!==void 0){t.preventDefault(),e.internal.listbox.move(s,t);return}switch(t.key){case"Tab":case"Escape":return e.internal.popup.keydown(t);case"Enter":t.preventDefault(),i!==null&&I1(e.internal.listbox,i,e.internal.choose,t)}},input:(t,{api:e,store:n})=>e.internal.setQuery(t.target.value,"input-change",t,vA(n,t,e.internal.filterQuery)),compositionend:(t,{api:e,store:n})=>{let i=t.target.value;i===n.get().query?(yA(e.internal.context,n,"query",i,t),e.internal.highlightFirst(t)):e.internal.setQuery(i,"input-change",t)}},bind(t,{api:e,id:n,store:i}){i.set({searchable:!0});let r=t,s=!1,a=()=>{!s&&r.value!==i.get().query&&(r.value=i.get().query)},o=()=>{s=!0,setTimeout(()=>{s=!1})};r.addEventListener("input",o,{capture:!0}),a(),Ye&&L1(t,"The search field has no accessible name. Add an aria-label.",{component:"select",id:n});let l=i.subscribe(a);return()=>{l(),r.removeEventListener("input",o,{capture:!0}),queueMicrotask(()=>!e.internal.searchElement()&&i.set({searchable:!1}))}}})},extend(t){let{store:e,listbox:n,hooks:i,context:r,options:s,filterQuery:a,highlightFirst:o}=t.internal,l,c=!1,u=e.get().highlighted,d={items:e.get().items,mounts:e.get().mounts};i.settling=h=>{c=h},i.onHighlightFirst=h=>{l=h},e.subscribe(()=>{let h=e.get();(!h.open||h.highlighted!==u&&h.highlighted&&!c)&&(l=void 0),u=h.highlighted,!(h.items===d.items&&h.mounts===d.mounts)&&(d={items:h.items,mounts:h.mounts},queueMicrotask(()=>{let{open:p,searchable:m,highlighted:y}=e.get();if(!p||!m)return;let f=y!==null&&n.entries().some(g=>g.key===y);(y===null?l!==void 0:!f||y===l)&&o()}))}),m2({store:e,query:a,count:()=>n.count(),loading:()=>e.get().status==="loading",shown:()=>e.get().open&&e.get().searchable,silent:()=>di(r,"status").length>0,empty:()=>di(r,"empty").length>0,announcement:()=>s().announcement,onDestroy:r.onDestroy})}},t3={slots:{"item-text":gi(d2())}},n3={slots:{"item-indicator":gi(a2())}},i3={slots:{empty:gi(e2())}},r3={slots:{status:gi(t2())}},s3={slots:{clear:gi({props:{keepMounted:"boolean"},present:(t,{props:e})=>!!e.keepMounted||Sd(t)&&!Lu(t),state:t=>({disabled:Lu(t)}),attrs:t=>({type:"button",disabled:Lt(t)?"":void 0,"data-disabled":Lu(t)?"":void 0}),press({api:t}){t.internal.focusTrigger({preventScroll:!0}),t.clear({reason:"clear-press"})}})}},a3={slots:{arrow:gi(l2())}},o3=PA({focus:"roving"}),_g=hA({component:"select",...pA,register:fA});function l3(t,e){t.focus?.keydown(e)||t.popup.triggerKeydown(e)}function c3(t,e,n,i){let{preset:r,control:s,contentProps:a,triggerElement:o,element:l,popup:c,press:u,rules:d,presentation:h}=e,{placement:p}=r;r.resetStyles?.bind(t);let m=!!a(n).inline;return(h??c).bind(t,{inline:m,anchor:()=>s.anchor()??p?.anchor(t,a().anchor,o),position:p&&!m?()=>p.options(a(n),{side:r.side,align:"center"},l("arrow")):void 0,rendered:i&&(y=>od(i,y)),initialFocus:u&&(()=>u.initialFocus(c.element(),a().initialFocus,d?.preferredFocus)),chosenFocus:u&&(()=>(a().initialFocus??"auto")!=="auto"),backdrop:()=>l("backdrop"),...d?.bind?.(t,i)})}function wv(t,e,n){return t.get().trigger===null&&t.set({trigger:e}),()=>{t.get().trigger===e&&!t.get().open&&t.set({trigger:n?.(e)??null})}}function u3(t){return t({props:{id:"id",disabled:"boolean",focusableWhenDisabled:"boolean",payload:"value"},state:(e,{key:n,props:i})=>({open:e.open&&(e.trigger===null||e.trigger===n),disabled:!!i.disabled}),attrs:(e,{id:n,key:i,props:r,api:s})=>{let{press:a,focus:o,role:l}=s.internal;return(a??o)?.triggerAttrs(e,n,i,r,l)??{}},on:{pointerenter:(e,{api:n,key:i,props:r})=>!r.disabled&&n.internal.hover?.enter(e,i,r.payload),pointerleave:(e,{api:n})=>n.internal.hover?.leave(e),focusin:(e,{api:n,key:i,props:r})=>!r.disabled&&n.internal.focus?.enter(i,r.payload,e),focusout:(e,{api:n})=>n.internal.focus?.leave(e),keydown:(e,{api:n})=>l3(n.internal,e)},press:({api:e,key:n,props:i},r)=>e.internal.press?.press(n,i,r),bind(e,{api:n,key:i,id:r,store:s}){Ye&&n.internal.label,n.internal.press&&G0(e);let a=wv(s,i,n.internal.nextTrigger);return s.get().trigger===i&&!e.hasAttribute("id")&&(e.id=`${r}-trigger`),a}})}function h3(t){return t({attrs:(e,{id:n})=>({id:`${n}-title`}),bind:(e,{store:n})=>yl(n,"titled",{now:!0})})}function d3(t){return t({attrs:(e,{id:n})=>({id:`${n}-description`}),bind:(e,{store:n})=>yl(n,"described",{now:!0})})}var Sh=new WeakMap,Tv=new WeakMap;function Eo(t,e,...n){e==="customValidity"&&Tv.set(t,n[0]);let i=Sh.get(t)?.[e];return i?.(...n),!!i}function p3(t,e,n){let i="",r=()=>{let c=n.value();if(c instanceof FormData)e.setFormValue(c,n.state());else if(Array.isArray(c)){let p=new FormData,m=n.name?.();if(m)for(let y of c)p.append(m,y);e.setFormValue(p,n.state())}else e.setFormValue(c,n.state());let u=n.valueMissing(),d=Tv.get(t),h=n.invalid?.();d?e.setValidity({customError:!0},d,n.anchor?.()??t):h?e.setValidity(h.flags,h.message,h.anchor??n.anchor?.()??t):u?e.setValidity({valueMissing:!0},n.message(),n.anchor?.()??t):e.setValidity({}),(h?.message??"")!==i&&(i=h?.message??"",E0(t))};r();let s=n.subscribe(r),a=n.focus?VM(t,n.focus):()=>{};YM(t)&&n.disabled(!0),Sh.set(t,{reset:()=>{n.reset(),r()},disabled:c=>n.disabled(c),restore:c=>{typeof c=="string"&&n.restore(c)},customValidity:r});let o=R0(t,()=>td(t)),l=()=>{n.focus&&HM(t,e.form)};return t.addEventListener("invalid",l),()=>{t.removeEventListener("invalid",l),s(),o(),Sh.delete(t),a()}}var f3=[["data-open","data-closed"],["data-checked","data-unchecked","data-indeterminate"]];function m3(t,e,n,i){let r;for(let s of f3){let a=s.filter(o=>o in e);if(!(a.length<2||a.every(o=>e[o]===void 0)))for(let o of a)e[o]!==void 0||!t.hasAttribute(o)||(r??=Object.values(i??{}),r.some(l=>l.has(o))||(Ks(t,n,o,t.getAttribute(o)),t.removeAttribute(o)))}}function g3(t,e,n="render"){Md(t,e,n,!1,m3)}qt();function Ev(){let t=[],e=!0;return{waitUntil:n=>{if(!e)throw new DOMException("waitUntil() can only be called while the event dispatches.","InvalidStateError");t.push(n)},done:()=>(e=!1,t)}}var Av=t=>(e,n)=>{let{waitUntil:i,done:r}=Ev(),s=t.dispatchEvent(new CustomEvent("action",{cancelable:!0,composed:!0,detail:{...n,waitUntil:i}})),a=r();return s?a.length?Promise.all(a):void 0:U0},zu=new WeakMap,Cv=0,Mg=new Set;function Rv(t){return typeof customElements>"u"||Mg.has(t)?!1:customElements.get(t)?(`${t}`,!1):(Mg.add(t),!0)}function Ko(t){return zu.has(t)||zu.set(t,`auto-${++Cv}`),zu.get(t)}var Pv=t=>!!t.closest("[data-drag-preview]");function Vi(t){return t.querySelector(":scope > button, :scope > a, :scope > ui-button > button, :scope > ui-button > a")??t.firstElementChild}var v3=t=>e=>e.querySelector(`:scope > ${t}`)??e.firstElementChild,y3=new WeakSet;function Bi(t,e){return e?e(t):t.hasAttribute("as-child")?t.firstElementChild:t}var Lv=(t,e)=>t.id!==e.id||t.value!==e.value,wd=t=>t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`),Zo=["role","aria-disabled"];function wh(t,e){if(e!==null){if(typeof t=="function")return t(e);if(t==="boolean")return e!=="false";if(t==="number"){let n=Number(e);return e.trim()===""||Number.isNaN(n)?void 0:n}return t==="list"?e.split(",").map(n=>n.trim()).filter(Boolean):e}}var Iv=new Set(["disabled","required"]);function Dv(t){return Object.entries(t).map(([e,n])=>[e,wd(e),n,n==="boolean"&&Iv.has(e)])}function Nv(t,e,n,i){let r=t.getAttribute(e);return i?r===null?void 0:!0:wh(n,r)}var Jo=new WeakMap;function Uv(t,e,n){let i=Jo.get(t);return i&&e in i?i[e]:Nv(t,wd(e),n,n==="boolean"&&Iv.has(e))}function Fv(t,e){let n={},i=Jo.get(t);if(!e.length||!i&&!t.hasAttributes())return n;for(let[r,s,a,o]of e){let l=i&&r in i?i[r]:Nv(t,s,a,o);l!==void 0&&(n[r]=l)}return n}var Sg=(t,e)=>typeof e=="function"?e(t):e;function kv(t,e,n={},i=[]){for(let[r,s]of Object.entries(e)){if(r in t)continue;let a=wd(r);Object.defineProperty(t,r,{configurable:!0,get(){return Uv(this,r,s)??Sg(this,n[r])??(s==="boolean"?!1:void 0)},set(o){let l=Jo.get(this),c=this.getAttribute(a);if(typeof s=="function"&&typeof o=="object"&&o!==null){Jo.set(this,{...l,[r]:o}),c===null?wg(this,a):this.removeAttribute(a);return}let u=!!l&&r in l;u&&delete l[r];let d=o===!1&&s==="boolean"&&!i.includes(r)&&!Sg(this,n[r]);o==null||d?this.removeAttribute(a):this.setAttribute(a,o===!0?"":Array.isArray(o)?o.join(","):String(o)),u&&this.getAttribute(a)===c&&wg(this,a)}})}}var wg=(t,e)=>t.attributeChangedCallback?.(e,null,null);function Ov(t,e){for(let n of e){if(!Object.prototype.hasOwnProperty.call(t,n))continue;let i=t[n];delete t[n],t[n]=i}}var pi=new Set;function Bv(t,e,n){pi.add(t);try{return Eo(t,"restore",e,n)}finally{pi.delete(t)}}var Gi=new Map;function Th(t){for(let e of Gi.keys())e.contains(t)&&Gi.delete(e)}function zv(t,e,n){let i={};Gi.set(t,i),queueMicrotask(()=>{Gi.get(t)===i&&(Gi.delete(t),Bv(t,e,n))})}function x3(t){let e=Hi.get(t);if(pi.has(t)||e&&pi.has(e))return!0;for(let n of pi)if(t.contains(n))return!0;return!1}function b3(t,e){return e===void 0&&!!t&&typeof t=="object"&&"reason"in t&&!(typeof Event<"u"&&t instanceof Event)}var Eh=[],_3={};function Ah(t,e,n=Eh,i=Eh,r=_3){let s;return new Proxy(e,{get(a,o){if(o in a||typeof o!="string"||!/^on[A-Z]/.test(o))return a[o];if(n.length&&n.includes(o))return;if(s&&o in s)return s[o];let l=r[o]??o.slice(2).toLowerCase(),c=o.endsWith("ChangeComplete"),u=i.length>0&&i.includes(o),d=(h,p)=>{if(x3(t)&&!c)return;let m=b3(h,p),{cancel:y,canceled:f,...g}=(m?h:p)??{},v=m?g:{...g,value:h},x=u?Ev():void 0;x&&(v.waitUntil=x.waitUntil);let _=new CustomEvent(l,{detail:v,bubbles:!1,cancelable:typeof y=="function"||typeof h?.preventDefault=="function",composed:!0}),S=t.dispatchEvent(_),M=x?.done()??[];return S||(typeof y=="function"?y():h&&typeof h.preventDefault=="function"&&h.preventDefault()),M.length>1?Promise.all(M).then(C=>C.at(-1)):M[0]};return(s??={})[o]=d,d}})}var Ao=new WeakMap;function Vv(t){return t?Ao.get(t):void 0}var M3=/^(?:get|is|can)[A-Z]|^focus$/;function S3(t,e,n){let i={};for(let r of n){let s=e[r];typeof s=="function"&&(i[r]=(...a)=>(M3.test(r)||Th(t),s.apply(e,a)))}return Object.freeze(i)}var Gv=new Map,Hv=new Set,Vu;function Wv(){if(Vu)return Vu;let t=globalThis,e=Symbol.for("ui-sdk.web-styles@1");return t[e]=(t[e]??0)+1,Vu=`ui-sdk-web-${t[e]}`}var Qo="",Zs=0,Tg=new WeakMap;function Td(t,e,n=!1){n&&Hv.add(t),!(!e&&!n)&&(e&&Gv.set(t,e),Qo=jv(),$i(document,Wv(),Qo),Zs++)}function jv(){return["@layer ui-sdk {",'  :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important }',...[...Gv].map(([t,e])=>`  :where(${t}:not([hidden]), ${t}[hidden="until-found"]) { display: ${e} }`),...[...Hv].map(t=>`  :where(${t}[align]) { text-align: inherit }`),"  :where([as-child]) { display: contents }","}"].join(`
`)}function Ch(t){let e=t.getRootNode();if(!Xv(e))return T3(t.ownerDocument);let n=w3(e.ownerDocument);!n||e.adoptedStyleSheets.includes(n)||(e.adoptedStyleSheets=[n,...e.adoptedStyleSheets])}var Xv=t=>t.nodeType===11&&"host"in t;function w3(t){let e=t.defaultView;if(!e)return;let n=Tg.get(t);return n||Tg.set(t,n={sheet:new e.CSSStyleSheet,version:-1}),n.version!==Zs&&(n.sheet.replaceSync(jv()),n.version=Zs),n.sheet}var Eg=new WeakMap;function T3(t){if(!Qo)return;let e=Eg.get(t);if(e&&e.version===Zs&&e.el?.isConnected)return;let n=Wv();$i(t,n,Qo),Eg.set(t,{el:t.getElementById(n),version:Zs})}var io,Ag=new Set;function E3(t,e){if(!t)return!1;let n=0;for(let r in t)if(t[r]!==void 0&&(n++,e[r]!==t[r]))return!1;let i=0;for(let r in e)e[r]!==void 0&&i++;return n===i}function A3(t,e){let n;return WS(e,i=>((n??=[]).push([i,t.getAttribute(i)]),!1)),n}function C3(t){if(!t.authored)return!0;for(let[e,n]of t.authored)if(t.el.getAttribute(e)!==n)return!1;return!0}var Rh=new Set;function Cg(t){for(let e of Rh)e!==t&&t.contains(e)&&e.reconfigure()}var el=new WeakMap,Ph=new WeakMap;function R3(t,e){Ph.set(t,e)}function P3(t){for(let e=t.parentElement;e;e=e.parentElement){let n=el.get(e);if(n)return Ph.has(n)?Ph.get(n):n}return null}var Hi=new WeakMap,L3=(t,e)=>Hi.get(t)===e,Br=new WeakMap;function I3(t,e){for(let n=t.el;n&&n!==e;n=n.parentElement){let i=Br.get(n);if(i===t)return;if(i?.el===t.el&&Js.has(i))return i}}function D3(t){t.dataSlot=void 0;let e=[];for(let n=t.el;n;n=n.parentElement){let i=Br.get(n);i&&i!==t&&i.el===t.el&&Js.has(i)&&e.push(i)}if(e.length){t.el.removeAttribute("data-slot"),_d(t.el,"data-slot");for(let n of e)n.lastAttrs=void 0,n.sync?.()}}var Js=new WeakSet,Gu=[],tl;function Rg(t){for(let e of t)try{e()}catch(n){queueMicrotask(()=>{throw n})}}function N3(t){Gu.length||queueMicrotask(()=>{let e=tl=[];Rg(Gu.splice(0)),tl=void 0,Rg(e)}),Gu.push(t)}var Lh=new WeakMap,qv=t=>t.value!==void 0&&typeof t.value!="string";function U3(t,e,n){for(let i=t.parentElement;i;i=i.parentElement){let r=Br.get(i);if(!(r?.slot!==e||Hi.get(i)!==n))return r.keyed&&qv(r.props)?{...r.props,value:r.props.id}:r.props}}var Pg=new Map,F3=/^[a-z][a-z0-9-]*$/;function k3(t){let e=Pg.get(t);if(e)return e;let n=t.split(",").map(i=>i.trim());if(n.every(i=>F3.test(i)))if(n.length===1){let i=n[0];e=r=>r.localName===i}else{let i=new Set(n);e=r=>i.has(r.localName)}else e=i=>i.matches(t);return Pg.set(t,e),e}function ro(t,e){let n=k3(e),i=t.getAttribute("for");if(i){let r=t.getRootNode(),s="getElementById"in r?r.getElementById(i):null;if(s&&n(s))return s}for(let r=t.parentElement;r;r=r.parentElement){if(n(r))return r;let s=Hi.get(r);if(s&&n(s))return s}}var Lg=new WeakMap;function O3(t,e){for(let n=t.getRootNode();;n=n.host.getRootNode()){let i=n.querySelector(e);if(i)return i;if(!Xv(n))break}return Lg.get(t)!==e&&`${t.localName}${e}`,Lg.set(t,e),null}function Yv(t,e){queueMicrotask(()=>{t.isConnected||e()})}var $v=new WeakMap,B3=(t,e,n)=>($v.set(t,n.state),p3(t,e,n));function Kv(t){return class extends t{static formAssociated=!0;#e;constructor(){super(),this.#e=this.attachInternals(),WM(this,this.#e,B3)}get form(){return this.#e.form}get labels(){return this.#e.labels}get name(){return this.getAttribute("name")??""}set name(e){this.setAttribute("name",e)}get validity(){return this.#e.validity}get validationMessage(){return this.#e.validationMessage}get willValidate(){return this.#e.willValidate}checkValidity(){return this.#e.checkValidity()}reportValidity(){return this.#e.reportValidity()}setCustomValidity(e){Eo(this,"customValidity",e)||this.#e.setValidity(e?{customError:!0}:{},e)}formResetCallback(){Gi.delete(this),Eo(this,"reset")}formDisabledCallback(e){Eo(this,"disabled",e)}formStateRestoreCallback(e,n){Gi.delete(this),Bv(this,e,n)||zv(this,e,n)}}}var Hu=t=>`default${t[0].toUpperCase()}${t.slice(1)}`;function z3(t,e,n){if(!Rv(t))return;let i={debug:"boolean",...n.attributes},r=Dv(i);Td(t,n.display,"align"in i);let s=n.state??{},a=Object.entries(s),o=a.map(([y])=>y),l=o.map(Hu),c=Object.entries(n.host??{}),u=Object.entries(n.children??{}),d=[...o,...n.properties??[],...r.map(([y])=>y)],h=`ui-sdk-${t.replace(/^ui-/,"")}-`,p=!!n.options&&n.options.length>0,m=(y,f,g)=>{let v=Fv(y,r);if(g.size)for(let _ of g)delete v[_];for(let _ in f){let S=f[_];S!==void 0&&(v[_]=S)}for(let _=0;_<o.length;_++){let S=o[_];if(!(S in v))continue;let M=l[_];M in v||(v[M]=v[S]),delete v[S]}let x=n.options?.(y);return x&&Object.assign(v,x),v};customElements.define(t,class Co extends(n.formAssociated?Kv(HTMLElement):HTMLElement){static observedAttributes=[...r.map(([,f])=>f),...Zo];#e;#t;get#n(){return Ao.get(this)}get api(){if(this.#n)return this.#e??=S3(this,this.#n.api,n.api??[])}#r=new Set;#i=new Set;#s=!1;#c=!1;#u=new Set;#h=new Set;#S=new Set;#d=!1;#p={};#f={};#b;static{for(let[f,{get:g,set:v}]of a)Object.defineProperty(Co.prototype,f,{get(){return f in this.#f?this.#f[f]:this.#n?g(this.#n.api):void 0},set(x){Th(this);let _=typeof x=="string"&&i[f]==="list"?wh("list",x):x;this.#n&&!this.#d?this.#w(()=>v(this.#n.api,_)):this.#f[f]=_}});for(let f of n.properties??[])Object.defineProperty(Co.prototype,f,{get(){return this.#p[f]},set(g){Object.is(this.#p[f],g)||(this.#p[f]=g,this.#s&&(this.#a(),this.#T()))}});kv(Co.prototype,i,n.defaults)}#a(f){this.#n?.setOptions(Ah(this,{...m(this,this.#p,this.#u),...f,id:this.#n.id},n.silent,n.actions,n.events))}attributeChangedCallback(f,g,v){if(_d(this,f),Zo.includes(f))return;let x=f.replace(/-(\w)/g,(M,C)=>C.toUpperCase());if(x in s&&v!==g&&!this.#c&&Th(this),!this.#c||v===null?this.#u.delete(x):g===null&&this.#u.add(x),!this.#s||(this.#a(),Cg(this),!(x in s)||v===g))return;let _=i[x],S=_==="boolean"?!1:_==="list"?[]:null;this.#w(()=>s[x].set(this.#n.api,v===null?S:wh(_,v)))}#w(f){let g=pi.has(this);pi.add(this);try{OM(this,f)}finally{g||(pi.delete(this),E0(this))}}connectedCallback(){if(Ch(this),Pv(this))return;if(this.#s){for(let S of this.#r)KM(S.el),S.given=void 0;io&&this.#_(),n.options&&this.#a();return}Ov(this,d);for(let[S,M]of c)this.hasAttribute(S)||this.setAttribute(S,M);let f=Object.keys(this.#f).length>0,g=this.#d&&!f?this.#b:void 0,v={},x=!1;if(this.#d&&g===void 0)for(let[S,{get:M}]of a)v[S]=M(this.#n.api),x=!0;f&&(Object.assign(v,this.#f),this.#f={},x=!0),this.#d&&(Ao.delete(this),this.#e=void 0,this.#d=!1,this.#b=void 0);let _=this.#n;if(_)this.#a();else{let S=m(this,this.#p,this.#u);if(x)for(let M in v)S[Hu(M)]=v[M];S.id=this.id||(this.#t??=`${h}${++Cv}`),_=e(Ah(this,S,n.silent,n.actions,n.events)),Ao.set(this,_)}if(n.formAssociated&&x){let S=_.startState(m(this,this.#p,this.#u)),M={};for(let C in v)M[Hu(C)]=S[C];this.#a(M)}if(this.#s=!0,Ag.add(this.#_),p&&Rh.add(this),n.self){let S=Bi(this,n.target);S?this.#E(S):`${t}`}for(let[S,M]of u){let C=M(this);C?this.#A(S,C):n.optionalChildren?.includes(S)||`${t}${S}`}if((n.children||n.target)&&(this.#y=new MutationObserver(()=>{this.#N(),this.#D()}),this.#y.observe(this,{childList:!0})),this.#T(),this.id){let S=this.getRootNode();for(let M of S.querySelectorAll(`[for="${CSS.escape(this.id)}"]`))Lh.get(M)?.()}g!==void 0&&zv(this,g,"restore")}#g;#T(){this.#g?.(),this.#g=n.render?.(this,this.#n)||void 0}reconfigure(){this.#s&&this.#a()}#v=new Map;#y;#o;#E(f){this.#o={slot:n.self,el:f,props:{}},f!==this&&Br.set(this,this.#o),this.register(this.#o)}#D(){if(!n.self||!n.target)return;let f=Bi(this,n.target);f!==this.#o?.el&&(this.#o&&this.unregister(this.#o),this.#o=void 0,this.#a(),f&&this.#E(f))}#A(f,g){let v={slot:f,el:g,props:n.childProps?.read?.(g)??{}};n.childProps&&(v.observer=new MutationObserver(()=>{v.props=n.childProps.read?.(g)??{},this.#a(),this.update(v,!1)}),v.observer.observe(g,{attributeFilter:n.childProps.attributes})),this.#v.set(f,v),this.register(v)}#N(){for(let[f,g]of Object.entries(n.children??{})){let v=g(this),x=this.#v.get(f);x?.el!==v&&(x&&(this.unregister(x),this.#v.delete(f)),v&&this.#A(f,v))}}disconnectedCallback(){Yv(this,()=>{this.#b=$v.get(this)?.(),this.#g?.(),this.#g=void 0,this.#y?.disconnect(),this.#y=void 0,this.#v.clear(),this.#o=void 0,this.#s=!1,Rh.delete(this),Ag.delete(this.#_);for(let f of this.#r)this.unregister(f);this.#n?.destroy(),this.#d=!0})}register(f){this.#r.add(f),Js.add(f),f.sync=()=>this.#i.has(f)||this.#l(f),this.#i.size||N3(()=>this.#U()),this.#i.add(f)}#U(){let f=this.#i.size>1?Oo([...this.#i]):[...this.#i];this.#i.clear();for(let g of f)this.#r.has(g)&&(g.reread&&(g.props=g.reread()),g.feature&&this.#n.use(g.feature),this.#C(g),this.#l(g))}#C(f){let g=this.#n;f.unwatch?.();let v=g.part(f.slot,f.props);f.record=v,f.selected=rm(v),f.version=Eu(g),f.unwatch=sd(v,x=>{if(im(v)!==f.shown)return f.version=Eu(g),this.#l(f);if(x)return;let _=Eu(g);_!==f.version&&(f.version=_,this.#l(f))})}unregister(f){this.#r.delete(f),f.unwatch?.(),f.unwatch=void 0,f.observer?.disconnect(),f.observer=void 0,this.#m(f),MA(f.el,this.#x,f.el.isConnected?[]:["src"]),io?.release(f,`${this.#x}:given`),f.record=void 0,f.lastAttrs=void 0,f.disconnect?.(),f.disconnect=void 0,this.#M(f),Js.delete(f),this.#i.delete(f),D3(f)}rebind(){let f=Oo([...this.#r].filter(g=>!this.#i.has(g)));for(let g of f)this.#m(g),g.record=void 0,g.lastAttrs=void 0;for(let g of f)this.#l(g)}update(f,g){if(!(this.#i.has(f)||!this.#r.has(f))){this.#R(f,g),this.#l(f);for(let v of this.#r)if(!(v===f||this.#i.has(v))){if(v.reread){let x=v.props;v.props=v.reread(),this.#R(v,Lv(x,v.props))}this.#l(v)}Cg(f.el)}}#R(f,g){g&&(this.#m(f),f.lastAttrs=void 0);let v=this.#n.part(f.slot,f.props),x=v!==f.record||rm(v)!==f.selected;f.record=v,x&&this.#C(f)}#l(f){if(this.#h.has(f))return void this.#S.add(f);Ch(f.el);let g=this.#n,v=g.part(f.slot,f.props);if(f.record=v,f.disconnect??=sw(v,f.el),f.shown=im(v),f.shown){let x=this.#F(f);x!==void 0&&this.#k(f,x)&&(this.#m(f),this.#O(f,x));let _=Xi(v);_.hidden===void 0&&(XS(v)||"hidden"in _)&&f.el.removeAttribute("hidden"),this.#I(f,_),tl?tl.push(()=>{!f.unbind&&f.shown&&this.#r.has(f)&&this.#P(f,f.record??this.#n.part(f.slot,f.props))}):f.unbind||this.#P(f,v)}else f.unbind&&(this.#I(f,Xi(v)),this.#m(f)),f.lastAttrs=void 0,f.el.hasAttribute("hidden")||f.el.setAttribute("hidden",""),f.el.hasAttribute("data-slot")||f.el.setAttribute("data-slot",f.slot==="root"?g.name:`${g.name}-${f.slot}`),this.#M(f)}#P(f,g){let v,x=!1;f.unbind=()=>{x=!0,v?.()},v=iw(g,f.el),x&&v()}#m(f){let g=f.unbind;f.unbind=void 0,g?.()}#F(f){if(n.portal?.slots.includes(f.slot))return m1(n.portal.container(this,f))}#k(f,g){return g?f.el.parentNode!==g:!!f.placeholder}#O(f,g){this.#M(f),g&&(f.placeholder=document.createComment(`${t} ${f.slot}`),f.el.replaceWith(f.placeholder),g.appendChild(f.el),el.set(f.el,g),Fw(f.el,()=>f.placeholder))}#L(f){io?.give(this,e,f,`${this.#x}:given`)}#_=()=>{for(let f of this.#r)this.#L(f)};#I(f,g){let v=I3(f,this);if(v?.dataSlot&&(g={...g,"data-slot":v.dataSlot}),io&&this.#L(f),E3(f.lastAttrs,g)&&C3(f))return;f.lastAttrs=g,f.dataSlot=g["data-slot"];let x=this.#c;this.#c=f.el===this,this.#h.add(f);try{g3(f.el,g,this.#x),f.authored=A3(f.el,g)}finally{this.#c=x,this.#h.delete(f)}this.#S.delete(f)&&this.#l(f)}get#x(){return`render:${Ko(this)}`}#M(f){f.placeholder&&(f.placeholder.replaceWith(f.el),f.placeholder=void 0,el.delete(f.el))}})}var V3=new Set(["payload"]);function G3(t,e){if(!Rv(t))return;let n=e.props??{},i=Dv(n),r=e.properties??[],s=r.filter(u=>V3.has(u)),a=new Set(s),o=Object.entries(e.from??{}),l=e.ids??[],c=[...r,...i.map(([u])=>u)];Td(t,e.display,"align"in n),customElements.define(t,class Ih extends(e.formAssociated?Kv(HTMLElement):HTMLElement){static observedAttributes=[...i.map(([,d])=>d),...s,"for",...Zo];#e;#t;#n;static{for(let d of r){let h=a.has(d);Object.defineProperty(Ih.prototype,d,{get(){let p=this.#n?.[d];return h?p!==void 0?p:this.getAttribute(d)??void 0:p??(n[d]&&Uv(this,d,n[d]))},set(p){(this.#n??={})[d]=p,this.attributeChangedCallback("")}})}kv(Ih.prototype,n,e.defaults,o.map(([d])=>d))}#r(){let d=Fv(this,i);if(e.context){let h=e.context(this);for(let p in h)p in d||(d[p]=h[p])}for(let h of r){let p=this.#n?.[h];p!==void 0?d[h]=p:a.has(h)&&this.hasAttribute(h)&&(d[h]=this.getAttribute(h))}for(let[h,{slot:p,prop:m}]of o)d[h]??=U3(this,p,this.#e)?.[m];for(let h of l)d[h]??=Ko(this);return d.value===void 0&&d.id===void 0&&(d.id=Ko(this)),e.keyed&&qv(d)&&(d.id??=Vv(this.#e)?.api.internal.keyOf(d.value)),Ah(this,d,Eh,e.actions)}#i;#s=new Set;connectedCallback(){if(Pv(this))return;Ov(this,c),Ch(this),(e.target||this.hasAttribute("as-child"))&&!this.#i&&(this.#i=new MutationObserver(()=>this.#h()),this.#i.observe(this,{childList:!0})),e.target&&y3.has(e.target)&&this.#u();let d=ro(this,e.owner)??this.#e;if(!d)return queueMicrotask(()=>this.#c());if(!("register"in d)){customElements.whenDefined(d.localName).then(()=>this.isConnected&&this.connectedCallback());return}if(d===this.#e&&this.#t&&Js.has(this.#t))return;this.#e&&this.#t&&this.#e.unregister(this.#t);let h=Bi(this,e.target);if(!h)return queueMicrotask(()=>{this.isConnected&&!this.#t&&!Bi(this,e.target)&&`${t}`});if(!this.#t&&(e.render?.(this),this.#t))return;this.#e=d;let p=!!(e.context||e.from);this.#t={slot:e.slot,feature:e.feature,el:h,props:p?{}:this.#r(),reread:p?()=>this.#r():void 0,keyed:e.keyed},Hi.set(this,d),Br.set(this,this.#t),d.register(this.#t)}#c(){!this.isConnected||this.#e||(ro(this,e.owner)?this.connectedCallback():e.alone?e.alone(Bi(this,e.target)??this,this):this.hasAttribute("for")||`${t}${e.owner}`)}#u(){for(let d of this.querySelectorAll(":not(:defined)")){let h=d.localName;if(!this.#s.has(h)){this.#s.add(h);let p=new WeakRef(this);customElements.whenDefined(h).then(()=>{let m=p.deref();m&&(m.#s.delete(h),m.#h())})}}}#h(){let d=this.#t?.el;if(!this.isConnected||d&&el.has(d))return;let h=Bi(this,e.target);h!==(d??null)&&(this.#e&&this.#t&&this.#e.unregister(this.#t),this.#e=void 0,this.#t=void 0,h&&this.connectedCallback())}disconnectedCallback(){Yv(this,()=>{this.#i?.disconnect(),this.#i=void 0,this.#e&&this.#t&&this.#e.unregister(this.#t),Hi.delete(this),Br.delete(this),this.#e=void 0,this.#t=void 0})}attributeChangedCallback(d){if(_d(this,d),Zo.includes(d))return;if(d==="for"){if(this.hasAttribute("for")&&!Lh.has(this)&&Lh.set(this,()=>{this.isConnected&&this.connectedCallback()}),!this.isConnected)return;!ro(this,e.owner)&&this.#e&&this.#t&&(this.#e.unregister(this.#t),this.#e=void 0,Hi.delete(this)),this.connectedCallback();return}if(!this.#e||!this.#t){e.alone&&this.isConnected&&!ro(this,e.owner)&&e.alone(Bi(this,e.target)??this,this);return}let h=this.#t.props;this.#t.props=this.#r();let p=this.#t.props,m=Lv(h,p)||!!e.rebind?.some(y=>h[y]!==p[y]);this.#e.update(this.#t,m),e.changed?.(this)}})}var Wu=new WeakMap,H3=new Map;function Ig(t,e,n={},i=!1){let r={},s=[],a=[],o=[],l=!1,c={};for(let[u,d]of Object.entries({...t,...n})){if(!d)continue;if(typeof d=="object"){let[p,m=u]=d.from.split(".");if(p in e.slots&&(c[u]={slot:p,prop:m}),!(i&&p in e.slots)&&!(u in n))continue}let h=typeof d=="object"?d.kind:d;h==="value"?s.push(u):h==="action"?o.push(u):h==="id"?a.push(u):h==="key"&&(l=!0),!(h==="value"||h==="action"||h==="callback")&&(u!=="id"||u in n)&&(r[u]=h==="id"||h==="key"?"string":h)}return{attributes:r,properties:s,ids:a,actions:o,keyed:l,from:Object.keys(c).length?c:void 0}}var W3=["anchor","initialFocus","finalFocus"],Dg=t=>typeof t=="string"?{tag:t}:t;function Dh(t,e,n,i,r=!1){let s=gw(t);if(e==="root"){let{tag:g,self:v,kinds:x,properties:_=[],...S}=Dg(n);Wu.set(t,[...new Set([...Wu.get(t)??[],g])]),H3.set(g,S.target);let{debug:M,...C}=s.options,P=Ig(C,s,x),R={...S,self:v??("root"in s.slots&&!S.children?.root?"root":void 0),attributes:P.attributes,properties:[...new Set([...P.properties,..._])].filter(L=>!S.state?.[L]),actions:P.actions};return{kind:"owner",key:e,tagName:g,config:R}}let{tag:a,slot:o=e,owners:l=[],kinds:c,properties:u=[],...d}=Dg(n),h=Wu.get(t);if(!h)throw new Error(`<${a}> is a part of ${t.name}: define its root first.`);let p=s.slots[o]??(d.feature?.slots[o]&&(d.feature.slots[o].props??{}));if(!p)throw new Error(`<${a}>: ${t.name} has no ${o} slot.`);let{attributes:m,...y}=Ig(p,s,c,r),f={...d,slot:o,owner:[...new Set([...i?[i]:[],...h,...l])].join(", "),props:m,...y,properties:[...new Set([...y.properties,...u,...W3.filter(g=>g in p)])]};return{kind:"part",key:e,tagName:a,config:f}}function j3(t,e,n=!1){let{root:i,...r}=e,s=Dh(t,"root",i,void 0,n);return[s,...Object.entries(r).flatMap(([a,o])=>o?[Dh(t,a,o,s.tagName,n)]:[])]}function Zv(t,e){e.kind==="owner"?z3(e.tagName,t,e.config):G3(e.tagName,e.config)}var X3=t=>t.replace(/(^|-)(\w)/g,(e,n,i)=>i.toUpperCase());function Ed(t,e,n=!1){let i={};for(let r of j3(t,e,n))Zv(t,r),i[X3(r.key)]=typeof customElements>"u"?void 0:customElements.get(r.tagName);return i}function oi(t,e,n){Zv(t,Dh(t,e,n))}var so=new WeakMap;function q3(t){let e=Vi(t);if(!e)return;let n=e.getAttribute("type"),i=so.get(e),r=Gs(i)?i:"button";(!so.has(e)||n!==r)&&so.set(e,n);let s=so.get(e);return Gs(s)?s:void 0}function Y3(){Ed(Nw,{root:{tag:"ui-button",target:Vi,display:"contents",kinds:{type:null},options:t=>({type:q3(t),action:Av(t)})}})}Y3();function $3(t){if(t!==null)return t==="false"?!1:t==="pointer"||t==="trap-focus"?t:!0}function K3(t){if(t!==null)return t==="false"?!1:t==="pointer"?"pointer":!0}Kh();Wt();var ju=new WeakMap,Nh=new WeakSet;function Z3(t,e){for(let n=e.target;n;n=n.parentElement)if(Nh.has(n))return n===t;return!1}var J3=["imperative","action","parent-close"];function Q3(t,e){let n=P0(t);if(e.pending&&!J3.includes(t)||n&&(!e.dismissible||t==="outside-press"&&!e.outsidePress))return n&&!(t==="outside-press"&&e.beside)?"attempt":"silent"}function eC(t){return!t||!vt?[]:typeof t=="function"?t():t.flatMap(e=>typeof e=="string"?Array.from(document.querySelectorAll(e)):[e])}function tC(t,e,n={}){let{store:i,element:r}=t,s=t.options;k0(t,()=>i.get().pending!==null);let a=()=>i.get().modal,o=0,l=()=>!e&&(s().closeOnOutsidePress??a()!==!1),c,u=new Set;function d(){let g=u.size?Math.max(...[...u].map(v=>v.stack()+1)):0;g!==i.get().stack&&(i.set({stack:g}),c?.add(h))}let h={close:g=>m.hide({reason:g}),stack:()=>i.get().stack,add(g){u.add(g),d()},remove(g){u.delete(g),d()}},p=$1(t,{preset:n.preset??rA,role:e?"alertdialog":"dialog",rules:g=>({persistent:()=>eC(s().persistentElements),takesEscape:()=>a()!==!1||!!g.popup.element()?.contains(ft()),onEscape(v){g.control.hide({reason:"escape-key",event:v})},onShow(v){ju.set(v,h),c=void 0;for(let _=v.parent;_&&!c;_=_.parent)c=ju.get(_);c?.add(h),i.set({nested:!!c});let x=n.onShow?.(v);return()=>{x?.(),ju.delete(v)}},onOpenChange(v){if(n.onOpenChange?.(v),v){if(vt){let x=g.triggerElement()?.ownerDocument??document;a()===!0&&U2(x),z_(x.defaultView)}return}o++,i.set({pending:null});for(let x of[...u])x.close("parent-close");c?.remove(h),c=void 0},open(v,x){i.set({errors:{}}),x()},refusal:v=>Q3(v,{dismissible:s().dismissible!==!1,outsidePress:l(),pending:i.get().pending!==null,beside:a()!==!0&&!e}),refused:v=>n.onRefuse?.(v),dismiss(v,x){n.intercept?.(v,x.event)||g.control.hide({reason:v,...x})},preferredFocus(){let v=g.popup.element()?.querySelector("[autofocus], [data-autofocus]");if(v&&$s(v))return v;if(e)return di(t,"close").find(({el:x})=>$s(x))?.el},bind:n.bind})}),{control:m}=p.internal;function y(g,v,x){if(!i.get().open||i.get().pending!==null)return;let _=v.action;if(!_)return m.hide({reason:"close-press",event:x,returnValue:v.value});let{[g]:S,...M}=i.get().errors;i.set({errors:M});let C=ta("action",x),P=!1,R=o;F0(L=>_(x,L),C,{pending(L){R===o&&(P=!0,i.set({pending:L?g:null}),Go(t,"pending",L,{reason:"action",source:C}))},done(){R===o&&m.hide({reason:"action",event:P?void 0:x,returnValue:v.value})},failed:L=>{R===o&&(i.set({errors:{...i.get().errors,[g]:L}}),Go(t,"error",L,{reason:"action",source:C}))}})}function f(g,v){let x=t.props("trigger",g)??{};if(!x.disabled){if(i.get().open)return m.hide({reason:"shortcut",event:v});m.show({event:v,by:"keyboard",reason:"shortcut",trigger:g,payload:x.payload})}}return{...p,internal:Object.assign(p.internal,{options:s,show:m.show,hide:m.hide,takeOver:m.takeOver,alert:e,initialFocus:()=>{let{press:g,popup:v,contentProps:x,rules:_}=p.internal;return g.initialFocus(v.element(),x().initialFocus,_?.preferredFocus)},chosenFocus:()=>(p.internal.contentProps().initialFocus??"auto")!=="auto",closePress:y,shortcutPress:f,shortcutOf:g=>bv(t,"trigger",g,{beside:!0}),backdropElement:()=>r("backdrop")})}}var nC=tC;Kh();function iC(t,{name:e,alert:n=!1,around:i}){let r=u3(t);return{trigger:t({props:{id:"id",disabled:"boolean",focusableWhenDisabled:"boolean",payload:"value",shortcut:"string"},state:r.state,attrs:(s,a)=>({...W1(s,a.id,"dialog",a.key,s.trigger===null?ZS(a,"trigger")??a.api.internal.firstTrigger():void 0),"aria-haspopup":"dialog",type:"button",...j1(a.props),...s.modal===!0&&{"aria-expanded":void 0},"aria-keyshortcuts":a.props.shortcut?pd(a.props.shortcut,s.apple):void 0}),on:{keydown:r.on.keydown},press:r.press,asleep(s,a){let{key:o,id:l,store:c}=a;bd.prepareClient(e,"content"),hd(s),G0(s);let u=wv(c,o,h=>JS(a,"trigger",h));c.get().trigger===o&&!s.hasAttribute("id")&&(s.id=`${l}-trigger`);let d=zA(()=>a.props.shortcut,h=>ad(a).internal.shortcutPress(o,h),{layer:s},h=>od(a,h),c);return()=>{d(),u()}}}),backdrop:t({state:s=>({open:s.open,nested:s.nested,nestedOpen:s.stack>0}),present:(s,a)=>s.mounted||!!(e1(a,"content")??a.api.internal.contentProps()).keepMounted||!!i?.(a)?.keepMounted,role:"presentation",attrs:s=>({...X1(s),"data-nested":s.nested?"":void 0,"data-nested-open":s.stack>0?"":void 0}),bind(s,{api:a}){return a.internal.preset.resetStyles?.bind(s),a.internal.popup.backdrop(s)}}),content:t({props:{container:"value",initialFocus:"string",finalFocus:"string",keepMounted:"boolean",inline:"boolean"},connect:bl,role:n?"alertdialog":"dialog",state:s=>({open:s.open,modal:s.modal,nested:s.nested,nestedOpen:s.stack>0,stack:s.stack,payload:s.payload,pending:s.pending!==null,presentation:s.presentation}),present:(s,a)=>s.mounted||!!a.props.keepMounted||!!i?.(a)?.keepMounted,attrs:(s,a,{id:o,api:l}=a)=>({...q1(s,o),"data-viewport":i?.(a)?"":void 0,...l.internal.triggerName?.contentAttrs(s,o),"aria-describedby":s.described?`${o}-description`:void 0,"data-nested":s.nested?"":void 0,"data-nested-open":s.stack>0?"":void 0,"data-presentation":l.internal.presentation&&s.presentation}),on:{keydown(s,{api:a,el:o}){Z3(o,s)&&a.internal.popup.keydown(s)}},bind(s,a){let{api:o,store:l,id:c,key:u}=a,d=()=>s.style.setProperty("--dialog-stack",String(l.get().stack));d();let h=l.subscribe(d);Ye&&a.props.container!=null&&i?.(a),Ye&&s.parentElement?.closest("form"),Nh.add(s);let p=c3(s,o.internal,u,a);E1(l,"titled");let m=l.get().presentation==="sheet"?void 0:a0(s);return()=>{h(),m?.(),p(),Nh.delete(s),s.style.removeProperty("--dialog-stack")}}}),title:h3(t),description:d3(t),close:t({props:{id:"id",value:"string",action:"action"},state:(s,{key:a})=>({pending:s.pending===a,error:s.errors[a]}),attrs:(s,{key:a})=>{let o=s.pending!==null&&s.pending!==a;return{type:"button","data-pending":s.pending===a?"":void 0,"aria-busy":s.pending===a?"true":void 0,"aria-disabled":s.pending!==null?"true":void 0,"data-disabled":o?"":void 0}},press:({api:s,key:a,props:o},l)=>s.internal.closePress(a,o,l)}),shortcut:VA(t,(s,a,o)=>a&&o&&bv(o,"trigger",a,{beside:!0}))}}function rC(t,e,n,i){return ld({name:t,options:{container:"value",open:"boolean",defaultOpen:"boolean",onOpenChangeComplete:"callback",dismissible:"boolean",onDismissAttempt:"callback",persistentElements:"list",pendingAnnouncement:"string",...n},state:r=>({open:r.defaultOpen??!1,mounted:r.open??r.defaultOpen??!1,titled:null,described:!1,trigger:null,payload:void 0,modal:!0,nested:!1,stack:0,pending:null,errors:{},apple:Ow(),presentation:"dialog"}),asleep:r=>r.open===void 0&&!r.defaultOpen&&!r.controller&&!r.presentation,sync:r=>({...r.open!==void 0&&{open:r.open},modal:e?!0:r.modal??!0}),api:r=>nC(r,e,i?.rules(r.store,r.options)),slots:r=>({...iC(r,{name:t,alert:e,around:i?.around}),...i?.slots(r)}),agent:{actions:["setOpen"]}})}function sC(t,e){for(let n of Q0(e))if(n.slot==="viewport"&&n.props.placed){let i=t.getAttribute("data-slot")?.replace(/content$/,"viewport");return t.parentElement?.closest(`[data-slot="${i}"]`)}}function aC(t){let e=e1(t,"viewport");if(e)return e.placed?e:void 0;for(let n of t.api.internal.parts())if(n.slot==="viewport"&&n.props.placed)return n.props}var oC={rules(){let t;return{preset:iA,bind:(e,n)=>({onSheet:i=>t=i,host:()=>(n&&sC(e,n))??void 0}),onRefuse:()=>t?.nudge()}},around:aC,slots:t=>({viewport:t({props:{placed:"boolean",keepMounted:"boolean"},present:(e,{props:n})=>n.placed?e.mounted||!!n.keepMounted:e.presentation==="sheet",state:e=>({open:e.open,presentation:e.presentation}),attrs:(e,{props:n})=>n.placed?{hidden:e.mounted?void 0:"",...Vr(e.open),"data-presentation":e.presentation}:{},bind:(e,{api:n,props:i})=>i.placed?n.internal.preset.resetStyles?.bind(e):void 0})})},lC=rC("dialog",!1,{onOpenChange:"callback",onPayloadChange:"callback",modal:$3,closeOnOutsidePress:"boolean",presentation:"string",controller:"value"},oC),Xu=lC,Ng={slots:["content"],container:(t,e)=>{let n=(e?.slot==="content"?e.el?.getAttribute("container")??null:null)??t.getAttribute("container");return n?O3(t,n):P3(t)}},Ug=new WeakMap,Jv=new WeakSet,Uh=t=>Jv.has(t);function Qv(t,e=Ng.slots){return{slots:e,container(n,i){let r=i.slot==="content"?i.el?.parentElement:null,s=r?.closest(t);if(r&&s&&L3(s,n)&&!Uh(s))return r;let a=Ng.container(n,i),o=Vv(n);if(!o||i.slot==="viewport"||Xi(o.part(i.slot,i.props))["data-presentation"]!=="sheet")return a;let l=Ug.get(n);if(!l){let d=n.ownerDocument.createElement(t);d.setAttribute("data-slot",Xi(o.part("viewport",{}))["data-slot"]??""),new MutationObserver(()=>d.hasChildNodes()||d.remove()).observe(d,{childList:!0}),Ug.set(n,d),Jv.add(d),l=d}let c=m1(a),u=c??n;return l.parentNode!==u&&u.append(l),R3(l,c),l}}}var nl={container:"string"},cC=["isOpen","setOpen","open","close","toggle","getPayload","focus"],ey={open:{get:t=>t.isOpen(),set:(t,e)=>t.setOpen(!!e)}},uC=t=>t.getAttribute("modal")!=="false";function hC(t){t.hasAttribute("as-child")||t.hasAttribute("role")||t.querySelector("h1, h2, h3, h4, h5, h6, [role=heading]")||(t.setAttribute("role","heading"),t.setAttribute("aria-level","2"))}var dC=["backdrop","content"],pC=()=>({container:void 0});function fC(t,e){oi(t,"trigger",{tag:`${e}-trigger`,display:"contents",target:Vi}),oi(t,"close",{tag:`${e}-close`,display:"contents",target:Vi,context:n=>n.hasAttribute("action")?{action:Av(n)}:{}}),oi(t,"shortcut",{tag:`${e}-shortcut`,context:n=>({shortcut:n.closest(`${e}-trigger`)?.getAttribute("shortcut")??void 0})}),oi(t,"backdrop",`${e}-backdrop`),oi(t,"content",{tag:`${e}-content`,kinds:nl}),oi(t,"title",{tag:`${e}-title`,display:"block",render:hC}),oi(t,"description",{tag:`${e}-description`,display:"block",render(n){!n.hasAttribute("as-child")&&!n.hasAttribute("role")&&n.setAttribute("role","paragraph")}})}function mC(){Ed(Xu,{root:{tag:"ui-dialog",display:"contents",kinds:nl,defaults:{modal:!0,dismissible:!0,closeOnOutsidePress:uC},properties:["persistentElements"],options:pC,state:ey,api:cC,portal:Qv("ui-dialog-viewport",[...dC,"viewport"])}}),oi(Xu,"viewport",{tag:"ui-dialog-viewport",kinds:{placed:null},context:t=>({placed:!Uh(t)}),alone(t,e){Uh(e)}}),typeof document<"u"&&Td("ui-dialog-content[data-viewport]","block"),fC(Xu,"ui-dialog")}mC();var gC=ld({name:"select",options:{container:"value",value:"string",defaultValue:"string",onValueChange:"callback",open:"boolean",defaultOpen:"boolean",onOpenChange:"callback",onOpenChangeComplete:"callback",multiple:"boolean",items:"value",emptyItems:"value",query:"string",defaultQuery:"string",onQueryChange:"callback",filter:ST(["contains","startsWith"],"contains"),status:"string",onLoadMore:"callback",announcement:"value",placeholder:"string",itemToValue:"value",itemToLabel:"value",isItemEqualToValue:"value",onHighlight:"callback",loop:"boolean",virtualFocus:"boolean",modal:K3,presentation:"string",disabled:"boolean",readOnly:"boolean",required:"boolean",name:"string",form:"string",autoComplete:"string",controller:"value",dismissible:"boolean",onDismissAttempt:"callback"},state:XA,live:["highlighted","labels"],controlled:["open","value","query"],sync:qA,api:$A,slots:t=>e3(t),agent:{actions:["setOpen","setValue","clear","setQuery"],closed:!0}}),vC=gC,ty=t=>t?.querySelector(":scope > template")??null;function Ad(t,e,n=!0){let i=t?.content.querySelector(e);return i?i.cloneNode(n):document.createElement(e)}function ao(t,e={},n,i){let r=Ad(i,t);for(let[s,a]of Object.entries(e))a===void 0||a===!1||r.setAttribute(s,a===!0?"":a);if(n){let s=r.querySelector(`${t}-text`);s?s.textContent=n:r.prepend(n)}return r}function Fh(t){return t.split(",").map(e=>e.trim()).filter(Boolean)}var yC={context:t=>({text:t.textContent||(t.parentElement?.closest(t.localName.replace(/-text$/,""))?.getAttribute("label")??""),write:!0}),kinds:{text:null,write:null}},xC={display:"block",context:()=>({stash:!0}),kinds:{stash:null}};function il(t,e,n=r=>String(r),i){return e.map(r=>{if(typeof r=="string")return ao(`${t}-item`,{value:r,label:r},r,i);if("type"in r&&r.type==="separator")return ao(`${t}-separator`,{},"",i);if("type"in r&&r.type==="group"){let o=Ad(i,`${t}-group`,!1);return r.label&&o.append(ao(`${t}-group-label`,{},r.label,i)),o.append(...il(t,r.items,n,i)),o}let s=r,a=ao(`${t}-item`,{value:n(s.value),label:s.label,disabled:s.disabled},s.label,i);return s.keywords&&a.setAttribute("keywords",s.keywords.join(",")),s.shortcut&&a.setAttribute("shortcut",s.shortcut),a})}function ny(t,e,n){if(!e)return t;let i=new Map(pT(e,r=>nd(r,n)).map(r=>[r.key,r]));return t.map(r=>i.get(r)?.value??r)}function bC(t,e,n){let i=t.getAttribute("default-value")??t.getAttribute("value");if(i===null||!e||!n)return;let r=t.hasAttribute("multiple")&&t.getAttribute("multiple")!=="false",s=r?Fh(i):[i],a=n.getValue();if(!(r?Array.isArray(a)&&a.length===s.length&&a.every((l,c)=>l===s[c]):a===s[0]))return;let o=ny(s,e,n.internal.options().itemToValue);o.every((l,c)=>l===s[c])||n.internal.adoptValue(r?o:o[0])}var Ds=new WeakSet,qu=new WeakMap,_C=t=>Ds.has(t);function MC(t,e,n,i,r){let s=Array.from(t.querySelectorAll(`${e}-item`)).some(o=>!Ds.has(o));if(!s&&qu.get(t)===n)return;if(s){for(let o of Array.from(t.children))Ds.has(o)&&o.remove();qu.delete(t);return}qu.set(t,n);let a=il(e,n,r,i);for(let o of a)Ds.add(o),o.querySelectorAll(`${e}-item`).forEach(l=>Ds.add(l));SC(t,a,_C,`${e}-select-all`)}var Fg=new WeakMap;function SC(t,e,n,i){let r=new Map;for(let d of t.children){let h=Fg.get(d);h!==void 0&&n(d)&&!r.has(h)&&r.set(h,d)}let s=e.map(d=>{let h=d.outerHTML,p=r.get(h);return p?(r.delete(h),p):(Fg.set(d,h),d)}),a=new Set(s);for(let d of Array.from(t.children))n(d)&&!a.has(d)&&d.remove();let o=Array.from(t.children).filter(n),l=Array.from(t.children).find(d=>!n(d)&&d.localName!==i)??null,c=new Set,u=0;for(let d of s){for(;o[u]&&c.has(o[u]);)u++;o[u]===d?u++:t.insertBefore(d,o[u]??l),c.add(d)}}var wC="ui-select",Yu=new WeakMap,kg=new WeakSet,Ro=new WeakMap;function TC(){Ed(vC,{root:{tag:wC,defaults:{loop:!0,dismissible:!0},formAssociated:!0,display:"contents",kinds:nl,properties:["filter"],options:t=>{let e=t,n=t.hasAttribute("multiple")&&t.getAttribute("multiple")!=="false",i=t.getAttribute("default-value")??t.getAttribute("value"),r=e.items??kh(t),s=a=>ny(a,r,e.itemToValue);return{items:r,...(typeof e.filter=="function"||e.filter===!1)&&{filter:e.filter},itemToValue:e.itemToValue,itemToLabel:e.itemToLabel,isItemEqualToValue:e.isItemEqualToValue,container:void 0,...i!==null&&{defaultValue:n?s(Fh(i)):s([i])[0]}}},state:{value:{get:t=>t.getValue(),set:(t,e)=>{if(typeof e!="string")return t.setValue(e);let n=(t.internal.options().multiple?Fh(e):[e]).map(i=>t.internal.listbox.valueOf(i)??i);t.setValue(t.internal.options().multiple?n:n[0]??null)}},query:{get:t=>t.getQuery(),set:(t,e)=>t.setQuery(e??"")},...ey},api:["isOpen","setOpen","open","close","toggle","getValue","setValue","clear","getQuery","setQuery","focus"],portal:Qv("ui-select-viewport"),render(t,e){let n=t,i=n.items??kh(t),r=Yu.get(t);if(!i){r?.remove(),Yu.delete(t);return}let{api:s,subscribe:a}=e,o=s.internal.keyOf,l=ty(t);if(bC(t,i,s),r){r.replaceChildren(...il("ui-select",i,o,l));return}let c=t.querySelector(":scope > ui-select-content");if(c&&!Ro.has(t)&&Ro.set(t,c.querySelector("ui-select-list")),Ro.has(t))return Og(n,s),a(()=>Og(n,s));let u=Ad(l,"ui-select-content",!1);u.append(...il("ui-select",i,o,l)),Yu.set(t,u),t.append(u)}},label:{tag:"ui-select-label",display:"block"},trigger:{tag:"ui-select-trigger",display:"contents",target:Vi,render(t){let e=Vi(t);e&&!e.childNodes.length&&e.append(document.createElement("ui-select-value"))}},value:{tag:"ui-select-value",rebind:["placeholder","maxLabels","getMoreLabel"],render(t){!t.childNodes.length&&!t.hasAttribute("as-child")&&kg.add(t)},context:t=>({text:kg.has(t)}),kinds:{text:null}},clear:{tag:"ui-select-clear",display:"contents",target:Vi,feature:s3},content:{tag:"ui-select-content",kinds:nl},list:{tag:"ui-select-list",display:"block",feature:bg},input:{tag:"ui-select-input",display:"contents",target:v3("input"),feature:bg},empty:{tag:"ui-select-empty",feature:i3,...xC},status:{tag:"ui-select-status",display:"block",feature:r3},"item-text":{tag:"ui-select-item-text",feature:t3,...yC},"select-all":{tag:"ui-select-select-all",display:"block",feature:o3,context:t=>{let e=t.closest("ui-select-group");return{id:ET(e?Ko(e):void 0)}}},item:{tag:"ui-select-item",display:"block",properties:["value"]},"item-indicator":{tag:"ui-select-item-indicator",feature:n3},"item-icon":{tag:"ui-select-item-icon",feature:_g},"value-icon":{tag:"ui-select-value-icon",feature:_g},group:{tag:"ui-select-group",display:"block"},"group-label":{tag:"ui-select-group-label",display:"block"},separator:{tag:"ui-select-separator",display:"block"},arrow:{tag:"ui-select-arrow",display:"block",feature:a3},"scroll-up-arrow":{tag:"ui-select-scroll-up-arrow",display:"block"},"scroll-down-arrow":{tag:"ui-select-scroll-down-arrow",display:"block"}})}function Og(t,e){let n=Ro.get(t),i=t.items??kh(t);if(!n||!i)return;let r=e.internal.listbox.visibleData()?.list??i;MC(n,"ui-select",r,ty(t),e.internal.keyOf)}var $u=new WeakMap;function kh(t){return $u.has(t)||$u.set(t,EC(t)),$u.get(t)}function EC(t){let e;for(let i=t.firstElementChild;i;i=i.nextElementSibling)(i.localName==="option"||i.localName==="optgroup")&&(e??=[]).push(i);if(!e)return;let n=i=>({value:i.value,label:i.label||i.textContent?.trim()||i.value,disabled:i.disabled||void 0});return e.map(i=>(i.hidden=!0,i instanceof HTMLOptGroupElement?{type:"group",label:i.label,items:Array.from(i.querySelectorAll("option")).map(n)}:n(i)))}TC();Cd();Id();Dd();async function dy(t,e,n){if(t.sampleRate!==44100)throw new Error("DRMS requires 44.1 kHz");let[i]=await Promise.all([fetch("synth.wasm").then(h=>h.arrayBuffer()).then(h=>WebAssembly.compile(h)),t.audioWorklet.addModule("./worklet.js")]),r=new AudioWorkletNode(t,"drms",{processorOptions:{module:i,bank:e},numberOfInputs:0,outputChannelCount:[2]}),s=10**(-2/20);n.gain.value=s;let a=t.createGain();a.gain.value=0;let o=t.createAnalyser();o.fftSize=4096,o.smoothingTimeConstant=.35,r.connect(a).connect(o).connect(t.destination);let l=new Float32Array(o.frequencyBinCount),c=new Uint8Array(128),u=!1;function d(h){let p=!!(h.mask||h.manual.some(y=>y!==null));if(p===u)return;u=p;let m=t.currentTime;a.gain.setTargetAtTime(p?s:0,m,.005),n.gain.setTargetAtTime(p?0:s,m,.005)}return{sync(h,p,m){d(m),r.port.postMessage({type:"sync",beat:h.beat,kit:h.kit,looping:h.looping,playing:h.playing&&h.sound,start:Math.round(p*44100),mix:m})},edit(h){r.port.postMessage({type:"mix",mix:h}),d(h)},spectrum(){if(u){o.getFloatFrequencyData(l);for(let h=0;h<64;h++){let p=31.25*2**(h/7)*o.fftSize/44100,m=-1/0;for(let y=Math.round(p*.952);y<=Math.round(p*1.051);y++)m=Math.max(m,l[y]);c[h]=Math.max(0,Math.min(255,Math.round((m+76)*4))),c[h+64]=Math.max(c[h],c[h+64]-9)}return c}}}}function py(t,e,n,i){let r=new Map,s=new Map,a={mask:0,manual:Array(6).fill(null),revision:0},o,l,c=0,u={beat:i?.beat??0,kit:i?.kit??0,looping:!!i,waiting:!0,playing:!1,sound:!1},d=t.beats[u.beat].samples/44100,h,p,m=performance.now()/1e3,y=0,f=0,g,v=(ee,ce)=>(ee+ce)%ce,x=()=>u.sound?h.currentTime:performance.now()/1e3;function _(){let ee=u.playing?Math.max(0,x()-m):y;return u.looping?ee%d:ee}let S=ee=>u.beat+"-"+v(u.kit+ee,t.kits.length);async function M(ee){let ce=await fetch("media/"+ee);if(!ce.ok)throw new Error("Unavailable clip "+ee);return ce.arrayBuffer()}function C(ee){if(!r.has(ee)){let ce={},ae=Math.ceil(t.beats[Number(ee.split("-")[0])].samples/1470);ce.ready=M(ee+".bin").then(re=>{if(re.byteLength!==ae*128)throw new Error("Incomplete spectrum");return ce.bands=new Uint8Array(re),ce}).catch(re=>{throw r.delete(ee),re}),r.set(ee,ce),r.size>6&&r.delete(r.keys().next().value)}return r.get(ee)}function P(){f++;for(let ee of s.values())ee.stop();s.clear()}function R(ee,ce){return ee.audio??=M(ce+".mp3").then(ae=>h.decodeAudioData(ae)).catch(ae=>{throw ee.audio=void 0,ae}),ee.audio}function L(ee,ce,ae,re){!u.playing||!u.sound||R(ee,ce).then(Z=>{if(re!==f||s.has(ae))return;let H=Math.max(0,h.currentTime-ae);if(!u.looping&&H>=d)return;let te=h.createBufferSource();te.buffer=Z,te.connect(p),te.addEventListener("ended",()=>{s.get(ae)===te&&s.delete(ae)},{once:!0}),s.set(ae,te);let de=Math.max(ae,h.currentTime);u.looping?(te.loop=!0,te.loopEnd=d,te.start(de,H%d)):te.start(de,H,d-H)}).catch(()=>{re===f&&(B(),n("Audio unavailable. Select Sound to retry."))})}function X(){let ee=f,ce=S(0);if(g=C(ce),g.ready.catch(()=>{ee===f&&n("Kit unavailable. Try another kit.")}),L(g,ce,m,ee),u.looping)return;let ae=S(1),re=C(ae);re.ready.catch(()=>{}),L(re,ae,m+d,ee)}function V(){if(!u.playing||u.looping)return;let ee=Math.floor(_()/d);ee&&(u.kit=v(u.kit+ee%t.kits.length,t.kits.length),m+=ee*d,X(),e(u))}function ie(ee){P(),y=ee,d=t.beats[u.beat].samples/44100,m=x()-ee+(u.sound&&u.playing&&ee===0?.09:0),o?.sync(u,m,a),X(),e(u)}function B(){let ee=_();u.sound=!1,ie(ee)}async function q(){let ee=++c;if("audioSession"in navigator)try{navigator.audioSession.type="playback"}catch{}try{if(h||(h=new AudioContext({sampleRate:44100}),p=h.createGain(),p.connect(h.destination)),await h.resume(),ee!==c||h.state!=="running")return;for(l??=dy(h,t,p).catch(ce=>{throw l=void 0,ce}),o=await l;ee===c;){let ce=g;if(await R(ce,S(0)),ee!==c)return;if(g!==ce)continue;let ae=_();u.sound=!0,u.waiting&&(u.waiting=!1,u.playing=!0),ie(ae);return}}catch{if(ee!==c)return;n(u.waiting?"Could not start audio. Try again or play muted.":"Select Sound to retry audio.")}}function ne(){u.waiting?(c++,u.waiting=!1,u.playing=!0,ie(0)):u.sound?B():q()}function he(){if(u.waiting)return q();V();let ee=_();u.playing=!u.playing,ie(ee)}function Y(ee,ce){u.beat=v(ee,t.beats.length);let ae=v(ce,t.kits.length);ae!==u.kit&&(u.looping=!1),u.kit=ae,ie(0)}return X(),e(u),setInterval(V,500),{state:u,mix:a,edit(){a.revision++,o?.edit(a)},pause:he,sound:ne,select:Y,read(){V();let ee=Math.ceil(t.beats[u.beat].samples/1470),ce=Math.min(ee-1,Math.floor(_()*30)),ae=u.sound&&u.playing&&o?.spectrum();return{frame:ce,bands:ae||g.bands}}}}var Sl=t=>t.name.toLowerCase().replaceAll(" ","-");function fy(t,e){let n=new URLSearchParams(e),i=(a,o)=>{let l=n.getAll(o);return l.length===1?a.findIndex(c=>Sl(c)===l[0]):-1},r=i(t.kits,"kit"),s=i(t.beats,"beat");if(r>=0&&s>=0)return{kit:r,beat:s}}function IC(t,e,n){let i=new URL(t);return i.search=new URLSearchParams({kit:Sl(e),beat:Sl(n)}),i.hash="",i.href}function my(t){let e=new URL(location.href);t?e.searchParams.set("beat",Sl(t)):(e.searchParams.delete("kit"),e.searchParams.delete("beat")),e.href!==location.href&&history.replaceState(history.state,"",e)}async function gy(t,e,n){let i=t.name+" \xB7 "+e.name,{alpha:r,shareBase:s}=document.documentElement.dataset,a=r===void 0?location.href:s||document.querySelector('link[rel="canonical"]').href,o=IC(a,t,e);if(navigator.share&&matchMedia("(pointer: coarse)").matches)try{await navigator.share({title:"DRMS \xB7 "+i,url:o});return}catch(l){if(l.name==="AbortError")return}try{await navigator.clipboard.writeText(o),n("Link copied: "+i)}catch{globalThis.prompt("Copy the link for "+i,o)}}Ld();Tf();var et=t=>document.querySelector("#"+t),sP=et("beats"),Ss=et("picker"),ws=et("view"),Ni=(t,e)=>et(t).parentElement.addEventListener("action",e),Vb;function mu(t){document.body.classList.add("ready"),et("notice").textContent=t,clearTimeout(Vb),Vb=setTimeout(()=>et("notice").textContent="",4500)}var aP=_l(),Rf=et("mark").getContext("2d");function Hb(t){Rf.clearRect(0,0,112,32),aP.pixels.forEach((e,n)=>{e&&(Rf.fillStyle=e===1?t:"#fff9e6",Rf.fillRect(n%112,Math.floor(n/112),1,1))})}Hb("#aeff32");function oP(t,e){let n=et("scrub"),i=et("timeline"),r=et("kit-range"),s=et("kit-tip"),a=t.map(()=>document.createElement("i"));i.append(...a),r.max=t.length;let o,l,c;function u(){a[l]?.removeAttribute("data-preview"),l=void 0,s.hidden=!0}function d(m){if(l===m)return;let y=n.getBoundingClientRect();u(),l=m,a[m].dataset.preview="",s.dataset.number=String(m+1).padStart(2,"0"),s.textContent=t[m].name,s.hidden=!1;let f=(m+.5)*y.width/t.length;s.style.left=f+"px",s.style.setProperty("--screen-x",y.left+f+"px")}function h(m){let{left:y,width:f}=n.getBoundingClientRect(),g=Math.floor((m.clientX-y)*t.length/f);return Math.max(0,Math.min(t.length-1,g))}n.addEventListener("click",m=>{m.detail||r.focus({preventScroll:!0})}),n.addEventListener("pointerdown",m=>{!m.isPrimary||m.button!==0||m.target===s||(c=m.pointerId,n.setPointerCapture(c),d(h(m)))}),n.addEventListener("pointermove",m=>{(c===m.pointerId||c===void 0&&m.pointerType==="mouse"&&m.target!==s)&&d(h(m))}),n.addEventListener("pointerup",m=>{if(c!==m.pointerId)return;c=void 0;let y=h(m);y!==o&&e(y),m.pointerType!=="mouse"||!n.matches(":hover")?u():d(y)});function p(){c=void 0,u()}return n.addEventListener("pointercancel",p),n.addEventListener("pointerleave",()=>{c===void 0&&u()}),r.addEventListener("focus",()=>d(o)),r.addEventListener("blur",u),r.addEventListener("input",()=>{e(r.valueAsNumber-1),d(o)}),document.addEventListener("keydown",m=>{m.key==="Escape"&&p()}),window.addEventListener("blur",p),window.addEventListener("resize",p),m=>{a[o]?.removeAttribute("data-active"),o=m,a[m].dataset.active="",r.value=m+1,r.setAttribute("aria-valuetext",m+1+": "+t[m].name),r.matches(":focus-visible")&&l!==void 0&&!n.matches(":hover")&&d(m)}}function lP(t){let{state:e,select:n,pause:i,sound:r}=t,s=l=>{e.waiting||n(e.beat,e.kit+l)},a=et("enter");async function o(){if(!(!e.waiting||a.hasAttribute("aria-busy"))){a.setAttribute("aria-busy","true"),a.querySelector("span").textContent="Starting\u2026";try{await i()}finally{a.removeAttribute("aria-busy"),a.querySelector("span").textContent="Play with sound"}}}Ni("enter",o),Ss.addEventListener("valuechange",l=>{let c=Number(l.detail.value);c!==e.beat&&n(c,e.kit)}),document.addEventListener("keydown",l=>{if(!(et("release").open||Ss.open||l.target===et("kit-range"))&&!(l.altKey||l.ctrlKey||l.metaKey)){if(e.waiting){if(l.code!=="Space"||l.target.closest("button"))return;l.preventDefault(),!l.repeat&&document.body.classList.contains("ready")&&o();return}if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();let c=l.key==="ArrowLeft"?-1:1;l.target.closest(".selector")?n(e.beat+c,e.kit):s(c)}l.code==="Space"&&!l.target.closest("button")&&(l.preventDefault(),l.repeat||i())}}),Ni("back",()=>n(e.beat-1,e.kit)),Ni("forward",()=>n(e.beat+1,e.kit)),Ni("previous",()=>s(-1)),Ni("next",()=>s(1)),Ni("sound",r),Ni("transport",i),cP(ws.closest("main"),s)}function cP(t,e){let n,i,r;function s(){n=i=r=void 0}function a(l){let c=l.clientX-n.clientX,u=l.clientY-n.clientY;return!i&&Math.max(Math.abs(c),Math.abs(u))>=9&&(i=Math.abs(c)>1.3*Math.abs(u)?"kit":"vertical"),c}function o(l){let c=r.getBoundingClientRect();r.value=Math.round(100-200*(l-c.top)/c.height),r.dispatchEvent(new Event("input"))}t.addEventListener("touchstart",l=>{s(),l.touches.length===1&&(n=l.touches[0],r=l.target.closest(".fader"),r&&l.cancelable&&l.preventDefault())},{passive:!1}),t.addEventListener("touchmove",l=>{if(n){if(l.touches.length!==1)return s();a(l.touches[0]),r&&i==="vertical"&&o(l.touches[0].clientY)}},{passive:!0}),t.addEventListener("touchcancel",s),t.addEventListener("touchend",l=>{if(!n)return;let c=l.changedTouches[0],u=a(c);i==="kit"?(l.cancelable&&l.preventDefault(),Math.abs(u)>=40&&e(u<0?1:-1)):r&&o(c.clientY),s()},{passive:!1})}function uP(){let t=matchMedia("(prefers-reduced-motion: reduce)"),e={tube:0,fill:0,starting:!0},n={tube:1,fill:1,starting:!1},i=!1,r,s=e;return a=>s===n?n:(i&&(r??=a),i=!0,(t.matches||r!==void 0&&a-r>=500)&&(s=n,document.body.classList.add("ready")),s)}function Gb(t){return et("stage").hidden=!0,et("flat").hidden=!1,{resize(){this.width=0},draw(e,n,i,r,s,a,o,l){if(et("flat").style.opacity=.24+.76*l.fill,e.style.opacity=Math.min(1,l.tube),et("flat").replaceChildren(e),!this.width){let c=e.getBoundingClientRect();this.width=Math.min(c.width,c.height*e.width/e.height);let u=this.width*e.height/e.width,d=c.top+c.height/2,h=e.width<e.height;t.place(h,c.left+(c.width-this.width)/2,d-u/2,this.width,u),h&&Ml(ws.closest("main"),d,this.width,u)}}}}async function hP(){let t=await fetch("bank.json");if(!t.ok)throw new Error("Missing kit bank");let e=await t.json(),n=e.beats.map(M=>uy(M));Ss.items=e.beats.map(({name:M},C)=>({value:String(C),label:M}));for(let M of Ss.items){let C=document.createElement("ui-select-item");C.setAttribute("value",M.value),C.textContent=M.label,C.dataset.tempo=e.beats[M.value].bpm+" BPM",sP.append(C)}let i=oP(e.kits,M=>m.select(m.state.beat,M)),r,s,a=!0,o,l,c=-1,u,d,h=fy(e,location.search);function p({beat:M,kit:C,playing:P,sound:R,waiting:L,looping:X}){u={...e.kits[C],...n[M],looping:X},h&&(M!==h.beat||!X)&&(my(X?e.beats[M]:void 0),h=X?{beat:M,kit:C}:void 0),et("shared").hidden=!X||!L,X&&L&&(et("pair").textContent=u.name+" \xB7 "+e.beats[M].name),d?.name(u);let V=vi[C%vi.length];document.documentElement.style.setProperty("--color",V),Hb(V),et("kit").textContent="Kit "+(C+1)+" of "+e.kits.length+": "+u.name,Ss.value!==String(M)&&(Ss.value=String(M)),i(C),et("transport").querySelector("use").setAttribute("href",P?"#pause":"#play");let ie=!L&&document.body.classList.contains("waiting");document.body.classList.toggle("waiting",L),ie&&(et("notice").textContent="",document.activeElement===et("enter")&&et("transport").focus({preventScroll:!0}));let B=P?"Pause":"Play";et("transport").querySelector("span").textContent=B,et("transport").setAttribute("aria-label",B),et("sound").setAttribute("aria-label",L?"Play muted":"Sound"),L?et("sound").removeAttribute("aria-pressed"):et("sound").setAttribute("aria-pressed",String(R)),et("sound").querySelector("span").textContent=L?"Play muted":R?"Sound on":"Sound off",c=-1,a=!0}let m=py(e,p,mu,h);Ni("share",()=>{let{kit:M,beat:C}=m.state;gy(e.kits[M],e.beats[C],mu)}),d=sy(ws,m,()=>{c=-1,a=!0}),d.name(u),lP(m);function y(){let M=ws.clientWidth<ws.clientHeight;M!==l&&(l=M,s=cy(l)),r.resize(l,document.querySelector("header").getBoundingClientRect().bottom,document.querySelector("footer").getBoundingClientRect().top),c=-1,a=!0}try{let{stage:M}=await Promise.resolve().then(()=>(zb(),Bb));r=M(et("stage"),d)}catch(M){console.warn("Using the flat display",M),r=Gb(d)}et("stage").addEventListener("webglcontextlost",()=>{r=Gb(d),y()}),y(),new ResizeObserver(y).observe(ws);let f=bb(document.documentElement,()=>{a=!0},et("stage").hidden?void 0:et("tilt"),mu),g=uP(),v=matchMedia("(prefers-reduced-motion: reduce)");v.addEventListener("change",()=>{a=!0});let x=et("stage"),_=-1/0;function S(M){let{frame:C,bands:P}=m.read(),{waiting:R,kit:L,playing:X}=m.state,V=R&&!x.hidden&&!v.matches&&M-_>=1e3/24;if(P&&(a||C!==c||V)){if(R&&(_=M),a=!1,c!==C){u.mix=m.mix;let q=u.moves.findLast(([ne])=>ne<=C*1470+735);d.values(q),o=s(u,L,C,P,q,R)}c=C;let ie=g(M),B=r.draw(o,u,C,L*u.samples/44100+C/30,f(M),M,X,ie,R);(ie.starting||B&&!X)&&(a=!0)}requestAnimationFrame(S)}requestAnimationFrame(S)}hP().catch(t=>{console.error(t),mu("Could not load DRMS. Reload to retry.")});
