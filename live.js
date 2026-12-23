var kx=Object.defineProperty;var Dt=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(i){throw n=[i],i}};var Ox=(t,e)=>{for(var n in e)kx(t,n,{get:e[n],enumerable:!0})};function WA(t,e){let n=new Uint8Array(t*e);function i(s,a,o){s=Math.round(s),a=Math.round(a),s>=0&&s<t&&a>=0&&a<e&&(n[a*t+s]=o)}function r(s,a,o,l,c,u=1){let d=Math.max(1,Math.ceil(Math.hypot(o-s,l-a)));for(let h=0;h<=d;h++){let p=s+(o-s)*h/d,g=a+(l-a)*h/d;for(let v=0;v<u;v++)for(let f=0;f<u;f++)i(p+v,g+f,c)}}return{width:t,height:e,pixels:n,dot:i,line:r}}function ol(){let t=WA(112,32),e=0;for(let n of jA){for(let[i,r]of n.entries())for(let[s,a]of[...r].entries())if(a!=="0")for(let o=0;o<3;o++)for(let l=0;l<3;l++){let c=e+s*3+l+Math.floor((26-i*3-o)/6);t.dot(c,i*3+o,2),i===8&&t.dot(c-1,29+o,o===1?0:1)}e+=(n[0].length+1)*3}return t}var jA,Qh=Dt(()=>{jA=[["11111100","11111110","11000111","11000111","11000111","11000111","11000111","11111110","11111100"],["11111110","11111111","11000111","11000111","11111110","11111100","11001110","11000111","11000111"],["111000111","111101111","111111111","110111011","110010011","110000011","110000011","110000011","110000011"],["01111111","11111111","11100000","11111110","01111111","00000111","00000111","11111111","11111110"]]});function q1(t,e){return e.map(n=>{let[i,r,s]=t[n];return{frame:Math.floor(i/1470),drum:Math.min(8,Math.floor((r-36)/6)),strength:s/127}})}function Y1(t,e,n,i){if(!t.length||e<t[0].frame)return;let r=n?t.filter(p=>!(n&1<<p.drum)):t,s=r.findLastIndex(p=>p.frame<=e);if(s<0)return;let a=r[s],o=e-a.frame,l=r.length>1?s/(r.length-1):1,c=a.strength*Math.exp(-o/1.65),d=(i?4+1.85*l:5+2.25*l)*(1-.055*(1-c)*(1-l)),h=[];for(let p=s;p>=0;p--){let{frame:g,drum:v,strength:f}=r[p],m=e-g;if(m>9)break;let y=(r[p+1]?.frame??g+6)-g,x=(.04+.064*f+.046*l)*Math.min(1,.35+y/6),b=(m+1)*(p===r.length-1?.205:.285),M=p%2?-1:1;if(v===0)h.push((S,P)=>Math.abs(.85-P-b)<x);else if(v===2||v===3)h.push((S,P)=>Math.abs(1+M*S+.3*P-b*1.75)<x);else if(v===4)h.push((S,P)=>Math.abs(Math.abs(S)+Math.abs(P)-b*1.24)<x);else{let S=v===1?0:.56*M;h.push((P,R)=>Math.abs(Math.hypot(P-S,R)-b)<x)}}return{scale:d,energy:c,rise:s===0&&o===0?.62:1,crest(p,g){for(let v of h)if(v(p,g))return!0;return!1}}}var ed=Dt(()=>{});function td(t){return t?{width:1080,height:1920,rows:[45,898,100,382,162,140],faders:[60,162,618,152]}:{width:1920,height:1080,rows:[816,52,110,1196,172,146],faders:[52,116,690,252]}}function $1(t,e,n){let{mix:i}=e,r=document.createElement("div");r.id="surface",t.append(r);function s(p,g){let v=document.createElement(p);return v.className=g,r.append(v),v}function a(){e.edit(),n()}let o=Array.from({length:9},(p,g)=>{let v=s("button","track");return v.setAttribute("aria-pressed","false"),v.addEventListener("click",()=>{i.mask^=1<<g,v.setAttribute("aria-pressed",String(!!(i.mask&1<<g))),v.title=i.mask&1<<g?"Unmute":"Mute",a()}),v}),l=i.manual.map((p,g)=>{let v=s("input","fader");v.type="range",v.min="-100",v.max="100",v.setAttribute("aria-orientation","vertical"),v.title="Drag to adjust. Double-click or press A to automate.";let f=s("button","restore");f.hidden=!0,f.title="Resume automation";function m(y){i.manual[g]=y,f.hidden=y===null,f.hidden&&u&&(v.value=Math.round(u[1][g])),a()}return v.addEventListener("input",()=>m(v.valueAsNumber)),v.addEventListener("dblclick",()=>m(null)),v.addEventListener("keydown",y=>{y.key.toLowerCase()==="a"&&(y.preventDefault(),m(null)),y.stopPropagation()}),f.addEventListener("click",()=>{m(null),v.focus({preventScroll:!0})}),{slider:v,reset:f}});function c(p){o.forEach((g,v)=>{g.setAttribute("aria-label","Mute "+p.sounds[v][0]),g.title=i.mask&1<<v?"Unmute":"Mute"}),l.forEach(({slider:g,reset:v},f)=>{let m=p.macros[f];g.setAttribute("aria-label",m),v.setAttribute("aria-label","Resume "+m+" automation")})}let u;function d(p){p!==u&&(u=p,l.forEach(({slider:g},v)=>{i.manual[v]===null&&(g.value=Math.round(p[1][v]))}))}function h(p,g,v,f,m){let y=td(p),[x,b,M,S,P,R]=y.rows,[C,D,$,V]=y.faders;Object.assign(r.style,{left:g+"px",top:v+"px",width:f+"px",height:m+"px"});function re(z,Y,te,he,B){Object.assign(z.style,{left:Y*100/y.width+"%",top:te*100/y.height+"%",width:he*100/y.width+"%",height:B*100/y.height+"%"})}o.forEach((z,Y)=>re(z,x-12,b+Y*M-15,S+3*P+R-x+24,M)),l.forEach(({slider:z,reset:Y},te)=>{re(z,C+te*D,$,D,V),re(Y,C+te*D,$+V,D,p?98:90)})}return{name:c,place:h,values:d}}var nd=Dt(()=>{});function XA(t,e,n,i){let[r,s,a,o]=e;if(a<0)return t[r];let l=t[r]+(i[a]??n[a])*o/200;return Math.max(s,Math.min(s+1,l))}function K1(t,e,n){let i=t.routes.map(r=>Math.round(100*(XA(t.patch,r,e,n.manual)-r[1])));return[e.map((r,s)=>n.manual[s]??Math.round(r)),i]}var Z1=Dt(()=>{});function ll(t,e,n,i){let r=e+(J1/1920-.5)*i;t.style.setProperty("--title-y",r+"px"),t.style.setProperty("--title-rail",n*.43+"px")}function Q1(t){let e=!t,n=td(t),i=()=>{let ae=document.createElement("canvas");return ae.width=n.width,ae.height=n.height,ae.getContext("2d",{alpha:!1})},r=i(),s=[i(),i()],a,o,l,c=0,u=["#040605",Dr[0],"#fff9e6"],d=ae=>String(ae).padStart(2,"0");function h(ae,se,K,H,ee=1){a.fillStyle=u[ee],a.fillRect(ae,se,K,H)}function p(ae,se,K,H=2,ee=2,pe="left"){let Q=(ae.length*6-1)*H;pe==="right"&&(se-=Q),pe==="center"&&(se-=Math.floor(Q/2)),a.fillStyle=u[ee];for(let w of ae){for(let[T,G]of YA.get(w)??[])a.fillRect(se+T*H,K+G*H,H,H);se+=H*6}}function g(ae,se,K,H){for(let ee=0;ee<K;ee+=8)h(ae+ee,se+3,4,2);H>0&&h(ae,se,Math.round(H*K/100),8)}function v(ae,se,K){let[H,ee,pe,Q]=n.faders;for(let w=0;w<6;w++){let T=H+w*ee+ee/2,G=e?84:94,F=T-G/2,_=pe+Q/2,A=se[w],k=Math.round((Q/2-3)*A/100);h(F,pe,G,2),h(F,pe+Q-2,G,2),h(F,pe,2,Q),h(F+G-2,pe,2,Q),k&&h(F+5,_-Math.max(k,0),G-10,Math.abs(k)),h(F-5,_-1,G+10,3,2);let L=pe+Q+(e?20:12),E=(A>0?"+":"")+A,N=ae[w];if(K[w]!==null)h(F+2,_-k-3,G-4,6,2),p(E,T,Math.round(_+(A<0?-1:1)*Q/4)-10,3,2,"center"),h(T-42,L-4,84,29,2),p("AUTO",T,L,3,0,"center");else if(p("M"+(w+1),T-49,L,3,1),E.length===4)for(let X=0;X<4;X++)p(E[X],T-11+X*16,L,3);else p(E,T+50,L,3,2,"right");let q=e&&N.length===7?15:18,I=T-Math.floor((q*(N.length-1)+15)/2);for(let X=0;X<N.length;X++)p(N[X],I+X*q,L+(e?36:31),3,2)}}let[f,m,y,x,b,M,S]=e?[52,44,700,586,11,11,25]:[64,82,954,524,15,9,21],P=e?22:19,R=m+P*7+(e?24:18);function C(ae,se){let K=ae.name.toUpperCase(),H=Math.min(P,Math.floor((t?740:y)/(6*K.length-1))),ee=t?Math.round(J1-3.5*H):m+7*(P-H),pe=t?a.canvas.width/2:f+3,Q=t?"center":"left";p(K,pe,ee,H,1,Q),p("KIT "+d(se+1)+" / 56",pe,t?ee+7*H+18:R,e?4:3,2,Q)}let[D,$,V,re,z,Y]=n.rows;function te(ae,se){let[K,H]=K1(ae,se[1],ae.mix);a=r,h(0,0,r.canvas.width,r.canvas.height,0),v(ae.macros,K,ae.mix.manual);for(let[ee,pe]of ae.sounds.entries()){let Q=$+V*ee,w=re-D-56-24,T=(pe[0].length*6-1)*4>w?3:4;p(pe[0],D+56,Q+(T===3?4:0),T),p("M"+(pe[5]+1),D+56,Q+(e?50:40),3,1);for(let G=0;G<4;G++){let F=re+z*G,_=H[4*ee+G],A=pe[G+1];if(t&&A.length===8)for(let[L,E]of[...A].entries())p(E,F+L*16,Q+1,3,1);else p(A,F,Q+1,3,1);let k=Q+(e?49:39);p(_+"%",F,k,3),g(F+78,k+7,Y-78,_)}}}function he(ae,se,K){let H=o.length===128?0:K*128,ee=f,pe=x,Q=Y1(ae.fill,K,ae.mix.mask,e),w=Q?.rise??0,T=S+Math.round((Math.floor((x-m)/M)-S)*w),G=m+Math.round((x-m)*.55);if(!Q&&K<ae.frames-2&&C(ae,se),K===ae.frames-2)for(let _=0;_<64;_++)h(ee+_*b,G,b-2,M-2,2);else if(K<ae.frames-2){let _=Q?.energy??0,A=e?.63:.72,k=L=>{let E=A+(1-A)*Math.min(1,L/215+.33*_);return Math.round((T-1)*((1-w)*L/255+w*E))};for(let L=0;L<64;L++){let E=ee+L*b,N=k(o[H+L]),q=k(o[H+64+L]),I=b-(w?2:e?3:4),X=M-(w?2:e?3:2);for(let Z=0;Z<N;Z++){let le=pe-(Z+1)*M,fe=Q?.crest((L-31.5)/32,(le+X/2-G)/(x-m)*1.65);h(E,le,I,X,fe?2:1)}q&&h(E,pe-(q+1)*M,I,X,2)}if(Q){let L=Q.scale,E=ee+Math.round((y-Pn.width*L)/2),N=G-Math.round(Pn.height*L/2),q=I=>Math.round(I*L);for(let I=0;I<Pn.pixels.length;I++){if(!Pn.pixels[I])continue;let X=I%Pn.width,Z=Math.floor(I/Pn.width);h(E+q(X),N+q(Z),q(X+1)-q(X),q(Z+1)-q(Z),0)}}}let F=[[0,"31 Hz"],[14,"125"],[28,"500"],[42,"2k"],[53,"6k"],[63,"16k"]];for(let[_,A]of F){let k=ee+_*b;p(A,k+(_===0?0:_===63?b-3:Math.floor(b/2)),pe+9,3,2,_===0?"left":_===63?"right":"center")}}let B,ne;function ce(ae,se,K,H,ee,pe){if(pe){a=s[c^=1],a.fillStyle="#000",a.fillRect(0,0,n.width,n.height);let L=e?10:8,E=(n.width-Pn.width*L)/2,N=e?158:530;for(let[q,I]of Pn.pixels.entries())I&&h(E+q%Pn.width*L,N+Math.floor(q/Pn.width)*L,L,L);return a.canvas}u[1]=Dr[se%Dr.length],o=H;let Q=K*1470,w=Q+735;(ee!==l||B!==ae||ne!==ae.mix.revision)&&(l=ee,B=ae,ne=ae.mix.revision,te(ae,ee)),a=s[c^=1],a.drawImage(r.canvas,0,0);let T=Math.min(63,Math.floor(w*64/ae.samples)),G=Math.floor(T/16),F=Array(9).fill(null);for(let L of ae.hits)L[0]<Q+1470&&(F[L[1]]=L);he(ae,se,K);let[_,A,k]=e?[52,650,11]:[64,584,15];for(let L=0;L<64;L++){let E=_+L*k+Math.floor(L/16)*0;L===T?h(E,A-6,k-3,18,2):h(E,A+(L%4?2:0),k-4,L%4?4:8,L<T?1:2)}for(let L=0;L<9;L++){let E=$+L*V;if(ae.mix.mask&1<<L){a.globalAlpha=.74,h(D-3,E-4,re+z*3+Y-D+6,V-12,0),a.globalAlpha=1,h(D,E,38,30,2),p("M",D+12,E+5,3,0),h(D+52,E+35,re-D-55,40,0),p("MUTED",D+56,E+(e?50:40),3,2);continue}let N=F[L],q=N?Math.max(0,1-Math.max(0,w-N[0])/10200):0,I=N?Math.ceil(q*(N[2]/127)**.5*64):0;I>0?h(D+1,E+64-I,38,I,q>.7?2:1):h(D+1,E+62,38,2),q>.24&&h(D+1,E,38,30,1),p(d(L+1),D+4,E+5,3,q>.24?0:1);let X=e?15:12;for(let Z=0;Z<16;Z++){let le=16*G+Z,fe=ae.grid[L][le],Me=fe?5+Math.round(fe*15/127):3,Ee=D+106+X*Z,_e=E+(e?70:60);h(Ee,_e-Me,X-4,Me,fe?2:1),T===le&&h(Ee-1,_e+4,X-2,4,2)}}return a.canvas}return ce}var Pn,qA,YA,Dr,J1,id=Dt(()=>{Qh();ed();nd();Z1();Pn=ol(),qA={\u00C9:"02041f101e10101f",A:"0e11111f111111",B:"1e11111e11111e",C:"0f10101010100f",D:"1e11111111111e",E:"1f10101e10101f",F:"1f10101e101010",G:"0f10101311110f",H:"1111111f111111",I:"0e04040404040e",J:"0702020212120c",K:"11121418141211",L:"1010101010101f",M:"111b1515111111",N:"11191915131311",O:"0e11111111110e",P:"1e11111e101010",Q:"0e11111115120d",R:"1e11111e141211",S:"0f10100e01011e",T:"1f040404040404",U:"1111111111110e",V:"111111110a0a04",W:"1111111515150a",X:"11110a040a1111",Y:"11110a04040404",Z:"1f01020408101f",a:"00000e010f110f",b:"10101e1111111e",c:"00000f1010100f",d:"01010f1111110f",e:"00000e111f100e",f:"0608081e080808",g:"00000f11110f010e",h:"10101e11111111",i:"04000c0404040e",j:"020006020202120c",k:"101011121c1211",l:"0c04040404040e",m:"00001a15151515",n:"00001e11111111",o:"00000e1111110e",p:"00001e11111e1010",q:"00000f11110f0101",r:"00001619101010",s:"00000f100e011e",t:"08081e08080906",u:"0000111111110f",v:"00001111110a04",w:"0000111115150a",x:"0000110a040a11",y:"00001111110f010e",z:"00001f0204081f",0:"0e11131519110e",1:"040c040404040e",2:"0e11010204081f",3:"1e01010e01011e",4:"02060a121f0202",5:"1f10101e01011e",6:"0e10101e11110e",7:"1f010204080808",8:"0e11110e11110e",9:"0e11110f01010e",".":"00000000000606","/":"01010204081010","\u2013":"0000001f000000","-":"0000000e000000","+":"0004041f040400",":":"00060600060600","%":"19190204081313","&":"0c12140815120d","!":"04040404040004",",":"0000000000060604",">":"00100804081000","<":"00010204020100","?":"0e110102040004"},YA=new Map(Object.entries(qA).map(([t,e])=>{let n=[];for(let[i,r]of e.match(/../g).entries()){let s=Number.parseInt(r,16);for(let a=0;a<5;a++)s&16>>a&&n.push([a,i])}return[t,n]})),Dr=["#aeff32","#ff8555","#6ce4ef","#f99ce5","#ffd95c","#8abfff","#78edda","#fca1aa","#c19bff","#ffb134"],J1=82+133/2});function ev({notes:t,samples:e,bpm:n,moves:i,fill:r}){let s=e/64,a=Array.from({length:64},()=>new Array(4).fill(null)),o=Array.from({length:9},()=>new Array(64).fill(0));return{hits:t.map(([c,u,d])=>{let h=Math.min(8,Math.floor((u-36)/6)),p=Math.min(63,Math.round(c/s)),g=[0,1,2,2,3,3,3,3,3][h];if(a[p][g]&&(g=a[p].indexOf(null)),g<0)throw new Error("Too many notes on step "+p);let v="C- C# D- D# E- F- F# G- G# A- A# B-".split(" ")[u%12]+Math.floor(u/12),f=m=>Math.round(m).toString().padStart(3);return a[p][g]=[v,"S1","m"+f(Math.max(0,c/s-p)*100),"V"+f(d*100/127)],o[h][p]=d,[c,h,d]}),grid:o,fill:q1(t,r),rows:a,notes:t,samples:e,bpm:n,moves:i,frames:Math.ceil(e/1470)}}function tv(){let t=document.createElement("canvas");t.width=800,t.height=480;let e=t.getContext("2d",{alpha:!1}),n=(u,d,h,p="#fff",g=17,v="left")=>{e.fillStyle=p,e.font="bold "+g+"px Menlo, monospace",e.textAlign=v,e.textBaseline="middle",e.fillText(h,u,d)};function i(u,d,h,p,g){e.fillStyle=g,e.fillRect(u,d,h,p)}let r=u=>String(u).padStart(2,"0"),s=["#00e8be","#fef749","#bb58f1","#57f1ff"],a=["#003933","#453b1b","#321f3a","#183744"],o,l,c;return({rows:u,samples:d,bpm:h},p,g)=>{let v=Math.min(63,Math.floor((p+.5)*1470*64/d)),f=Math.floor(g);if(u===o&&v===l&&f===c)return null;o=u,l=v,c=f,i(0,0,800,480,"#080808"),n(6,14,"Pattern 1"),n(194,14,"S1  DRMS","#fef749"),n(536,14,h+".0 BPM"),n(676,14,"\u25B6","#30cb3f"),n(701,14,"00:"+r(Math.floor(f/60)%60)+":"+r(f%60)),i(0,27,800,1,"#575757");for(let m=0;m<15;m++){let y=28+m*26,x=(v+m+57)%64;x%4===0&&i(0,y,800,26,"#161616"),m===7&&(i(0,y,800,26,"black"),i(28,y,185,26,"#30cb3f"),i(71,y+2,140,22,"black"));for(let b of[13,786])n(b,y+13,r(x+1),m===7?"white":"#979797",17,"center");u[x].forEach((b,M)=>{let S=27+M*186;i(S,y,2,26,"black"),(b??["---","--","m---","V---"]).forEach((R,C)=>n(S+[8,52,86,140][C],y+13,R,m===7&&!M&&!C?"white":(b?s:a)[C],C===3?17:18))})}return["Pattern","Length","Step jump","Fill","Preview","Undo","Redo","More"].forEach((m,y)=>{let x=[0,1,2,4,7].includes(y),b=y*100;i(b+1,424,98,56,x?"#282828":"#171717"),n(b+50,y<3?440:450,m,x?"white":"#717171",15,"center"),y<3&&n(b+50,462,["1","64","1"][y],"white",17,"center")}),t}}var rd=Dt(()=>{ed()});function Rp(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function la(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function wy(){let t=la("canvas");return t.style.display="block",t}function Pp(...t){let e="THREE."+t.shift();Kr?Kr("log",e,...t):console.log(e,...t)}function ke(...t){let e="THREE."+t.shift();Kr?Kr("warn",e,...t):console.warn(e,...t)}function $e(...t){let e="THREE."+t.shift();Kr?Kr("error",e,...t):console.error(e,...t)}function Zr(...t){let e=t.join(" ");e in rv||(rv[e]=!0,ke(...t))}function Ty(t,e,n){return new Promise(function(i,r){setTimeout(function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}},n)})}function ur(){let t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Ut[255&t]+Ut[t>>8&255]+Ut[t>>16&255]+Ut[t>>24&255]+"-"+Ut[255&e]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[63&n|128]+Ut[n>>8&255]+"-"+Ut[n>>16&255]+Ut[n>>24&255]+Ut[255&i]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]).toLowerCase()}function Ye(t,e,n){return Math.max(e,Math.min(n,t))}function Ud(t,e){return(t%e+e)%e}function na(t,e,n){return(1-n)*t+n*e}function Xr(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Vt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(4294967295*t);case Uint16Array:return Math.round(65535*t);case Uint8Array:return Math.round(255*t);case Int32Array:return Math.round(2147483647*t);case Int16Array:return Math.round(32767*t);case Int8Array:return Math.round(127*t);default:throw new Error("Invalid component type.")}}function $A(){let t={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===rt&&(r.r=$n(r.r),r.g=$n(r.g),r.b=$n(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(r.r=Yr(r.r),r.g=Yr(r.g),r.b=Yr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?aa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Zr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Zr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[$i]:{primaries:e,whitePoint:i,transfer:aa,toXYZ:ov,fromXYZ:lv,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:$t},outputColorSpaceConfig:{drawingBufferColorSpace:$t}},[$t]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:ov,fromXYZ:lv,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:$t}}}),t}function $n(t){return t<.04045?.0773993808*t:Math.pow(.9478672986*t+.0521327014,2.4)}function Yr(t){return t<.0031308?12.92*t:1.055*Math.pow(t,.41666)-.055}function od(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Bl.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}function cd(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){ji.fromArray(t,s);let o=r.x*Math.abs(ji.x)+r.y*Math.abs(ji.y)+r.z*Math.abs(ji.z),l=e.dot(ji),c=n.dot(ji),u=i.dot(ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function Md(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+6*(e-t)*n:n<.5?e:n<2/3?t+6*(e-t)*(2/3-n):t}function a3(){let t=new ArrayBuffer(4),e=new Float32Array(t),n=new Uint32Array(t),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(8388608&c);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:n,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function wl(t,e,n,i,r,s,a,o,l,c){t.getVertexPosition(o,xl),t.getVertexPosition(l,_l),t.getVertexPosition(c,bl);let u=(function(d,h,p,g,v,f,m,y){let x;if(x=h.side===1?g.intersectTriangle(m,f,v,!0,y):g.intersectTriangle(v,f,m,h.side===0,y),x===null)return null;Sl.copy(y),Sl.applyMatrix4(d.matrixWorld);let b=p.ray.origin.distanceTo(Sl);return b<p.near||b>p.far?null:{distance:b,point:Sl.clone(),object:d}})(t,e,n,i,xl,_l,bl,xv);if(u){let d=new j;Yn.getBarycoord(xv,xl,_l,bl,d),r&&(u.uv=Yn.getInterpolatedAttribute(r,o,l,c,d,new be)),s&&(u.uv1=Yn.getInterpolatedAttribute(s,o,l,c,d,new be)),a&&(u.normal=Yn.getInterpolatedAttribute(a,o,l,c,d,new j),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new j,materialIndex:0};Yn.getNormal(xl,_l,bl,h.normal),u.face=h,u.barycoord=d}return u}function hr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function zt(t){let e={};for(let n=0;n<t.length;n++){let i=hr(t[n]);for(let r in i)e[r]=i[r]}return e}function Lp(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}function Tv(t,e,n,i,r,s,a){let o=kd.distanceSqToPoint(t);if(o<n){let l=new j;kd.closestPointToPoint(t,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function Ip(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,d){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,p*=u,r(a,o,h,p)},calc:function(s){let a=s*s;return t+e*s+n*a+i*(a*s)}}}function Ev(t,e,n,i,r){let s=.5*(i-e),a=.5*(r-n),o=t*t;return(2*n-2*i+s+a)*(t*o)+(-3*n+3*i-2*s-a)*o+s*t+n}function ia(t,e,n,i){return(function(r,s){let a=1-r;return a*a*s})(t,e)+(function(r,s){return 2*(1-r)*r*s})(t,n)+(function(r,s){return r*r*s})(t,i)}function ra(t,e,n,i,r){return(function(s,a){let o=1-s;return o*o*o*a})(t,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(t,n)+(function(s,a){return 3*(1-s)*s*s*a})(t,i)+(function(s,a){return s*s*s*a})(t,r)}function f3(t,e,n=2){let i=e&&e.length,r=i?e[0]*n:t.length,s=Av(t,0,r,n,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=(function(u,d,h,p){let g=[];for(let v=0,f=d.length;v<f;v++){let m=Av(u,d[v]*p,v<f-1?d[v+1]*p:u.length,p,!1);m===m.next&&(m.steiner=!0),g.push(M3(m))}g.sort(x3);for(let v=0;v<g.length;v++)h=_3(g[v],h);return h})(t,e,s,n)),t.length>80*n){o=t[0],l=t[1];let u=o,d=l;for(let h=n;h<r;h+=n){let p=t[h],g=t[h+1];p<o&&(o=p),g<l&&(l=g),p>u&&(u=p),g>d&&(d=g)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Ma(s,a,n,o,l,c,0),a}function Av(t,e,n,i,r){let s;if(r===(function(a,o,l,c){let u=0;for(let d=o,h=l-c;d<l;d+=c)u+=(a[h]-a[d])*(a[d+1]+a[h+1]),h=d;return u})(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=Cv(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=Cv(a/i|0,t[a],t[a+1],s);return s&&ns(s,s.next)&&(wa(s),s=s.next),s}function nr(t,e){if(!t)return t;e||(e=t);let n,i=t;do if(n=!1,i.steiner||!ns(i,i.next)&&ft(i.prev,i,i.next)!==0)i=i.next;else{if(wa(i),i=e=i.prev,i===i.next)break;n=!0}while(n||i!==e);return e}function Ma(t,e,n,i,r,s,a){if(!t)return;!a&&s&&(function(l,c,u,d){let h=l;do h.z===0&&(h.z=Od(h.x,h.y,c,u,d)),h.prevZ=h.prev,h.nextZ=h.next,h=h.next;while(h!==l);h.prevZ.nextZ=null,h.prevZ=null,(function(p){let g,v=1;do{let f,m=p;p=null;let y=null;for(g=0;m;){g++;let x=m,b=0;for(let S=0;S<v&&(b++,x=x.nextZ,x);S++);let M=v;for(;b>0||M>0&&x;)b!==0&&(M===0||!x||m.z<=x.z)?(f=m,m=m.nextZ,b--):(f=x,x=x.nextZ,M--),y?y.nextZ=f:p=f,f.prevZ=y,y=f;m=x}y.nextZ=null,v*=2}while(g>1)})(h)})(t,i,r,s);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(s?g3(t,i,r,s):m3(t))e.push(l.i,t.i,c.i),wa(t),t=c.next,o=c.next;else if((t=c)===o){a?a===1?Ma(t=v3(nr(t),e),e,n,i,r,s,2):a===2&&y3(t,e,n,i,r,s):Ma(nr(t),e,n,i,r,s,1);break}}}function m3(t){let e=t.prev,n=t,i=t.next;if(ft(e,n,i)>=0)return!1;let r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,u=Math.min(r,s,a),d=Math.min(o,l,c),h=Math.max(r,s,a),p=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=d&&g.y<=p&&ta(r,o,s,l,a,c,g.x,g.y)&&ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function g3(t,e,n,i){let r=t.prev,s=t,a=t.next;if(ft(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,d=s.y,h=a.y,p=Math.min(o,l,c),g=Math.min(u,d,h),v=Math.max(o,l,c),f=Math.max(u,d,h),m=Od(p,g,e,n,i),y=Od(v,f,e,n,i),x=t.prevZ,b=t.nextZ;for(;x&&x.z>=m&&b&&b.z<=y;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=f&&x!==r&&x!==a&&ta(o,u,l,d,c,h,x.x,x.y)&&ft(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=p&&b.x<=v&&b.y>=g&&b.y<=f&&b!==r&&b!==a&&ta(o,u,l,d,c,h,b.x,b.y)&&ft(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=m;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=f&&x!==r&&x!==a&&ta(o,u,l,d,c,h,x.x,x.y)&&ft(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=y;){if(b.x>=p&&b.x<=v&&b.y>=g&&b.y<=f&&b!==r&&b!==a&&ta(o,u,l,d,c,h,b.x,b.y)&&ft(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function v3(t,e){let n=t;do{let i=n.prev,r=n.next.next;!ns(i,r)&&Ry(i,n,n.next,r)&&Sa(i,r)&&Sa(r,i)&&(e.push(i.i,n.i,r.i),wa(n),wa(n.next),n=t=r),n=n.next}while(n!==t);return nr(n)}function y3(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&S3(a,o)){let l=Py(a,o);return a=nr(a,a.next),l=nr(l,l.next),Ma(a,e,n,i,r,s,0),void Ma(l,e,n,i,r,s,0)}o=o.next}a=a.next}while(a!==t)}function x3(t,e){let n=t.x-e.x;return n===0&&(n=t.y-e.y,n===0)&&(n=(t.next.y-t.y)/(t.next.x-t.x)-(e.next.y-e.y)/(e.next.x-e.x)),n}function _3(t,e){let n=(function(r,s){let a=s,o=r.x,l=r.y,c,u=-1/0;if(ns(r,a))return a;do{if(ns(r,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let v=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(v<=o&&v>u&&(u=v,c=a.x<a.next.x?a:a.next,v===o))return c}a=a.next}while(a!==s);if(!c)return null;let d=c,h=c.x,p=c.y,g=1/0;a=c;do{if(o>=a.x&&a.x>=h&&o!==a.x&&Cy(l<p?o:u,l,h,p,l<p?u:o,l,a.x,a.y)){let v=Math.abs(l-a.y)/(o-a.x);Sa(a,r)&&(v<g||v===g&&(a.x>c.x||a.x===c.x&&b3(c,a)))&&(c=a,g=v)}a=a.next}while(a!==d);return c})(t,e);if(!n)return e;let i=Py(n,t);return nr(i,i.next),nr(n,n.next)}function b3(t,e){return ft(t.prev,t,e.prev)<0&&ft(e.next,t,t.next)<0}function Od(t,e,n,i,r){return(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function M3(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Cy(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function ta(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&Cy(t,e,n,i,r,s,a,o)}function S3(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!(function(n,i){let r=n;do{if(r.i!==n.i&&r.next.i!==n.i&&r.i!==i.i&&r.next.i!==i.i&&Ry(r,r.next,n,i))return!0;r=r.next}while(r!==n);return!1})(t,e)&&(Sa(t,e)&&Sa(e,t)&&(function(n,i){let r=n,s=!1,a=(n.x+i.x)/2,o=(n.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==n);return s})(t,e)&&(ft(t.prev,t,e.prev)||ft(t,e.prev,e))||ns(t,e)&&ft(t.prev,t,t.next)>0&&ft(e.prev,e,e.next)>0)}function ft(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function ns(t,e){return t.x===e.x&&t.y===e.y}function Ry(t,e,n,i){let r=Nl(ft(t,e,n)),s=Nl(ft(t,e,i)),a=Nl(ft(n,i,t)),o=Nl(ft(n,i,e));return r!==s&&a!==o||!(r!==0||!Dl(t,n,e))||!(s!==0||!Dl(t,i,e))||!(a!==0||!Dl(n,t,i))||!(o!==0||!Dl(n,e,i))}function Dl(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Nl(t){return t>0?1:t<0?-1:0}function Sa(t,e){return ft(t.prev,t,t.next)<0?ft(t,e,t.next)>=0&&ft(t,t.prev,e)>=0:ft(t,e,t.prev)<0||ft(t,t.next,e)<0}function Py(t,e){let n=Bd(t.i,t.x,t.y),i=Bd(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Cv(t,e,n,i){let r=Bd(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function wa(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function Bd(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rv(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Pv(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}function Lv(t,e,n){let i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return n.has(i)!==!0&&n.has(r)!==!0&&(n.add(i),n.add(r),!0)}function Ul(t,e){return t&&t.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t):t}function T3(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Np(t,e,n,i){let r=(function(s){switch(s){case ii:case Xd:return{byteLength:1,components:1};case os:case qd:case lr:return{byteLength:2,components:1};case kc:case Oc:return{byteLength:2,components:4};case or:case Fc:case Sn:return{byteLength:4,components:1};case Yd:case $d:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(n){case 1021:return t*e;case Bc:case zc:return t*e/r.components*r.byteLength;case 1030:case 1031:return t*e*2/r.components*r.byteLength;case 1022:return t*e*3/r.components*r.byteLength;case wn:case 1033:return t*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}var Iv,Vd,Dv,Gd,Nv,Fn,rs,en,kn,ti,Ea,sr,Hd,Wd,Uv,ss,Fv,kv,Ov,Bv,zv,Vv,Gv,Hv,Wv,jv,Xv,qv,Yv,$v,Kv,Zv,Jv,Qv,ey,Ec,Ac,Cc,Aa,Rc,Pc,Lc,Ic,ty,ny,iy,ni,ry,sy,ay,oy,ly,cy,uy,jd,as,ar,Dc,Nc,Ca,$r,Mi,kl,Un,hy,Ra,Ht,Uc,Mn,ii,Xd,qd,os,Fc,or,Sn,lr,kc,Oc,ls,Yd,$d,dy,py,wn,Pa,La,Bc,zc,Kd,Zd,Jd,Vc,Gc,Hc,Wc,Qd,ep,tp,np,ip,rp,sp,ap,op,lp,cp,up,hp,dp,pp,fp,mp,gp,vp,yp,xp,_p,bp,Mp,Sp,wp,Tp,Ep,sa,Ol,Fl,Ld,Id,Dd,fy,my,gy,cr,$t,$i,aa,rt,Yi,vy,yy,xy,Ap,_y,by,My,Sy,Nd,Cp,Kn,oa,rv,Kr,Zn,Ut,sv,qr,Jr,Ci,be,Jt,j,sd,av,Ge,ad,ov,lv,nt,Nr,Bl,KA,Qr,ZA,ld,vt,ot,zl,on,ca,Vl,ln,Hn,xn,cl,Ur,Fr,kr,fi,mi,Wi,$s,ul,hl,ji,JA,Ks,ud,cn,Wn,hd,dl,gi,dd,pl,pd,Ki,Ue,Or,_n,QA,e3,vi,fl,qt,cv,uv,un,ua,t3,hv,Br,jn,ml,Zs,n3,i3,dv,pv,fv,mv,r3,zr,fd,Zt,bn,Xn,md,qn,Vr,Gr,gv,gd,vd,yd,xd,_d,bd,Yn,Ey,yi,gl,Qe,Ft,s3,Si,hn,KR,bt,vl,o3,Ot,ha,da,Ne,l3,sn,Sd,Hr,Yt,Js,Lt,at,vv,Xi,yl,yv,xl,_l,bl,wd,Ml,xv,Sl,mt,Jn,Ay,Et,wi,xi,_v,bv,kt,Wr,Gl,pa,Hl,an,c3,es,Zi,ZR,JR,QR,e4,t4,n4,i4,r4,s4,a4,o4,l4,c4,u4,h4,d4,p4,f4,m4,g4,v4,y4,x4,_4,Ji,b4,M4,Qn,jr,Mv,Tl,Sv,u3,Qs,ea,fa,Td,h3,d3,Dn,qi,p3,El,Qi,Ln,In,Wl,Fd,S4,w4,T4,E4,A4,C4,R4,P4,L4,I4,D4,N4,U4,F4,k4,O4,B4,z4,V4,G4,jl,wv,kd,Al,Cl,ma,er,tr,ga,Xl,ql,ei,Yl,Ti,$l,Rl,Pl,Ed,Ll,Kl,Qt,ts,Zl,Il,Ad,Cd,Rd,Jl,va,Ql,ya,ec,xa,_a,ba,tc,nc,Ei,Ai,zd,Nn,ir,w3,ic,is,rc,Bt,sc,ac,oc,lc,cc,uc,hc,dc,H4,pc,fc,rr,mc,gc,vc,Kt,_i,yc,xc,_c,Ta,bi,bc,Mc,Ly,Sc,W4,j4,X4,q4,Y4,$4,wc,K4,Z4,J4,Tc,Q4,e5,t5,n5,i5,r5,s5,a5,o5,Dp,E3,Pd,A3,C3,R3,ct,l5,c5,u5,h5,d5,p5,f5,m5,g5,v5,y5,x5,_5,b5,M5,S5,w5,T5,E5,A5,C5,R5,P5,L5,Up=Dt(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Iv=0,Vd=1,Dv=2,Gd=1,Nv=2,Fn=3,rs=0,en=1,kn=2,ti=0,Ea=1,sr=2,Hd=3,Wd=4,Uv=5,ss=100,Fv=101,kv=102,Ov=103,Bv=104,zv=200,Vv=201,Gv=202,Hv=203,Wv=204,jv=205,Xv=206,qv=207,Yv=208,$v=209,Kv=210,Zv=211,Jv=212,Qv=213,ey=214,Ec=0,Ac=1,Cc=2,Aa=3,Rc=4,Pc=5,Lc=6,Ic=7,ty=0,ny=1,iy=2,ni=0,ry=1,sy=2,ay=3,oy=4,ly=5,cy=6,uy=7,jd=300,as=301,ar=302,Dc=303,Nc=304,Ca=306,$r=1e3,Mi=1001,kl=1002,Un=1003,hy=1004,Ra=1005,Ht=1006,Uc=1007,Mn=1008,ii=1009,Xd=1010,qd=1011,os=1012,Fc=1013,or=1014,Sn=1015,lr=1016,kc=1017,Oc=1018,ls=1020,Yd=35902,$d=35899,dy=1021,py=1022,wn=1023,Pa=1026,La=1027,Bc=1028,zc=1029,Kd=1030,Zd=1031,Jd=1033,Vc=33776,Gc=33777,Hc=33778,Wc=33779,Qd=35840,ep=35841,tp=35842,np=35843,ip=36196,rp=37492,sp=37496,ap=37808,op=37809,lp=37810,cp=37811,up=37812,hp=37813,dp=37814,pp=37815,fp=37816,mp=37817,gp=37818,vp=37819,yp=37820,xp=37821,_p=36492,bp=36494,Mp=36495,Sp=36283,wp=36284,Tp=36285,Ep=36286,sa=2300,Ol=2301,Fl=2302,Ld=2400,Id=2401,Dd=2402,fy=3201,my=0,gy=1,cr="",$t="srgb",$i="srgb-linear",aa="linear",rt="srgb",Yi=7680,vy=512,yy=513,xy=514,Ap=515,_y=516,by=517,My=518,Sy=519,Nd=35044,Cp="300 es",Kn=2e3,oa=2001;rv={},Kr=null;Zn=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],sv=1234567,qr=Math.PI/180,Jr=180/Math.PI;Ci={DEG2RAD:qr,RAD2DEG:Jr,generateUUID:ur,clamp:Ye,euclideanModulo:Ud,mapLinear:function(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)},inverseLerp:function(t,e,n){return t!==e?(n-t)/(e-t):0},lerp:na,damp:function(t,e,n,i){return na(t,e,1-Math.exp(-n*i))},pingpong:function(t,e=1){return e-Math.abs(Ud(t,2*e)-e)},smoothstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*(3-2*t)},smootherstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*t*(t*(6*t-15)+10)},randInt:function(t,e){return t+Math.floor(Math.random()*(e-t+1))},randFloat:function(t,e){return t+Math.random()*(e-t)},randFloatSpread:function(t){return t*(.5-Math.random())},seededRandom:function(t){t!==void 0&&(sv=t);let e=sv+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(t){return t*qr},radToDeg:function(t){return t*Jr},isPowerOfTwo:function(t){return!(t&t-1)&&t!==0},ceilPowerOfTwo:function(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))},floorPowerOfTwo:function(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))},setQuaternionFromProperEuler:function(t,e,n,i,r){let s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),c=s((e+i)/2),u=a((e+i)/2),d=s((e-i)/2),h=a((e-i)/2),p=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":t.set(o*u,l*d,l*h,o*c);break;case"YZY":t.set(l*h,o*u,l*d,o*c);break;case"ZXZ":t.set(l*d,l*h,o*u,o*c);break;case"XZX":t.set(o*u,l*g,l*p,o*c);break;case"YXY":t.set(l*p,o*u,l*g,o*c);break;case"ZYZ":t.set(l*g,l*p,o*u,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Vt,denormalize:Xr},be=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Ye(this.x,e.x,n.x),this.y=Ye(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Ye(this.x,e,n),this.y=Ye(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],h=s[a+0],p=s[a+1],g=s[a+2],v=s[a+3];if(o<=0)return e[n+0]=l,e[n+1]=c,e[n+2]=u,void(e[n+3]=d);if(o>=1)return e[n+0]=h,e[n+1]=p,e[n+2]=g,void(e[n+3]=v);if(d!==v||l!==h||c!==p||u!==g){let f=l*h+c*p+u*g+d*v;f<0&&(h=-h,p=-p,g=-g,v=-v,f=-f);let m=1-o;if(f<.9995){let y=Math.acos(f),x=Math.sin(y);m=Math.sin(m*y)/x,l=l*m+h*(o=Math.sin(o*y)/x),c=c*m+p*o,u=u*m+g*o,d=d*m+v*o}else{l=l*m+h*o,c=c*m+p*o,u=u*m+g*o,d=d*m+v*o;let y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],h=s[a+1],p=s[a+2],g=s[a+3];return e[n]=o*g+u*d+l*p-c*h,e[n+1]=l*g+u*h+c*d-o*p,e[n+2]=c*g+u*p+o*h-l*d,e[n+3]=u*g-o*d-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),h=l(i/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"YZX":this._x=h*u*d+c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d-h*p*g;break;case"XZY":this._x=h*u*d-c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d+h*p*g;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],u=n[6],d=n[10],h=i+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n<=0)return this;if(n>=1)return this.copy(e);let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(av.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(av.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*n-s*r),d=2*(s*i-a*n);return this.x=n+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Ye(this.x,e.x,n.x),this.y=Ye(this.y,e.y,n.y),this.z=Ye(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Ye(this.x,e,n),this.y=Ye(this.y,e,n),this.z=Ye(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sd.copy(this).projectOnVector(e),this.sub(sd)}reflect(e){return this.sub(sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,4*n)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,3*n)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=2*Math.random()-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sd=new j,av=new Jt,Ge=class t{constructor(e,n,i,r,s,a,o,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],p=i[5],g=i[8],v=r[0],f=r[3],m=r[6],y=r[1],x=r[4],b=r[7],M=r[2],S=r[5],P=r[8];return s[0]=a*v+o*y+l*M,s[3]=a*f+o*x+l*S,s[6]=a*m+o*b+l*P,s[1]=c*v+u*y+d*M,s[4]=c*f+u*x+d*S,s[7]=c*m+u*b+d*P,s[2]=h*v+p*y+g*M,s[5]=h*f+p*x+g*S,s[8]=h*m+p*b+g*P,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return n*a*u-n*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*s,p=c*s-a*l,g=n*d+i*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=d*v,e[1]=(r*c-u*i)*v,e[2]=(o*i-r*a)*v,e[3]=h*v,e[4]=(u*n-r*l)*v,e[5]=(r*s-o*n)*v,e[6]=p*v,e[7]=(i*l-c*n)*v,e[8]=(a*n-i*s)*v,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(ad.makeScale(e,n)),this}rotate(e){return this.premultiply(ad.makeRotation(-e)),this}translate(e,n){return this.premultiply(ad.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ad=new Ge,ov=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lv=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt=$A();Bl=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Nr===void 0&&(Nr=la("canvas")),Nr.width=e.width,Nr.height=e.height;let r=Nr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Nr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=la("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*$n(s[a]/255);return i.putImageData(r,0,0),n}if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(255*$n(n[i]/255)):n[i]=$n(n[i]);return{data:n,width:e.width,height:e.height}}return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},KA=0,Qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:KA++}),this.uuid=ur(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(od(r[a].image)):s.push(od(r[a]))}else s=od(r);i.url=s}return n||(e.images[this.uuid]=i),i}};ZA=0,ld=new j,vt=class t extends Zn{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=t.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ZA++}),this.uuid=ur(),this.name="",this.source=new Qr(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ld).x}get height(){return this.source.getSize(ld).y}get depth(){return this.source.getSize(ld).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){ke(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];r!==void 0?r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i:ke(`Texture.setValues(): property '${n}' does not exist.`)}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $r:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case $r:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vt.DEFAULT_IMAGE=null,vt.DEFAULT_MAPPING=jd,vt.DEFAULT_ANISOTROPY=1;ot=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],g=l[9],v=l[2],f=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(c+1)/2,b=(p+1)/2,M=(m+1)/2,S=(u+h)/4,P=(d+v)/4,R=(g+f)/4;return x>b&&x>M?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=S/i,s=P/i):b>M?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=S/r,s=R/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=P/s,r=R/s),this.set(i,r,s,n),this}let y=Math.sqrt((f-g)*(f-g)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(f-g)/y,this.y=(d-v)/y,this.z=(h-u)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Ye(this.x,e.x,n.x),this.y=Ye(this.y,e.y,n.y),this.z=Ye(this.z,e.z,n.z),this.w=Ye(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Ye(this.x,e,n),this.y=Ye(this.y,e,n),this.z=Ye(this.z,e,n),this.w=Ye(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zl=class extends Zn{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ht,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new ot(0,0,e,n),this.scissorTest=!1,this.viewport=new ot(0,0,e,n);let r={width:e,height:n,depth:i.depth},s=new vt(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let n={minFilter:Ht,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new Qr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends zl{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},ca=class extends vt{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Un,this.minFilter=Un,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Vl=class extends vt{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Un,this.minFilter=Un,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ln=class{constructor(e=new j(1/0,1/0,1/0),n=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(xn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(xn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=xn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(s,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cl.copy(i.boundingBox)),cl.applyMatrix4(e.matrixWorld),this.union(cl)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($s),ul.subVectors(this.max,$s),Ur.subVectors(e.a,$s),Fr.subVectors(e.b,$s),kr.subVectors(e.c,$s),fi.subVectors(Fr,Ur),mi.subVectors(kr,Fr),Wi.subVectors(Ur,kr);let n=[0,-fi.z,fi.y,0,-mi.z,mi.y,0,-Wi.z,Wi.y,fi.z,0,-fi.x,mi.z,0,-mi.x,Wi.z,0,-Wi.x,-fi.y,fi.x,0,-mi.y,mi.x,0,-Wi.y,Wi.x,0];return!!cd(n,Ur,Fr,kr,ul)&&(n=[1,0,0,0,1,0,0,0,1],!!cd(n,Ur,Fr,kr,ul)&&(hl.crossVectors(fi,mi),n=[hl.x,hl.y,hl.z],cd(n,Ur,Fr,kr,ul)))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(xn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new j,new j,new j,new j,new j,new j,new j,new j],xn=new j,cl=new ln,Ur=new j,Fr=new j,kr=new j,fi=new j,mi=new j,Wi=new j,$s=new j,ul=new j,hl=new j,ji=new j;JA=new ln,Ks=new j,ud=new j,cn=class{constructor(e=new j,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):JA.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);let n=Ks.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=.5*(i-this.radius);this.center.addScaledVector(Ks,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ud.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(ud)),this.expandByPoint(Ks.copy(e.center).sub(ud))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wn=new j,hd=new j,dl=new j,gi=new j,dd=new j,pl=new j,pd=new j,Ki=class{constructor(e=new j,n=new j(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Wn.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,n),Wn.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){hd.copy(e).add(n).multiplyScalar(.5),dl.copy(n).sub(e).normalize(),gi.copy(this.origin).sub(hd);let s=.5*e.distanceTo(n),a=-this.direction.dot(dl),o=gi.dot(this.direction),l=-gi.dot(dl),c=gi.lengthSq(),u=Math.abs(1-a*a),d,h,p,g;if(u>0)if(d=a*l-o,h=a*o-l,g=s*u,d>=0)if(h>=-g)if(h<=g){let v=1/u;d*=v,h*=v,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(hd).addScaledVector(dl,h),p}intersectSphere(e,n){Wn.subVectors(e.center,this.origin);let i=Wn.dot(this.direction),r=Wn.dot(Wn)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0?!0:e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r?null:((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,n)))}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,n,i,r,s){dd.subVectors(n,e),pl.subVectors(i,e),pd.crossVectors(dd,pl);let a,o=this.direction.dot(pd);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}gi.subVectors(this.origin,e);let l=a*this.direction.dot(pl.crossVectors(gi,pl));if(l<0)return null;let c=a*this.direction.dot(dd.cross(gi));if(c<0||l+c>o)return null;let u=-a*gi.dot(pd);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class t{constructor(e,n,i,r,s,a,o,l,c,u,d,h,p,g,v,f){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,u,d,h,p,g,v,f)}set(e,n,i,r,s,a,o,l,c,u,d,h,p,g,v,f){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=p,m[7]=g,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/Or.setFromMatrixColumn(e,0).length(),s=1/Or.setFromMatrixColumn(e,1).length(),a=1/Or.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=a*u,p=a*d,g=o*u,v=o*d;n[0]=l*u,n[4]=-l*d,n[8]=c,n[1]=p+g*c,n[5]=h-v*c,n[9]=-o*l,n[2]=v-h*c,n[6]=g+p*c,n[10]=a*l}else if(e.order==="YXZ"){let h=l*u,p=l*d,g=c*u,v=c*d;n[0]=h+v*o,n[4]=g*o-p,n[8]=a*c,n[1]=a*d,n[5]=a*u,n[9]=-o,n[2]=p*o-g,n[6]=v+h*o,n[10]=a*l}else if(e.order==="ZXY"){let h=l*u,p=l*d,g=c*u,v=c*d;n[0]=h-v*o,n[4]=-a*d,n[8]=g+p*o,n[1]=p+g*o,n[5]=a*u,n[9]=v-h*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let h=a*u,p=a*d,g=o*u,v=o*d;n[0]=l*u,n[4]=g*c-p,n[8]=h*c+v,n[1]=l*d,n[5]=v*c+h,n[9]=p*c-g,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,g=o*l,v=o*c;n[0]=l*u,n[4]=v-h*d,n[8]=g*d+p,n[1]=d,n[5]=a*u,n[9]=-o*u,n[2]=-c*u,n[6]=p*d+g,n[10]=h-v*d}else if(e.order==="XZY"){let h=a*l,p=a*c,g=o*l,v=o*c;n[0]=l*u,n[4]=-d,n[8]=c*u,n[1]=h*d+v,n[5]=a*u,n[9]=p*d-g,n[2]=g*d-p,n[6]=o*u,n[10]=v*d+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(QA,e,e3)}lookAt(e,n,i){let r=this.elements;return qt.subVectors(e,n),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),vi.crossVectors(i,qt),vi.lengthSq()===0&&(Math.abs(i.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),vi.crossVectors(i,qt)),vi.normalize(),fl.crossVectors(qt,vi),r[0]=vi.x,r[4]=fl.x,r[8]=qt.x,r[1]=vi.y,r[5]=fl.y,r[9]=qt.y,r[2]=vi.z,r[6]=fl.z,r[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],p=i[13],g=i[2],v=i[6],f=i[10],m=i[14],y=i[3],x=i[7],b=i[11],M=i[15],S=r[0],P=r[4],R=r[8],C=r[12],D=r[1],$=r[5],V=r[9],re=r[13],z=r[2],Y=r[6],te=r[10],he=r[14],B=r[3],ne=r[7],ce=r[11],ae=r[15];return s[0]=a*S+o*D+l*z+c*B,s[4]=a*P+o*$+l*Y+c*ne,s[8]=a*R+o*V+l*te+c*ce,s[12]=a*C+o*re+l*he+c*ae,s[1]=u*S+d*D+h*z+p*B,s[5]=u*P+d*$+h*Y+p*ne,s[9]=u*R+d*V+h*te+p*ce,s[13]=u*C+d*re+h*he+p*ae,s[2]=g*S+v*D+f*z+m*B,s[6]=g*P+v*$+f*Y+m*ne,s[10]=g*R+v*V+f*te+m*ce,s[14]=g*C+v*re+f*he+m*ae,s[3]=y*S+x*D+b*z+M*B,s[7]=y*P+x*$+b*Y+M*ne,s[11]=y*R+x*V+b*te+M*ce,s[15]=y*C+x*re+b*he+M*ae,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],p=e[14];return e[3]*(+s*l*d-r*c*d-s*o*h+i*c*h+r*o*p-i*l*p)+e[7]*(+n*l*p-n*c*h+s*a*h-r*a*p+r*c*u-s*l*u)+e[11]*(+n*c*d-n*o*p-s*a*d+i*a*p+s*o*u-i*c*u)+e[15]*(-r*o*u-n*l*d+n*o*h+r*a*d-i*a*h+i*l*u)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],p=e[11],g=e[12],v=e[13],f=e[14],m=e[15],y=d*f*c-v*h*c+v*l*p-o*f*p-d*l*m+o*h*m,x=g*h*c-u*f*c-g*l*p+a*f*p+u*l*m-a*h*m,b=u*v*c-g*d*c+g*o*p-a*v*p-u*o*m+a*d*m,M=g*d*l-u*v*l-g*o*h+a*v*h+u*o*f-a*d*f,S=n*y+i*x+r*b+s*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/S;return e[0]=y*P,e[1]=(v*h*s-d*f*s-v*r*p+i*f*p+d*r*m-i*h*m)*P,e[2]=(o*f*s-v*l*s+v*r*c-i*f*c-o*r*m+i*l*m)*P,e[3]=(d*l*s-o*h*s-d*r*c+i*h*c+o*r*p-i*l*p)*P,e[4]=x*P,e[5]=(u*f*s-g*h*s+g*r*p-n*f*p-u*r*m+n*h*m)*P,e[6]=(g*l*s-a*f*s-g*r*c+n*f*c+a*r*m-n*l*m)*P,e[7]=(a*h*s-u*l*s+u*r*c-n*h*c-a*r*p+n*l*p)*P,e[8]=b*P,e[9]=(g*d*s-u*v*s-g*i*p+n*v*p+u*i*m-n*d*m)*P,e[10]=(a*v*s-g*o*s+g*i*c-n*v*c-a*i*m+n*o*m)*P,e[11]=(u*o*s-a*d*s-u*i*c+n*d*c+a*i*p-n*o*p)*P,e[12]=M*P,e[13]=(u*v*r-g*d*r+g*i*h-n*v*h-u*i*f+n*d*f)*P,e[14]=(g*o*r-a*v*r-g*i*l+n*v*l+a*i*f-n*o*f)*P,e[15]=(a*d*r-u*o*r+u*i*l-n*d*l-a*i*h+n*o*h)*P,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,u=a+a,d=o+o,h=s*c,p=s*u,g=s*d,v=a*u,f=a*d,m=o*d,y=l*c,x=l*u,b=l*d,M=i.x,S=i.y,P=i.z;return r[0]=(1-(v+m))*M,r[1]=(p+b)*M,r[2]=(g-x)*M,r[3]=0,r[4]=(p-b)*S,r[5]=(1-(h+m))*S,r[6]=(f+y)*S,r[7]=0,r[8]=(g+x)*P,r[9]=(f-y)*P,r[10]=(1-(h+v))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,s=Or.set(r[0],r[1],r[2]).length(),a=Or.set(r[4],r[5],r[6]).length(),o=Or.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],_n.copy(this);let l=1/s,c=1/a,u=1/o;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=c,_n.elements[5]*=c,_n.elements[6]*=c,_n.elements[8]*=u,_n.elements[9]*=u,_n.elements[10]*=u,n.setFromRotationMatrix(_n),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=2e3,l=!1){let c=this.elements,u=2*s/(n-e),d=2*s/(i-r),h=(n+e)/(n-e),p=(i+r)/(i-r),g,v;if(l)g=s/(a-s),v=a*s/(a-s);else if(o===Kn)g=-(a+s)/(a-s),v=-2*a*s/(a-s);else{if(o!==oa)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);g=-a/(a-s),v=-a*s/(a-s)}return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=2e3,l=!1){let c=this.elements,u=2/(n-e),d=2/(i-r),h=-(n+e)/(n-e),p=-(i+r)/(i-r),g,v;if(l)g=1/(a-s),v=a/(a-s);else if(o===Kn)g=-2/(a-s),v=-(a+s)/(a-s);else{if(o!==oa)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=-1/(a-s),v=-s/(a-s)}return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Or=new j,_n=new Ue,QA=new j(0,0,0),e3=new j(1,1,1),vi=new j,fl=new j,qt=new j,cv=new Ue,uv=new Jt,un=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return cv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cv,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return uv.setFromEuler(this),this.setFromQuaternion(uv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";ua=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},t3=0,hv=new j,Br=new Jt,jn=new Ue,ml=new j,Zs=new j,n3=new j,i3=new Jt,dv=new j(1,0,0),pv=new j(0,1,0),fv=new j(0,0,1),mv={type:"added"},r3={type:"removed"},zr={type:"childadded",child:null},fd={type:"childremoved",child:null},Zt=class t extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t3++}),this.uuid=ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new j,n=new un,i=new Jt,r=new j(1,1,1);n._onChange(function(){i.setFromEuler(n,!1)}),i._onChange(function(){n.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Ge}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Br.setFromAxisAngle(e,n),this.quaternion.multiply(Br),this}rotateOnWorldAxis(e,n){return Br.setFromAxisAngle(e,n),this.quaternion.premultiply(Br),this}rotateX(e){return this.rotateOnAxis(dv,e)}rotateY(e){return this.rotateOnAxis(pv,e)}rotateZ(e){return this.rotateOnAxis(fv,e)}translateOnAxis(e,n){return hv.copy(e).applyQuaternion(this.quaternion),this.position.add(hv.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(dv,e)}translateY(e){return this.translateOnAxis(pv,e)}translateZ(e){return this.translateOnAxis(fv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?ml.copy(e):ml.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Zs,ml,this.up):jn.lookAt(ml,Zs,this.up),this.quaternion.setFromRotationMatrix(jn),r&&(jn.extractRotation(r.matrixWorld),Br.setFromRotationMatrix(jn),this.quaternion.premultiply(Br.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mv),zr.child=e,this.dispatchEvent(zr),zr.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(r3),fd.child=e,this.dispatchEvent(fd),fd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mv),zr.child=e,this.dispatchEvent(zr),zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,n);if(s!==void 0)return s}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,e,n3),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,i3,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Zt.DEFAULT_UP=new j(0,1,0),Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;bn=new j,Xn=new j,md=new j,qn=new j,Vr=new j,Gr=new j,gv=new j,gd=new j,vd=new j,yd=new j,xd=new ot,_d=new ot,bd=new ot,Yn=class t{constructor(e=new j,n=new j,i=new j){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),bn.subVectors(e,n),r.cross(bn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){bn.subVectors(r,n),Xn.subVectors(i,n),md.subVectors(e,n);let a=bn.dot(bn),o=bn.dot(Xn),l=bn.dot(md),c=Xn.dot(Xn),u=Xn.dot(md),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let h=1/d,p=(c*l-o*u)*h,g=(a*u-o*l)*h;return s.set(1-p-g,g,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,qn)!==null&&qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return xd.setScalar(0),_d.setScalar(0),bd.setScalar(0),xd.fromBufferAttribute(e,n),_d.fromBufferAttribute(e,i),bd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(xd,s.x),a.addScaledVector(_d,s.y),a.addScaledVector(bd,s.z),a}static isFrontFacing(e,n,i,r){return bn.subVectors(i,n),Xn.subVectors(e,n),bn.cross(Xn).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),.5*bn.cross(Xn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,a,o;Vr.subVectors(r,i),Gr.subVectors(s,i),gd.subVectors(e,i);let l=Vr.dot(gd),c=Gr.dot(gd);if(l<=0&&c<=0)return n.copy(i);vd.subVectors(e,r);let u=Vr.dot(vd),d=Gr.dot(vd);if(u>=0&&d<=u)return n.copy(r);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),n.copy(i).addScaledVector(Vr,a);yd.subVectors(e,s);let p=Vr.dot(yd),g=Gr.dot(yd);if(g>=0&&p<=g)return n.copy(s);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(Gr,o);let f=u*g-p*d;if(f<=0&&d-u>=0&&p-g>=0)return gv.subVectors(s,r),o=(d-u)/(d-u+(p-g)),n.copy(r).addScaledVector(gv,o);let m=1/(f+v+h);return a=v*m,o=h*m,n.copy(i).addScaledVector(Vr,a).addScaledVector(Gr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ey={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},gl={h:0,s:0,l:0};Qe=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=$t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,nt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=nt.workingColorSpace){return this.r=e,this.g=n,this.b=i,nt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=nt.workingColorSpace){if(e=Ud(e,1),n=Ye(n,0,1),i=Ye(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Md(a,s,e+1/3),this.g=Md(a,s,e),this.b=Md(a,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,n=$t){function i(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=$t){let i=Ey[e.toLowerCase()];return i!==void 0?this.setHex(i,n):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$t){return nt.workingToColorSpace(Ft.copy(this),e),65536*Math.round(Ye(255*Ft.r,0,255))+256*Math.round(Ye(255*Ft.g,0,255))+Math.round(Ye(255*Ft.b,0,255))}getHexString(e=$t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=nt.workingColorSpace){nt.workingToColorSpace(Ft.copy(this),n);let i=Ft.r,r=Ft.g,s=Ft.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=nt.workingColorSpace){return nt.workingToColorSpace(Ft.copy(this),n),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=$t){nt.workingToColorSpace(Ft.copy(this),e);let n=Ft.r,i=Ft.g,r=Ft.b;return e!==$t?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*n)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,n,i){return this.getHSL(yi),this.setHSL(yi.h+e,yi.s+n,yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(yi),e.getHSL(gl);let i=na(yi.h,gl.h,n),r=na(yi.s,gl.s,n),s=na(yi.l,gl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new Qe;Qe.NAMES=Ey;s3=0,Si=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s3++}),this.uuid=ur(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){ke(`Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i:ke(`Material: '${n}' is not a property of THREE.${this.type}.`)}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),n){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hn=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},KR=a3();bt=new j,vl=new be,o3=0,Ot=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o3++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Nd,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)vl.fromBufferAttribute(this,n),vl.applyMatrix3(e),this.setXY(n,vl.x,vl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)bt.fromBufferAttribute(this,n),bt.applyMatrix3(e),this.setXYZ(n,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)bt.fromBufferAttribute(this,n),bt.applyMatrix4(e),this.setXYZ(n,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)bt.fromBufferAttribute(this,n),bt.applyNormalMatrix(e),this.setXYZ(n,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)bt.fromBufferAttribute(this,n),bt.transformDirection(e),this.setXYZ(n,bt.x,bt.y,bt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Xr(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Vt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Xr(n,this.array)),n}setX(e,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Xr(n,this.array)),n}setY(e,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Xr(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Xr(n,this.array)),n}setW(e,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Vt(n,this.array),i=Vt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Vt(n,this.array),i=Vt(i,this.array),r=Vt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Vt(n,this.array),i=Vt(i,this.array),r=Vt(r,this.array),s=Vt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Nd&&(e.usage=this.usage),e}},ha=class extends Ot{constructor(e,n,i){super(new Uint16Array(e),n,i)}},da=class extends Ot{constructor(e,n,i){super(new Uint32Array(e),n,i)}},Ne=class extends Ot{constructor(e,n,i){super(new Float32Array(e),n,i)}},l3=0,sn=new Ue,Sd=new Zt,Hr=new j,Yt=new ln,Js=new ln,Lt=new j,at=class t extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l3++}),this.uuid=ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rp(e)?da:ha)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,n,i){return sn.makeTranslation(e,n,i),this.applyMatrix4(sn),this}scale(e,n,i){return sn.makeScale(e,n,i),this.applyMatrix4(sn),this}lookAt(e){return Sd.lookAt(e),Sd.updateMatrix(),this.applyMatrix4(Sd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return $e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];Yt.setFromBufferAttribute(s),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return $e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new j,1/0);if(e){let i=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){let o=n[s];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(Yt.min,Js.min),Yt.expandByPoint(Lt),Lt.addVectors(Yt.max,Js.max),Yt.expandByPoint(Lt)):(Yt.expandByPoint(Js.min),Yt.expandByPoint(Js.max))}Yt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Lt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Lt));if(n)for(let s=0,a=n.length;s<a;s++){let o=n[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Lt.fromBufferAttribute(o,c),l&&(Hr.fromBufferAttribute(e,c),Lt.add(Hr)),r=Math.max(r,i.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0)return void $e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new j,l[R]=new j;let c=new j,u=new j,d=new j,h=new be,p=new be,g=new be,v=new j,f=new j;function m(R,C,D){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,D),h.fromBufferAttribute(s,R),p.fromBufferAttribute(s,C),g.fromBufferAttribute(s,D),u.sub(c),d.sub(c),p.sub(h),g.sub(h);let $=1/(p.x*g.y-g.x*p.y);isFinite($)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar($),f.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar($),o[R].add(v),o[C].add(v),o[D].add(v),l[R].add(f),l[C].add(f),l[D].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let R=0,C=y.length;R<C;++R){let D=y[R],$=D.start;for(let V=$,re=$+D.count;V<re;V+=3)m(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let x=new j,b=new j,M=new j,S=new j;function P(R){M.fromBufferAttribute(r,R),S.copy(M);let C=o[R];x.copy(C),x.sub(M.multiplyScalar(M.dot(C))).normalize(),b.crossVectors(S,C);let D=b.dot(l[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,D)}for(let R=0,C=y.length;R<C;++R){let D=y[R],$=D.start;for(let V=$,re=$+D.count;V<re;V+=3)P(e.getX(V+0)),P(e.getX(V+1)),P(e.getX(V+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ot(new Float32Array(3*n.count),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let r=new j,s=new j,a=new j,o=new j,l=new j,c=new j,u=new j,d=new j;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),v=e.getX(h+1),f=e.getX(h+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,v),a.fromBufferAttribute(n,f),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let h=0,p=n.count;h<p;h+=3)r.fromBufferAttribute(n,h+0),s.fromBufferAttribute(n,h+1),a.fromBufferAttribute(n,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Lt.fromBufferAttribute(e,n),Lt.normalize(),e.setXYZ(n,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),p=0,g=0;for(let v=0,f=l.length;v<f;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*u;for(let m=0;m<u;m++)h[g++]=c[p++]}return new Ot(h,u,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);n.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){let h=e(c[u],i);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(n))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vv=new Ue,Xi=new Ki,yl=new cn,yv=new j,xl=new j,_l=new j,bl=new j,wd=new j,Ml=new j,xv=new j,Sl=new j,mt=class extends Zt{constructor(e=new at,n=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ml.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],d=s[l];u!==0&&(wd.fromBufferAttribute(d,e),a?Ml.addScaledVector(wd,u):Ml.addScaledVector(wd.sub(n),u))}n.add(Ml)}return n}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),yl.copy(i.boundingSphere),yl.applyMatrix4(s),Xi.copy(e.ray).recast(e.near),yl.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(yl,yv)===null||Xi.origin.distanceToSquared(yv)>(e.far-e.near)**2))return;vv.copy(s).invert(),Xi.copy(e.ray).applyMatrix4(vv),i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,n,Xi)}}_computeIntersections(e,n,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let f=h[g],m=a[f.materialIndex];for(let y=Math.max(f.start,p.start),x=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));y<x;y+=3)r=wl(this,m,e,i,c,u,d,o.getX(y),o.getX(y+1),o.getX(y+2)),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,n.push(r))}else for(let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);g<v;g+=3)r=wl(this,a,e,i,c,u,d,o.getX(g),o.getX(g+1),o.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),n.push(r));else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=h.length;g<v;g++){let f=h[g],m=a[f.materialIndex];for(let y=Math.max(f.start,p.start),x=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));y<x;y+=3)r=wl(this,m,e,i,c,u,d,y,y+1,y+2),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=f.materialIndex,n.push(r))}else for(let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);g<v;g+=3)r=wl(this,a,e,i,c,u,d,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}};Jn=class t extends at{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,p=0;function g(v,f,m,y,x,b,M,S,P,R,C){let D=b/P,$=M/R,V=b/2,re=M/2,z=S/2,Y=P+1,te=R+1,he=0,B=0,ne=new j;for(let ce=0;ce<te;ce++){let ae=ce*$-re;for(let se=0;se<Y;se++){let K=se*D-V;ne[v]=K*y,ne[f]=ae*x,ne[m]=z,c.push(ne.x,ne.y,ne.z),ne[v]=0,ne[f]=0,ne[m]=S>0?1:-1,u.push(ne.x,ne.y,ne.z),d.push(se/P),d.push(1-ce/R),he+=1}}for(let ce=0;ce<R;ce++)for(let ae=0;ae<P;ae++){let se=h+ae+Y*ce,K=h+ae+Y*(ce+1),H=h+(ae+1)+Y*(ce+1),ee=h+(ae+1)+Y*ce;l.push(se,K,ee),l.push(K,H,ee),B+=6}o.addGroup(p,B,C),p+=B,h+=he}g("z","y","x",-1,-1,i,n,e,a,s,0),g("z","y","x",1,-1,i,n,-e,a,s,1),g("x","z","y",1,1,e,i,n,r,a,2),g("x","z","y",1,-1,e,i,-n,r,a,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Ay={clone:hr,merge:zt},Et=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hr(e.uniforms),this.uniformsGroups=(function(n){let i=[];for(let r=0;r<n.length;r++)i.push(n[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?n.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?n.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?n.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?n.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?n.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?n.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?n.uniforms[r]={type:"m4",value:s.toArray()}:n.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},wi=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xi=new j,_v=new be,bv=new be,kt=class extends wi{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=2*Jr*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*qr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Jr*Math.atan(Math.tan(.5*qr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,n){return this.getViewBounds(e,_v,bv),n.subVectors(bv,_v)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(.5*qr*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Wr=-90,Gl=class extends Zt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kt(Wr,1,e,n);r.layers=this.layers,this.add(r);let s=new kt(Wr,1,e,n);s.layers=this.layers,this.add(s);let a=new kt(Wr,1,e,n);a.layers=this.layers,this.add(a);let o=new kt(Wr,1,e,n);o.layers=this.layers,this.add(o);let l=new kt(Wr,1,e,n);l.layers=this.layers,this.add(l);let c=new kt(Wr,1,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(let c of n)this.remove(c);if(e===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==oa)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(n,u),e.setRenderTarget(d,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},pa=class extends vt{constructor(e=[],n=301,i,r,s,a,o,l,c,u){super(e,n,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hl=class extends on{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new pa(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Jn(5,5,5),s=new Et({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=n;let a=new mt(r,s),o=n.minFilter;return n.minFilter===Mn&&(n.minFilter=Ht),new Gl(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}},an=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},c3={type:"move"},es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let f=n.getJointPose(v,i),m=this._getHandJoint(c,v);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(c3)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new an;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},Zi=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},ZR=new j,JR=new j,QR=new j,e4=new j,t4=new be,n4=new be,i4=new Ue,r4=new j,s4=new j,a4=new j,o4=new be,l4=new be,c4=new be,u4=new j,h4=new j,d4=new j,p4=new ot,f4=new ot,m4=new j,g4=new Ue,v4=new j,y4=new cn,x4=new Ue,_4=new Ki,Ji=class extends vt{constructor(e=null,n=1,i=1,r,s,a,o,l,c=1003,u=1003,d,h){super(null,a,o,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},b4=new Ue,M4=new Ue,Qn=class extends Ot{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},jr=new Ue,Mv=new Ue,Tl=[],Sv=new ln,u3=new Ue,Qs=new mt,ea=new cn,fa=class extends mt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,u3)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,jr),Sv.copy(e.boundingBox).applyMatrix4(jr),this.boundingBox.union(Sv)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,jr),ea.copy(e.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(ea)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,n){let i=this.matrixWorld,r=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(i),e.ray.intersectsSphere(ea)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,jr),Mv.multiplyMatrices(i,jr),Qs.matrixWorld=Mv,Qs.raycast(e,Tl);for(let a=0,o=Tl.length;a<o;a++){let l=Tl[a];l.instanceId=s,l.object=this,n.push(l)}Tl.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),n.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ji(new Float32Array(r*this.count),r,this.count,Bc,Sn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Td=new j,h3=new j,d3=new Ge,Dn=class{constructor(e=new j(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=Td.subVectors(i,n).cross(h3.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(Td),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||d3.getNormalMatrix(e),r=this.coplanarPoint(Td).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},qi=new cn,p3=new be(.5,.5),El=new j,Qi=class{constructor(e=new Dn,n=new Dn,i=new Dn,r=new Dn,s=new Dn,a=new Dn){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=2e3,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],p=s[7],g=s[8],v=s[9],f=s[10],m=s[11],y=s[12],x=s[13],b=s[14],M=s[15];if(r[0].setComponents(c-a,p-u,m-g,M-y).normalize(),r[1].setComponents(c+a,p+u,m+g,M+y).normalize(),r[2].setComponents(c+o,p+d,m+v,M+x).normalize(),r[3].setComponents(c-o,p-d,m-v,M-x).normalize(),i)r[4].setComponents(l,h,f,b).normalize(),r[5].setComponents(c-l,p-h,m-f,M-b).normalize();else if(r[4].setComponents(c-l,p-h,m-f,M-b).normalize(),n===Kn)r[5].setComponents(c+l,p+h,m+f,M+b).normalize();else{if(n!==oa)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);r[5].setComponents(l,h,f,b).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),qi.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);let n=p3.distanceTo(e.center);return qi.radius=.7071067811865476+n,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(El.x=r.normal.x>0?e.max.x:e.min.x,El.y=r.normal.y>0?e.max.y:e.min.y,El.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(El)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ln=new Ue,In=new Qi,Wl=class t{constructor(){this.coordinateSystem=Kn}intersectsObject(e,n){if(!n.isArrayCamera||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let r=n.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),In.intersectsObject(e))return!0}return!1}intersectsSprite(e,n){if(!n||!n.cameras||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let r=n.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),In.intersectsSprite(e))return!0}return!1}intersectsSphere(e,n){if(!n||!n.cameras||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let r=n.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),In.intersectsSphere(e))return!0}return!1}intersectsBox(e,n){if(!n||!n.cameras||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let r=n.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),In.intersectsBox(e))return!0}return!1}containsPoint(e,n){if(!n||!n.cameras||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let r=n.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),In.containsPoint(e))return!0}return!1}clone(){return new t}},Fd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,n,i,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=n,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},S4=new Ue,w4=new Qe(1,1,1),T4=new Qi,E4=new Wl,A4=new ln,C4=new cn,R4=new j,P4=new j,L4=new j,I4=new Fd,D4=new mt,N4=new j,U4=new j,F4=new Ue,k4=new Ki,O4=new cn,B4=new j,z4=new j,V4=new j,G4=new j,jl=class extends Si{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wv=new Ue,kd=new Ki,Al=new cn,Cl=new j,ma=class extends Zt{constructor(e=new at,n=new jl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(r),Al.radius+=s,e.ray.intersectsSphere(Al)===!1)return;wv.copy(r).invert(),kd.copy(e.ray).applyMatrix4(wv);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null)for(let d=Math.max(0,a.start),h=Math.min(c.count,a.start+a.count);d<h;d++){let p=c.getX(d);Cl.fromBufferAttribute(u,p),Tv(Cl,p,l,r,e,n,this)}else for(let d=Math.max(0,a.start),h=Math.min(u.count,a.start+a.count);d<h;d++)Cl.fromBufferAttribute(u,d),Tv(Cl,d,l,r,e,n,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};er=class extends vt{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},tr=class extends vt{constructor(e,n,i=1014,r,s,a,o=1003,l=1003,c,u=1026,d=1){if(u!==Pa&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:n,depth:d},r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},ga=class extends vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xl=class t extends at{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],u=n/2,d=Math.PI/2*e,h=n,p=2*d+h,g=2*i+s,v=r+1,f=new j,m=new j;for(let y=0;y<=g;y++){let x=0,b=0,M=0,S=0;if(y<=i){let C=y/i,D=C*Math.PI/2;b=-u-e*Math.cos(D),M=e*Math.sin(D),S=-e*Math.cos(D),x=C*d}else if(y<=i+s){let C=(y-i)/s;b=C*n-u,M=e,S=0,x=d+C*h}else{let C=(y-i-s)/i,D=C*Math.PI/2;b=u+e*Math.sin(D),M=e*Math.cos(D),S=e*Math.sin(D),x=d+h+C*d}let P=Math.max(0,Math.min(1,x/p)),R=0;y===0?R=.5/r:y===g&&(R=-.5/r);for(let C=0;C<=r;C++){let D=C/r,$=D*Math.PI*2,V=Math.sin($),re=Math.cos($);m.x=-M*re,m.y=b,m.z=M*V,o.push(m.x,m.y,m.z),f.set(-M*re,S,M*V),f.normalize(),l.push(f.x,f.y,f.z),c.push(D+R,P)}if(y>0){let C=(y-1)*v;for(let D=0;D<r;D++){let $=C+D,V=C+D+1,re=y*v+D,z=y*v+D+1;a.push($,V,re),a.push(V,z,re)}}}this.setIndex(a),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ql=class t extends at{constructor(e=1,n=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let s=[],a=[],o=[],l=[],c=new j,u=new be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=n;d++,h+=3){let p=i+d/n*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=n;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(o,3)),this.setAttribute("uv",new Ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ei=class t extends at{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],h=[],p=[],g=0,v=[],f=i/2,m=0;function y(x){let b=g,M=new be,S=new j,P=0,R=x===!0?e:n,C=x===!0?1:-1;for(let $=1;$<=r;$++)d.push(0,f*C,0),h.push(0,C,0),p.push(.5,.5),g++;let D=g;for(let $=0;$<=r;$++){let V=$/r*l+o,re=Math.cos(V),z=Math.sin(V);S.x=R*z,S.y=f*C,S.z=R*re,d.push(S.x,S.y,S.z),h.push(0,C,0),M.x=.5*re+.5,M.y=.5*z*C+.5,p.push(M.x,M.y),g++}for(let $=0;$<r;$++){let V=b+$,re=D+$;x===!0?u.push(re,re+1,V):u.push(re+1,re,V),P+=3}c.addGroup(m,P,x===!0?1:2),m+=P}(function(){let x=new j,b=new j,M=0,S=(n-e)/i;for(let P=0;P<=s;P++){let R=[],C=P/s,D=C*(n-e)+e;for(let $=0;$<=r;$++){let V=$/r,re=V*l+o,z=Math.sin(re),Y=Math.cos(re);b.x=D*z,b.y=-C*i+f,b.z=D*Y,d.push(b.x,b.y,b.z),x.set(z,S,Y).normalize(),h.push(x.x,x.y,x.z),p.push(V,1-C),R.push(g++)}v.push(R)}for(let P=0;P<r;P++)for(let R=0;R<s;R++){let C=v[R][P],D=v[R+1][P],$=v[R+1][P+1],V=v[R][P+1];(e>0||R!==0)&&(u.push(C,D,V),M+=3),(n>0||R!==s-1)&&(u.push(D,$,V),M+=3)}c.addGroup(m,M,0),m+=M})(),a===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yl=class t extends ei{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ti=class t extends at{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};let s=[],a=[];function o(p,g,v,f){let m=f+1,y=[];for(let x=0;x<=m;x++){y[x]=[];let b=p.clone().lerp(v,x/m),M=g.clone().lerp(v,x/m),S=m-x;for(let P=0;P<=S;P++)y[x][P]=P===0&&x===m?b:b.clone().lerp(M,P/S)}for(let x=0;x<m;x++)for(let b=0;b<2*(m-x)-1;b++){let M=Math.floor(b/2);b%2==0?(l(y[x][M+1]),l(y[x+1][M]),l(y[x][M])):(l(y[x][M+1]),l(y[x+1][M+1]),l(y[x+1][M]))}}function l(p){s.push(p.x,p.y,p.z)}function c(p,g){let v=3*p;g.x=e[v+0],g.y=e[v+1],g.z=e[v+2]}function u(p,g,v,f){f<0&&p.x===1&&(a[g]=p.x-1),v.x===0&&v.z===0&&(a[g]=f/2/Math.PI+.5)}function d(p){return Math.atan2(p.z,-p.x)}function h(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let g=new j,v=new j,f=new j;for(let m=0;m<n.length;m+=3)c(n[m+0],g),c(n[m+1],v),c(n[m+2],f),o(g,v,f,p)})(r),(function(p){let g=new j;for(let v=0;v<s.length;v+=3)g.x=s[v+0],g.y=s[v+1],g.z=s[v+2],g.normalize().multiplyScalar(p),s[v+0]=g.x,s[v+1]=g.y,s[v+2]=g.z})(i),(function(){let p=new j;for(let g=0;g<s.length;g+=3){p.x=s[g+0],p.y=s[g+1],p.z=s[g+2];let v=d(p)/2/Math.PI+.5,f=h(p)/Math.PI+.5;a.push(v,1-f)}(function(){let g=new j,v=new j,f=new j,m=new j,y=new be,x=new be,b=new be;for(let M=0,S=0;M<s.length;M+=9,S+=6){g.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),f.set(s[M+6],s[M+7],s[M+8]),y.set(a[S+0],a[S+1]),x.set(a[S+2],a[S+3]),b.set(a[S+4],a[S+5]),m.copy(g).add(v).add(f).divideScalar(3);let P=d(m);u(y,S+0,g,P),u(x,S+2,v,P),u(b,S+4,f,P)}})(),(function(){for(let g=0;g<a.length;g+=6){let v=a[g+0],f=a[g+2],m=a[g+4],y=Math.max(v,f,m),x=Math.min(v,f,m);y>.9&&x<.1&&(v<.2&&(a[g+0]+=1),f<.2&&(a[g+2]+=1),m<.2&&(a[g+4]+=1))}})()})(),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(s.slice(),3)),this.setAttribute("uv",new Ne(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}},$l=class t extends Ti{constructor(e=1,n=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Rl=new j,Pl=new j,Ed=new j,Ll=new Yn,Kl=class extends at{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){let r=Math.pow(10,4),s=Math.cos(qr*n),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),h={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:v,b:f,c:m}=Ll;if(v.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),Ll.getNormal(Ed),d[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,d[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,d[0]!==d[1]&&d[1]!==d[2]&&d[2]!==d[0])for(let y=0;y<3;y++){let x=(y+1)%3,b=d[y],M=d[x],S=Ll[u[y]],P=Ll[u[x]],R=`${b}_${M}`,C=`${M}_${b}`;C in h&&h[C]?(Ed.dot(h[C].normal)<=s&&(p.push(S.x,S.y,S.z),p.push(P.x,P.y,P.z)),h[C]=null):R in h||(h[R]={index0:c[y],index1:c[x],normal:Ed.clone()})}}for(let g in h)if(h[g]){let{index0:v,index1:f}=h[g];Rl.fromBufferAttribute(o,v),Pl.fromBufferAttribute(o,f),p.push(Rl.x,Rl.y,Rl.z),p.push(Pl.x,Pl.y,Pl.z)}this.setAttribute("position",new Ne(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Qt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),r=0,s=i.length,a;a=n||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===a)return r/(s-1);let u=i[r];return(r+(a-u)/(i[r+1]-u))/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new be:new j);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new j,r=[],s=[],a=[],o=new j,l=new Ue;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new j)}s[0]=new j,a[0]=new j;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ye(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(r[p],s[p])}if(n===!0){let p=Math.acos(Ye(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ts=class extends Qt{constructor(e=0,n=0,i=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new be){let i=n,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*d+this.aX,c=h*d+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Zl=class extends ts{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};Il=new j,Ad=new Ip,Cd=new Ip,Rd=new Ip,Jl=class extends Qt{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new j){let i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),u=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:u===0&&c===s-1&&(c=s-2,u=1),this.closed||c>0?o=r[(c-1)%s]:(Il.subVectors(r[0],r[1]).add(r[0]),o=Il);let d=r[c%s],h=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Il.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Il),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(h),p),f=Math.pow(h.distanceToSquared(l),p);v<1e-4&&(v=1),g<1e-4&&(g=v),f<1e-4&&(f=v),Ad.initNonuniformCatmullRom(o.x,d.x,h.x,l.x,g,v,f),Cd.initNonuniformCatmullRom(o.y,d.y,h.y,l.y,g,v,f),Rd.initNonuniformCatmullRom(o.z,d.z,h.z,l.z,g,v,f)}else this.curveType==="catmullrom"&&(Ad.initCatmullRom(o.x,d.x,h.x,l.x,this.tension),Cd.initCatmullRom(o.y,d.y,h.y,l.y,this.tension),Rd.initCatmullRom(o.z,d.z,h.z,l.z,this.tension));return i.set(Ad.calc(u),Cd.calc(u),Rd.calc(u)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new j().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};va=class extends Qt{constructor(e=new be,n=new be,i=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new be){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ra(e,r.x,s.x,a.x,o.x),ra(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ql=class extends Qt{constructor(e=new j,n=new j,i=new j,r=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new j){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(ra(e,r.x,s.x,a.x,o.x),ra(e,r.y,s.y,a.y,o.y),ra(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends Qt{constructor(e=new be,n=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new be){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new be){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends Qt{constructor(e=new j,n=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new j){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new j){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Qt{constructor(e=new be,n=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new be){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(ia(e,r.x,s.x,a.x),ia(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Qt{constructor(e=new j,n=new j,i=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new j){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(ia(e,r.x,s.x,a.x),ia(e,r.y,s.y,a.y),ia(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends Qt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new be){let i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],d=r[a>r.length-3?r.length-1:a+2];return i.set(Ev(o,l.x,c.x,u.x,d.x),Ev(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new be().fromArray(r))}return this}},tc=Object.freeze({__proto__:null,ArcCurve:Zl,CatmullRomCurve3:Jl,CubicBezierCurve:va,CubicBezierCurve3:Ql,EllipseCurve:ts,LineCurve:ya,LineCurve3:ec,QuadraticBezierCurve:xa,QuadraticBezierCurve3:_a,SplineCurve:ba}),nc=class extends Qt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(new tc[r.type]().fromJSON(r))}return this}},Ei=class extends nc{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new ya(this.currentPoint.clone(),new be(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){let s=new xa(this.currentPoint.clone(),new be(e,n),new be(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,a){let o=new va(this.currentPoint.clone(),new be(e,n),new be(i,r),new be(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new ba(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,r,s,a),this}absarc(e,n,i,r,s,a){return this.absellipse(e,n,i,i,r,s,a),this}ellipse(e,n,i,r,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,n+u,i,r,s,a,o,l),this}absellipse(e,n,i,r,s,a,o,l){let c=new ts(e,n,i,r,s,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ai=class extends Ei{constructor(e){super(e),this.uuid=ur(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(new Ei().fromJSON(r))}return this}};zd=class{static triangulate(e,n,i=2){return f3(e,n,i)}},Nn=class t{static area(e){let n=e.length,i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*i}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],r=[],s=[];Rv(e),Pv(i,e);let a=e.length;n.forEach(Rv);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,Pv(i,n[l]);let o=zd.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};ir=class t extends at{constructor(e=new Ai([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,d=n.depth!==void 0?n.depth:1,h=n.bevelEnabled===void 0||n.bevelEnabled,p=n.bevelThickness!==void 0?n.bevelThickness:.2,g=n.bevelSize!==void 0?n.bevelSize:p-.1,v=n.bevelOffset!==void 0?n.bevelOffset:0,f=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,y=n.UVGenerator!==void 0?n.UVGenerator:w3,x,b,M,S,P,R=!1;m&&(x=m.getSpacedPoints(u),R=!0,h=!1,b=m.computeFrenetFrames(u,!1),M=new j,S=new j,P=new j),h||(f=0,p=0,g=0,v=0);let C=o.extractPoints(c),D=C.shape,$=C.holes;if(!Nn.isClockWise(D)){D=D.reverse();for(let F=0,_=$.length;F<_;F++){let A=$[F];Nn.isClockWise(A)&&($[F]=A.reverse())}}function V(F){let _=10000000000000001e-36,A=F[0];for(let k=1;k<=F.length;k++){let L=k%F.length,E=F[L],N=E.x-A.x,q=E.y-A.y,I=N*N+q*q,X=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(A.x),Math.abs(A.y));I<=_*X*X?(F.splice(L,1),k--):A=E}}V(D),$.forEach(V);let re=$.length,z=D;for(let F=0;F<re;F++){let _=$[F];D=D.concat(_)}function Y(F,_,A){return _||$e("ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(_,A)}let te=D.length;function he(F,_,A){let k,L,E,N=F.x-_.x,q=F.y-_.y,I=A.x-F.x,X=A.y-F.y,Z=N*N+q*q,le=N*X-q*I;if(Math.abs(le)>Number.EPSILON){let fe=Math.sqrt(Z),Me=Math.sqrt(I*I+X*X),Ee=_.x-q/fe,_e=_.y+N/fe,Ce=((A.x-X/Me-Ee)*X-(A.y+I/Me-_e)*I)/(N*X-q*I);k=Ee+N*Ce-F.x,L=_e+q*Ce-F.y;let ve=k*k+L*L;if(ve<=2)return new be(k,L);E=Math.sqrt(ve/2)}else{let fe=!1;N>Number.EPSILON?I>Number.EPSILON&&(fe=!0):N<-Number.EPSILON?I<-Number.EPSILON&&(fe=!0):Math.sign(q)===Math.sign(X)&&(fe=!0),fe?(k=-q,L=N,E=Math.sqrt(Z)):(k=N,L=q,E=Math.sqrt(Z/2))}return new be(k/E,L/E)}let B=[];for(let F=0,_=z.length,A=_-1,k=F+1;F<_;F++,A++,k++)A===_&&(A=0),k===_&&(k=0),B[F]=he(z[F],z[A],z[k]);let ne=[],ce,ae,se=B.concat();for(let F=0,_=re;F<_;F++){let A=$[F];ce=[];for(let k=0,L=A.length,E=L-1,N=k+1;k<L;k++,E++,N++)E===L&&(E=0),N===L&&(N=0),ce[k]=he(A[k],A[E],A[N]);ne.push(ce),se=se.concat(ce)}if(f===0)ae=Nn.triangulateShape(z,$);else{let F=[],_=[];for(let A=0;A<f;A++){let k=A/f,L=p*Math.cos(k*Math.PI/2),E=g*Math.sin(k*Math.PI/2)+v;for(let N=0,q=z.length;N<q;N++){let I=Y(z[N],B[N],E);pe(I.x,I.y,-L),k===0&&F.push(I)}for(let N=0,q=re;N<q;N++){let I=$[N];ce=ne[N];let X=[];for(let Z=0,le=I.length;Z<le;Z++){let fe=Y(I[Z],ce[Z],E);pe(fe.x,fe.y,-L),k===0&&X.push(fe)}k===0&&_.push(X)}}ae=Nn.triangulateShape(F,_)}let K=ae.length,H=g+v;for(let F=0;F<te;F++){let _=h?Y(D[F],se[F],H):D[F];R?(S.copy(b.normals[0]).multiplyScalar(_.x),M.copy(b.binormals[0]).multiplyScalar(_.y),P.copy(x[0]).add(S).add(M),pe(P.x,P.y,P.z)):pe(_.x,_.y,0)}for(let F=1;F<=u;F++)for(let _=0;_<te;_++){let A=h?Y(D[_],se[_],H):D[_];R?(S.copy(b.normals[F]).multiplyScalar(A.x),M.copy(b.binormals[F]).multiplyScalar(A.y),P.copy(x[F]).add(S).add(M),pe(P.x,P.y,P.z)):pe(A.x,A.y,d/u*F)}for(let F=f-1;F>=0;F--){let _=F/f,A=p*Math.cos(_*Math.PI/2),k=g*Math.sin(_*Math.PI/2)+v;for(let L=0,E=z.length;L<E;L++){let N=Y(z[L],B[L],k);pe(N.x,N.y,d+A)}for(let L=0,E=$.length;L<E;L++){let N=$[L];ce=ne[L];for(let q=0,I=N.length;q<I;q++){let X=Y(N[q],ce[q],k);R?pe(X.x,X.y+x[u-1].y,x[u-1].x+A):pe(X.x,X.y,d+A)}}}function ee(F,_){let A=F.length;for(;--A>=0;){let k=A,L=A-1;L<0&&(L=F.length-1);for(let E=0,N=u+2*f;E<N;E++){let q=te*E,I=te*(E+1);w(_+k+q,_+L+q,_+L+I,_+k+I)}}}function pe(F,_,A){l.push(F),l.push(_),l.push(A)}function Q(F,_,A){T(F),T(_),T(A);let k=r.length/3,L=y.generateTopUV(i,r,k-3,k-2,k-1);G(L[0]),G(L[1]),G(L[2])}function w(F,_,A,k){T(F),T(_),T(k),T(_),T(A),T(k);let L=r.length/3,E=y.generateSideWallUV(i,r,L-6,L-3,L-2,L-1);G(E[0]),G(E[1]),G(E[3]),G(E[1]),G(E[2]),G(E[3])}function T(F){r.push(l[3*F+0]),r.push(l[3*F+1]),r.push(l[3*F+2])}function G(F){s.push(F.x),s.push(F.y)}(function(){let F=r.length/3;if(h){let _=0,A=te*_;for(let k=0;k<K;k++){let L=ae[k];Q(L[2]+A,L[1]+A,L[0]+A)}_=u+2*f,A=te*_;for(let k=0;k<K;k++){let L=ae[k];Q(L[0]+A,L[1]+A,L[2]+A)}}else{for(let _=0;_<K;_++){let A=ae[_];Q(A[2],A[1],A[0])}for(let _=0;_<K;_++){let A=ae[_];Q(A[0]+te*u,A[1]+te*u,A[2]+te*u)}}i.addGroup(F,r.length/3-F,0)})(),(function(){let F=r.length/3,_=0;ee(z,_),_+=z.length;for(let A=0,k=$.length;A<k;A++){let L=$[A];ee(L,_),_+=L.length}i.addGroup(F,r.length/3-F,1)})()}this.setAttribute("position",new Ne(r,3)),this.setAttribute("uv",new Ne(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(n,i,r){if(r.shapes=[],Array.isArray(n))for(let s=0,a=n.length;s<a;s++){let o=n[s];r.shapes.push(o.uuid)}else r.shapes.push(n.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,n){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=n[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new tc[r.type]().fromJSON(r)),new t(i,e.options)}},w3={generateTopUV:function(t,e,n,i,r){let s=e[3*n],a=e[3*n+1],o=e[3*i],l=e[3*i+1],c=e[3*r],u=e[3*r+1];return[new be(s,a),new be(o,l),new be(c,u)]},generateSideWallUV:function(t,e,n,i,r,s){let a=e[3*n],o=e[3*n+1],l=e[3*n+2],c=e[3*i],u=e[3*i+1],d=e[3*i+2],h=e[3*r],p=e[3*r+1],g=e[3*r+2],v=e[3*s],f=e[3*s+1],m=e[3*s+2];return Math.abs(o-u)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-d),new be(h,1-g),new be(v,1-m)]:[new be(o,1-l),new be(u,1-d),new be(p,1-g),new be(f,1-m)]}},ic=class t extends Ti{constructor(e=1,n=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},is=class t extends at{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],n=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=Ye(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],u=1/n,d=new j,h=new be,p=new j,g=new j,v=new j,f=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=1*m,p.y=-f,p.z=0*m,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:f=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=1*m,p.y=-f,p.z=0*m,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let y=0;y<=n;y++){let x=i+y*u*r,b=Math.sin(x),M=Math.cos(x);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*b,d.y=e[S].y,d.z=e[S].x*M,a.push(d.x,d.y,d.z),h.x=y/n,h.y=S/(e.length-1),o.push(h.x,h.y);let P=l[3*S+0]*b,R=l[3*S+1],C=l[3*S+0]*M;c.push(P,R,C)}}for(let y=0;y<n;y++)for(let x=0;x<e.length-1;x++){let b=x+y*e.length,M=b,S=b+e.length,P=b+e.length+1,R=b+1;s.push(M,S,R),s.push(P,R,S)}this.setIndex(s),this.setAttribute("position",new Ne(a,3)),this.setAttribute("uv",new Ne(o,2)),this.setAttribute("normal",new Ne(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.points,e.segments,e.phiStart,e.phiLength)}},rc=class t extends Ti{constructor(e=1,n=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Bt=class t extends at{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=e/o,h=n/l,p=[],g=[],v=[],f=[];for(let m=0;m<u;m++){let y=m*h-a;for(let x=0;x<c;x++){let b=x*d-s;g.push(b,-y,0),v.push(0,0,1),f.push(x/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let x=y+c*m,b=y+c*(m+1),M=y+1+c*(m+1),S=y+1+c*m;p.push(x,b,S),p.push(b,M,S)}this.setIndex(p),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},sc=class t extends at{constructor(e=.5,n=1,i=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],u=[],d=e,h=(n-e)/(r=Math.max(1,r)),p=new j,g=new be;for(let v=0;v<=r;v++){for(let f=0;f<=i;f++){let m=s+f/i*a;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/n+1)/2,g.y=(p.y/n+1)/2,u.push(g.x,g.y)}d+=h}for(let v=0;v<r;v++){let f=v*(i+1);for(let m=0;m<i;m++){let y=m+f,x=y,b=y+i+1,M=y+i+2,S=y+1;o.push(x,b,S),o.push(b,M,S)}}this.setIndex(o),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ac=class t extends at{constructor(e=new Ai([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};let i=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;function c(u){let d=r.length/3,h=u.extractPoints(n),p=h.shape,g=h.holes;Nn.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,m=g.length;f<m;f++){let y=g[f];Nn.isClockWise(y)===!0&&(g[f]=y.reverse())}let v=Nn.triangulateShape(p,g);for(let f=0,m=g.length;f<m;f++){let y=g[f];p=p.concat(y)}for(let f=0,m=p.length;f<m;f++){let y=p[f];r.push(y.x,y.y,0),s.push(0,0,1),a.push(y.x,y.y)}for(let f=0,m=v.length;f<m;f++){let y=v[f],x=y[0]+d,b=y[1]+d,M=y[2]+d;i.push(x,b,M),l+=3}}this.setIndex(i),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(s,3)),this.setAttribute("uv",new Ne(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(n,i){if(i.shapes=[],Array.isArray(n))for(let r=0,s=n.length;r<s;r++){let a=n[r];i.shapes.push(a.uuid)}else i.shapes.push(n.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,n){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=n[e.shapes[r]];i.push(a)}return new t(i,e.curveSegments)}},oc=class t extends at{constructor(e=1,n=32,i=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new j,h=new j,p=[],g=[],v=[],f=[];for(let m=0;m<=i;m++){let y=[],x=m/i,b=0;m===0&&a===0?b=.5/n:m===i&&l===Math.PI&&(b=-.5/n);for(let M=0;M<=n;M++){let S=M/n;d.x=-e*Math.cos(r+S*s)*Math.sin(a+x*o),d.y=e*Math.cos(a+x*o),d.z=e*Math.sin(r+S*s)*Math.sin(a+x*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),v.push(h.x,h.y,h.z),f.push(S+b,1-x),y.push(c++)}u.push(y)}for(let m=0;m<i;m++)for(let y=0;y<n;y++){let x=u[m][y+1],b=u[m][y],M=u[m+1][y],S=u[m+1][y+1];(m!==0||a>0)&&p.push(x,b,S),(m!==i-1||l<Math.PI)&&p.push(b,M,S)}this.setIndex(p),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},lc=class t extends Ti{constructor(e=1,n=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,n),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},cc=class t extends at{constructor(e=1,n=.4,i=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],u=new j,d=new j,h=new j;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){let v=g/r*s,f=p/i*Math.PI*2;d.x=(e+n*Math.cos(f))*Math.cos(v),d.y=(e+n*Math.cos(f))*Math.sin(v),d.z=n*Math.sin(f),o.push(d.x,d.y,d.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),h.subVectors(d,u).normalize(),l.push(h.x,h.y,h.z),c.push(g/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){let v=(r+1)*p+g-1,f=(r+1)*(p-1)+g-1,m=(r+1)*(p-1)+g,y=(r+1)*p+g;a.push(v,f,y),a.push(f,m,y)}this.setIndex(a),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},uc=class t extends at{constructor(e=1,n=.4,i=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:n,tubularSegments:i,radialSegments:r,p:s,q:a},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],u=[],d=new j,h=new j,p=new j,g=new j,v=new j,f=new j,m=new j;for(let x=0;x<=i;++x){let b=x/i*s*Math.PI*2;y(b,s,a,e,p),y(b+.01,s,a,e,g),f.subVectors(g,p),m.addVectors(g,p),v.crossVectors(f,m),m.crossVectors(v,f),v.normalize(),m.normalize();for(let M=0;M<=r;++M){let S=M/r*Math.PI*2,P=-n*Math.cos(S),R=n*Math.sin(S);d.x=p.x+(P*m.x+R*v.x),d.y=p.y+(P*m.y+R*v.y),d.z=p.z+(P*m.z+R*v.z),l.push(d.x,d.y,d.z),h.subVectors(d,p).normalize(),c.push(h.x,h.y,h.z),u.push(x/i),u.push(M/r)}}for(let x=1;x<=i;x++)for(let b=1;b<=r;b++){let M=(r+1)*(x-1)+(b-1),S=(r+1)*x+(b-1),P=(r+1)*x+b,R=(r+1)*(x-1)+b;o.push(M,S,R),o.push(S,P,R)}function y(x,b,M,S,P){let R=Math.cos(x),C=Math.sin(x),D=M/b*x,$=Math.cos(D);P.x=S*(2+$)*.5*R,P.y=S*(2+$)*C*.5,P.z=S*Math.sin(D)*.5}this.setIndex(o),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},hc=class t extends at{constructor(e=new _a(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(n,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new j,l=new j,c=new be,u=new j,d=[],h=[],p=[],g=[];function v(f){u=e.getPointAt(f/n,u);let m=a.normals[f],y=a.binormals[f];for(let x=0;x<=r;x++){let b=x/r*Math.PI*2,M=Math.sin(b),S=-Math.cos(b);l.x=S*m.x+M*y.x,l.y=S*m.y+M*y.y,l.z=S*m.z+M*y.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,d.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<n;f++)v(f);v(s===!1?n:0),(function(){for(let f=0;f<=n;f++)for(let m=0;m<=r;m++)c.x=f/n,c.y=m/r,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=n;f++)for(let m=1;m<=r;m++){let y=(r+1)*(f-1)+(m-1),x=(r+1)*f+(m-1),b=(r+1)*f+m,M=(r+1)*(f-1)+m;g.push(y,x,M),g.push(x,b,M)}})()})(),this.setIndex(g),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new tc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},dc=class extends at{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let n=[],i=new Set,r=new j,s=new j;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let d=l[c],h=d.start;for(let p=h,g=h+d.count;p<g;p+=3)for(let v=0;v<3;v++){let f=o.getX(p+v),m=o.getX(p+(v+1)%3);r.fromBufferAttribute(a,f),s.fromBufferAttribute(a,m),Lv(r,s,i)===!0&&(n.push(r.x,r.y,r.z),n.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,d=3*o+(c+1)%3;r.fromBufferAttribute(a,u),s.fromBufferAttribute(a,d),Lv(r,s,i)===!0&&(n.push(r.x,r.y,r.z),n.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ne(n,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};H4=Object.freeze({__proto__:null,BoxGeometry:Jn,CapsuleGeometry:Xl,CircleGeometry:ql,ConeGeometry:Yl,CylinderGeometry:ei,DodecahedronGeometry:$l,EdgesGeometry:Kl,ExtrudeGeometry:ir,IcosahedronGeometry:ic,LatheGeometry:is,OctahedronGeometry:rc,PlaneGeometry:Bt,PolyhedronGeometry:Ti,RingGeometry:sc,ShapeGeometry:ac,SphereGeometry:oc,TetrahedronGeometry:lc,TorusGeometry:cc,TorusKnotGeometry:uc,TubeGeometry:hc,WireframeGeometry:dc}),pc=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fc=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};rr=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],e<r)break e}a=n.length;break t}if(!(e>=s)){let o=n[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},mc=class extends rr{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ld,endingEnd:Ld}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Id:s=e,o=2*n-i;break;case Dd:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Id:a=e,l=2*i-n;break;case Dd:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=n}let c=.5*(i-n),u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-n)/(r-n),v=g*g,f=v*g,m=-h*f+2*h*v-h*g,y=(1+h)*f+(-1.5-2*h)*v+(-.5+h)*g+1,x=(-1-p)*f+(1.5+p)*v+.5*g,b=p*f-p*v;for(let M=0;M!==o;++M)s[M]=m*a[u+M]+y*a[c+M]+x*a[l+M]+b*a[d+M];return s}},gc=class extends rr{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-n)/(r-n),d=1-u;for(let h=0;h!==o;++h)s[h]=a[c+h]*d+a[l+h]*u;return s}},vc=class extends rr{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Kt=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ul(n,this.TimeBufferType),this.values=Ul(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Ul(e.times,Array),values:Ul(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case sa:n=this.InterpolantFactoryMethodDiscrete;break;case Ol:n=this.InterpolantFactoryMethodLinear;break;case Fl:n=this.InterpolantFactoryMethodSmooth}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return ke("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return Ol;case this.InterpolantFactoryMethodSmooth:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){$e("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&T3(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Fl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,d=u-i,h=u+i;for(let p=0;p!==i;++p){let g=n[u+p];if(g!==n[d+p]||g!==n[h+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let h=0;h!==i;++h)n[d+h]=n[u+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=new this.constructor(this.name,e,n);return i.createInterpolant=this.createInterpolant,i}};Kt.prototype.ValueTypeName="",Kt.prototype.TimeBufferType=Float32Array,Kt.prototype.ValueBufferType=Float32Array,Kt.prototype.DefaultInterpolation=Ol;_i=class extends Kt{constructor(e,n,i){super(e,n,i)}};_i.prototype.ValueTypeName="bool",_i.prototype.ValueBufferType=Array,_i.prototype.DefaultInterpolation=sa,_i.prototype.InterpolantFactoryMethodLinear=void 0,_i.prototype.InterpolantFactoryMethodSmooth=void 0;yc=class extends Kt{constructor(e,n,i,r){super(e,n,i,r)}};yc.prototype.ValueTypeName="color";xc=class extends Kt{constructor(e,n,i,r){super(e,n,i,r)}};xc.prototype.ValueTypeName="number";_c=class extends rr{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),c=e*o;for(let u=c+o;c!==u;c+=4)Jt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Ta=class extends Kt{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new _c(this.times,this.values,this.getValueSize(),e)}};Ta.prototype.ValueTypeName="quaternion",Ta.prototype.InterpolantFactoryMethodSmooth=void 0;bi=class extends Kt{constructor(e,n,i){super(e,n,i)}};bi.prototype.ValueTypeName="string",bi.prototype.ValueBufferType=Array,bi.prototype.DefaultInterpolation=sa,bi.prototype.InterpolantFactoryMethodLinear=void 0,bi.prototype.InterpolantFactoryMethodSmooth=void 0;bc=class extends Kt{constructor(e,n,i,r){super(e,n,i,r)}};bc.prototype.ValueTypeName="vector";Mc=class{constructor(e,n,i){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){l++,a===!1&&r.onStart!==void 0&&r.onStart(u,o,l),a=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return s?s(u):u},this.setURLModifier=function(u){return s=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ly=new Mc,Sc=class{constructor(e){this.manager=e!==void 0?e:Ly,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Sc.DEFAULT_MATERIAL_NAME="__DEFAULT";W4=new Ue,j4=new j,X4=new j,q4=new Ue,Y4=new j,$4=new j,wc=class extends wi{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},K4=new Ue,Z4=new Ue,J4=new Ue,Tc=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Q4=new j,e5=new Jt,t5=new j,n5=new j,i5=new j,r5=new j,s5=new Jt,a5=new j,o5=new j,Dp="\\[\\]\\.:\\/",E3=new RegExp("["+Dp+"]","g"),Pd="[^"+Dp+"]",A3="[^"+Dp.replace("\\.","")+"]",C3=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Pd)+/(WCOD+)?/.source.replace("WCOD",A3)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pd)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pd)+"$"),R3=["material","materials","bones","map"],ct=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(E3,"")}static parseTrackName(e){let n=C3.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);R3.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void ke("PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material)return void $e("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void $e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void $e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void $e("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void $e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void $e("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void $e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0)return void $e("PropertyBinding: Trying to update property for track: "+n.nodeName+"."+r+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void $e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void $e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=class{constructor(t,e,n){let i=n||ct.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray],ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];l5=new Float32Array(1),c5=new Ue,u5=new be,h5=new j,d5=new j,p5=new j,f5=new j,m5=new j,g5=new j,v5=new j,y5=new j,x5=new j,_5=new Ue,b5=new Ue,M5=new j,S5=new Qe,w5=new Qe,T5=new j,E5=new j,A5=new j,C5=new j,R5=new wi,P5=new ln,L5=new j;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}})),typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181")});function ex(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function L3(t){let e=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),e.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let i=e.get(n);i&&(t.deleteBuffer(i.buffer),e.delete(n))},update:function(n,i){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let s=e.get(n);return void((!s||s.version<n.version)&&e.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}let r=e.get(n);if(r===void 0)e.set(n,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,u=t.createBuffer(),d;if(t.bindBuffer(a,u),t.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)d=t.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)d=t.HALF_FLOAT;else if(o instanceof Uint16Array)d=s.isFloat16BufferAttribute?t.HALF_FLOAT:t.UNSIGNED_SHORT;else if(o instanceof Int16Array)d=t.SHORT;else if(o instanceof Uint32Array)d=t.UNSIGNED_INT;else if(o instanceof Int32Array)d=t.INT;else if(o instanceof Int8Array)d=t.BYTE;else if(o instanceof Uint8Array)d=t.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);d=t.UNSIGNED_BYTE}return{buffer:u,type:d,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(n,i));else if(r.version<n.version){if(r.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(t.bindBuffer(o,s),c.length===0)t.bufferSubData(o,0,l);else{c.sort((d,h)=>d.start-h.start);let u=0;for(let d=1;d<c.length;d++){let h=c[u],p=c[d];p.start<=h.start+h.count+1?h.count=Math.max(h.count,p.start+p.count-h.start):(++u,c[u]=p)}c.length=u+1;for(let d=0,h=c.length;d<h;d++){let p=c[d];t.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,n,i),r.version=n.version}}}}function D3(t,e,n,i,r,s,a){let o=new Qe(0),l,c,u=s===!0?0:1,d=null,h=0,p=null;function g(f){let m=f.isScene===!0?f.background:null;return m&&m.isTexture&&(m=(f.backgroundBlurriness>0?n:e).get(m)),m}function v(f,m){f.getRGB(jc,Lp(t)),i.buffers.color.setClear(jc.r,jc.g,jc.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(f,m=1){o.set(f),u=m,v(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(f){u=f,v(o,u)},render:function(f){let m=!1,y=g(f);y===null?v(o,u):y&&y.isColor&&(v(y,1),m=!0);let x=t.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||m)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))},addToRenderList:function(f,m){let y=g(m);y&&(y.isCubeTexture||y.mapping===Ca)?(c===void 0&&(c=new mt(new Jn(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:hr(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),dr.copy(m.backgroundRotation),dr.x*=-1,dr.y*=-1,dr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I3.makeRotationFromEuler(dr)),c.material.toneMapped=nt.getTransfer(y.colorSpace)!==rt,d===y&&h===y.version&&p===t.toneMapping||(c.material.needsUpdate=!0,d=y,h=y.version,p=t.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new mt(new Bt(2,2),new Et({name:"BackgroundMaterial",uniforms:hr(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=nt.getTransfer(y.colorSpace)!==rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),d===y&&h===y.version&&p===t.toneMapping||(l.material.needsUpdate=!0,d=y,h=y.version,p=t.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function N3(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=c(null),s=r,a=!1;function o(m){return t.bindVertexArray(m)}function l(m){return t.deleteVertexArray(m)}function c(m){let y=[],x=[],b=[];for(let M=0;M<n;M++)y[M]=0,x[M]=0,b[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:x,attributeDivisors:b,object:m,attributes:{},index:null}}function u(){let m=s.newAttributes;for(let y=0,x=m.length;y<x;y++)m[y]=0}function d(m){h(m,0)}function h(m,y){let x=s.newAttributes,b=s.enabledAttributes,M=s.attributeDivisors;x[m]=1,b[m]===0&&(t.enableVertexAttribArray(m),b[m]=1),M[m]!==y&&(t.vertexAttribDivisor(m,y),M[m]=y)}function p(){let m=s.newAttributes,y=s.enabledAttributes;for(let x=0,b=y.length;x<b;x++)y[x]!==m[x]&&(t.disableVertexAttribArray(x),y[x]=0)}function g(m,y,x,b,M,S,P){P===!0?t.vertexAttribIPointer(m,y,x,M,S):t.vertexAttribPointer(m,y,x,b,M,S)}function v(){f(),a=!0,s!==r&&(s=r,o(s.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,y,x,b,M){let S=!1,P=(function(R,C,D){let $=D.wireframe===!0,V=i[R.id];V===void 0&&(V={},i[R.id]=V);let re=V[C.id];re===void 0&&(re={},V[C.id]=re);let z=re[$];return z===void 0&&(z=c(t.createVertexArray()),re[$]=z),z})(b,x,y);s!==P&&(s=P,o(s.object)),S=(function(R,C,D,$){let V=s.attributes,re=C.attributes,z=0,Y=D.getAttributes();for(let te in Y)if(Y[te].location>=0){let he=V[te],B=re[te];if(B===void 0&&(te==="instanceMatrix"&&R.instanceMatrix&&(B=R.instanceMatrix),te==="instanceColor"&&R.instanceColor&&(B=R.instanceColor)),he===void 0||he.attribute!==B||B&&he.data!==B.data)return!0;z++}return s.attributesNum!==z||s.index!==$})(m,b,x,M),S&&(function(R,C,D,$){let V={},re=C.attributes,z=0,Y=D.getAttributes();for(let te in Y)if(Y[te].location>=0){let he=re[te];he===void 0&&(te==="instanceMatrix"&&R.instanceMatrix&&(he=R.instanceMatrix),te==="instanceColor"&&R.instanceColor&&(he=R.instanceColor));let B={};B.attribute=he,he&&he.data&&(B.data=he.data),V[te]=B,z++}s.attributes=V,s.attributesNum=z,s.index=$})(m,b,x,M),M!==null&&e.update(M,t.ELEMENT_ARRAY_BUFFER),(S||a)&&(a=!1,(function(R,C,D,$){u();let V=$.attributes,re=D.getAttributes(),z=C.defaultAttributeValues;for(let Y in re){let te=re[Y];if(te.location>=0){let he=V[Y];if(he===void 0&&(Y==="instanceMatrix"&&R.instanceMatrix&&(he=R.instanceMatrix),Y==="instanceColor"&&R.instanceColor&&(he=R.instanceColor)),he!==void 0){let B=he.normalized,ne=he.itemSize,ce=e.get(he);if(ce===void 0)continue;let ae=ce.buffer,se=ce.type,K=ce.bytesPerElement,H=se===t.INT||se===t.UNSIGNED_INT||he.gpuType===Fc;if(he.isInterleavedBufferAttribute){let ee=he.data,pe=ee.stride,Q=he.offset;if(ee.isInstancedInterleavedBuffer){for(let w=0;w<te.locationSize;w++)h(te.location+w,ee.meshPerAttribute);R.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let w=0;w<te.locationSize;w++)d(te.location+w);t.bindBuffer(t.ARRAY_BUFFER,ae);for(let w=0;w<te.locationSize;w++)g(te.location+w,ne/te.locationSize,se,B,pe*K,(Q+ne/te.locationSize*w)*K,H)}else{if(he.isInstancedBufferAttribute){for(let ee=0;ee<te.locationSize;ee++)h(te.location+ee,he.meshPerAttribute);R.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ee=0;ee<te.locationSize;ee++)d(te.location+ee);t.bindBuffer(t.ARRAY_BUFFER,ae);for(let ee=0;ee<te.locationSize;ee++)g(te.location+ee,ne/te.locationSize,se,B,ne*K,ne/te.locationSize*ee*K,H)}}else if(z!==void 0){let B=z[Y];if(B!==void 0)switch(B.length){case 2:t.vertexAttrib2fv(te.location,B);break;case 3:t.vertexAttrib3fv(te.location,B);break;case 4:t.vertexAttrib4fv(te.location,B);break;default:t.vertexAttrib1fv(te.location,B)}}}}p()})(m,y,x,b),M!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:v,resetDefaultState:f,dispose:function(){v();for(let m in i){let y=i[m];for(let x in y){let b=y[x];for(let M in b)l(b[M].object),delete b[M];delete y[x]}delete i[m]}},releaseStatesOfGeometry:function(m){if(i[m.id]===void 0)return;let y=i[m.id];for(let x in y){let b=y[x];for(let M in b)l(b[M].object),delete b[M];delete y[x]}delete i[m.id]},releaseStatesOfProgram:function(m){for(let y in i){let x=i[y];if(x[m.id]===void 0)continue;let b=x[m.id];for(let M in b)l(b[M].object),delete b[M];delete x[m.id]}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function U3(t,e,n){let i;function r(s,a,o){o!==0&&(t.drawArraysInstanced(i,s,a,o),n.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){t.drawArrays(i,s,a),n.update(a,i,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];n.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let u=0;u<s.length;u++)r(s[u],a[u],l[u]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let u=0;for(let d=0;d<o;d++)u+=a[d]*l[d];n.update(u,i,1)}}}function F3(t,e,n,i){let r;function s(h){if(h==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=n.precision!==void 0?n.precision:"highp",o=s(a);o!==a&&(ke("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=n.logarithmicDepthBuffer===!0,c=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),d=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(h){return h===wn||i.convert(h)===t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let p=h===lr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==ii&&i.convert(h)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&h!==Sn&&!p)},precision:a,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:t.getParameter(t.MAX_TEXTURE_SIZE),maxCubemapSize:t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:t.getParameter(t.MAX_VERTEX_ATTRIBS),maxVertexUniforms:t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:t.getParameter(t.MAX_VARYING_VECTORS),maxFragmentUniforms:t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:d>0,maxSamples:t.getParameter(t.MAX_SAMPLES)}}function k3(t){let e=this,n=null,i=0,r=!1,s=!1,a=new Dn,o=new Ge,l={value:null,needsUpdate:!1};function c(u,d,h,p){let g=u!==null?u.length:0,v=null;if(g!==0){if(v=l.value,p!==!0||v===null){let f=h+4*g,m=d.matrixWorldInverse;o.getNormalMatrix(m),(v===null||v.length<f)&&(v=new Float32Array(f));for(let y=0,x=h;y!==g;++y,x+=4)a.copy(u[y]).applyMatrix4(m,o),a.normal.toArray(v,x),v[x+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let h=u.length!==0||d||i!==0||r;return r=d,i=u.length,h},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){n=c(u,d,0)},this.setState=function(u,d,h){let p=u.clippingPlanes,g=u.clipIntersection,v=u.clipShadows,f=t.get(u);if(!r||p===null||p.length===0||s&&!v)s?c(null):(function(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let m=s?0:i,y=4*m,x=f.clippingState||null;l.value=x,x=c(p,d,y,h);for(let b=0;b!==y;++b)x[b]=n[b];f.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=m}}}function O3(t){let e=new WeakMap;function n(r,s){return s===Dc?r.mapping=as:s===Nc&&(r.mapping=ar),r}function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===Dc||s===Nc){if(e.has(r))return n(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new Hl(a.height);return o.fromEquirectangularTexture(t,r),e.set(r,o),r.addEventListener("dispose",i),n(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}function Ny(t,e,n){let i=new on(t,e,n);return i.texture.mapping=Ca,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function cs(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function Uy(){return new Et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Fy(){return new Et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Yc(){return`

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
	`}function z3(t){let e=new WeakMap,n=null;function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===Dc||s===Nc,o=s===as||s===ar;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return n===null&&(n=new qc(t)),l=a?n.fromEquirectangular(r,l):n.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let u=r.image;return a&&u&&u.height>0||o&&u&&(function(d){let h=0,p=6;for(let g=0;g<p;g++)d[g]!==void 0&&h++;return h===p})(u)?(n===null&&(n=new qc(t)),l=a?n.fromEquirectangular(r):n.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function V3(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&Zr("WebGLRenderer: "+i+" extension not supported."),r}}}function G3(t,e,n,i){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let d in c.attributes)e.remove(c.attributes[d]);c.removeEventListener("dispose",a),delete r[c.id];let u=s.get(c);u&&(e.remove(u),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,n.memory.geometries--}function o(l){let c=[],u=l.index,d=l.attributes.position,h=0;if(u!==null){let v=u.array;h=u.version;for(let f=0,m=v.length;f<m;f+=3){let y=v[f+0],x=v[f+1],b=v[f+2];c.push(y,x,x,b,b,y)}}else{if(d===void 0)return;{let v=d.array;h=d.version;for(let f=0,m=v.length/3-1;f<m;f+=3){let y=f+0,x=f+1,b=f+2;c.push(y,x,x,b,b,y)}}}let p=new(Rp(c)?da:ha)(c,1);p.version=h;let g=s.get(l);g&&e.remove(g),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,n.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],t.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let u=l.index;u!==null&&c.version<u.version&&o(l)}else o(l);return s.get(l)}}}function H3(t,e,n){let i,r,s;function a(o,l,c){c!==0&&(t.drawElementsInstanced(i,l,r,o*s,c),n.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){t.drawElements(i,l,r,o*s),n.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let u=0;for(let d=0;d<c;d++)u+=l[d];n.update(u,i,1)},this.renderMultiDrawInstances=function(o,l,c,u){if(c===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let h=0;h<o.length;h++)a(o[h]/s,l[h],u[h]);else{d.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,u,0,c);let h=0;for(let p=0;p<c;p++)h+=l[p]*u[p];n.update(h,i,1)}}}function W3(t){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(n,i,r){switch(e.calls++,i){case t.TRIANGLES:e.triangles+=r*(n/3);break;case t.LINES:e.lines+=r*(n/2);break;case t.LINE_STRIP:e.lines+=r*(n-1);break;case t.LINE_LOOP:e.lines+=r*n;break;case t.POINTS:e.points+=r*n;break;default:$e("WebGLInfo: Unknown draw mode:",i)}}}}function j3(t,e,n){let i=new WeakMap,r=new ot;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(a);if(d===void 0||d.count!==u){let R=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],y=0;h===!0&&(y=1),p===!0&&(y=2),g===!0&&(y=3);let x=a.attributes.position.count*y,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*b*4*u),S=new ca(M,x,b,u);S.type=Sn,S.needsUpdate=!0;let P=4*y;for(let C=0;C<u;C++){let D=v[C],$=f[C],V=m[C],re=x*b*4*C;for(let z=0;z<D.count;z++){let Y=z*P;h===!0&&(r.fromBufferAttribute(D,z),M[re+Y+0]=r.x,M[re+Y+1]=r.y,M[re+Y+2]=r.z,M[re+Y+3]=0),p===!0&&(r.fromBufferAttribute($,z),M[re+Y+4]=r.x,M[re+Y+5]=r.y,M[re+Y+6]=r.z,M[re+Y+7]=0),g===!0&&(r.fromBufferAttribute(V,z),M[re+Y+8]=r.x,M[re+Y+9]=r.y,M[re+Y+10]=r.z,M[re+Y+11]=V.itemSize===4?r.w:1)}}d={count:u,texture:S,size:new be(x,b)},i.set(a,d),a.addEventListener("dispose",R)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(t,"morphTexture",s.morphTexture,n);else{let h=0;for(let g=0;g<l.length;g++)h+=l[g];let p=a.morphTargetsRelative?1:1-h;o.getUniforms().setValue(t,"morphTargetBaseInfluence",p),o.getUniforms().setValue(t,"morphTargetInfluences",l)}o.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),o.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}}}function X3(t,e,n,i){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),n.remove(o.instanceMatrix),o.instanceColor!==null&&n.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(n.update(a.instanceMatrix,t.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,t.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let u=a.skeleton;r.get(u)!==o&&(u.update(),r.set(u,o))}return c},dispose:function(){r=new WeakMap}}}function hs(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=Oy[r];if(s===void 0&&(s=new Float32Array(r),Oy[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function At(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ct(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Kc(t,e){let n=By[e];n===void 0&&(n=new Int32Array(e),By[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function q3(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Y3(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y||(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(At(n,e))return;t.uniform2fv(this.addr,e),Ct(n,e)}}function $3(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)n[0]===e.r&&n[1]===e.g&&n[2]===e.b||(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(At(n,e))return;t.uniform3fv(this.addr,e),Ct(n,e)}}function K3(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(At(n,e))return;t.uniform4fv(this.addr,e),Ct(n,e)}}function Z3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(At(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ct(n,e)}else{if(At(n,i))return;Gy.set(i),t.uniformMatrix2fv(this.addr,!1,Gy),Ct(n,i)}}function J3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(At(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ct(n,e)}else{if(At(n,i))return;Vy.set(i),t.uniformMatrix3fv(this.addr,!1,Vy),Ct(n,i)}}function Q3(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(At(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ct(n,e)}else{if(At(n,i))return;zy.set(i),t.uniformMatrix4fv(this.addr,!1,zy),Ct(n,i)}}function eC(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function tC(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y||(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(At(n,e))return;t.uniform2iv(this.addr,e),Ct(n,e)}}function nC(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(At(n,e))return;t.uniform3iv(this.addr,e),Ct(n,e)}}function iC(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(At(n,e))return;t.uniform4iv(this.addr,e),Ct(n,e)}}function rC(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function sC(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y||(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(At(n,e))return;t.uniform2uiv(this.addr,e),Ct(n,e)}}function aC(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(At(n,e))return;t.uniform3uiv(this.addr,e),Ct(n,e)}}function oC(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(At(n,e))return;t.uniform4uiv(this.addr,e),Ct(n,e)}}function lC(t,e,n){let i=this.cache,r=n.allocateTextureUnit(),s;i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),this.type===t.SAMPLER_2D_SHADOW?(ky.compareFunction=Ap,s=ky):s=tx,n.setTexture2D(e||s,r)}function cC(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||ix,r)}function uC(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||rx,r)}function hC(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||nx,r)}function dC(t,e){t.uniform1fv(this.addr,e)}function pC(t,e){let n=hs(e,this.size,2);t.uniform2fv(this.addr,n)}function fC(t,e){let n=hs(e,this.size,3);t.uniform3fv(this.addr,n)}function mC(t,e){let n=hs(e,this.size,4);t.uniform4fv(this.addr,n)}function gC(t,e){let n=hs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function vC(t,e){let n=hs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function yC(t,e){let n=hs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function xC(t,e){t.uniform1iv(this.addr,e)}function _C(t,e){t.uniform2iv(this.addr,e)}function bC(t,e){t.uniform3iv(this.addr,e)}function MC(t,e){t.uniform4iv(this.addr,e)}function SC(t,e){t.uniform1uiv(this.addr,e)}function wC(t,e){t.uniform2uiv(this.addr,e)}function TC(t,e){t.uniform3uiv(this.addr,e)}function EC(t,e){t.uniform4uiv(this.addr,e)}function AC(t,e,n){let i=this.cache,r=e.length,s=Kc(n,r);At(i,s)||(t.uniform1iv(this.addr,s),Ct(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||tx,s[a])}function CC(t,e,n){let i=this.cache,r=e.length,s=Kc(n,r);At(i,s)||(t.uniform1iv(this.addr,s),Ct(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||ix,s[a])}function RC(t,e,n){let i=this.cache,r=e.length,s=Kc(n,r);At(i,s)||(t.uniform1iv(this.addr,s),Ct(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||rx,s[a])}function PC(t,e,n){let i=this.cache,r=e.length,s=Kc(n,r);At(i,s)||(t.uniform1iv(this.addr,s),Ct(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||nx,s[a])}function Hy(t,e){t.seq.push(e),t.map[e.id]=e}function LC(t,e,n){let i=t.name,r=i.length;for(zp.lastIndex=0;;){let s=zp.exec(i),a=zp.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){Hy(n,c===void 0?new Vp(o,t,e):new Gp(o,t,e));break}{let u=n.map[o];u===void 0&&(u=new Hp(o),Hy(n,u)),n=u}}}function Wy(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}function Xy(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),u=[],d=Math.max(l-6,0),h=Math.min(l+6,c.length);for(let p=d;p<h;p++){let g=p+1;u.push(`${g===l?">":" "} ${g}: ${c[p]}`)}return u.join(`
`)})(t.getShaderSource(e),a)}return r}function DC(t,e){let n=(function(i){nt._getMatrix(jy,nt.workingColorSpace,i);let r=`mat3( ${jy.elements.map(s=>s.toFixed(4))} )`;switch(nt.getTransfer(i)){case aa:return[r,"LinearTransferOETF"];case rt:return[r,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function NC(t,e){let n;switch(e){case ry:n="Linear";break;case sy:n="Reinhard";break;case ay:n="Cineon";break;case oy:n="ACESFilmic";break;case cy:n="AgX";break;case uy:n="Neutral";break;case ly:n="Custom";break;default:ke("WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function UC(){return nt.getLuminanceCoefficients(Xc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Xc.x.toFixed(4)}, ${Xc.y.toFixed(4)}, ${Xc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Na(t){return t!==""}function qy(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yy(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Wp(t){return t.replace(FC,OC)}function OC(t,e){let n=je[e];if(n===void 0){let i=kC.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");n=je[i],ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Wp(n)}function $y(t){return t.replace(BC,zC)}function zC(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ky(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function VC(t,e,n,i){let r=t.getContext(),s=n.defines,a=n.vertexShader,o=n.fragmentShader,l=(function($){let V="SHADOWMAP_TYPE_BASIC";return $.shadowMapType===Gd?V="SHADOWMAP_TYPE_PCF":$.shadowMapType===Nv?V="SHADOWMAP_TYPE_PCF_SOFT":$.shadowMapType===Fn&&(V="SHADOWMAP_TYPE_VSM"),V})(n),c=(function($){let V="ENVMAP_TYPE_CUBE";if($.envMap)switch($.envMapMode){case as:case ar:V="ENVMAP_TYPE_CUBE";break;case Ca:V="ENVMAP_TYPE_CUBE_UV"}return V})(n),u=(function($){let V="ENVMAP_MODE_REFLECTION";return $.envMap&&$.envMapMode===ar&&(V="ENVMAP_MODE_REFRACTION"),V})(n),d=(function($){let V="ENVMAP_BLENDING_NONE";if($.envMap)switch($.combine){case ty:V="ENVMAP_BLENDING_MULTIPLY";break;case ny:V="ENVMAP_BLENDING_MIX";break;case iy:V="ENVMAP_BLENDING_ADD"}return V})(n),h=(function($){let V=$.envMapCubeUVHeight;if(V===null)return null;let re=Math.log2(V)-2,z=1/V;return{texelWidth:1/(3*Math.max(Math.pow(2,re),112)),texelHeight:z,maxMip:re}})(n),p=(function($){return[$.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",$.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)})(n),g=(function($){let V=[];for(let re in $){let z=$[re];z!==!1&&V.push("#define "+re+" "+z)}return V.join(`
`)})(s),v=r.createProgram(),f,m,y=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Na).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Na).join(`
`),m.length>0&&(m+=`
`)):(f=[Ky(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),m=[Ky(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ni?"#define TONE_MAPPING":"",n.toneMapping!==ni?je.tonemapping_pars_fragment:"",n.toneMapping!==ni?NC("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,DC("linearToOutputTexel",n.outputColorSpace),UC(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Na).join(`
`)),a=Wp(a),a=qy(a,n),a=Yy(a,n),o=Wp(o),o=qy(o,n),o=Yy(o,n),a=$y(a),o=$y(o),n.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",n.glslVersion===Cp?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Cp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=y+f+a,b=y+m+o,M=Wy(r,r.VERTEX_SHADER,x),S=Wy(r,r.FRAGMENT_SHADER,b);function P($){if(t.debug.checkShaderErrors){let V=r.getProgramInfoLog(v)||"",re=r.getShaderInfoLog(M)||"",z=r.getShaderInfoLog(S)||"",Y=V.trim(),te=re.trim(),he=z.trim(),B=!0,ne=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(B=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,v,M,S);else{let ce=Xy(r,M,"vertex"),ae=Xy(r,S,"fragment");$e("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+$.name+`
Material Type: `+$.type+`

Program Info Log: `+Y+`
`+ce+`
`+ae)}else Y!==""?ke("WebGLProgram: Program Info Log:",Y):te!==""&&he!==""||(ne=!1);ne&&($.diagnostics={runnable:B,programLog:Y,vertexShader:{log:te,prefix:f},fragmentShader:{log:he,prefix:m}})}r.deleteShader(M),r.deleteShader(S),R=new us(r,v),C=(function(V,re){let z={},Y=V.getProgramParameter(re,V.ACTIVE_ATTRIBUTES);for(let te=0;te<Y;te++){let he=V.getActiveAttrib(re,te),B=he.name,ne=1;he.type===V.FLOAT_MAT2&&(ne=2),he.type===V.FLOAT_MAT3&&(ne=3),he.type===V.FLOAT_MAT4&&(ne=4),z[B]={type:he.type,location:V.getAttribLocation(re,B),locationSize:ne}}return z})(r,v)}let R,C;r.attachShader(v,M),r.attachShader(v,S),n.index0AttributeName!==void 0?r.bindAttribLocation(v,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v),this.getUniforms=function(){return R===void 0&&P(this),R},this.getAttributes=function(){return C===void 0&&P(this),C};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(v,37297)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=IC++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=S,this}function HC(t,e,n,i,r,s,a){let o=new ua,l=new jp,c=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,m,y,x,b){let M=x.fog,S=b.geometry,P=f.isMeshStandardMaterial?x.environment:null,R=(f.isMeshStandardMaterial?n:e).get(f.envMap||P),C=R&&R.mapping===Ca?R.image.height:null,D=g[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&ke("WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let $=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,V=$!==void 0?$.length:0,re,z,Y,te,he=0;if(S.morphAttributes.position!==void 0&&(he=1),S.morphAttributes.normal!==void 0&&(he=2),S.morphAttributes.color!==void 0&&(he=3),D){let U=On[D];re=U.vertexShader,z=U.fragmentShader}else re=f.vertexShader,z=f.fragmentShader,l.update(f),Y=l.getVertexShaderID(f),te=l.getFragmentShaderID(f);let B=t.getRenderTarget(),ne=t.state.buffers.depth.getReversed(),ce=b.isInstancedMesh===!0,ae=b.isBatchedMesh===!0,se=!!f.map,K=!!f.matcap,H=!!R,ee=!!f.aoMap,pe=!!f.lightMap,Q=!!f.bumpMap,w=!!f.normalMap,T=!!f.displacementMap,G=!!f.emissiveMap,F=!!f.metalnessMap,_=!!f.roughnessMap,A=f.anisotropy>0,k=f.clearcoat>0,L=f.dispersion>0,E=f.iridescence>0,N=f.sheen>0,q=f.transmission>0,I=A&&!!f.anisotropyMap,X=k&&!!f.clearcoatMap,Z=k&&!!f.clearcoatNormalMap,le=k&&!!f.clearcoatRoughnessMap,fe=E&&!!f.iridescenceMap,Me=E&&!!f.iridescenceThicknessMap,Ee=N&&!!f.sheenColorMap,_e=N&&!!f.sheenRoughnessMap,Ce=!!f.specularMap,ve=!!f.specularColorMap,ye=!!f.specularIntensityMap,W=q&&!!f.transmissionMap,ie=q&&!!f.thicknessMap,J=!!f.gradientMap,ge=!!f.alphaMap,Se=f.alphaTest>0,Pe=!!f.alphaHash,Re=!!f.extensions,Fe=ni;f.toneMapped&&(B!==null&&B.isXRRenderTarget!==!0||(Fe=t.toneMapping));let He={shaderID:D,shaderType:f.type,shaderName:f.name,vertexShader:re,fragmentShader:z,defines:f.defines,customVertexShaderID:Y,customFragmentShaderID:te,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:ae,batchingColor:ae&&b._colorsTexture!==null,instancing:ce,instancingColor:ce&&b.instanceColor!==null,instancingMorph:ce&&b.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:B===null?t.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:$i,alphaToCoverage:!!f.alphaToCoverage,map:se,matcap:K,envMap:H,envMapMode:H&&R.mapping,envMapCubeUVHeight:C,aoMap:ee,lightMap:pe,bumpMap:Q,normalMap:w,displacementMap:h&&T,emissiveMap:G,normalMapObjectSpace:w&&f.normalMapType===gy,normalMapTangentSpace:w&&f.normalMapType===my,metalnessMap:F,roughnessMap:_,anisotropy:A,anisotropyMap:I,clearcoat:k,clearcoatMap:X,clearcoatNormalMap:Z,clearcoatRoughnessMap:le,dispersion:L,iridescence:E,iridescenceMap:fe,iridescenceThicknessMap:Me,sheen:N,sheenColorMap:Ee,sheenRoughnessMap:_e,specularMap:Ce,specularColorMap:ve,specularIntensityMap:ye,transmission:q,transmissionMap:W,thicknessMap:ie,gradientMap:J,opaque:f.transparent===!1&&f.blending===Ea&&f.alphaToCoverage===!1,alphaMap:ge,alphaTest:Se,alphaHash:Pe,combine:f.combine,mapUv:se&&v(f.map.channel),aoMapUv:ee&&v(f.aoMap.channel),lightMapUv:pe&&v(f.lightMap.channel),bumpMapUv:Q&&v(f.bumpMap.channel),normalMapUv:w&&v(f.normalMap.channel),displacementMapUv:T&&v(f.displacementMap.channel),emissiveMapUv:G&&v(f.emissiveMap.channel),metalnessMapUv:F&&v(f.metalnessMap.channel),roughnessMapUv:_&&v(f.roughnessMap.channel),anisotropyMapUv:I&&v(f.anisotropyMap.channel),clearcoatMapUv:X&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:Z&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&v(f.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:_e&&v(f.sheenRoughnessMap.channel),specularMapUv:Ce&&v(f.specularMap.channel),specularColorMapUv:ve&&v(f.specularColorMap.channel),specularIntensityMapUv:ye&&v(f.specularIntensityMap.channel),transmissionMapUv:W&&v(f.transmissionMap.channel),thicknessMapUv:ie&&v(f.thicknessMap.channel),alphaMapUv:ge&&v(f.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(w||A),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!S.attributes.uv&&(se||ge),fog:!!M,useFog:f.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:b.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:he,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:t.shadowMap.enabled&&y.length>0,shadowMapType:t.shadowMap.type,toneMapping:Fe,decodeVideoTexture:se&&f.map.isVideoTexture===!0&&nt.getTransfer(f.map.colorSpace)===rt,decodeVideoTextureEmissive:G&&f.emissiveMap.isVideoTexture===!0&&nt.getTransfer(f.emissiveMap.colorSpace)===rt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===kn,flipSided:f.side===en,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Re&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&f.extensions.multiDraw===!0||ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He},getProgramCacheKey:function(f){let m=[];if(f.shaderID?m.push(f.shaderID):(m.push(f.customVertexShaderID),m.push(f.customFragmentShaderID)),f.defines!==void 0)for(let y in f.defines)m.push(y),m.push(f.defines[y]);return f.isRawShaderMaterial===!1&&((function(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)})(m,f),(function(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)})(m,f),m.push(t.outputColorSpace)),m.push(f.customProgramCacheKey),m.join()},getUniforms:function(f){let m=g[f.type],y;if(m){let x=On[m];y=Ay.clone(x.uniforms)}else y=f.uniforms;return y},acquireProgram:function(f,m){let y;for(let x=0,b=u.length;x<b;x++){let M=u[x];if(M.cacheKey===m){y=M,++y.usedTimes;break}}return y===void 0&&(y=new VC(t,m,f,s),u.push(y)),y},releaseProgram:function(f){if(--f.usedTimes===0){let m=u.indexOf(f);u[m]=u[u.length-1],u.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:u,dispose:function(){l.dispose()}}}function WC(){let t=new WeakMap;return{has:function(e){return t.has(e)},get:function(e){let n=t.get(e);return n===void 0&&(n={},t.set(e,n)),n},remove:function(e){t.delete(e)},update:function(e,n,i){t.get(e)[n]=i},dispose:function(){t=new WeakMap}}}function jC(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Zy(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Jy(){let t=[],e=0,n=[],i=[],r=[];function s(a,o,l,c,u,d){let h=t[e];return h===void 0?(h={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:u,group:d},t[e]=h):(h.id=a.id,h.object=a,h.geometry=o,h.material=l,h.groupOrder=c,h.renderOrder=a.renderOrder,h.z=u,h.group=d),e++,h}return{opaque:n,transmissive:i,transparent:r,init:function(){e=0,n.length=0,i.length=0,r.length=0},push:function(a,o,l,c,u,d){let h=s(a,o,l,c,u,d);l.transmission>0?i.push(h):l.transparent===!0?r.push(h):n.push(h)},unshift:function(a,o,l,c,u,d){let h=s(a,o,l,c,u,d);l.transmission>0?i.unshift(h):l.transparent===!0?r.unshift(h):n.unshift(h)},finish:function(){for(let a=e,o=t.length;a<o;a++){let l=t[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){n.length>1&&n.sort(a||jC),i.length>1&&i.sort(o||Zy),r.length>1&&r.sort(o||Zy)}}}function XC(){let t=new WeakMap;return{get:function(e,n){let i=t.get(e),r;return i===void 0?(r=new Jy,t.set(e,[r])):n>=i.length?(r=new Jy,i.push(r)):r=i[n],r},dispose:function(){t=new WeakMap}}}function qC(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new j,color:new Qe};break;case"SpotLight":n={position:new j,direction:new j,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new j,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new j,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":n={color:new Qe,position:new j,halfWidth:new j,halfHeight:new j}}return t[e.id]=n,n}}}function $C(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function KC(t){let e=new qC,n=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new j);let r=new j,s=new Ue,a=new Ue;return{setup:function(o){let l=0,c=0,u=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let d=0,h=0,p=0,g=0,v=0,f=0,m=0,y=0,x=0,b=0,M=0;o.sort($C);for(let P=0,R=o.length;P<R;P++){let C=o[P],D=C.color,$=C.intensity,V=C.distance,re=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)l+=D.r*$,c+=D.g*$,u+=D.b*$;else if(C.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(C.sh.coefficients[z],$);M++}else if(C.isDirectionalLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Y=C.shadow,te=n.get(C);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,i.directionalShadow[d]=te,i.directionalShadowMap[d]=re,i.directionalShadowMatrix[d]=C.shadow.matrix,f++}i.directional[d]=z,d++}else if(C.isSpotLight){let z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(D).multiplyScalar($),z.distance=V,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,i.spot[p]=z;let Y=C.shadow;if(C.map&&(i.spotLightMap[x]=C.map,x++,Y.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[p]=Y.matrix,C.castShadow){let te=n.get(C);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,i.spotShadow[p]=te,i.spotShadowMap[p]=re,y++}p++}else if(C.isRectAreaLight){let z=e.get(C);z.color.copy(D).multiplyScalar($),z.halfWidth.set(.5*C.width,0,0),z.halfHeight.set(0,.5*C.height,0),i.rectArea[g]=z,g++}else if(C.isPointLight){let z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let Y=C.shadow,te=n.get(C);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,te.shadowCameraNear=Y.camera.near,te.shadowCameraFar=Y.camera.far,i.pointShadow[h]=te,i.pointShadowMap[h]=re,i.pointShadowMatrix[h]=C.shadow.matrix,m++}i.point[h]=z,h++}else if(C.isHemisphereLight){let z=e.get(C);z.skyColor.copy(C.color).multiplyScalar($),z.groundColor.copy(C.groundColor).multiplyScalar($),i.hemi[v]=z,v++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=u;let S=i.hash;S.directionalLength===d&&S.pointLength===h&&S.spotLength===p&&S.rectAreaLength===g&&S.hemiLength===v&&S.numDirectionalShadows===f&&S.numPointShadows===m&&S.numSpotShadows===y&&S.numSpotMaps===x&&S.numLightProbes===M||(i.directional.length=d,i.spot.length=p,i.rectArea.length=g,i.point.length=h,i.hemi.length=v,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=m,i.pointShadowMap.length=m,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=m,i.spotLightMatrix.length=y+x-b,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=M,S.directionalLength=d,S.pointLength=h,S.spotLength=p,S.rectAreaLength=g,S.hemiLength=v,S.numDirectionalShadows=f,S.numPointShadows=m,S.numSpotShadows=y,S.numSpotMaps=x,S.numLightProbes=M,i.version=YC++)},setupView:function(o,l){let c=0,u=0,d=0,h=0,p=0,g=l.matrixWorldInverse;for(let v=0,f=o.length;v<f;v++){let m=o[v];if(m.isDirectionalLight){let y=i.directional[c];y.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),c++}else if(m.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),d++}else if(m.isRectAreaLight){let y=i.rectArea[h];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(g),a.identity(),s.copy(m.matrixWorld),s.premultiply(g),a.extractRotation(s),y.halfWidth.set(.5*m.width,0,0),y.halfHeight.set(0,.5*m.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),h++}else if(m.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(m.matrixWorld),y.position.applyMatrix4(g),u++}else if(m.isHemisphereLight){let y=i.hemi[p];y.direction.setFromMatrixPosition(m.matrixWorld),y.direction.transformDirection(g),p++}}},state:i}}function Qy(t){let e=new KC(t),n=[],i=[],r={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,n.length=0,i.length=0},state:r,setupLights:function(){e.setup(n)},setupLightsView:function(s){e.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function ZC(t){let e=new WeakMap;return{get:function(n,i=0){let r=e.get(n),s;return r===void 0?(s=new Qy(t),e.set(n,[s])):i>=r.length?(s=new Qy(t),r.push(s)):s=r[i],s},dispose:function(){e=new WeakMap}}}function JC(t,e,n){let i=new Qi,r=new be,s=new be,a=new ot,o=new pc({depthPacking:fy}),l=new fc,c={},u=n.maxTextureSize,d={[rs]:en,[en]:rs,[kn]:kn},h=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new mt(g,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gd;let m=this.type;function y(S,P){let R=e.update(v);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new on(r.x,r.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,t.setRenderTarget(S.mapPass),t.clear(),t.renderBufferDirect(P,null,R,h,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,t.setRenderTarget(S.map),t.clear(),t.renderBufferDirect(P,null,R,p,v,null)}function x(S,P,R,C){let D=null,$=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if($!==void 0)D=$;else if(D=R.isPointLight===!0?l:o,t.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let V=D.uuid,re=P.uuid,z=c[V];z===void 0&&(z={},c[V]=z);let Y=z[re];Y===void 0&&(Y=D.clone(),z[re]=Y,P.addEventListener("dispose",M)),D=Y}return D.visible=P.visible,D.wireframe=P.wireframe,D.side=C===Fn?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:d[P.side],D.alphaMap=P.alphaMap,D.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,D.map=P.map,D.clipShadows=P.clipShadows,D.clippingPlanes=P.clippingPlanes,D.clipIntersection=P.clipIntersection,D.displacementMap=P.displacementMap,D.displacementScale=P.displacementScale,D.displacementBias=P.displacementBias,D.wireframeLinewidth=P.wireframeLinewidth,D.linewidth=P.linewidth,R.isPointLight===!0&&D.isMeshDistanceMaterial===!0&&(t.properties.get(D).light=R),D}function b(S,P,R,C,D){if(S.visible===!1)return;if(S.layers.test(P.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Fn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let V=e.update(S),re=S.material;if(Array.isArray(re)){let z=V.groups;for(let Y=0,te=z.length;Y<te;Y++){let he=z[Y],B=re[he.materialIndex];if(B&&B.visible){let ne=x(S,B,C,D);S.onBeforeShadow(t,S,P,R,V,ne,he),t.renderBufferDirect(R,null,V,ne,S,he),S.onAfterShadow(t,S,P,R,V,ne,he)}}}else if(re.visible){let z=x(S,re,C,D);S.onBeforeShadow(t,S,P,R,V,z,null),t.renderBufferDirect(R,null,V,z,S,null),S.onAfterShadow(t,S,P,R,V,z,null)}}let $=S.children;for(let V=0,re=$.length;V<re;V++)b($[V],P,R,C,D)}function M(S){S.target.removeEventListener("dispose",M);for(let P in c){let R=c[P],C=S.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}this.render=function(S,P,R){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||S.length===0)return;let C=t.getRenderTarget(),D=t.getActiveCubeFace(),$=t.getActiveMipmapLevel(),V=t.state;V.setBlending(ti),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let re=m!==Fn&&this.type===Fn,z=m===Fn&&this.type!==Fn;for(let Y=0,te=S.length;Y<te;Y++){let he=S[Y],B=he.shadow;if(B===void 0){ke("WebGLShadowMap:",he,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let ne=B.getFrameExtents();if(r.multiply(ne),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ne.x),r.x=s.x*ne.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ne.y),r.y=s.y*ne.y,B.mapSize.y=s.y)),B.map===null||re===!0||z===!0){let ae=this.type!==Fn?{minFilter:Un,magFilter:Un}:{};B.map!==null&&B.map.dispose(),B.map=new on(r.x,r.y,ae),B.map.texture.name=he.name+".shadowMap",B.camera.updateProjectionMatrix()}t.setRenderTarget(B.map),t.clear();let ce=B.getViewportCount();for(let ae=0;ae<ce;ae++){let se=B.getViewport(ae);a.set(s.x*se.x,s.y*se.y,s.x*se.z,s.y*se.w),V.viewport(a),B.updateMatrices(he,ae),i=B.getFrustum(),b(P,R,B.camera,he,this.type)}B.isPointLightShadow!==!0&&this.type===Fn&&y(B,R),B.needsUpdate=!1}m=this.type,f.needsUpdate=!1,t.setRenderTarget(C,D,$)}}function eR(t,e){let n=new function(){let _=!1,A=new ot,k=null,L=new ot(0,0,0,0);return{setMask:function(E){k===E||_||(t.colorMask(E,E,E,E),k=E)},setLocked:function(E){_=E},setClear:function(E,N,q,I,X){X===!0&&(E*=I,N*=I,q*=I),A.set(E,N,q,I),L.equals(A)===!1&&(t.clearColor(E,N,q,I),L.copy(A))},reset:function(){_=!1,k=null,L.set(-1,0,0,0)}}},i=new function(){let _=!1,A=!1,k=null,L=null,E=null;return{setReversed:function(N){if(A!==N){let q=e.get("EXT_clip_control");N?q.clipControlEXT(q.LOWER_LEFT_EXT,q.ZERO_TO_ONE_EXT):q.clipControlEXT(q.LOWER_LEFT_EXT,q.NEGATIVE_ONE_TO_ONE_EXT),A=N;let I=E;E=null,this.setClear(I)}},getReversed:function(){return A},setTest:function(N){N?H(t.DEPTH_TEST):ee(t.DEPTH_TEST)},setMask:function(N){k===N||_||(t.depthMask(N),k=N)},setFunc:function(N){if(A&&(N=QC[N]),L!==N){switch(N){case Ec:t.depthFunc(t.NEVER);break;case Ac:t.depthFunc(t.ALWAYS);break;case Cc:t.depthFunc(t.LESS);break;case Aa:t.depthFunc(t.LEQUAL);break;case Rc:t.depthFunc(t.EQUAL);break;case Pc:t.depthFunc(t.GEQUAL);break;case Lc:t.depthFunc(t.GREATER);break;case Ic:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}L=N}},setLocked:function(N){_=N},setClear:function(N){E!==N&&(A&&(N=1-N),t.clearDepth(N),E=N)},reset:function(){_=!1,k=null,L=null,E=null,A=!1}}},r=new function(){let _=!1,A=null,k=null,L=null,E=null,N=null,q=null,I=null,X=null;return{setTest:function(Z){_||(Z?H(t.STENCIL_TEST):ee(t.STENCIL_TEST))},setMask:function(Z){A===Z||_||(t.stencilMask(Z),A=Z)},setFunc:function(Z,le,fe){k===Z&&L===le&&E===fe||(t.stencilFunc(Z,le,fe),k=Z,L=le,E=fe)},setOp:function(Z,le,fe){N===Z&&q===le&&I===fe||(t.stencilOp(Z,le,fe),N=Z,q=le,I=fe)},setLocked:function(Z){_=Z},setClear:function(Z){X!==Z&&(t.clearStencil(Z),X=Z)},reset:function(){_=!1,A=null,k=null,L=null,E=null,N=null,q=null,I=null,X=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,u=[],d=null,h=!1,p=null,g=null,v=null,f=null,m=null,y=null,x=null,b=new Qe(0,0,0),M=0,S=!1,P=null,R=null,C=null,D=null,$=null,V=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,z=0,Y=t.getParameter(t.VERSION);Y.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(Y)[1]),re=z>=1):Y.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),re=z>=2);let te=null,he={},B=t.getParameter(t.SCISSOR_BOX),ne=t.getParameter(t.VIEWPORT),ce=new ot().fromArray(B),ae=new ot().fromArray(ne);function se(_,A,k,L){let E=new Uint8Array(4),N=t.createTexture();t.bindTexture(_,N),t.texParameteri(_,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(_,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let q=0;q<k;q++)_===t.TEXTURE_3D||_===t.TEXTURE_2D_ARRAY?t.texImage3D(A,0,t.RGBA,1,1,L,0,t.RGBA,t.UNSIGNED_BYTE,E):t.texImage2D(A+q,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,E);return N}let K={};function H(_){o[_]!==!0&&(t.enable(_),o[_]=!0)}function ee(_){o[_]!==!1&&(t.disable(_),o[_]=!1)}K[t.TEXTURE_2D]=se(t.TEXTURE_2D,t.TEXTURE_2D,1),K[t.TEXTURE_CUBE_MAP]=se(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[t.TEXTURE_2D_ARRAY]=se(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),K[t.TEXTURE_3D]=se(t.TEXTURE_3D,t.TEXTURE_3D,1,1),n.setClear(0,0,0,1),i.setClear(1),r.setClear(0),H(t.DEPTH_TEST),i.setFunc(Aa),T(!1),G(Vd),H(t.CULL_FACE),w(ti);let pe={[ss]:t.FUNC_ADD,[Fv]:t.FUNC_SUBTRACT,[kv]:t.FUNC_REVERSE_SUBTRACT};pe[Ov]=t.MIN,pe[Bv]=t.MAX;let Q={[zv]:t.ZERO,[Vv]:t.ONE,[Gv]:t.SRC_COLOR,[Wv]:t.SRC_ALPHA,[Kv]:t.SRC_ALPHA_SATURATE,[Yv]:t.DST_COLOR,[Xv]:t.DST_ALPHA,[Hv]:t.ONE_MINUS_SRC_COLOR,[jv]:t.ONE_MINUS_SRC_ALPHA,[$v]:t.ONE_MINUS_DST_COLOR,[qv]:t.ONE_MINUS_DST_ALPHA,[Zv]:t.CONSTANT_COLOR,[Jv]:t.ONE_MINUS_CONSTANT_COLOR,[Qv]:t.CONSTANT_ALPHA,[ey]:t.ONE_MINUS_CONSTANT_ALPHA};function w(_,A,k,L,E,N,q,I,X,Z){if(_!==ti){if(h===!1&&(H(t.BLEND),h=!0),_===Uv)E=E||A,N=N||k,q=q||L,A===g&&E===m||(t.blendEquationSeparate(pe[A],pe[E]),g=A,m=E),k===v&&L===f&&N===y&&q===x||(t.blendFuncSeparate(Q[k],Q[L],Q[N],Q[q]),v=k,f=L,y=N,x=q),I.equals(b)!==!1&&X===M||(t.blendColor(I.r,I.g,I.b,X),b.copy(I),M=X),p=_,S=!1;else if(_!==p||Z!==S){if(g===ss&&m===ss||(t.blendEquation(t.FUNC_ADD),g=ss,m=ss),Z)switch(_){case Ea:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case sr:t.blendFunc(t.ONE,t.ONE);break;case Hd:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Wd:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:$e("WebGLState: Invalid blending: ",_)}else switch(_){case Ea:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case sr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Hd:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wd:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",_)}v=null,f=null,y=null,x=null,b.set(0,0,0),M=0,p=_,S=Z}}else h===!0&&(ee(t.BLEND),h=!1)}function T(_){P!==_&&(_?t.frontFace(t.CW):t.frontFace(t.CCW),P=_)}function G(_){_!==Iv?(H(t.CULL_FACE),_!==R&&(_===Vd?t.cullFace(t.BACK):_===Dv?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ee(t.CULL_FACE),R=_}function F(_,A,k){_?(H(t.POLYGON_OFFSET_FILL),D===A&&$===k||(t.polygonOffset(A,k),D=A,$=k)):ee(t.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:i,stencil:r},enable:H,disable:ee,bindFramebuffer:function(_,A){return l[_]!==A&&(t.bindFramebuffer(_,A),l[_]=A,_===t.DRAW_FRAMEBUFFER&&(l[t.FRAMEBUFFER]=A),_===t.FRAMEBUFFER&&(l[t.DRAW_FRAMEBUFFER]=A),!0)},drawBuffers:function(_,A){let k=u,L=!1;if(_){k=c.get(A),k===void 0&&(k=[],c.set(A,k));let E=_.textures;if(k.length!==E.length||k[0]!==t.COLOR_ATTACHMENT0){for(let N=0,q=E.length;N<q;N++)k[N]=t.COLOR_ATTACHMENT0+N;k.length=E.length,L=!0}}else k[0]!==t.BACK&&(k[0]=t.BACK,L=!0);L&&t.drawBuffers(k)},useProgram:function(_){return d!==_&&(t.useProgram(_),d=_,!0)},setBlending:w,setMaterial:function(_,A){_.side===kn?ee(t.CULL_FACE):H(t.CULL_FACE);let k=_.side===en;A&&(k=!k),T(k),_.blending===Ea&&_.transparent===!1?w(ti):w(_.blending,_.blendEquation,_.blendSrc,_.blendDst,_.blendEquationAlpha,_.blendSrcAlpha,_.blendDstAlpha,_.blendColor,_.blendAlpha,_.premultipliedAlpha),i.setFunc(_.depthFunc),i.setTest(_.depthTest),i.setMask(_.depthWrite),n.setMask(_.colorWrite);let L=_.stencilWrite;r.setTest(L),L&&(r.setMask(_.stencilWriteMask),r.setFunc(_.stencilFunc,_.stencilRef,_.stencilFuncMask),r.setOp(_.stencilFail,_.stencilZFail,_.stencilZPass)),F(_.polygonOffset,_.polygonOffsetFactor,_.polygonOffsetUnits),_.alphaToCoverage===!0?H(t.SAMPLE_ALPHA_TO_COVERAGE):ee(t.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:T,setCullFace:G,setLineWidth:function(_){_!==C&&(re&&t.lineWidth(_),C=_)},setPolygonOffset:F,setScissorTest:function(_){_?H(t.SCISSOR_TEST):ee(t.SCISSOR_TEST)},activeTexture:function(_){_===void 0&&(_=t.TEXTURE0+V-1),te!==_&&(t.activeTexture(_),te=_)},bindTexture:function(_,A,k){k===void 0&&(k=te===null?t.TEXTURE0+V-1:te);let L=he[k];L===void 0&&(L={type:void 0,texture:void 0},he[k]=L),L.type===_&&L.texture===A||(te!==k&&(t.activeTexture(k),te=k),t.bindTexture(_,A||K[_]),L.type=_,L.texture=A)},unbindTexture:function(){let _=he[te];_!==void 0&&_.type!==void 0&&(t.bindTexture(_.type,null),_.type=void 0,_.texture=void 0)},compressedTexImage2D:function(){try{t.compressedTexImage2D(...arguments)}catch(_){_("WebGLState:",_)}},compressedTexImage3D:function(){try{t.compressedTexImage3D(...arguments)}catch(_){_("WebGLState:",_)}},texImage2D:function(){try{t.texImage2D(...arguments)}catch(_){_("WebGLState:",_)}},texImage3D:function(){try{t.texImage3D(...arguments)}catch(_){_("WebGLState:",_)}},updateUBOMapping:function(_,A){let k=a.get(A);k===void 0&&(k=new WeakMap,a.set(A,k));let L=k.get(_);L===void 0&&(L=t.getUniformBlockIndex(A,_.name),k.set(_,L))},uniformBlockBinding:function(_,A){let k=a.get(A).get(_);s.get(A)!==k&&(t.uniformBlockBinding(A,k,_.__bindingPointIndex),s.set(A,k))},texStorage2D:function(){try{t.texStorage2D(...arguments)}catch(_){_("WebGLState:",_)}},texStorage3D:function(){try{t.texStorage3D(...arguments)}catch(_){_("WebGLState:",_)}},texSubImage2D:function(){try{t.texSubImage2D(...arguments)}catch(_){_("WebGLState:",_)}},texSubImage3D:function(){try{t.texSubImage3D(...arguments)}catch(_){_("WebGLState:",_)}},compressedTexSubImage2D:function(){try{t.compressedTexSubImage2D(...arguments)}catch(_){_("WebGLState:",_)}},compressedTexSubImage3D:function(){try{t.compressedTexSubImage3D(...arguments)}catch(_){_("WebGLState:",_)}},scissor:function(_){ce.equals(_)===!1&&(t.scissor(_.x,_.y,_.z,_.w),ce.copy(_))},viewport:function(_){ae.equals(_)===!1&&(t.viewport(_.x,_.y,_.z,_.w),ae.copy(_))},reset:function(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),i.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),o={},te=null,he={},l={},c=new WeakMap,u=[],d=null,h=!1,p=null,g=null,v=null,f=null,m=null,y=null,x=null,b=new Qe(0,0,0),M=0,S=!1,P=null,R=null,C=null,D=null,$=null,ce.set(0,0,t.canvas.width,t.canvas.height),ae.set(0,0,t.canvas.width,t.canvas.height),n.reset(),i.reset(),r.reset()}}}function tR(t,e,n,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,T){return p?new OffscreenCanvas(w,T):la("canvas")}function v(w,T,G){let F=1,_=Q(w);if((_.width>G||_.height>G)&&(F=G/Math.max(_.width,_.height)),F<1){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let A=Math.floor(F*_.width),k=Math.floor(F*_.height);d===void 0&&(d=g(A,k));let L=T?g(A,k):d;return L.width=A,L.height=k,L.getContext("2d").drawImage(w,0,0,A,k),ke("WebGLRenderer: Texture has been resized from ("+_.width+"x"+_.height+") to ("+A+"x"+k+")."),L}return"data"in w&&ke("WebGLRenderer: Image in DataTexture is too big ("+_.width+"x"+_.height+")."),w}return w}function f(w){return w.generateMipmaps}function m(w){t.generateMipmap(w)}function y(w){return w.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?t.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function x(w,T,G,F,_=!1){if(w!==null){if(t[w]!==void 0)return t[w];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let A=T;if(T===t.RED&&(G===t.FLOAT&&(A=t.R32F),G===t.HALF_FLOAT&&(A=t.R16F),G===t.UNSIGNED_BYTE&&(A=t.R8)),T===t.RED_INTEGER&&(G===t.UNSIGNED_BYTE&&(A=t.R8UI),G===t.UNSIGNED_SHORT&&(A=t.R16UI),G===t.UNSIGNED_INT&&(A=t.R32UI),G===t.BYTE&&(A=t.R8I),G===t.SHORT&&(A=t.R16I),G===t.INT&&(A=t.R32I)),T===t.RG&&(G===t.FLOAT&&(A=t.RG32F),G===t.HALF_FLOAT&&(A=t.RG16F),G===t.UNSIGNED_BYTE&&(A=t.RG8)),T===t.RG_INTEGER&&(G===t.UNSIGNED_BYTE&&(A=t.RG8UI),G===t.UNSIGNED_SHORT&&(A=t.RG16UI),G===t.UNSIGNED_INT&&(A=t.RG32UI),G===t.BYTE&&(A=t.RG8I),G===t.SHORT&&(A=t.RG16I),G===t.INT&&(A=t.RG32I)),T===t.RGB_INTEGER&&(G===t.UNSIGNED_BYTE&&(A=t.RGB8UI),G===t.UNSIGNED_SHORT&&(A=t.RGB16UI),G===t.UNSIGNED_INT&&(A=t.RGB32UI),G===t.BYTE&&(A=t.RGB8I),G===t.SHORT&&(A=t.RGB16I),G===t.INT&&(A=t.RGB32I)),T===t.RGBA_INTEGER&&(G===t.UNSIGNED_BYTE&&(A=t.RGBA8UI),G===t.UNSIGNED_SHORT&&(A=t.RGBA16UI),G===t.UNSIGNED_INT&&(A=t.RGBA32UI),G===t.BYTE&&(A=t.RGBA8I),G===t.SHORT&&(A=t.RGBA16I),G===t.INT&&(A=t.RGBA32I)),T===t.RGB&&(G===t.UNSIGNED_INT_5_9_9_9_REV&&(A=t.RGB9_E5),G===t.UNSIGNED_INT_10F_11F_11F_REV&&(A=t.R11F_G11F_B10F)),T===t.RGBA){let k=_?aa:nt.getTransfer(F);G===t.FLOAT&&(A=t.RGBA32F),G===t.HALF_FLOAT&&(A=t.RGBA16F),G===t.UNSIGNED_BYTE&&(A=k===rt?t.SRGB8_ALPHA8:t.RGBA8),G===t.UNSIGNED_SHORT_4_4_4_4&&(A=t.RGBA4),G===t.UNSIGNED_SHORT_5_5_5_1&&(A=t.RGB5_A1)}return A!==t.R16F&&A!==t.R32F&&A!==t.RG16F&&A!==t.RG32F&&A!==t.RGBA16F&&A!==t.RGBA32F||e.get("EXT_color_buffer_float"),A}function b(w,T){let G;return w?T===null||T===or||T===ls?G=t.DEPTH24_STENCIL8:T===Sn?G=t.DEPTH32F_STENCIL8:T===os&&(G=t.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===or||T===ls?G=t.DEPTH_COMPONENT24:T===Sn?G=t.DEPTH_COMPONENT32F:T===os&&(G=t.DEPTH_COMPONENT16),G}function M(w,T){return f(w)===!0||w.isFramebufferTexture&&w.minFilter!==Un&&w.minFilter!==Ht?Math.log2(Math.max(T.width,T.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?T.mipmaps.length:1}function S(w){let T=w.target;T.removeEventListener("dispose",S),(function(G){let F=i.get(G);if(F.__webglInit===void 0)return;let _=G.source,A=h.get(_);if(A){let k=A[F.__cacheKey];k.usedTimes--,k.usedTimes===0&&R(G),Object.keys(A).length===0&&h.delete(_)}i.remove(G)})(T),T.isVideoTexture&&u.delete(T)}function P(w){let T=w.target;T.removeEventListener("dispose",P),(function(G){let F=i.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),i.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(F.__webglFramebuffer[A]))for(let k=0;k<F.__webglFramebuffer[A].length;k++)t.deleteFramebuffer(F.__webglFramebuffer[A][k]);else t.deleteFramebuffer(F.__webglFramebuffer[A]);F.__webglDepthbuffer&&t.deleteRenderbuffer(F.__webglDepthbuffer[A])}else{if(Array.isArray(F.__webglFramebuffer))for(let A=0;A<F.__webglFramebuffer.length;A++)t.deleteFramebuffer(F.__webglFramebuffer[A]);else t.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&t.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&t.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let A=0;A<F.__webglColorRenderbuffer.length;A++)F.__webglColorRenderbuffer[A]&&t.deleteRenderbuffer(F.__webglColorRenderbuffer[A]);F.__webglDepthRenderbuffer&&t.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let _=G.textures;for(let A=0,k=_.length;A<k;A++){let L=i.get(_[A]);L.__webglTexture&&(t.deleteTexture(L.__webglTexture),a.memory.textures--),i.remove(_[A])}i.remove(G)})(T)}function R(w){let T=i.get(w);t.deleteTexture(T.__webglTexture);let G=w.source;delete h.get(G)[T.__cacheKey],a.memory.textures--}let C=0;function D(w,T){let G=i.get(w);if(w.isVideoTexture&&(function(F){let _=a.render.frame;u.get(F)!==_&&(u.set(F,_),F.update())})(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){let F=w.image;if(F===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else{if(F.complete!==!1)return void he(G,w,T);ke("WebGLRenderer: Texture marked for update but image is incomplete")}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,G.__webglTexture,t.TEXTURE0+T)}let $={[$r]:t.REPEAT,[Mi]:t.CLAMP_TO_EDGE,[kl]:t.MIRRORED_REPEAT},V={[Un]:t.NEAREST,[hy]:t.NEAREST_MIPMAP_NEAREST,[Ra]:t.NEAREST_MIPMAP_LINEAR,[Ht]:t.LINEAR,[Uc]:t.LINEAR_MIPMAP_NEAREST,[Mn]:t.LINEAR_MIPMAP_LINEAR},re={[vy]:t.NEVER,[Sy]:t.ALWAYS,[yy]:t.LESS,[Ap]:t.LEQUAL,[xy]:t.EQUAL,[My]:t.GEQUAL,[_y]:t.GREATER,[by]:t.NOTEQUAL};function z(w,T){if(T.type!==Sn||e.has("OES_texture_float_linear")!==!1||T.magFilter!==Ht&&T.magFilter!==Uc&&T.magFilter!==Ra&&T.magFilter!==Mn&&T.minFilter!==Ht&&T.minFilter!==Uc&&T.minFilter!==Ra&&T.minFilter!==Mn||ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(w,t.TEXTURE_WRAP_S,$[T.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,$[T.wrapT]),w!==t.TEXTURE_3D&&w!==t.TEXTURE_2D_ARRAY||t.texParameteri(w,t.TEXTURE_WRAP_R,$[T.wrapR]),t.texParameteri(w,t.TEXTURE_MAG_FILTER,V[T.magFilter]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,V[T.minFilter]),T.compareFunction&&(t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,re[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Un||T.minFilter!==Ra&&T.minFilter!==Mn||T.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Y(w,T){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,T.addEventListener("dispose",S));let F=T.source,_=h.get(F);_===void 0&&(_={},h.set(F,_));let A=(function(k){let L=[];return L.push(k.wrapS),L.push(k.wrapT),L.push(k.wrapR||0),L.push(k.magFilter),L.push(k.minFilter),L.push(k.anisotropy),L.push(k.internalFormat),L.push(k.format),L.push(k.type),L.push(k.generateMipmaps),L.push(k.premultiplyAlpha),L.push(k.flipY),L.push(k.unpackAlignment),L.push(k.colorSpace),L.join()})(T);if(A!==w.__cacheKey){_[A]===void 0&&(_[A]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,G=!0),_[A].usedTimes++;let k=_[w.__cacheKey];k!==void 0&&(_[w.__cacheKey].usedTimes--,k.usedTimes===0&&R(T)),w.__cacheKey=A,w.__webglTexture=_[A].texture}return G}function te(w,T,G){return Math.floor(Math.floor(w/G)/T)}function he(w,T,G){let F=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(F=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(F=t.TEXTURE_3D);let _=Y(w,T),A=T.source;n.bindTexture(F,w.__webglTexture,t.TEXTURE0+G);let k=i.get(A);if(A.version!==k.__version||_===!0){n.activeTexture(t.TEXTURE0+G);let L=nt.getPrimaries(nt.workingColorSpace),E=T.colorSpace===cr?null:nt.getPrimaries(T.colorSpace),N=T.colorSpace===cr||L===E?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let q=v(T.image,!1,r.maxTextureSize);q=pe(T,q);let I=s.convert(T.format,T.colorSpace),X=s.convert(T.type),Z,le=x(T.internalFormat,I,X,T.colorSpace,T.isVideoTexture);z(F,T);let fe=T.mipmaps,Me=T.isVideoTexture!==!0,Ee=k.__version===void 0||_===!0,_e=A.dataReady,Ce=M(T,q);if(T.isDepthTexture)le=b(T.format===La,T.type),Ee&&(Me?n.texStorage2D(t.TEXTURE_2D,1,le,q.width,q.height):n.texImage2D(t.TEXTURE_2D,0,le,q.width,q.height,0,I,X,null));else if(T.isDataTexture)if(fe.length>0){Me&&Ee&&n.texStorage2D(t.TEXTURE_2D,Ce,le,fe[0].width,fe[0].height);for(let ve=0,ye=fe.length;ve<ye;ve++)Z=fe[ve],Me?_e&&n.texSubImage2D(t.TEXTURE_2D,ve,0,0,Z.width,Z.height,I,X,Z.data):n.texImage2D(t.TEXTURE_2D,ve,le,Z.width,Z.height,0,I,X,Z.data);T.generateMipmaps=!1}else Me?(Ee&&n.texStorage2D(t.TEXTURE_2D,Ce,le,q.width,q.height),_e&&(function(ve,ye,W,ie){let J=ve.updateRanges;if(J.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,ye.width,ye.height,W,ie,ye.data);else{J.sort((Fe,He)=>Fe.start-He.start);let ge=0;for(let Fe=1;Fe<J.length;Fe++){let He=J[ge],U=J[Fe],it=He.start+He.count,lt=te(U.start,ye.width,4),oe=te(He.start,ye.width,4);U.start<=it+1&&lt===oe&&te(U.start+U.count-1,ye.width,4)===lt?He.count=Math.max(He.count,U.start+U.count-He.start):(++ge,J[ge]=U)}J.length=ge+1;let Se=t.getParameter(t.UNPACK_ROW_LENGTH),Pe=t.getParameter(t.UNPACK_SKIP_PIXELS),Re=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,ye.width);for(let Fe=0,He=J.length;Fe<He;Fe++){let U=J[Fe],it=Math.floor(U.start/4),lt=Math.ceil(U.count/4),oe=it%ye.width,we=Math.floor(it/ye.width),Ke=lt;t.pixelStorei(t.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(t.UNPACK_SKIP_ROWS,we),n.texSubImage2D(t.TEXTURE_2D,0,oe,we,Ke,1,W,ie,ye.data)}ve.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,Se),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(t.UNPACK_SKIP_ROWS,Re)}})(T,q,I,X)):n.texImage2D(t.TEXTURE_2D,0,le,q.width,q.height,0,I,X,q.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Me&&Ee&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ce,le,fe[0].width,fe[0].height,q.depth);for(let ve=0,ye=fe.length;ve<ye;ve++)if(Z=fe[ve],T.format!==wn)if(I!==null)if(Me){if(_e)if(T.layerUpdates.size>0){let W=Np(Z.width,Z.height,T.format,T.type);for(let ie of T.layerUpdates){let J=Z.data.subarray(ie*W/Z.data.BYTES_PER_ELEMENT,(ie+1)*W/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,ie,Z.width,Z.height,1,I,J)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,0,Z.width,Z.height,q.depth,I,Z.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ve,le,Z.width,Z.height,q.depth,0,Z.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?_e&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,0,Z.width,Z.height,q.depth,I,X,Z.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ve,le,Z.width,Z.height,q.depth,0,I,X,Z.data)}else{Me&&Ee&&n.texStorage2D(t.TEXTURE_2D,Ce,le,fe[0].width,fe[0].height);for(let ve=0,ye=fe.length;ve<ye;ve++)Z=fe[ve],T.format!==wn?I!==null?Me?_e&&n.compressedTexSubImage2D(t.TEXTURE_2D,ve,0,0,Z.width,Z.height,I,Z.data):n.compressedTexImage2D(t.TEXTURE_2D,ve,le,Z.width,Z.height,0,Z.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?_e&&n.texSubImage2D(t.TEXTURE_2D,ve,0,0,Z.width,Z.height,I,X,Z.data):n.texImage2D(t.TEXTURE_2D,ve,le,Z.width,Z.height,0,I,X,Z.data)}else if(T.isDataArrayTexture)if(Me){if(Ee&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ce,le,q.width,q.height,q.depth),_e)if(T.layerUpdates.size>0){let ve=Np(q.width,q.height,T.format,T.type);for(let ye of T.layerUpdates){let W=q.data.subarray(ye*ve/q.data.BYTES_PER_ELEMENT,(ye+1)*ve/q.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ye,q.width,q.height,1,I,X,W)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,I,X,q.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,le,q.width,q.height,q.depth,0,I,X,q.data);else if(T.isData3DTexture)Me?(Ee&&n.texStorage3D(t.TEXTURE_3D,Ce,le,q.width,q.height,q.depth),_e&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,I,X,q.data)):n.texImage3D(t.TEXTURE_3D,0,le,q.width,q.height,q.depth,0,I,X,q.data);else if(T.isFramebufferTexture){if(Ee)if(Me)n.texStorage2D(t.TEXTURE_2D,Ce,le,q.width,q.height);else{let ve=q.width,ye=q.height;for(let W=0;W<Ce;W++)n.texImage2D(t.TEXTURE_2D,W,le,ve,ye,0,I,X,null),ve>>=1,ye>>=1}}else if(fe.length>0){if(Me&&Ee){let ve=Q(fe[0]);n.texStorage2D(t.TEXTURE_2D,Ce,le,ve.width,ve.height)}for(let ve=0,ye=fe.length;ve<ye;ve++)Z=fe[ve],Me?_e&&n.texSubImage2D(t.TEXTURE_2D,ve,0,0,I,X,Z):n.texImage2D(t.TEXTURE_2D,ve,le,I,X,Z);T.generateMipmaps=!1}else if(Me){if(Ee){let ve=Q(q);n.texStorage2D(t.TEXTURE_2D,Ce,le,ve.width,ve.height)}_e&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,I,X,q)}else n.texImage2D(t.TEXTURE_2D,0,le,I,X,q);f(T)&&m(F),k.__version=A.version,T.onUpdate&&T.onUpdate(T)}w.__version=T.version}function B(w,T,G,F,_,A){let k=s.convert(G.format,G.colorSpace),L=s.convert(G.type),E=x(G.internalFormat,k,L,G.colorSpace),N=i.get(T),q=i.get(G);if(q.__renderTarget=T,!N.__hasExternalTextures){let I=Math.max(1,T.width>>A),X=Math.max(1,T.height>>A);_===t.TEXTURE_3D||_===t.TEXTURE_2D_ARRAY?n.texImage3D(_,A,E,I,X,T.depth,0,k,L,null):n.texImage2D(_,A,E,I,X,0,k,L,null)}n.bindFramebuffer(t.FRAMEBUFFER,w),ee(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,F,_,q.__webglTexture,0,H(T)):(_===t.TEXTURE_2D||_>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&_<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,F,_,q.__webglTexture,A),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ne(w,T,G){if(t.bindRenderbuffer(t.RENDERBUFFER,w),T.depthBuffer){let F=T.depthTexture,_=F&&F.isDepthTexture?F.type:null,A=b(T.stencilBuffer,_),k=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,L=H(T);ee(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,L,A,T.width,T.height):G?t.renderbufferStorageMultisample(t.RENDERBUFFER,L,A,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,A,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,k,t.RENDERBUFFER,w)}else{let F=T.textures;for(let _=0;_<F.length;_++){let A=F[_],k=s.convert(A.format,A.colorSpace),L=s.convert(A.type),E=x(A.internalFormat,k,L,A.colorSpace),N=H(T);G&&ee(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,N,E,T.width,T.height):ee(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,N,E,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,E,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ce(w,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,w),!T.depthTexture||!T.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=i.get(T.depthTexture);G.__renderTarget=T,G.__webglTexture&&T.depthTexture.image.width===T.width&&T.depthTexture.image.height===T.height||(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),D(T.depthTexture,0);let F=G.__webglTexture,_=H(T);if(T.depthTexture.format===Pa)ee(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,F,0,_):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,F,0);else{if(T.depthTexture.format!==La)throw new Error("Unknown depthTexture format");ee(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,F,0,_):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,F,0)}}function ae(w){let T=i.get(w),G=w.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==w.depthTexture){let F=w.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),F){let _=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,F.removeEventListener("dispose",_)};F.addEventListener("dispose",_),T.__depthDisposeCallback=_}T.__boundDepthTexture=F}if(w.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let F=w.texture.mipmaps;F&&F.length>0?ce(T.__webglFramebuffer[0],w):ce(T.__webglFramebuffer,w)}else if(G){T.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[F]),T.__webglDepthbuffer[F]===void 0)T.__webglDepthbuffer[F]=t.createRenderbuffer(),ne(T.__webglDepthbuffer[F],w,!1);else{let _=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,A=T.__webglDepthbuffer[F];t.bindRenderbuffer(t.RENDERBUFFER,A),t.framebufferRenderbuffer(t.FRAMEBUFFER,_,t.RENDERBUFFER,A)}}else{let F=w.texture.mipmaps;if(F&&F.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),ne(T.__webglDepthbuffer,w,!1);else{let _=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,A=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,A),t.framebufferRenderbuffer(t.FRAMEBUFFER,_,t.RENDERBUFFER,A)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}let se=[],K=[];function H(w){return Math.min(r.maxSamples,w.samples)}function ee(w){let T=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pe(w,T){let G=w.colorSpace,F=w.format,_=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==$i&&G!==cr&&(nt.getTransfer(G)===rt?F===wn&&_===ii||ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",G)),T}function Q(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=function(){let w=C;return w>=r.maxTextures&&ke("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),C+=1,w},this.resetTextureUnits=function(){C=0},this.setTexture2D=D,this.setTexture2DArray=function(w,T){let G=i.get(w);w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version?he(G,w,T):(w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null),n.bindTexture(t.TEXTURE_2D_ARRAY,G.__webglTexture,t.TEXTURE0+T))},this.setTexture3D=function(w,T){let G=i.get(w);w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version?he(G,w,T):n.bindTexture(t.TEXTURE_3D,G.__webglTexture,t.TEXTURE0+T)},this.setTextureCube=function(w,T){let G=i.get(w);w.version>0&&G.__version!==w.version?(function(F,_,A){if(_.image.length!==6)return;let k=Y(F,_),L=_.source;n.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+A);let E=i.get(L);if(L.version!==E.__version||k===!0){n.activeTexture(t.TEXTURE0+A);let N=nt.getPrimaries(nt.workingColorSpace),q=_.colorSpace===cr?null:nt.getPrimaries(_.colorSpace),I=_.colorSpace===cr||N===q?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,I);let X=_.isCompressedTexture||_.image[0].isCompressedTexture,Z=_.image[0]&&_.image[0].isDataTexture,le=[];for(let J=0;J<6;J++)le[J]=X||Z?Z?_.image[J].image:_.image[J]:v(_.image[J],!0,r.maxCubemapSize),le[J]=pe(_,le[J]);let fe=le[0],Me=s.convert(_.format,_.colorSpace),Ee=s.convert(_.type),_e=x(_.internalFormat,Me,Ee,_.colorSpace),Ce=_.isVideoTexture!==!0,ve=E.__version===void 0||k===!0,ye=L.dataReady,W,ie=M(_,fe);if(z(t.TEXTURE_CUBE_MAP,_),X){Ce&&ve&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ie,_e,fe.width,fe.height);for(let J=0;J<6;J++){W=le[J].mipmaps;for(let ge=0;ge<W.length;ge++){let Se=W[ge];_.format!==wn?Me!==null?Ce?ye&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,Se.width,Se.height,Me,Se.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,_e,Se.width,Se.height,0,Se.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,0,0,Se.width,Se.height,Me,Ee,Se.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge,_e,Se.width,Se.height,0,Me,Ee,Se.data)}}}else{if(W=_.mipmaps,Ce&&ve){W.length>0&&ie++;let J=Q(le[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ie,_e,J.width,J.height)}for(let J=0;J<6;J++)if(Z){Ce?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,le[J].width,le[J].height,Me,Ee,le[J].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,_e,le[J].width,le[J].height,0,Me,Ee,le[J].data);for(let ge=0;ge<W.length;ge++){let Se=W[ge].image[J].image;Ce?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,Se.width,Se.height,Me,Ee,Se.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,_e,Se.width,Se.height,0,Me,Ee,Se.data)}}else{Ce?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Me,Ee,le[J]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,_e,Me,Ee,le[J]);for(let ge=0;ge<W.length;ge++){let Se=W[ge];Ce?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,0,0,Me,Ee,Se.image[J]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,ge+1,_e,Me,Ee,Se.image[J])}}}f(_)&&m(t.TEXTURE_CUBE_MAP),E.__version=L.version,_.onUpdate&&_.onUpdate(_)}F.__version=_.version})(G,w,T):n.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture,t.TEXTURE0+T)},this.rebindTextures=function(w,T,G){let F=i.get(w);T!==void 0&&B(F.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),G!==void 0&&ae(w)},this.setupRenderTarget=function(w){let T=w.texture,G=i.get(w),F=i.get(T);w.addEventListener("dispose",P);let _=w.textures,A=w.isWebGLCubeRenderTarget===!0,k=_.length>1;if(k||(F.__webglTexture===void 0&&(F.__webglTexture=t.createTexture()),F.__version=T.version,a.memory.textures++),A){G.__webglFramebuffer=[];for(let L=0;L<6;L++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[L]=[];for(let E=0;E<T.mipmaps.length;E++)G.__webglFramebuffer[L][E]=t.createFramebuffer()}else G.__webglFramebuffer[L]=t.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let L=0;L<T.mipmaps.length;L++)G.__webglFramebuffer[L]=t.createFramebuffer()}else G.__webglFramebuffer=t.createFramebuffer();if(k)for(let L=0,E=_.length;L<E;L++){let N=i.get(_[L]);N.__webglTexture===void 0&&(N.__webglTexture=t.createTexture(),a.memory.textures++)}if(w.samples>0&&ee(w)===!1){G.__webglMultisampledFramebuffer=t.createFramebuffer(),G.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let L=0;L<_.length;L++){let E=_[L];G.__webglColorRenderbuffer[L]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,G.__webglColorRenderbuffer[L]);let N=s.convert(E.format,E.colorSpace),q=s.convert(E.type),I=x(E.internalFormat,N,q,E.colorSpace,w.isXRRenderTarget===!0),X=H(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,X,I,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+L,t.RENDERBUFFER,G.__webglColorRenderbuffer[L])}t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=t.createRenderbuffer(),ne(G.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(A){n.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture),z(t.TEXTURE_CUBE_MAP,T);for(let L=0;L<6;L++)if(T.mipmaps&&T.mipmaps.length>0)for(let E=0;E<T.mipmaps.length;E++)B(G.__webglFramebuffer[L][E],w,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+L,E);else B(G.__webglFramebuffer[L],w,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);f(T)&&m(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(k){for(let L=0,E=_.length;L<E;L++){let N=_[L],q=i.get(N),I=t.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(I=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(I,q.__webglTexture),z(I,N),B(G.__webglFramebuffer,w,N,t.COLOR_ATTACHMENT0+L,I,0),f(N)&&m(I)}n.unbindTexture()}else{let L=t.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(L=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(L,F.__webglTexture),z(L,T),T.mipmaps&&T.mipmaps.length>0)for(let E=0;E<T.mipmaps.length;E++)B(G.__webglFramebuffer[E],w,T,t.COLOR_ATTACHMENT0,L,E);else B(G.__webglFramebuffer,w,T,t.COLOR_ATTACHMENT0,L,0);f(T)&&m(L),n.unbindTexture()}w.depthBuffer&&ae(w)},this.updateRenderTargetMipmap=function(w){let T=w.textures;for(let G=0,F=T.length;G<F;G++){let _=T[G];if(f(_)){let A=y(w),k=i.get(_).__webglTexture;n.bindTexture(A,k),m(A),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>0){if(ee(w)===!1){let T=w.textures,G=w.width,F=w.height,_=t.COLOR_BUFFER_BIT,A=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,k=i.get(w),L=T.length>1;if(L)for(let N=0;N<T.length;N++)n.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,k.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer);let E=w.texture.mipmaps;E&&E.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,k.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let N=0;N<T.length;N++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(_|=t.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(_|=t.STENCIL_BUFFER_BIT)),L){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,k.__webglColorRenderbuffer[N]);let q=i.get(T[N]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,q,0)}t.blitFramebuffer(0,0,G,F,0,0,G,F,_,t.NEAREST),l===!0&&(se.length=0,K.length=0,se.push(t.COLOR_ATTACHMENT0+N),w.depthBuffer&&w.resolveDepthBuffer===!1&&(se.push(A),K.push(A),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,K)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,se))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),L)for(let N=0;N<T.length;N++){n.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.RENDERBUFFER,k.__webglColorRenderbuffer[N]);let q=i.get(T[N]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,k.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.TEXTURE_2D,q,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let T=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=B,this.useMultisampledRTT=ee}function nR(t,e){return{convert:function(n,i=cr){let r,s=nt.getTransfer(i);if(n===ii)return t.UNSIGNED_BYTE;if(n===kc)return t.UNSIGNED_SHORT_4_4_4_4;if(n===Oc)return t.UNSIGNED_SHORT_5_5_5_1;if(n===Yd)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===$d)return t.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xd)return t.BYTE;if(n===qd)return t.SHORT;if(n===os)return t.UNSIGNED_SHORT;if(n===Fc)return t.INT;if(n===or)return t.UNSIGNED_INT;if(n===Sn)return t.FLOAT;if(n===lr)return t.HALF_FLOAT;if(n===dy)return t.ALPHA;if(n===py)return t.RGB;if(n===wn)return t.RGBA;if(n===Pa)return t.DEPTH_COMPONENT;if(n===La)return t.DEPTH_STENCIL;if(n===Bc)return t.RED;if(n===zc)return t.RED_INTEGER;if(n===Kd)return t.RG;if(n===Zd)return t.RG_INTEGER;if(n===Jd)return t.RGBA_INTEGER;if(n===Vc||n===Gc||n===Hc||n===Wc)if(s===rt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(n===Vc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(n===Vc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===Qd||n===ep||n===tp||n===np){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(n===Qd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ep)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tp)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===np)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===ip||n===rp||n===sp){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(n===ip||n===rp)return s===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(n===ap||n===op||n===lp||n===cp||n===up||n===hp||n===dp||n===pp||n===fp||n===mp||n===gp||n===vp||n===yp||n===xp){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(n===ap)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===op)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===up)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===dp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===_p||n===bp||n===Mp){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(n===_p)return s===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bp)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mp)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===Sp||n===wp||n===Tp||n===Ep){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(n===Sp)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wp)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tp)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ep)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===ls?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}}}function rR(t,e){function n(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function i(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,n(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,n(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,n(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===en&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,n(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===en&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,n(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,n(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,n(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,pr.copy(l),pr.x*=-1,pr.y*=-1,pr.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),r.envMapRotation.value.setFromMatrix4(iR.makeRotationFromEuler(pr)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,n(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,n(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,Lp(t)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(r,s):s.isMeshToonMaterial?(i(r,s),(function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)})(r,s)):s.isMeshPhongMaterial?(i(r,s),(function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(i(r,s),(function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,u,d){c.ior.value=u.ior,u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===en&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=d.texture,c.transmissionSamplerSize.value.set(d.width,d.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(i(r,s),(function(c,u){u.matcap&&(c.matcap.value=u.matcap)})(r,s)):s.isMeshDepthMaterial?i(r,s):s.isMeshDistanceMaterial?(i(r,s),(function(c,u){let d=e.get(u).light;c.referencePosition.value.setFromMatrixPosition(d.matrixWorld),c.nearDistance.value=d.shadow.camera.near,c.farDistance.value=d.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?i(r,s):s.isLineBasicMaterial?((function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,n(u.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale})(r,s)):s.isPointsMaterial?(function(c,u,d,h){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*d,c.scale.value=.5*h,u.map&&(c.map.value=u.map,n(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,n(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,n(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,n(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function sR(t,e,n,i){let r={},s={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,h,p,g){let v=d.value,f=h+"_"+p;if(g[f]===void 0)return g[f]=typeof v=="number"||typeof v=="boolean"?v:v.clone(),!0;{let m=g[f];if(typeof v=="number"||typeof v=="boolean"){if(m!==v)return g[f]=v,!0}else if(m.equals(v)===!1)return m.copy(v),!0}return!1}function c(d){let h={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(h.boundary=4,h.storage=4):d.isVector2?(h.boundary=8,h.storage=8):d.isVector3||d.isColor?(h.boundary=16,h.storage=12):d.isVector4?(h.boundary=16,h.storage=16):d.isMatrix3?(h.boundary=48,h.storage=48):d.isMatrix4?(h.boundary=64,h.storage=64):d.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ke("WebGLRenderer: Unsupported uniform value type.",d),h}function u(d){let h=d.target;h.removeEventListener("dispose",u);let p=a.indexOf(h.__bindingPointIndex);a.splice(p,1),t.deleteBuffer(r[h.id]),delete r[h.id],delete s[h.id]}return{bind:function(d,h){let p=h.program;i.uniformBlockBinding(d,p)},update:function(d,h){let p=r[d.id];p===void 0&&((function(f){let m=f.uniforms,y=0,x=16;for(let M=0,S=m.length;M<S;M++){let P=Array.isArray(m[M])?m[M]:[m[M]];for(let R=0,C=P.length;R<C;R++){let D=P[R],$=Array.isArray(D.value)?D.value:[D.value];for(let V=0,re=$.length;V<re;V++){let z=c($[V]),Y=y%x,te=Y%z.boundary,he=Y+te;y+=te,he!==0&&x-he<z.storage&&(y+=x-he),D.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=z.storage}}}let b=y%x;b>0&&(y+=x-b),f.__size=y,f.__cache={}})(d),p=(function(f){let m=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return $e("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=m;let y=t.createBuffer(),x=f.__size,b=f.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,x,b),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,m,y),y})(d),r[d.id]=p,d.addEventListener("dispose",u));let g=h.program;i.updateUBOMapping(d,g);let v=e.render.frame;s[d.id]!==v&&((function(f){let m=r[f.id],y=f.uniforms,x=f.__cache;t.bindBuffer(t.UNIFORM_BUFFER,m);for(let b=0,M=y.length;b<M;b++){let S=Array.isArray(y[b])?y[b]:[y[b]];for(let P=0,R=S.length;P<R;P++){let C=S[P];if(l(C,b,P,x)===!0){let D=C.__offset,$=Array.isArray(C.value)?C.value:[C.value],V=0;for(let re=0;re<$.length;re++){let z=$[re],Y=c(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,t.bufferSubData(t.UNIFORM_BUFFER,D+V,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,V),V+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,D,C.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)})(d),s[d.id]=v)},dispose:function(){for(let d in r)t.deleteBuffer(r[d]);a=[],r={},s={}}}}var je,Ae,On,jc,dr,I3,Iy,Ia,Da,Dy,Fp,kp,Op,Bp,B3,qc,tx,ky,nx,ix,rx,Oy,By,zy,Vy,Gy,Vp,Gp,Hp,zp,us,IC,jy,Xc,FC,kC,BC,GC,jp,Xp,YC,QC,qp,Yp,pr,iR,aR,ri,$c,fr=Dt(()=>{Up();Up();/**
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
}`},Ae={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},On={basic:{uniforms:zt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:zt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Qe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:zt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:zt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:zt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Qe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:zt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:zt([Ae.points,Ae.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:zt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:zt([Ae.common,Ae.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:zt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:zt([Ae.sprite,Ae.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:zt([Ae.common,Ae.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:zt([Ae.lights,Ae.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};On.physical={uniforms:zt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};jc={r:0,b:0,g:0},dr=new un,I3=new Ue;Iy=[.125,.215,.35,.446,.526,.582],Ia=20,Da=new wc,Dy=new Qe,Fp=null,kp=0,Op=0,Bp=!1,B3=new j,qc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){let{size:a=256,position:o=B3}=s;Fp=this._renderer.getRenderTarget(),kp=this._renderer.getActiveCubeFace(),Op=this._renderer.getActiveMipmapLevel(),Bp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Fp,kp,Op),this._renderer.xr.enabled=Bp,e.scissorTest=!1,cs(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===as||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fp=this._renderer.getRenderTarget(),kp=this._renderer.getActiveCubeFace(),Op=this._renderer.getActiveMipmapLevel(),Bp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:Ht,minFilter:Ht,generateMipmaps:!1,type:lr,format:wn,colorSpace:$i,depthBuffer:!1},r=Ny(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ny(e,n,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],u=a,d=a-4+1+Iy.length;for(let h=0;h<d;h++){let p=Math.pow(2,u);o.push(p);let g=1/p;h>a-4?g=Iy[h-a+4-1]:h===0&&(g=0),l.push(g);let v=1/(p-2),f=-v,m=1+v,y=[f,f,m,f,m,m,f,f,m,m,f,m],x=6,b=6,M=3,S=2,P=1,R=new Float32Array(M*b*x),C=new Float32Array(S*b*x),D=new Float32Array(P*b*x);for(let V=0;V<x;V++){let re=V%3*2/3-1,z=V>2?0:-1,Y=[re,z,0,re+2/3,z,0,re+2/3,z+1,0,re,z,0,re+2/3,z+1,0,re,z+1,0];R.set(Y,M*b*V),C.set(y,S*b*V);let te=[V,V,V,V,V,V];D.set(te,P*b*V)}let $=new at;$.setAttribute("position",new Ot(R,M)),$.setAttribute("uv",new Ot(C,S)),$.setAttribute("faceIndex",new Ot(D,P)),c.push(new mt($,null)),u>4&&u--}return{lodMeshes:c,sizeLods:o,sigmas:l}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Ia),u=new j(0,1,0);return new Et({name:"SphericalGaussianBlur",defines:{n:Ia,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})})(s,e,n),this._ggxMaterial=(function(a,o,l){return new Et({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:256,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})})(s,e,n)}return r}_compileMaterial(e){let n=new mt(new at,e);this._renderer.compile(n,Da)}_sceneToCubeUV(e,n,i,r,s){let a=new kt(90,1,n,i),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(Dy),c.toneMapping=ni,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new mt(new Jn,new hn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1})));let h=this._backgroundBox,p=h.material,g=!1,v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,g=!0):(p.color.copy(Dy),g=!0);for(let f=0;f<6;f++){let m=f%3;m===0?(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[f],s.y,s.z)):m===1?(a.up.set(0,0,o[f]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[f],s.z)):(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[f]));let y=this._cubeSize;cs(r,m*y,f>2?y:0,y,y),c.setRenderTarget(r),g&&c.render(h,a),c.render(e,a)}c.toneMapping=d,c.autoClear=u,e.background=v}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===as||e.mapping===ar;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uy());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s,s.uniforms.envMap.value=e;let o=this._cubeSize;cs(n,0,0,3*o,2*o),i.setRenderTarget(n),i.render(a,Da)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);n.autoClear=i}_applyGGXFilter(e,n,i){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),u=n/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u)*(.05+.95*c),{_lodMax:h}=this,p=this._sizeLods[i],g=3*p*(i>h-4?i-h+4:0),v=4*(this._cubeSize-p);l.envMap.value=e.texture,l.roughness.value=d,l.mipInt.value=h-n,cs(s,g,v,3*p,2*p),r.setRenderTarget(s),r.render(o,Da),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=h-i,cs(e,g,v,3*p,2*p),r.setRenderTarget(e),r.render(o,Da)}_blur(e,n,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&$e("blur direction must be either latitudinal or longitudinal!");let u=this._lodMeshes[r];u.material=c;let d=c.uniforms,h=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*h):2*Math.PI/39,g=s/p,v=isFinite(s)?1+Math.floor(3*g):Ia;v>Ia&&ke(`sigmaRadians, ${s}, is too large and will clip, as it requested ${v} samples when the maximum is set to 20`);let f=[],m=0;for(let b=0;b<Ia;++b){let M=b/g,S=Math.exp(-M*M/2);f.push(S),b===0?m+=S:b<v&&(m+=2*S)}for(let b=0;b<f.length;b++)f[b]=f[b]/m;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-i;let x=this._sizeLods[r];cs(n,3*x*(r>y-4?r-y+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(n),l.render(u,Da)}};tx=new vt,ky=new tr(1,1),nx=new ca,ix=new Vl,rx=new pa,Oy=[],By=[],zy=new Float32Array(16),Vy=new Float32Array(9),Gy=new Float32Array(4);Vp=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=(function(r){switch(r){case 5126:return q3;case 35664:return Y3;case 35665:return $3;case 35666:return K3;case 35674:return Z3;case 35675:return J3;case 35676:return Q3;case 5124:case 35670:return eC;case 35667:case 35671:return tC;case 35668:case 35672:return nC;case 35669:case 35673:return iC;case 5125:return rC;case 36294:return sC;case 36295:return aC;case 36296:return oC;case 35678:case 36198:case 36298:case 36306:case 35682:return lC;case 35679:case 36299:case 36307:return cC;case 35680:case 36300:case 36308:case 36293:return uC;case 36289:case 36303:case 36311:case 36292:return hC}})(n.type)}},Gp=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=(function(r){switch(r){case 5126:return dC;case 35664:return pC;case 35665:return fC;case 35666:return mC;case 35674:return gC;case 35675:return vC;case 35676:return yC;case 5124:case 35670:return xC;case 35667:case 35671:return _C;case 35668:case 35672:return bC;case 35669:case 35673:return MC;case 5125:return SC;case 36294:return wC;case 36295:return TC;case 36296:return EC;case 35678:case 36198:case 36298:case 36306:case 35682:return AC;case 35679:case 36299:case 36307:return CC;case 35680:case 36300:case 36308:case 36293:return RC;case 36289:case 36303:case 36311:case 36292:return PC}})(n.type)}},Hp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,n[o.id],i)}}},zp=/(\w+)(\])?(\[|\.)?/g;us=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(n,r);LC(s,e.getUniformLocation(n,s.name),this)}}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){let o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in n&&i.push(a)}return i}};IC=0,jy=new Ge;Xc=new j;FC=/^[ \t]*#include +<([\w\d./]+)>/gm;kC=new Map;BC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;GC=0,jp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Xp(e),n.set(e,i)),i}},Xp=class{constructor(e){this.id=GC++,this.code=e,this.usedTimes=0}};YC=0;QC={[Ec]:Ac,[Cc]:Lc,[Rc]:Ic,[Aa]:Pc,[Ac]:Ec,[Lc]:Cc,[Ic]:Rc,[Pc]:Aa};qp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new ga(e.texture);e.depthNear===n.depthNear&&e.depthFar===n.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new Et({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new mt(new Bt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yp=class extends Zn{constructor(e,n){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,g=null,v=typeof XRWebGLBinding<"u",f=new qp,m={},y=n.getContextAttributes(),x=null,b=null,M=[],S=[],P=new be,R=null,C=new kt;C.viewport=new ot;let D=new kt;D.viewport=new ot;let $=[C,D],V=new Tc,re=null,z=null;function Y(K){let H=S.indexOf(K.inputSource);if(H===-1)return;let ee=M[H];ee!==void 0&&(ee.update(K.inputSource,K.frame,c||a),ee.dispatchEvent({type:K.type,data:K.inputSource}))}function te(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",te),r.removeEventListener("inputsourceschange",he);for(let K=0;K<M.length;K++){let H=S[K];H!==null&&(S[K]=null,M[K].disconnect(H))}re=null,z=null,f.reset();for(let K in m)delete m[K];e.setRenderTarget(x),p=null,h=null,d=null,r=null,b=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}function he(K){for(let H=0;H<K.removed.length;H++){let ee=K.removed[H],pe=S.indexOf(ee);pe>=0&&(S[pe]=null,M[pe].disconnect(ee))}for(let H=0;H<K.added.length;H++){let ee=K.added[H],pe=S.indexOf(ee);if(pe===-1){for(let w=0;w<M.length;w++){if(w>=S.length){S.push(ee),pe=w;break}if(S[w]===null){S[w]=ee,pe=w;break}}if(pe===-1)break}let Q=M[pe];Q&&Q.connect(ee)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let H=M[K];return H===void 0&&(H=new es,M[K]=H),H.getTargetRaySpace()},this.getControllerGrip=function(K){let H=M[K];return H===void 0&&(H=new es,M[K]=H),H.getGripSpace()},this.getHand=function(K){let H=M[K];return H===void 0&&(H=new es,M[K]=H),H.getHandSpace()},this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,n)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",te),r.addEventListener("inputsourceschange",he),y.xrCompatible!==!0&&await n.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(P),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,ee=null,pe=null;y.depth&&(pe=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,H=y.stencil?La:Pa,ee=y.stencil?ls:or);let Q={colorFormat:n.RGBA8,depthFormat:pe,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Q),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new on(h.textureWidth,h.textureHeight,{format:wn,type:ii,depthTexture:new tr(h.textureWidth,h.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let H={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,H),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new on(p.framebufferWidth,p.framebufferHeight,{format:wn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let B=new j,ne=new j;function ce(K,H){H===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(H.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let H=K.near,ee=K.far;f.texture!==null&&(f.depthNear>0&&(H=f.depthNear),f.depthFar>0&&(ee=f.depthFar)),V.near=D.near=C.near=H,V.far=D.far=C.far=ee,re===V.near&&z===V.far||(r.updateRenderState({depthNear:V.near,depthFar:V.far}),re=V.near,z=V.far),V.layers.mask=6|K.layers.mask,C.layers.mask=3&V.layers.mask,D.layers.mask=5&V.layers.mask;let pe=K.parent,Q=V.cameras;ce(V,pe);for(let w=0;w<Q.length;w++)ce(Q[w],pe);Q.length===2?(function(w,T,G){B.setFromMatrixPosition(T.matrixWorld),ne.setFromMatrixPosition(G.matrixWorld);let F=B.distanceTo(ne),_=T.projectionMatrix.elements,A=G.projectionMatrix.elements,k=_[14]/(_[10]-1),L=_[14]/(_[10]+1),E=(_[9]+1)/_[5],N=(_[9]-1)/_[5],q=(_[8]-1)/_[0],I=(A[8]+1)/A[0],X=k*q,Z=k*I,le=F/(-q+I),fe=le*-q;if(T.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(fe),w.translateZ(le),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),_[10]===-1)w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let Me=k+le,Ee=L+le,_e=X-fe,Ce=Z+(F-fe),ve=E*L/Ee*Me,ye=N*L/Ee*Me;w.projectionMatrix.makePerspective(_e,Ce,ve,ye,Me,Ee),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}})(V,C,D):V.projectionMatrix.copy(C.projectionMatrix),(function(w,T,G){G===null?w.matrix.copy(T.matrixWorld):(w.matrix.copy(G.matrixWorld),w.matrix.invert(),w.matrix.multiply(T.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrixInverse.copy(T.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*Jr*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(K,V,pe)},this.getCamera=function(){return V},this.getFoveation=function(){if(h!==null||p!==null)return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(V)},this.getCameraTexture=function(K){return m[K]};let ae=null,se=new ex;se.setAnimationLoop(function(K,H){if(u=H.getViewerPose(c||a),g=H,u!==null){let ee=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let pe=!1;ee.length!==V.cameras.length&&(V.cameras.length=0,pe=!0);for(let w=0;w<ee.length;w++){let T=ee[w],G=null;if(p!==null)G=p.getViewport(T);else{let _=d.getViewSubImage(h,T);G=_.viewport,w===0&&(e.setRenderTargetTextures(b,_.colorTexture,_.depthStencilTexture),e.setRenderTarget(b))}let F=$[w];F===void 0&&(F=new kt,F.layers.enable(w),F.viewport=new ot,$[w]=F),F.matrix.fromArray(T.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(T.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(G.x,G.y,G.width,G.height),w===0&&(V.matrix.copy(F.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),pe===!0&&V.cameras.push(F)}let Q=r.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let w=d.getDepthInformation(ee[0]);w&&w.isValid&&w.texture&&f.init(w,r.renderState)}if(Q&&Q.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let w=0;w<ee.length;w++){let T=ee[w].camera;if(T){let G=m[T];G||(G=new ga,m[T]=G);let F=d.getCameraImage(T);G.sourceTexture=F}}}}for(let ee=0;ee<M.length;ee++){let pe=S[ee],Q=M[ee];pe!==null&&Q!==void 0&&Q.update(pe,H,c||a)}ae&&ae(K,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),g=null}),this.setAnimationLoop=function(K){ae=K},this.dispose=function(){}}},pr=new un,iR=new Ue;aR=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),ri=null,$c=class{constructor(e={}){let{canvas:n=wy(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Set([Jd,Zd,zc]),v=new Set([ii,or,os,ls,kc,Oc]),f=new Uint32Array(4),m=new Int32Array(4),y=null,x=null,b=[],M=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,P=!1;this._outputColorSpace=$t;let R=0,C=0,D=null,$=-1,V=null,re=new ot,z=new ot,Y=null,te=new Qe(0),he=0,B=n.width,ne=n.height,ce=1,ae=null,se=null,K=new ot(0,0,B,ne),H=new ot(0,0,B,ne),ee=!1,pe=new Qi,Q=!1,w=!1,T=new Ue,G=new j,F=new ot,_={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},A=!1;function k(){return D===null?ce:1}let L,E,N,q,I,X,Z,le,fe,Me,Ee,_e,Ce,ve,ye,W,ie,J,ge,Se,Pe,Re,Fe,He,U=i;function it(O,ue){return n.getContext(O,ue)}try{let O={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"181"}`),n.addEventListener("webglcontextlost",we,!1),n.addEventListener("webglcontextrestored",Ke,!1),n.addEventListener("webglcontextcreationerror",ut,!1),U===null){let ue="webgl2";if(U=it(ue,O),U===null)throw it(ue)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw O("WebGLRenderer: "+O.message),O}function lt(){L=new V3(U),L.init(),Re=new nR(U,L),E=new F3(U,L,e,Re),N=new eR(U,L),E.reversedDepthBuffer&&h&&N.buffers.depth.setReversed(!0),q=new W3(U),I=new WC,X=new tR(U,L,N,I,E,Re,q),Z=new O3(S),le=new z3(S),fe=new L3(U),Fe=new N3(U,fe),Me=new G3(U,fe,q,Fe),Ee=new X3(U,Me,fe,q),ge=new j3(U,E,X),W=new k3(I),_e=new HC(S,Z,le,L,E,Fe,W),Ce=new rR(S,I),ve=new XC,ye=new ZC(L),J=new D3(S,Z,le,N,Ee,p,l),ie=new JC(S,Ee,E),He=new sR(U,q,E,N),Se=new U3(U,L,q),Pe=new H3(U,L,q),q.programs=_e.programs,S.capabilities=E,S.extensions=L,S.properties=I,S.renderLists=ve,S.shadowMap=ie,S.state=N,S.info=q}lt();let oe=new Yp(S,U);function we(O){O.preventDefault(),Pp("WebGLRenderer: Context Lost."),P=!0}function Ke(){Pp("WebGLRenderer: Context Restored."),P=!1;let O=q.autoReset,ue=ie.enabled,me=ie.autoUpdate,xe=ie.needsUpdate,de=ie.type;lt(),q.autoReset=O,ie.enabled=ue,ie.autoUpdate=me,ie.needsUpdate=xe,ie.type=de}function ut(O){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function zn(O){let ue=O.target;ue.removeEventListener("dispose",zn),(function(me){(function(xe){let de=I.get(xe).programs;de!==void 0&&(de.forEach(function(Te){_e.releaseProgram(Te)}),xe.isShaderMaterial&&_e.releaseShaderCache(xe))})(me),I.remove(me)})(ue)}function Tn(O,ue,me){O.transparent===!0&&O.side===kn&&O.forceSinglePass===!1?(O.side=en,O.needsUpdate=!0,ka(O,ue,me),O.side=rs,O.needsUpdate=!0,ka(O,ue,me),O.side=kn):ka(O,ue,me)}this.xr=oe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let O=L.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=L.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(O){O!==void 0&&(ce=O,this.setSize(B,ne,!1))},this.getSize=function(O){return O.set(B,ne)},this.setSize=function(O,ue,me=!0){oe.isPresenting?ke("WebGLRenderer: Can't change size while VR device is presenting."):(B=O,ne=ue,n.width=Math.floor(O*ce),n.height=Math.floor(ue*ce),me===!0&&(n.style.width=O+"px",n.style.height=ue+"px"),this.setViewport(0,0,O,ue))},this.getDrawingBufferSize=function(O){return O.set(B*ce,ne*ce).floor()},this.setDrawingBufferSize=function(O,ue,me){B=O,ne=ue,ce=me,n.width=Math.floor(O*me),n.height=Math.floor(ue*me),this.setViewport(0,0,O,ue)},this.getCurrentViewport=function(O){return O.copy(re)},this.getViewport=function(O){return O.copy(K)},this.setViewport=function(O,ue,me,xe){O.isVector4?K.set(O.x,O.y,O.z,O.w):K.set(O,ue,me,xe),N.viewport(re.copy(K).multiplyScalar(ce).round())},this.getScissor=function(O){return O.copy(H)},this.setScissor=function(O,ue,me,xe){O.isVector4?H.set(O.x,O.y,O.z,O.w):H.set(O,ue,me,xe),N.scissor(z.copy(H).multiplyScalar(ce).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(O){N.setScissorTest(ee=O)},this.setOpaqueSort=function(O){ae=O},this.setTransparentSort=function(O){se=O},this.getClearColor=function(O){return O.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor(...arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha(...arguments)},this.clear=function(O=!0,ue=!0,me=!0){let xe=0;if(O){let de=!1;if(D!==null){let Te=D.texture.format;de=g.has(Te)}if(de){let Te=D.texture.type,Le=v.has(Te),Ie=J.getClearColor(),De=J.getClearAlpha(),Oe=Ie.r,ze=Ie.g,Be=Ie.b;Le?(f[0]=Oe,f[1]=ze,f[2]=Be,f[3]=De,U.clearBufferuiv(U.COLOR,0,f)):(m[0]=Oe,m[1]=ze,m[2]=Be,m[3]=De,U.clearBufferiv(U.COLOR,0,m))}else xe|=U.COLOR_BUFFER_BIT}ue&&(xe|=U.DEPTH_BUFFER_BIT),me&&(xe|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",we,!1),n.removeEventListener("webglcontextrestored",Ke,!1),n.removeEventListener("webglcontextcreationerror",ut,!1),J.dispose(),ve.dispose(),ye.dispose(),I.dispose(),Z.dispose(),le.dispose(),Ee.dispose(),Fe.dispose(),He.dispose(),_e.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",vs),oe.removeEventListener("sessionend",St),Rt.stop()},this.renderBufferDirect=function(O,ue,me,xe,de,Te){ue===null&&(ue=_);let Le=de.isMesh&&de.matrixWorld.determinant()<0,Ie=(function(Ze,pt,It,qe,Ve){pt.isScene!==!0&&(pt=_),X.resetTextureUnits();let dn=pt.fog,eu=qe.isMeshStandardMaterial?pt.environment:null,Oa=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:$i,si=(qe.isMeshStandardMaterial?le:Z).get(qe.envMap||eu),En=qe.vertexColors===!0&&!!It.attributes.color&&It.attributes.color.itemSize===4,gr=!!It.attributes.tangent&&(!!qe.normalMap||qe.anisotropy>0),Vn=!!It.morphAttributes.position,tu=!!It.morphAttributes.normal,vr=!!It.morphAttributes.color,sf=ni;qe.toneMapped&&(D!==null&&D.isXRRenderTarget!==!0||(sf=S.toneMapping));let af=It.morphAttributes.position||It.morphAttributes.normal||It.morphAttributes.color,Nx=af!==void 0?af.length:0,Je=I.get(qe),Ux=x.state.lights;if(Q===!0&&(w===!0||Ze!==V)){let tn=Ze===V&&qe.id===$;W.setState(qe,Ze,tn)}let pn=!1;qe.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==Ux.state.version||Je.outputColorSpace!==Oa||Ve.isBatchedMesh&&Je.batching===!1?pn=!0:Ve.isBatchedMesh||Je.batching!==!0?Ve.isBatchedMesh&&Je.batchingColor===!0&&Ve.colorTexture===null||Ve.isBatchedMesh&&Je.batchingColor===!1&&Ve.colorTexture!==null||Ve.isInstancedMesh&&Je.instancing===!1?pn=!0:Ve.isInstancedMesh||Je.instancing!==!0?Ve.isSkinnedMesh&&Je.skinning===!1?pn=!0:Ve.isSkinnedMesh||Je.skinning!==!0?Ve.isInstancedMesh&&Je.instancingColor===!0&&Ve.instanceColor===null||Ve.isInstancedMesh&&Je.instancingColor===!1&&Ve.instanceColor!==null||Ve.isInstancedMesh&&Je.instancingMorph===!0&&Ve.morphTexture===null||Ve.isInstancedMesh&&Je.instancingMorph===!1&&Ve.morphTexture!==null||Je.envMap!==si||qe.fog===!0&&Je.fog!==dn?pn=!0:Je.numClippingPlanes===void 0||Je.numClippingPlanes===W.numPlanes&&Je.numIntersection===W.numIntersection?(Je.vertexAlphas!==En||Je.vertexTangents!==gr||Je.morphTargets!==Vn||Je.morphNormals!==tu||Je.morphColors!==vr||Je.toneMapping!==sf||Je.morphTargetsCount!==Nx)&&(pn=!0):pn=!0:pn=!0:pn=!0:pn=!0:(pn=!0,Je.__version=qe.version);let Ii=Je.currentProgram;pn===!0&&(Ii=ka(qe,pt,Ve));let of=!1,xs=!1,nu=!1,xt=Ii.getUniforms(),An=Je.uniforms;if(N.useProgram(Ii.program)&&(of=!0,xs=!0,nu=!0),qe.id!==$&&($=qe.id,xs=!0),of||V!==Ze){N.buffers.depth.getReversed()&&Ze.reversedDepth!==!0&&(Ze._reversedDepth=!0,Ze.updateProjectionMatrix()),xt.setValue(U,"projectionMatrix",Ze.projectionMatrix),xt.setValue(U,"viewMatrix",Ze.matrixWorldInverse);let tn=xt.map.cameraPosition;tn!==void 0&&tn.setValue(U,G.setFromMatrixPosition(Ze.matrixWorld)),E.logarithmicDepthBuffer&&xt.setValue(U,"logDepthBufFC",2/(Math.log(Ze.far+1)/Math.LN2)),(qe.isMeshPhongMaterial||qe.isMeshToonMaterial||qe.isMeshLambertMaterial||qe.isMeshBasicMaterial||qe.isMeshStandardMaterial||qe.isShaderMaterial)&&xt.setValue(U,"isOrthographic",Ze.isOrthographicCamera===!0),V!==Ze&&(V=Ze,xs=!0,nu=!0)}if(Ve.isSkinnedMesh){xt.setOptional(U,Ve,"bindMatrix"),xt.setOptional(U,Ve,"bindMatrixInverse");let tn=Ve.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),xt.setValue(U,"boneTexture",tn.boneTexture,X))}Ve.isBatchedMesh&&(xt.setOptional(U,Ve,"batchingTexture"),xt.setValue(U,"batchingTexture",Ve._matricesTexture,X),xt.setOptional(U,Ve,"batchingIdTexture"),xt.setValue(U,"batchingIdTexture",Ve._indirectTexture,X),xt.setOptional(U,Ve,"batchingColorTexture"),Ve._colorsTexture!==null&&xt.setValue(U,"batchingColorTexture",Ve._colorsTexture,X));let iu=It.morphAttributes;iu.position===void 0&&iu.normal===void 0&&iu.color===void 0||ge.update(Ve,It,Ii),(xs||Je.receiveShadow!==Ve.receiveShadow)&&(Je.receiveShadow=Ve.receiveShadow,xt.setValue(U,"receiveShadow",Ve.receiveShadow)),qe.isMeshGouraudMaterial&&qe.envMap!==null&&(An.envMap.value=si,An.flipEnvMap.value=si.isCubeTexture&&si.isRenderTargetTexture===!1?-1:1),qe.isMeshStandardMaterial&&qe.envMap===null&&pt.environment!==null&&(An.envMapIntensity.value=pt.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=(ri===null&&(ri=new Ji(aR,32,32,Kd,lr),ri.minFilter=Ht,ri.magFilter=Ht,ri.wrapS=Mi,ri.wrapT=Mi,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri)),xs&&(xt.setValue(U,"toneMappingExposure",S.toneMappingExposure),Je.needsLights&&(fn=nu,(Cn=An).ambientLightColor.needsUpdate=fn,Cn.lightProbe.needsUpdate=fn,Cn.directionalLights.needsUpdate=fn,Cn.directionalLightShadows.needsUpdate=fn,Cn.pointLights.needsUpdate=fn,Cn.pointLightShadows.needsUpdate=fn,Cn.spotLights.needsUpdate=fn,Cn.spotLightShadows.needsUpdate=fn,Cn.rectAreaLights.needsUpdate=fn,Cn.hemisphereLights.needsUpdate=fn),dn&&qe.fog===!0&&Ce.refreshFogUniforms(An,dn),Ce.refreshMaterialUniforms(An,qe,ce,ne,x.state.transmissionRenderTarget[Ze.id]),us.upload(U,nf(Je),An,X));var Cn,fn;if(qe.isShaderMaterial&&qe.uniformsNeedUpdate===!0&&(us.upload(U,nf(Je),An,X),qe.uniformsNeedUpdate=!1),qe.isSpriteMaterial&&xt.setValue(U,"center",Ve.center),xt.setValue(U,"modelViewMatrix",Ve.modelViewMatrix),xt.setValue(U,"normalMatrix",Ve.normalMatrix),xt.setValue(U,"modelMatrix",Ve.matrixWorld),qe.isShaderMaterial||qe.isRawShaderMaterial){let tn=qe.uniformsGroups;for(let ru=0,Fx=tn.length;ru<Fx;ru++){let lf=tn[ru];He.update(lf,Ii),He.bind(lf,Ii)}}return Ii})(O,ue,me,xe,de);N.setMaterial(xe,Le);let De=me.index,Oe=1;if(xe.wireframe===!0){if(De=Me.getWireframeAttribute(me),De===void 0)return;Oe=2}let ze=me.drawRange,Be=me.attributes.position,Xe=ze.start*Oe,ht=(ze.start+ze.count)*Oe;Te!==null&&(Xe=Math.max(Xe,Te.start*Oe),ht=Math.min(ht,(Te.start+Te.count)*Oe)),De!==null?(Xe=Math.max(Xe,0),ht=Math.min(ht,De.count)):Be!=null&&(Xe=Math.max(Xe,0),ht=Math.min(ht,Be.count));let wt=ht-Xe;if(wt<0||wt===1/0)return;let yt;Fe.setup(de,xe,Ie,me,De);let dt=Se;if(De!==null&&(yt=fe.get(De),dt=Pe,dt.setIndex(yt)),de.isMesh)xe.wireframe===!0?(N.setLineWidth(xe.wireframeLinewidth*k()),dt.setMode(U.LINES)):dt.setMode(U.TRIANGLES);else if(de.isLine){let Ze=xe.linewidth;Ze===void 0&&(Ze=1),N.setLineWidth(Ze*k()),de.isLineSegments?dt.setMode(U.LINES):de.isLineLoop?dt.setMode(U.LINE_LOOP):dt.setMode(U.LINE_STRIP)}else de.isPoints?dt.setMode(U.POINTS):de.isSprite&&dt.setMode(U.TRIANGLES);if(de.isBatchedMesh)if(de._multiDrawInstances!==null)Zr("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount,de._multiDrawInstances);else if(L.get("WEBGL_multi_draw"))dt.renderMultiDraw(de._multiDrawStarts,de._multiDrawCounts,de._multiDrawCount);else{let Ze=de._multiDrawStarts,pt=de._multiDrawCounts,It=de._multiDrawCount,qe=De?fe.get(De).bytesPerElement:1,Ve=I.get(xe).currentProgram.getUniforms();for(let dn=0;dn<It;dn++)Ve.setValue(U,"_gl_DrawID",dn),dt.render(Ze[dn]/qe,pt[dn])}else if(de.isInstancedMesh)dt.renderInstances(Xe,wt,de.count);else if(me.isInstancedBufferGeometry){let Ze=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,pt=Math.min(me.instanceCount,Ze);dt.renderInstances(Xe,wt,pt)}else dt.render(Xe,wt)},this.compile=function(O,ue,me=null){me===null&&(me=O),x=ye.get(me),x.init(ue),M.push(x),me.traverseVisible(function(de){de.isLight&&de.layers.test(ue.layers)&&(x.pushLight(de),de.castShadow&&x.pushShadow(de))}),O!==me&&O.traverseVisible(function(de){de.isLight&&de.layers.test(ue.layers)&&(x.pushLight(de),de.castShadow&&x.pushShadow(de))}),x.setupLights();let xe=new Set;return O.traverse(function(de){if(!(de.isMesh||de.isPoints||de.isLine||de.isSprite))return;let Te=de.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){let Ie=Te[Le];Tn(Ie,me,de),xe.add(Ie)}else Tn(Te,me,de),xe.add(Te)}),x=M.pop(),xe},this.compileAsync=function(O,ue,me=null){let xe=this.compile(O,ue,me);return new Promise(de=>{function Te(){xe.forEach(function(Le){I.get(Le).currentProgram.isReady()&&xe.delete(Le)}),xe.size!==0?setTimeout(Te,10):de(O)}L.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Li=null;function vs(){Rt.stop()}function St(){Rt.start()}let Rt=new ex;function ys(O,ue,me,xe){if(O.visible===!1)return;if(O.layers.test(ue.layers)){if(O.isGroup)me=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(ue);else if(O.isLight)x.pushLight(O),O.castShadow&&x.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||pe.intersectsSprite(O)){xe&&F.setFromMatrixPosition(O.matrixWorld).applyMatrix4(T);let Te=Ee.update(O),Le=O.material;Le.visible&&y.push(O,Te,Le,me,F.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||pe.intersectsObject(O))){let Te=Ee.update(O),Le=O.material;if(xe&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),F.copy(O.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),F.copy(Te.boundingSphere.center)),F.applyMatrix4(O.matrixWorld).applyMatrix4(T)),Array.isArray(Le)){let Ie=Te.groups;for(let De=0,Oe=Ie.length;De<Oe;De++){let ze=Ie[De],Be=Le[ze.materialIndex];Be&&Be.visible&&y.push(O,Te,Be,me,F.z,ze)}}else Le.visible&&y.push(O,Te,Le,me,F.z,null)}}let de=O.children;for(let Te=0,Le=de.length;Te<Le;Te++)ys(de[Te],ue,me,xe)}function mr(O,ue,me,xe){let{opaque:de,transmissive:Te,transparent:Le}=O;x.setupLightsView(me),Q===!0&&W.setGlobalState(S.clippingPlanes,me),xe&&N.viewport(re.copy(xe)),de.length>0&&Fa(de,ue,me),Te.length>0&&Fa(Te,ue,me),Le.length>0&&Fa(Le,ue,me),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function ef(O,ue,me,xe){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[xe.id]===void 0&&(x.state.transmissionRenderTarget[xe.id]=new on(1,1,{generateMipmaps:!0,type:L.has("EXT_color_buffer_half_float")||L.has("EXT_color_buffer_float")?lr:ii,minFilter:Mn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let de=x.state.transmissionRenderTarget[xe.id],Te=xe.viewport||re;de.setSize(Te.z*S.transmissionResolutionScale,Te.w*S.transmissionResolutionScale);let Le=S.getRenderTarget(),Ie=S.getActiveCubeFace(),De=S.getActiveMipmapLevel();S.setRenderTarget(de),S.getClearColor(te),he=S.getClearAlpha(),he<1&&S.setClearColor(16777215,.5),S.clear(),A&&J.render(me);let Oe=S.toneMapping;S.toneMapping=ni;let ze=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),x.setupLightsView(xe),Q===!0&&W.setGlobalState(S.clippingPlanes,xe),Fa(O,me,xe),X.updateMultisampleRenderTarget(de),X.updateRenderTargetMipmap(de),L.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Xe=0,ht=ue.length;Xe<ht;Xe++){let wt=ue[Xe],{object:yt,geometry:dt,material:Ze,group:pt}=wt;if(Ze.side===kn&&yt.layers.test(xe.layers)){let It=Ze.side;Ze.side=en,Ze.needsUpdate=!0,tf(yt,me,xe,dt,Ze,pt),Ze.side=It,Ze.needsUpdate=!0,Be=!0}}Be===!0&&(X.updateMultisampleRenderTarget(de),X.updateRenderTargetMipmap(de))}S.setRenderTarget(Le,Ie,De),S.setClearColor(te,he),ze!==void 0&&(xe.viewport=ze),S.toneMapping=Oe}function Fa(O,ue,me){let xe=ue.isScene===!0?ue.overrideMaterial:null;for(let de=0,Te=O.length;de<Te;de++){let Le=O[de],{object:Ie,geometry:De,group:Oe}=Le,ze=Le.material;ze.allowOverride===!0&&xe!==null&&(ze=xe),Ie.layers.test(me.layers)&&tf(Ie,ue,me,De,ze,Oe)}}function tf(O,ue,me,xe,de,Te){O.onBeforeRender(S,ue,me,xe,de,Te),O.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),de.onBeforeRender(S,ue,me,xe,O,Te),de.transparent===!0&&de.side===kn&&de.forceSinglePass===!1?(de.side=en,de.needsUpdate=!0,S.renderBufferDirect(me,ue,xe,de,O,Te),de.side=rs,de.needsUpdate=!0,S.renderBufferDirect(me,ue,xe,de,O,Te),de.side=kn):S.renderBufferDirect(me,ue,xe,de,O,Te),O.onAfterRender(S,ue,me,xe,de,Te)}function ka(O,ue,me){ue.isScene!==!0&&(ue=_);let xe=I.get(O),de=x.state.lights,Te=x.state.shadowsArray,Le=de.state.version,Ie=_e.getParameters(O,de.state,Te,ue,me),De=_e.getProgramCacheKey(Ie),Oe=xe.programs;xe.environment=O.isMeshStandardMaterial?ue.environment:null,xe.fog=ue.fog,xe.envMap=(O.isMeshStandardMaterial?le:Z).get(O.envMap||xe.environment),xe.envMapRotation=xe.environment!==null&&O.envMap===null?ue.environmentRotation:O.envMapRotation,Oe===void 0&&(O.addEventListener("dispose",zn),Oe=new Map,xe.programs=Oe);let ze=Oe.get(De);if(ze!==void 0){if(xe.currentProgram===ze&&xe.lightsStateVersion===Le)return rf(O,Ie),ze}else Ie.uniforms=_e.getUniforms(O),O.onBeforeCompile(Ie,S),ze=_e.acquireProgram(Ie,De),Oe.set(De,ze),xe.uniforms=Ie.uniforms;let Be=xe.uniforms;return(O.isShaderMaterial||O.isRawShaderMaterial)&&O.clipping!==!0||(Be.clippingPlanes=W.uniform),rf(O,Ie),xe.needsLights=(function(Xe){return Xe.isMeshLambertMaterial||Xe.isMeshToonMaterial||Xe.isMeshPhongMaterial||Xe.isMeshStandardMaterial||Xe.isShadowMaterial||Xe.isShaderMaterial&&Xe.lights===!0})(O),xe.lightsStateVersion=Le,xe.needsLights&&(Be.ambientLightColor.value=de.state.ambient,Be.lightProbe.value=de.state.probe,Be.directionalLights.value=de.state.directional,Be.directionalLightShadows.value=de.state.directionalShadow,Be.spotLights.value=de.state.spot,Be.spotLightShadows.value=de.state.spotShadow,Be.rectAreaLights.value=de.state.rectArea,Be.ltc_1.value=de.state.rectAreaLTC1,Be.ltc_2.value=de.state.rectAreaLTC2,Be.pointLights.value=de.state.point,Be.pointLightShadows.value=de.state.pointShadow,Be.hemisphereLights.value=de.state.hemi,Be.directionalShadowMap.value=de.state.directionalShadowMap,Be.directionalShadowMatrix.value=de.state.directionalShadowMatrix,Be.spotShadowMap.value=de.state.spotShadowMap,Be.spotLightMatrix.value=de.state.spotLightMatrix,Be.spotLightMap.value=de.state.spotLightMap,Be.pointShadowMap.value=de.state.pointShadowMap,Be.pointShadowMatrix.value=de.state.pointShadowMatrix),xe.currentProgram=ze,xe.uniformsList=null,ze}function nf(O){if(O.uniformsList===null){let ue=O.currentProgram.getUniforms();O.uniformsList=us.seqWithValue(ue.seq,O.uniforms)}return O.uniformsList}function rf(O,ue){let me=I.get(O);me.outputColorSpace=ue.outputColorSpace,me.batching=ue.batching,me.batchingColor=ue.batchingColor,me.instancing=ue.instancing,me.instancingColor=ue.instancingColor,me.instancingMorph=ue.instancingMorph,me.skinning=ue.skinning,me.morphTargets=ue.morphTargets,me.morphNormals=ue.morphNormals,me.morphColors=ue.morphColors,me.morphTargetsCount=ue.morphTargetsCount,me.numClippingPlanes=ue.numClippingPlanes,me.numIntersection=ue.numClipIntersection,me.vertexAlphas=ue.vertexAlphas,me.vertexTangents=ue.vertexTangents,me.toneMapping=ue.toneMapping}Rt.setAnimationLoop(function(O){Li&&Li(O)}),typeof self<"u"&&Rt.setContext(self),this.setAnimationLoop=function(O){Li=O,oe.setAnimationLoop(O),O===null?Rt.stop():Rt.start()},oe.addEventListener("sessionstart",vs),oe.addEventListener("sessionend",St),this.render=function(O,ue){if(ue!==void 0&&ue.isCamera!==!0)return void $e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(P===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ue.parent===null&&ue.matrixWorldAutoUpdate===!0&&ue.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(ue),ue=oe.getCamera()),O.isScene===!0&&O.onBeforeRender(S,O,ue,D),x=ye.get(O,M.length),x.init(ue),M.push(x),T.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),pe.setFromProjectionMatrix(T,Kn,ue.reversedDepth),w=this.localClippingEnabled,Q=W.init(this.clippingPlanes,w),y=ve.get(O,b.length),y.init(),b.push(y),oe.enabled===!0&&oe.isPresenting===!0){let Te=S.xr.getDepthSensingMesh();Te!==null&&ys(Te,ue,-1/0,S.sortObjects)}ys(O,ue,0,S.sortObjects),y.finish(),S.sortObjects===!0&&y.sort(ae,se),A=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,A&&J.addToRenderList(y,O),this.info.render.frame++,Q===!0&&W.beginShadows();let me=x.state.shadowsArray;ie.render(me,O,ue),Q===!0&&W.endShadows(),this.info.autoReset===!0&&this.info.reset();let xe=y.opaque,de=y.transmissive;if(x.setupLights(),ue.isArrayCamera){let Te=ue.cameras;if(de.length>0)for(let Le=0,Ie=Te.length;Le<Ie;Le++)ef(xe,de,O,Te[Le]);A&&J.render(O);for(let Le=0,Ie=Te.length;Le<Ie;Le++){let De=Te[Le];mr(y,O,De,De.viewport)}}else de.length>0&&ef(xe,de,O,ue),A&&J.render(O),mr(y,O,ue);D!==null&&C===0&&(X.updateMultisampleRenderTarget(D),X.updateRenderTargetMipmap(D)),O.isScene===!0&&O.onAfterRender(S,O,ue),Fe.resetDefaultState(),$=-1,V=null,M.pop(),M.length>0?(x=M[M.length-1],Q===!0&&W.setGlobalState(S.clippingPlanes,x.state.camera)):x=null,b.pop(),y=b.length>0?b[b.length-1]:null},this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(O,ue,me){let xe=I.get(O);xe.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,xe.__autoAllocateDepthBuffer===!1&&(xe.__useRenderToTexture=!1),I.get(O.texture).__webglTexture=ue,I.get(O.depthTexture).__webglTexture=xe.__autoAllocateDepthBuffer?void 0:me,xe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,ue){let me=I.get(O);me.__webglFramebuffer=ue,me.__useDefaultFramebuffer=ue===void 0};let Lx=U.createFramebuffer();this.setRenderTarget=function(O,ue=0,me=0){D=O,R=ue,C=me;let xe=!0,de=null,Te=!1,Le=!1;if(O){let Ie=I.get(O);if(Ie.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(U.FRAMEBUFFER,null),xe=!1;else if(Ie.__webglFramebuffer===void 0)X.setupRenderTarget(O);else if(Ie.__hasExternalTextures)X.rebindTextures(O,I.get(O.texture).__webglTexture,I.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let ze=O.depthTexture;if(Ie.__boundDepthTexture!==ze){if(ze!==null&&I.has(ze)&&(O.width!==ze.image.width||O.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(O)}}let De=O.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Le=!0);let Oe=I.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(de=Array.isArray(Oe[ue])?Oe[ue][me]:Oe[ue],Te=!0):de=O.samples>0&&X.useMultisampledRTT(O)===!1?I.get(O).__webglMultisampledFramebuffer:Array.isArray(Oe)?Oe[me]:Oe,re.copy(O.viewport),z.copy(O.scissor),Y=O.scissorTest}else re.copy(K).multiplyScalar(ce).floor(),z.copy(H).multiplyScalar(ce).floor(),Y=ee;if(me!==0&&(de=Lx),N.bindFramebuffer(U.FRAMEBUFFER,de)&&xe&&N.drawBuffers(O,de),N.viewport(re),N.scissor(z),N.setScissorTest(Y),Te){let Ie=I.get(O.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ie.__webglTexture,me)}else if(Le){let Ie=ue;for(let De=0;De<O.textures.length;De++){let Oe=I.get(O.textures[De]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+De,Oe.__webglTexture,me,Ie)}}else if(O!==null&&me!==0){let Ie=I.get(O.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ie.__webglTexture,me)}$=-1},this.readRenderTargetPixels=function(O,ue,me,xe,de,Te,Le,Ie=0){if(!O||!O.isWebGLRenderTarget)return void $e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=I.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Le!==void 0&&(De=De[Le]),De){N.bindFramebuffer(U.FRAMEBUFFER,De);try{let Oe=O.textures[Ie],ze=Oe.format,Be=Oe.type;if(!E.textureFormatReadable(ze))return void $e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!E.textureTypeReadable(Be))return void $e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ue>=0&&ue<=O.width-xe&&me>=0&&me<=O.height-de&&(O.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ie),U.readPixels(ue,me,xe,de,Re.convert(ze),Re.convert(Be),Te))}finally{let Oe=D!==null?I.get(D).__webglFramebuffer:null;N.bindFramebuffer(U.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(O,ue,me,xe,de,Te,Le,Ie=0){if(!O||!O.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=I.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Le!==void 0&&(De=De[Le]),De){if(ue>=0&&ue<=O.width-xe&&me>=0&&me<=O.height-de){N.bindFramebuffer(U.FRAMEBUFFER,De);let Oe=O.textures[Ie],ze=Oe.format,Be=Oe.type;if(!E.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!E.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Xe),U.bufferData(U.PIXEL_PACK_BUFFER,Te.byteLength,U.STREAM_READ),O.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ie),U.readPixels(ue,me,xe,de,Re.convert(ze),Re.convert(Be),0);let ht=D!==null?I.get(D).__webglFramebuffer:null;N.bindFramebuffer(U.FRAMEBUFFER,ht);let wt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Ty(U,wt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Xe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Te),U.deleteBuffer(Xe),U.deleteSync(wt),Te}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,ue=null,me=0){let xe=Math.pow(2,-me),de=Math.floor(O.image.width*xe),Te=Math.floor(O.image.height*xe),Le=ue!==null?ue.x:0,Ie=ue!==null?ue.y:0;X.setTexture2D(O,0),U.copyTexSubImage2D(U.TEXTURE_2D,me,0,0,Le,Ie,de,Te),N.unbindTexture()};let Ix=U.createFramebuffer(),Dx=U.createFramebuffer();this.copyTextureToTexture=function(O,ue,me=null,xe=null,de=0,Te=null){let Le,Ie,De,Oe,ze,Be,Xe,ht,wt;Te===null&&(de!==0?(Zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=de,de=0):Te=0);let yt=O.isCompressedTexture?O.mipmaps[Te]:O.image;if(me!==null)Le=me.max.x-me.min.x,Ie=me.max.y-me.min.y,De=me.isBox3?me.max.z-me.min.z:1,Oe=me.min.x,ze=me.min.y,Be=me.isBox3?me.min.z:0;else{let En=Math.pow(2,-de);Le=Math.floor(yt.width*En),Ie=Math.floor(yt.height*En),De=O.isDataArrayTexture?yt.depth:O.isData3DTexture?Math.floor(yt.depth*En):1,Oe=0,ze=0,Be=0}xe!==null?(Xe=xe.x,ht=xe.y,wt=xe.z):(Xe=0,ht=0,wt=0);let dt=Re.convert(ue.format),Ze=Re.convert(ue.type),pt;ue.isData3DTexture?(X.setTexture3D(ue,0),pt=U.TEXTURE_3D):ue.isDataArrayTexture||ue.isCompressedArrayTexture?(X.setTexture2DArray(ue,0),pt=U.TEXTURE_2D_ARRAY):(X.setTexture2D(ue,0),pt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,ue.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,ue.unpackAlignment);let It=U.getParameter(U.UNPACK_ROW_LENGTH),qe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ve=U.getParameter(U.UNPACK_SKIP_PIXELS),dn=U.getParameter(U.UNPACK_SKIP_ROWS),eu=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,yt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,yt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Oe),U.pixelStorei(U.UNPACK_SKIP_ROWS,ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Be);let Oa=O.isDataArrayTexture||O.isData3DTexture,si=ue.isDataArrayTexture||ue.isData3DTexture;if(O.isDepthTexture){let En=I.get(O),gr=I.get(ue),Vn=I.get(En.__renderTarget),tu=I.get(gr.__renderTarget);N.bindFramebuffer(U.READ_FRAMEBUFFER,Vn.__webglFramebuffer),N.bindFramebuffer(U.DRAW_FRAMEBUFFER,tu.__webglFramebuffer);for(let vr=0;vr<De;vr++)Oa&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,I.get(O).__webglTexture,de,Be+vr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,I.get(ue).__webglTexture,Te,wt+vr)),U.blitFramebuffer(Oe,ze,Le,Ie,Xe,ht,Le,Ie,U.DEPTH_BUFFER_BIT,U.NEAREST);N.bindFramebuffer(U.READ_FRAMEBUFFER,null),N.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(de!==0||O.isRenderTargetTexture||I.has(O)){let En=I.get(O),gr=I.get(ue);N.bindFramebuffer(U.READ_FRAMEBUFFER,Ix),N.bindFramebuffer(U.DRAW_FRAMEBUFFER,Dx);for(let Vn=0;Vn<De;Vn++)Oa?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,En.__webglTexture,de,Be+Vn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,En.__webglTexture,de),si?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gr.__webglTexture,Te,wt+Vn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gr.__webglTexture,Te),de!==0?U.blitFramebuffer(Oe,ze,Le,Ie,Xe,ht,Le,Ie,U.COLOR_BUFFER_BIT,U.NEAREST):si?U.copyTexSubImage3D(pt,Te,Xe,ht,wt+Vn,Oe,ze,Le,Ie):U.copyTexSubImage2D(pt,Te,Xe,ht,Oe,ze,Le,Ie);N.bindFramebuffer(U.READ_FRAMEBUFFER,null),N.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else si?O.isDataTexture||O.isData3DTexture?U.texSubImage3D(pt,Te,Xe,ht,wt,Le,Ie,De,dt,Ze,yt.data):ue.isCompressedArrayTexture?U.compressedTexSubImage3D(pt,Te,Xe,ht,wt,Le,Ie,De,dt,yt.data):U.texSubImage3D(pt,Te,Xe,ht,wt,Le,Ie,De,dt,Ze,yt):O.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Te,Xe,ht,Le,Ie,dt,Ze,yt.data):O.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Te,Xe,ht,yt.width,yt.height,dt,yt.data):U.texSubImage2D(U.TEXTURE_2D,Te,Xe,ht,Le,Ie,dt,Ze,yt);U.pixelStorei(U.UNPACK_ROW_LENGTH,It),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,qe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ve),U.pixelStorei(U.UNPACK_SKIP_ROWS,dn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,eu),Te===0&&ue.generateMipmaps&&U.generateMipmap(pt),N.unbindTexture()},this.initRenderTarget=function(O){I.get(O).__webglFramebuffer===void 0&&X.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?X.setTextureCube(O,0):O.isData3DTexture?X.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?X.setTexture2DArray(O,0):X.setTexture2D(O,0),N.unbindTexture()},this.resetState=function(){R=0,C=0,D=null,N.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),n.unpackColorSpace=nt._getUnpackColorSpace()}}});function sx(t){let e=Math.max(0,(Math.min(1,Math.abs(t))-.6)/.4);return Math.sign(t)*e*e}function ax(t,{x:e,y:n,edgeX:i=0,edgeY:r=0},s){t.position.set(16*e,355-8*n,1476+1.25*n),t.rotation.set(Math.atan2(8*n,1850),Math.atan2(16*e,1800),-.0018*e,"YXZ");let a=i*s.side,o=-r*(r<0?s.up:84),l=t.position.z-s.plateZ;t.translateX(a),t.translateY(o);let c=t.projectionMatrix.copy(s.projection);return c.elements[8]-=a*c.elements[0]/l,c.elements[9]-=o*c.elements[5]/l,t.projectionMatrixInverse.copy(c).invert(),t.updateMatrixWorld(!0),new Ue().multiplyMatrices(c,t.matrixWorldInverse)}function oR(t,e,n,i,r){let s=globalThis.DeviceOrientationEvent;if(!t||!s||!globalThis.isSecureContext||!navigator.maxTouchPoints)return;let a=new un,o=new Jt,l=new j,c=Math.PI/180,u,d;function h(){u=void 0,i()}function p(){clearTimeout(d),globalThis.removeEventListener("deviceorientation",v),t.setAttribute("aria-pressed","false"),h()}function g(y){return Math.sign(y)*Math.min(1,Math.max(0,(Math.abs(y)-.017)/.24))}function v({alpha:y,beta:x,gamma:b}){if(document.hidden||!Number.isFinite(x)||!Number.isFinite(b))return;d&&(clearTimeout(d),d=void 0),a.set(x*c,b*c,(y??0)*c,"ZXY"),o.setFromEuler(a),u??=o.clone().invert(),l.set(0,0,1).applyQuaternion(o).applyQuaternion(u);let M=(screen.orientation?.angle??globalThis.orientation??0)*c,S=Math.cos(M),P=Math.sin(M);n(g(S*l.x+P*l.y),g(P*l.x-S*l.y))}function f(){t.hidden=e.matches,t.hidden&&p()}f(),e.addEventListener("change",f),document.addEventListener("visibilitychange",h),screen.orientation?screen.orientation.addEventListener("change",h):globalThis.addEventListener("orientationchange",h);async function m(){if(s.requestPermission&&await s.requestPermission()!=="granted"){r("Motion access is off. Allow it to use Tilt.");return}e.matches||(h(),t.setAttribute("aria-pressed","true"),globalThis.addEventListener("deviceorientation",v),d=setTimeout(()=>{p(),r("No motion data. Check your browser\u2019s motion settings.")},3500))}t.parentElement.addEventListener("action",async()=>{if(t.getAttribute("aria-pressed")==="true")return p();if(!(t.disabled||e.matches)){t.disabled=!0;try{await m()}catch{p(),r("Tilt is unavailable in this browser.")}finally{t.disabled=!1}}})}function ox(t,e,n,i){let r=matchMedia("(prefers-reduced-motion: reduce)"),s=new be,a=new be,o=new be,l=new be,c=0;function u(){s.set(0,0),o.set(0,0),r.matches&&(a.copy(s),l.copy(o)),e()}return oR(n,r,(d,h)=>{s.set(d,h).multiplyScalar(.7),o.copy(s),e()},u,i),t.addEventListener("pointermove",d=>{r.matches||d.pointerType!=="mouse"||(s.set(2*d.clientX/innerWidth-1,2*d.clientY/innerHeight-1).clampScalar(-1,1),o.set(sx(s.x),sx(s.y)),e())}),t.addEventListener("pointerleave",d=>{d.pointerType!=="touch"&&u()}),window.addEventListener("blur",u),r.addEventListener("change",u),d=>{let h=Math.min(.05,(d-c)/1e3);c=d;let p=1-Math.exp(-h*7);return a.lerp(s,p),l.lerp(o,p),a.distanceToSquared(s)+l.distanceToSquared(o)<1e-6?(a.copy(s),l.copy(o)):e(),{x:a.x,y:a.y,edgeX:l.x,edgeY:l.y}}}var $p=Dt(()=>{fr()});function ux(){let t=[];function e(n,i,r="",s=lx,a=-1){t.push({x:n*Mt,y:i*Mt,width:(a<0?15.3:10)*Mt,label:r,tint:s,pad:a})}for(let n=0;n<8;n++)e(21.25+n*19.25,123.55);for(let n=0;n<25;n++){let i=Math.floor(n/5),r=n===20?[1,.41,.35]:lR[n-10]||lx;e(185.35+n%5*19.25,[26.75,46,65.25,104.3,123.55][i],cR[n],r)}for(let n=0;n<48;n++)e(17.2+n%12*13,150.65+Math.floor(n/12)*13,"",[.88,.885,.89],n);return{size:[282*Mt,Ua],display:[11.8,20.1,154,85.75].map(n=>n*Mt),dial:[223.95,170.15,22.25].map(n=>n*Mt),keys:t}}var Mt,Bn,Ri,cx,Ua,lx,lR,cR,Zc=Dt(()=>{Mt=2.6382978723404253,Bn={lid:2.4,case:16.8,foot:1.8,wheel:12,key:3.1},Ri=(Bn.lid+Bn.case)*Mt,cx=Ri+Bn.foot*Mt,Ua=207*Mt,lx=[.154,.158,.17],lR=[[.25,.93,.83],[1,.93,.53],[.88,.57,.92],[.42,.84,.93]],cR=["Instrument|Parameters","Perform","File","Config","Master","Sample|Loader","Sample|Playback","Sample|Editor","Sample|Recorder","Song","Note","Instrument","FX1","FX2","Pattern","Play","Paste/Copy","Home/Insert","\u2191","Backspace/Delete","Rec","Shift","\u2190","\u2193","\u2192"]});function Jc(t,e,n,i,r,s){let a=e+i,o=n+r;return t.moveTo(e+s,n),t.lineTo(a-s,n),t.quadraticCurveTo(a,n,a,n+s),t.lineTo(a,o-s),t.quadraticCurveTo(a,o,a-s,o),t.lineTo(e+s,o),t.quadraticCurveTo(e,o,e,o-s),t.lineTo(e,n+s),t.quadraticCurveTo(e,n,e+s,n),t}function Kp({size:[t,e],display:[n,i,r,s],keys:a},o){let l=o?.38:1.2,c=l+(o?0:.52),u=Jc(new Ai,c,-e+c,t-2*c,e-2*c,10.3-c),d=Bn.lid*Mt,h=o?d:Ri-d;if(o){u.holes.push(Jc(new Ei,n-1.08,-i-s-1.08,r+2.16,s+2.16,2.2));for(let g of a){let v=g.width+(g.pad<0?2.35:1.1);u.holes.push(Jc(new Ei,g.x-v/2,-g.y-v/2,v,v,g.pad<0?6:1.7))}}let p=new ir(u,{depth:h-2*l,bevelSize:l,bevelThickness:l,bevelSegments:3,curveSegments:5});return p.translate(0,0,l-(o?d:Ri)),p}function Zp(t){let e=[],n=[],i=[],r=Bn.key/(t?10:15.3),s=t?.044:.125,a=[[.5,-.16,s],[.5,0,s],[.492,r-.042,s],[.489,r-.023,s-.003],[.481,r-.01,s-.011],[.468,r-.002,s-.021],[.461,r,s-.028],[.387,r,s-.031]],o=32;for(let[u,[d,h,p]]of a.entries())for(let g=0;g<o;g++){let v=Math.floor(g/8),f=Math.PI/2*(v+g%8/7),m=(v===0||v===3?1:-1)*(d-p)+p*Math.cos(f),y=(v<2?1:-1)*(d-p)+p*Math.sin(f);if(e.push(m,y,h),i.push(m+.5,y+.5),u){let x=(u-1)*o+g,b=(u-1)*o+(g+1)%o;n.push(x,b,b+o,x,b+o,x+o)}}let l=e.length/3;for(let u=0;u<o;u++)n.push(l-o+u,l-o+(u+1)%o,l);e.push(0,0,r),i.push(.5,.5);let c=new at;return c.setIndex(n),c.setAttribute("position",new Ne(e,3)),c.setAttribute("uv",new Ne(i,2)),c.computeVertexNormals(),c}function hx(){let t=Bn.wheel/22.25,e=[[.28,-.04],[.28,.029],[.95,.029],[.985,.034],[.999,.047],[1,.057],[1,t-.025],[.998,t-.019],[.98,t-.002],[.974,t],[.01,t],[0,t]].map(([i,r])=>new be(i,r)),n=new is(e,384);return n.rotateX(Math.PI/2),n.computeVertexNormals(),n}function dx(t){let[e,n]=t.size,i=document.createElement("canvas"),r=5;i.width=Math.ceil(e*r),i.height=Math.ceil(n*r);let s=i.getContext("2d");s.scale(r*Mt,r*Mt),s.fillStyle="white",s.beginPath(),s.arc(14.15,9.65,3.38,0,2*Math.PI),s.fill(),s.globalCompositeOperation="destination-out",s.beginPath(),s.moveTo(12.86,12.15),s.lineTo(12.86,8.06),s.lineTo(14.52,8.06),s.bezierCurveTo(16.6,8.06,16.6,11.09,14.5,11.09),s.lineTo(13.81,11.09),s.closePath(),s.fill(),s.globalCompositeOperation="source-over",s.font='500 6.6px "Helvetica Neue", Arial, sans-serif',s.translate(20.25,0),s.scale(52.55/s.measureText("Polyend Tracker +").width,1),s.fillText("Polyend Tracker +",0,11.95);let a=document.createElement("canvas");a.width=a.height=2048;let o=a.getContext("2d");return o.fillStyle=o.strokeStyle="white",t.keys.slice(0,33).forEach(({label:l},c)=>{if(!l)return;o.save(),o.translate(c%8*256+3,Math.floor(c/8)*256+4);let u="\u2191\u2192\u2193\u2190";if(u.includes(l))o.translate(128,128),o.rotate(u.indexOf(l)*Math.PI/2),o.lineWidth=4.4,o.beginPath(),o.moveTo(0,25),o.lineTo(0,-24),o.moveTo(-20,-4),o.lineTo(0,-24),o.lineTo(20,-4),o.stroke();else{let p=function(g,v,f,m,y=208){o.font=m+'px "Helvetica Neue",Arial,sans-serif',o.fillText(g,v,f,y)},[d,h]=l.split("/");if(h)o.textAlign="right",p(d,233,65,40),o.textAlign="left",p(h,24,214,40);else{let g=d.split("|");g.length>1&&p(g[0],24,167,36),p(g.at(-1),24,214,g[0]==="Instrument"&&g.length===2?36:40)}}o.restore()}),[new er(i),new er(a),uR()]}function px(t){let e=new an;t.add(e),e.rotation.x=Math.PI/2,e.rotation.y=Math.PI,e.position.set(744,0,0);let n=744/980,i=p=>(p-8.5)*n,r=p=>(51.35-p)*n,s=new hn({color:4211016}),a=new hn({color:1645084}),o=new hn({color:197637});function l(p,g,v,f,m){let y=new mt(new ei(v*n,v*n,f+1.2,64),m);y.rotation.x=Math.PI/2,y.position.set(i(p),r(g),f/2-.6),e.add(y)}function c(p,g,v,f,m,y,x){let b=Jc(new Ai,-v*n/2,-f*n/2,v*n,f*n,y*n),M=new mt(new ir(b,{depth:m+1.2,bevelEnabled:!1}),x);M.position.set(i(p),r(g),-1.2),e.add(M)}for(let p of[107,159.5,211.5,263.5,316])l(p,82.5,11.7,.21,o),l(p,82.5,10.8,1.06,s),l(p,82.5,9.2,1.39,a),l(p,82.5,6,1.41,o);l(924.5,79,12.6,.05,o),l(924.5,79,10.5,1.86,s),l(820.4,79,3,.01,o),c(387.5,88.6,42.5,7.6,.03,1.7,o),c(387.5,88.6,38.7,3.2,1.06,.8,s),c(872.1,87.8,32.5,13.2,.26,6,s),c(872.1,87.8,29.3,10.9,.33,5,o),c(872.1,87.8,21.7,2.5,.38,1,s);let u=document.createElement("canvas");u.width=2940,u.height=60;let d=u.getContext("2d");d.scale(3,3),d.fillStyle="#0b0b0c",d.font="14px Arial",d.textAlign="center";for(let[p,g]of[[107,"Out"],[159.5,"Line In"],[211.5,"Mic"],[263.5,"MIDI Out"],[316,"MIDI In"],[387.5,"Micro SD"],[872.1,"USB"],[924.5,"Power"]])d.fillText(g,p-8.5,15,g==="Micro SD"?74:48);let h=new mt(new Bt(744,20*n),new hn({map:new er(u),transparent:!0,depthWrite:!1}));h.position.set(372,r(105),-.47),e.add(h)}function uR(){let e=new Uint8Array(1048576),n=808;function i(){return n=Math.imul(n,1664525)+1013904223>>>0,n>>>24}for(let s=0;s<512;s++){let a=i(),o=a;for(let l=0;l<512;l++){let c=4*(l+s*512);e[c]=i(),e[c+1]=i(),i()<10&&(o=i());let u=Math.min(1,(512-l)/12);e[c+2]=.82*(a+(o-a)*u)+.18*i(),e[c+3]=255}}let r=new Ji(e,512,512);return r.wrapS=r.wrapT=$r,r.generateMipmaps=!0,r.minFilter=Mn,r.magFilter=Ht,r.needsUpdate=!0,r}var fx=Dt(()=>{fr();Zc()});var ps,Qc=Dt(()=>{ps=`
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
`});function mx(t,e,[n,i,r]){let[s,a,o,l]=t.display,c={lcd:{value:e},printing:{value:n},markings:{value:i},aperture:{value:new ot(s+o/2,-a-l/2,o,l)},size:{value:new be(...t.size)},eye:{value:new j},toPlate:{value:new Ue},finishMap:{value:r},wheelFocus:{value:0},wheelCenter:{value:new be(t.dial[0],-t.dial[1])}};function u(d,h={}){return new Et({uniforms:c,vertexShader:hR,fragmentShader:dR+d,...h})}return{uniforms:c,metal:u(pR),enclosure:u(fR),caps:u(mR),encoder:u(gR),screen:u(yR),glass:u(xR,{transparent:!0,depthWrite:!1,blending:sr}),contact:u(vR,{transparent:!0,depthWrite:!1})}}var hR,dR,pR,fR,mR,gR,vR,yR,xR,gx=Dt(()=>{fr();Qc();hR=`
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
`,dR=ps+`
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
`,pR=`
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
`,fR=`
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
`,mR=`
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
`,gR=`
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
`,vR=`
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
`,yR=`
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
`,xR=`
  void main() {
    vec3 view=normalize(eye-p);
    float grazing=pow(max(0.,1.-abs(view.z)),2.);
    vec3 reflected = textureLod(lcd,tex,6.).rgb;
    float rim=boxDistance((tex-.5)*aperture.zw,aperture.zw*.5,1.);
    vec3 tint=textureLod(lcd,tex,3.).rgb;
    vec3 highlight=reflected*(.024+grazing*.4+.3*smoothstep(-1.,0.,rim));
    gl_FragColor=vec4(highlight+tint*.082,1.);
  }
`});function vx(t,e,n,i,r){let[s,a,o,l]=t.display,[c,u,d]=t.dial,h=new Zi,p=new an,g=new an;h.add(p),p.add(g),g.position.set(-372,Ua/2,0);function v(P,R,C=0,D=0,$=0){let V=new mt(P,R);return V.position.set(C,-D,$),g.add(V),V}let f=mx(t,e,dx(t)),m=f.uniforms;m.studio={value:r},m.projectionTex={value:n};let y=new hn({color:"#050608"});v(Kp(t,!0),f.metal),v(Kp(t,!1),f.enclosure);for(let P of[20.5,261.5])for(let R of[18,189]){let C=v(new ei(3.15*Mt,2.4*Mt,Bn.foot*Mt,48),y,P*Mt,R*Mt,-Ri-Bn.foot*Mt/2);C.rotation.x=Math.PI/2}px(g),v(new Jn(o+5,l+5,.4),y,s+o/2,a+l/2,-2.25),v(new Bt(o,l),f.screen,s+o/2,a+l/2,-1.82),v(new Bt(o+1,l+1),f.glass,s+o/2,a+l/2,-.28).renderOrder=2,v(hx(),f.encoder,c,u).scale.setScalar(d);let b=[];function M(P,R,C,D=!1){let $=new fa(P,R,C.length),V=[],re=[],z=[];return C.forEach(({x:Y,y:te,width:he,pad:B,tint:ne,slot:ce},ae)=>{let se=B>=0&&i.has(B),K=D?he*1.45:he,H=new Ue().makeScale(K,K,K);H.setPosition(Y,-te,D?.04:0),$.setMatrixAt(ae,H),V.push(ce,0,0,0),re.push(...ne),z.push(se?1:0)}),P.setAttribute("status",new Qn(new Float32Array(V),4)),P.setAttribute("resin",new Qn(new Float32Array(re),3)),P.setAttribute("guide",new Qn(new Float32Array(z),1)),g.add($),$}t.keys.forEach((P,R)=>b.push({...P,slot:P.pad>=0?-1:R})),M(Zp(!1),f.caps,b.slice(0,33));let S=M(Zp(!0),f.caps,b.slice(33));return b.push({x:c,y:u,width:2*d,pad:-1,tint:[0,0,0],slot:-2}),M(new Bt(1,1),f.contact,b,!0),{scene:h,pivot:p,root:g,uniforms:m,lights:S.geometry.getAttribute("guide")}}var yx=Dt(()=>{fr();fx();gx();Zc()});var Jp,xx,_x,bx,Mx=Dt(()=>{Qc();Jp=ps+`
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
`,xx=Jp+`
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
}`,_x=Jp+`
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
}`,bx=Jp+`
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
}`});function Sx(t,e){let n=new vt;n.anisotropy=4;let i,r=-1/0,s=0,a=1,o=l=>Ci.smoothstep(l,0,1);return function(c,u,d,h){if(i!==void 0&&c.name!==i&&d>=r+s&&(r=d,a=e.value,s=a>.04?360*Math.sqrt(a):0,s)){let y=h;h=n,n=y}i=c.name;let p=d-r,g=(c.samples-u*1470)/44100,v=c.samples/44100-c.fill[0].frame/30,f=Ci.clamp(v*.62,.24,.52),m=p<s;return t.value=m?n:h,e.value=m?a*(1-o(p/s)):o((p-s)/560)*o(g/f),{signal:h,fading:p<s+560}}}function wx(t){let n=new Float32Array(3750),i=7601;function r(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}for(let l=0;l<1250;l++)n.set([(r()-.5)*2360,r()*1600,r()*1180-416],l*3);let s=new at;s.setAttribute("position",new Ot(n,3));let a=new Et({uniforms:{...t,seconds:{value:0},pixels:{value:1}},depthWrite:!1,transparent:!0,blending:sr,vertexShader:ps+`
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
      }`}),o=new ma(s,a);return o.frustumCulled=!1,o.renderOrder=3,o}var Tx=Dt(()=>{fr();Qc()});var Ex={};Ox(Ex,{stage:()=>_R});function _R(t,e){let n=new $c({canvas:t,antialias:!1,alpha:!1});t.dataset.engine="webgl";let i=tv(),r=new vt,s=new vt,a=new vt;r.anisotropy=4,a.anisotropy=8;let{scene:o,pivot:l,root:c,uniforms:u,lights:d}=vx(ux(),a,r,new Set,!1),h=new kt;l.rotation.x=-Math.PI/2,h.position.set(0,355,1476),l.updateMatrixWorld(!0),u.toPlate.value.copy(c.matrixWorld).invert(),u.eye.value.copy(h.position).applyMatrix4(u.toPlate.value);let p=1870;h.near=100,h.far=4e3;let g={value:1};u.kitExposure={value:1},u.displayPower={value:new be(1,1)},u.lcdFlow={value:new j(1,0,0)};let v={lcdFlow:u.lcdFlow,sourceLCD:{value:a},signalTex:u.projectionTex,kitExposure:u.kitExposure,displayPower:u.displayPower},f=Sx(v.signalTex,g),m=wx(v);o.add(m);let y=matchMedia("(prefers-reduced-motion: reduce)"),x,b=`varying vec2 uv0; varying vec3 worldP;
void main(){
  uv0=uv;
  worldP=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(worldP,1.);
}`;function M(ce,ae,se){let K=new mt(ce,new Et({vertexShader:b,fragmentShader:ae,uniforms:se}));return o.add(K),K}let S=new be(2060,1100),P=-448,R=(h.position.z-P)/p,C={projection:new Ue,plateZ:P},D=M(new Bt(S.x*R,S.y*R),xx,{signalTex:{value:r},previousTex:{value:s},extent:{value:S},displayPower:u.displayPower}),$=M(new Bt(24e3,2e3),_x,v);$.rotation.x=-Math.PI/2,$.position.set(0,-cx,560);let V=new on(1,1,{minFilter:Mn,generateMipmaps:!0,depthTexture:new tr(1,1)}),re={value:0},z=new Zi,Y=new mt(new Bt(2,2),new Et({uniforms:{...v,blur:re,worldFromClip:{value:new Ue},sceneTex:{value:V.texture},zBuffer:{value:V.depthTexture}},vertexShader:"varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:bx}));Y.frustumCulled=!1,z.add(Y);let te=new wi;function he(ce,ae,se){let K=t.clientWidth,H=t.clientHeight,ee=ce?2150:1050,pe=ce?8:Math.min(156,K*.12),Q=Math.max(.1,Math.min((K-pe)/(ce?1200:1530),(se-ae)/ee)),w=K/Q,T=H/Q,G=Math.min(devicePixelRatio,Math.sqrt(235e4/(K*H)),3840/Math.max(K,H)),F=Math.max(1,Math.round(K*G)),_=Math.max(1,Math.round(H*G));n.setSize(F,_,!1);let A=Math.min(1.65,Math.sqrt(41e5/(F*_)),4096/Math.max(F,_));V.setSize(Math.ceil(F*A),Math.ceil(_*A)),m.material.uniforms.pixels.value=F*A/w,re.value=Math.log2(F*A/w),h.aspect=w/T,h.fov=Ci.radToDeg(2*Math.atan(T/2/p)),h.updateProjectionMatrix();let k=(ae+se)/2/Q-ee/2+(ce?1525:415);h.projectionMatrix.elements[9]=(k-T/2)/(T/2),C.projection.copy(h.projectionMatrix);let L=p/(1476-Ua/2),E=L-1/R,N=((H+se)/2-12)/Q,q=k+(355+Ri)*L;C.side=Ci.clamp((w/2-372*L-12)/E,0,132),C.up=Ci.clamp((N-q-7)/E,0,84);let I=ce?539:12,X=ce?1200:1562,Z=ce?2048:808;D.position.set(0,355+I*R,P),D.scale.set(X/1562,Z/808,1);let le=(k-I)*Q;e.place(ce,(K-X*Q)/2,le-Z*Q/2,X*Q,Z*Q),ce&&ll(t.closest("main"),le,X*Q,Z*Q)}let B=-1,ne;return{resize:he,draw(ce,ae,se,K,H,ee,pe,Q,w){let T=f(ae,se,ee,r);u.displayPower.value.set(Q.tube,Q.fill),u.kitExposure.value=g.value*Q.tube,r=T.signal,D.material.uniforms.signalTex.value=r;let G=m.material.uniforms.seconds;(pe||w)&&!y.matches&&x!==void 0&&(G.value+=Math.min(.15,(ee-x)/1e3));let F=G.value,_=y.matches?0:w?1:.38;u.lcdFlow.value.set(1+_*(.36+.38*Math.sin(1.34*F)+.15*Math.sin(2.21*F)),_*(.28*Math.sin(.85*F)+.1*Math.sin(1.7*F)),_),x=ee,r.image&&r.image.width!==ce.width&&r.dispose(),s.image&&s.image.width!==ce.width&&(s.dispose(),B=-1),(ce!==r.image||ne!==ae)&&(s.image=se>0&&B===se-1&&ne===ae?r.image:ce,s.needsUpdate=!0,r.image=ce,r.needsUpdate=!0);let A=i(ae,se,K);A&&(a.image=A,a.needsUpdate=!0),B=se,ne=ae;let k=se*1470+735;d.array.fill(0);for(let[E,N,q]of ae.notes){let I=k-E;if(I<-734||I>=7350||N<36||N>=84)continue;let X=N-36;if(ae.mix.mask&1<<Math.floor(X/6))continue;let Z=(3-Math.floor(X/12))*12+X%12,le=Math.min(1,1.38-I/5370)*Math.sqrt(q/127);d.setX(Z,Math.max(w?0:le*Q.fill,d.getX(Z)))}d.needsUpdate=!0;let L=ax(h,H,C);return u.eye.value.copy(h.position).applyMatrix4(u.toPlate.value),Y.material.uniforms.worldFromClip.value.copy(L).invert(),n.setRenderTarget(V),n.render(o,h),n.setRenderTarget(null),n.render(z,te),T.fading}}}var Ax=Dt(()=>{fr();yx();Zc();Mx();$p();Tx();rd();id()});var Bx=Object.defineProperty,st=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(i){throw n=[i],i}},ng=(t,e)=>{for(var n in e)Bx(t,n,{get:e[n],enumerable:!0})};function Bi(t,e,n){let i=t.style.getPropertyValue(e),r=t.style.getPropertyPriority(e);t.style.setProperty(e,n);let s=t.style.getPropertyValue(e);return()=>{t.style.getPropertyValue(e)===s&&(i?t.style.setProperty(e,i,r):t.style.removeProperty(e))}}function ig(t){if(!(typeof CSS>"u"||!CSS.registerProperty)){for(let e of t)if(!Du.has(e)){Du.add(e);try{CSS.registerProperty({name:e,syntax:"*",inherits:!1})}catch{}}}}function zx(t){if(Qa.has(t))return Qa.get(t);let e;for(let i=t;i&&!e;i=i.defaultView?.frameElement?.ownerDocument)e=i.head?.querySelector('meta[property="csp-nonce"]');if(!e)return null;let n=e.nonce||e.getAttribute("nonce")||"";return Qa.set(t,n),n}function Lr(t,e,n){if(!t.head)return;let i=t.defaultView,r=zx(t);r===""&&i&&"adoptedStyleSheets"in t?(t.getElementById(e)?.remove(),Gx(t,i,e,n)):Vx(t,e,n,r)}function Vx(t,e,n,i){let r=t.getElementById(e);if(r&&(!i||r.nonce===i)){if(eo.get(r)===n)return;r.textContent!==n&&(r.textContent=n),eo.set(r,n);return}let s=t.createElement("style");if(s.id=e,i&&(s.nonce=i),s.textContent=n,eo.set(s,n),r){r.replaceWith(s);return}let a=t.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');a.length?a[a.length-1].after(s):t.head.prepend(s)}function Gx(t,e,n,i){let r=Nu().get(t);r||Nu().set(t,r=new Map);let s=r.get(n);s||r.set(n,s={sheet:new e.CSSStyleSheet,css:""}),s.css!==i&&(s.sheet.replaceSync(i),s.css=i),t.adoptedStyleSheets.includes(s.sheet)||(t.adoptedStyleSheets=[...t.adoptedStyleSheets,s.sheet])}function Hx(t){Lr(t,"ui-sdk-hidden",sg)}function rg(t){typeof window>"u"||(performance.getEntriesByType("paint").length?_s?_s.push(t):(_s=[t],(window.requestIdleCallback??setTimeout)(()=>{let e=_s;_s=void 0,e.forEach(n=>n())})):t())}function Wx(t){let e,n=requestAnimationFrame(()=>{e=setTimeout(t)});return()=>{cancelAnimationFrame(n),clearTimeout(e)}}var Du,Nu,Qa,eo,sg,_s,Hs,vh,jt=st(()=>{Du=new Set,Nu=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,Qa=new WeakMap,eo=new WeakMap,sg='@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }',Hs=new WeakSet,vh="position:absolute;inset:0;width:1px;height:1px;margin:0;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap"});function We(t,e,n,i){return t.addEventListener(e,n,i),()=>t.removeEventListener(e,n,i)}function jx(t,e,n,i=!1){let r=Uu.get(t);r||Uu.set(t,r=new Map);let s=i?`${e} capture`:e,a=r.get(s);if(!a){let u=new Set;a={listeners:u,dispatch:d=>{for(let h of[...u])if(u.has(h))try{h(d)}catch(p){typeof reportError=="function"?reportError(p):setTimeout(()=>{throw p})}}},r.set(s,a),t.addEventListener(e,a.dispatch,i)}let{listeners:o,dispatch:l}=a,c=n;return o.add(c),()=>{o.delete(c),!o.size&&r.get(s)===a&&(r.delete(s),t.removeEventListener(e,l,i))}}function Ws(t){let e="nativeEvent"in t?t.nativeEvent:t;return e.isComposing===!0||e.keyCode===229}var Uu,Xt=st(()=>{Uu=new WeakMap}),ag={};ng(ag,{announce:()=>og,prepareAnnouncements:()=>qx,setAnnouncer:()=>Xx});function Xx(t){bo=t}function Fu(t,e){let n=ku.get(t);n||ku.set(t,n={});let i=n[e];if(i?.isConnected)return i;let r=t.createElement("div");return r.setAttribute("role",e==="assertive"?"alert":"status"),r.setAttribute("aria-live",e),r.setAttribute("aria-atomic","true"),r.setAttribute("data-ui-sdk-announcer",e==="assertive"?"assertive":""),r.style.cssText=`${vh};position:fixed`,t.body.append(r),n[e]=r,r}function qx(t){bo||!t.body||(Fu(t,"polite"),Fu(t,"assertive"))}function og(t,{priority:e="polite",doc:n=typeof document>"u"?void 0:document}={}){if(!t)return;if(bo)return bo(t,e);if(!n?.body)return;let i=Fu(n,e);i.textContent="";let r=Ou.get(i)??{};Ou.set(i,r),clearTimeout(r.pending),clearTimeout(r.clearing),r.pending=setTimeout(()=>{i.textContent=t,r.clearing=setTimeout(()=>{i.textContent=""},7e3)},100)}var ku,bo,Ou,lg=st(()=>{jt(),ku=new WeakMap,Ou=new WeakMap});function Mo(){return Nt&&(/iP(hone|ad|od)/.test(navigator.platform)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)}function Yx(){return Nt&&/Android/i.test(navigator.userAgent)}function yh(t){return!!t&&Nt&&getComputedStyle(t).direction==="rtl"}function cg(t,e){return typeof CSS<"u"&&typeof CSS.supports=="function"&&CSS.supports(t,e)}var Nt,rn=st(()=>{Nt=typeof window<"u"&&typeof document<"u"});function xh(t,e=!1){return t==="start"||t==="inline-start"?e?"right":"left":t==="end"||t==="inline-end"?e?"left":"right":t}var ug,_h,bh=st(()=>{ug=t=>t==="start"||t==="end"||t==="inline-start"||t==="inline-end",_h={top:"bottom",bottom:"top",left:"right",right:"left"}});function hg(t){return t.towardMore?!t.atLargest&&t.expandOnScroll?"sheet":"scroll":t.scrollAtStart?"sheet":"scroll"}var dg=st(()=>{});function $x(t,e){return t*e/(1-e)}function cf(t){let{extent:e,velocity:n,candidates:i}=t;if(Math.abs(n)<t.minFlingVelocity)return Er(i,e);let r=e+$x(n,t.rate),s=Kx(i,e,Math.sign(n)),a=Er(i,r);return(n>0?i[a]<=e+.5:i[a]>=e-.5)&&s!==-1&&(a=s),!t.skipSnapPoints&&s!==-1&&(a=n>0?Math.min(a,s):Math.max(a,s)),a}function Er(t,e){let n=0;for(let i=1;i<t.length;i++)Math.abs(t[i]-e)<Math.abs(t[n]-e)&&(n=i);return n}function Kx(t,e,n){if(n>0)return t.findIndex(i=>i>e+.5);for(let i=t.length-1;i>=0;i--)if(t[i]<e-.5)return i;return-1}var Mh=st(()=>{});function uf(t,e,n=qo){return t<=0?0:(1-1/(t*n/e+1))*e}function Bu(t,e,n=qo){return t<=0?0:(1/(1-Math.min(t/e,.999999))-1)*e/n}function Zx(t,e,n=qo){if(t<=0)return 1;let i=t*n/e+1;return n/(i*i)}var qo,Jx=st(()=>{qo=.55});function Sh(t,e,n,i){let r=2*Math.PI/(t*1e3),s=e;return Math.abs(s-1)<1e-6?e_(r,n,i):s<1?Qx(r,s,n,i):t_(r,s,n,i)}function Qx(t,e,n,i){let r=e*t,s=t*Math.sqrt(1-e*e),a=(i+r*n)/s;return{position:o=>Math.exp(-r*o)*(n*Math.cos(s*o)+a*Math.sin(s*o)),velocity:o=>{let l=Math.cos(s*o),c=Math.sin(s*o);return Math.exp(-r*o)*((a*s-r*n)*l-(n*s+r*a)*c)}}}function e_(t,e,n){let i=n+t*e;return{position:r=>Math.exp(-t*r)*(e+i*r),velocity:r=>Math.exp(-t*r)*(i-t*(e+i*r))}}function t_(t,e,n,i){let r=Math.sqrt(e*e-1),s=-t*(e+r),a=-t*(e-r),o=(i-s*n)/(a-s),l=n-o;return{position:c=>o*Math.exp(a*c)+l*Math.exp(s*c),velocity:c=>o*a*Math.exp(a*c)+l*s*Math.exp(s*c)}}function pg(t,{positionTolerance:e=.5,velocityTolerance:n=.02,step:i=1,limit:r=1e4}={}){for(let s=0;s<=r;s+=i)if(Math.abs(t.position(s))<=e&&Math.abs(t.velocity(s))<=n)return s;return r}function fg(t,e,n,i,r=1e3/120){let s=n-e;if(Math.abs(s)<1e-6)return"linear";let a=[];for(let o=0;o<i;o+=r)a.push(n_(1+t.position(o)/s));return a.push("1"),`linear(${a.join(", ")})`}function n_(t){return String(Math.round(t*1e4)/1e4)}var wh=st(()=>{});function Gt(t,e){return{phase:"idle",extent:t,restingIndex:e}}function mg(t,e,n){switch(e.type){case"down":return i_(t,e,n);case"move":return r_(t,e,n);case"up":return o_(t,e,n);case"settled":return l_(t);case"rest":return c_(t,e,n);case"snap-to":return u_(t,e,n);case"nudge":return h_(t,e,n);case"close":return oi(t,n,{targetIndex:-1,motion:Th(t,e.time),time:e.time,reason:"imperative",outcome:{type:"dismiss",reason:"imperative"}})}}function Th(t,e){if(t.phase!=="settling")return{extent:t.extent,velocity:0};let n=Sh(t.response,t.dampingRatio,t.from-t.to,t.velocity),i=Math.max(0,e-t.startTime);return{extent:t.to+n.position(i),velocity:n.velocity(i)}}function i_(t,e,n){let i=e.pointer==="mouse"?n.physics.mouseSlop:n.physics.touchSlop;if(t.phase==="idle"&&t.restingIndex>=0)return{state:{...t,phase:"pending",originX:e.x,originY:e.y,slop:i},effects:Wt};if(t.phase!=="settling")return{state:t,effects:Wt};let{extent:r}=Th(t,e.time);return{state:{phase:"dragging",extent:r,restingIndex:t.restingIndex,anchorY:e.y,anchorExtent:d_(r,n),lastY:e.y,isScrollingContent:!1,resume:t.targetIndex>=0?{index:t.targetIndex,x:e.x,y:e.y,slop:i}:void 0},effects:[{type:"move",extent:r}]}}function r_(t,e,n){return t.phase==="pending"?s_(t,e,n):t.phase==="scrolling"&&n.contentScroll?n.contentScroll.move(t,e):t.phase==="dragging"?a_(t,e,n):{state:t,effects:Wt}}function s_(t,e,n){let i=e.x-t.originX,r=e.y-t.originY;if(Math.max(Math.abs(i),Math.abs(r))<t.slop)return{state:t,effects:Wt};if(Math.abs(i)>Math.abs(r))return{state:Gt(t.extent,t.restingIndex),effects:Wt};let s=n.contentScroll?.claim(t,e,r<0,n);if(s)return{state:s,effects:Wt};let a={...gg(t,t.originY+Math.sign(r)*t.slop),lastY:e.y},o=vg(a.anchorExtent+(a.anchorY-e.y),n);return{state:{...a,extent:o},effects:[{type:"move",extent:o}]}}function gg(t,e){return{phase:"dragging",extent:t.extent,restingIndex:t.restingIndex,anchorY:e,anchorExtent:t.extent,lastY:e,isScrollingContent:!1}}function a_(t,e,n){let{resume:i}=t,r=i&&Math.max(Math.abs(e.x-i.x),Math.abs(e.y-i.y))>=i.slop?{...t,resume:void 0}:t,s=r.lastY-e.y,a=r.isScrollingContent?{anchorY:r.lastY,anchorExtent:r.extent}:r,o=a.anchorExtent+(a.anchorY-e.y),l=n.contentScroll?.drag(r,e,s,o,n);if(l)return l;let c=vg(o,n);return{state:{...r,anchorY:a.anchorY,anchorExtent:a.anchorExtent,extent:c,lastY:e.y,isScrollingContent:!1},effects:[{type:"move",extent:c}]}}function o_(t,e,n){if(t.phase==="pending"||t.phase==="scrolling")return{state:Gt(t.extent,t.restingIndex),effects:Wt};if(t.phase!=="dragging")return{state:t,effects:Wt};if(t.resume)return oi({...t,restingIndex:t.resume.index},n,{targetIndex:t.resume.index,motion:{extent:t.extent,velocity:0},time:e.time,reason:"imperative"});let i=n.contentScroll?.release(t,e,n);if(i)return i;let r=-e.velocity*p_(t.extent,n),s=[0,...yg(n)],a=n.physics,o={candidates:s,rate:a.projectionRate,minFlingVelocity:a.minFlingVelocity,skipSnapPoints:a.skipSnapPoints},l=cf({...o,extent:t.extent,velocity:r}),c={motion:{extent:t.extent,velocity:r},time:e.time,reason:"swipe"};if(n.dismissible)return l>0?oi(t,n,{...c,targetIndex:l-1}):oi(t,n,{...c,targetIndex:-1,outcome:{type:"dismiss",reason:"swipe"}});let u=t.anchorExtent+(t.anchorY-t.lastY),d=cf({...o,extent:u,velocity:-e.velocity})===0,h=Math.max(0,l-1);return d?oi(t,n,{...c,targetIndex:0,outcome:{type:"attempt-dismiss",reason:"swipe"}}):oi(t,n,{...c,targetIndex:h})}function l_(t){return t.phase!=="settling"?{state:t,effects:Wt}:{state:Gt(t.to,t.targetIndex),effects:Wt}}function c_(t,e,n){if(e.extent<1&&n.dismissible)return{state:Gt(0,-1),effects:[{type:"dismiss",reason:"swipe"}]};let i=Er(yg(n),e.extent),r=i===t.restingIndex?[]:[{type:"snap",id:n.snapPoints[i].id,reason:"swipe"}];return{state:Gt(e.extent,i),effects:r}}function u_(t,e,n){let i=n.snapPoints.findIndex(r=>r.id===e.id);return i===-1||t.phase==="dragging"?{state:t,effects:Wt}:oi(t,n,{targetIndex:i,motion:Th(t,e.time),time:e.time,reason:e.reason})}function h_(t,e,n){return t.phase!=="idle"||t.restingIndex<0?{state:t,effects:Wt}:oi(t,n,{targetIndex:t.restingIndex,motion:{extent:t.extent,velocity:-xg},time:e.time,reason:"imperative"})}function oi(t,e,n){let{targetIndex:i,motion:r,time:s,reason:a}=n,o=e.physics,l=i<0?0:e.snapPoints[i].extent,c=Math.abs(r.velocity)>=o.minFlingVelocity?o.momentumDampingRatio:o.dampingRatio,u={phase:"settling",extent:r.extent,restingIndex:t.restingIndex,targetIndex:i,from:r.extent,to:l,velocity:r.velocity,response:o.response,dampingRatio:c,startTime:s},d=[{type:"settle",from:r.extent,to:l,velocity:r.velocity,response:o.response,dampingRatio:c}];return i>=0&&i!==t.restingIndex&&d.push({type:"snap",id:e.snapPoints[i].id,reason:a}),n.outcome&&d.push(n.outcome),{state:u,effects:d}}function vg(t,e){let n=Ls(e),{coefficient:i,dimension:r}=Eh(e);if(t>n)return n+uf(t-n,r,i);if(e.dismissible)return Math.max(0,t);let s=e.snapPoints[0].extent;return t<s?s-uf(s-t,r,i):t}function d_(t,e){let n=Ls(e),{coefficient:i,dimension:r}=Eh(e);if(t>n)return n+Bu(t-n,r,i);let s=e.snapPoints[0].extent;return!e.dismissible&&t<s?s-Bu(s-t,r,i):t}function Eh(t){return{coefficient:t.physics.rubberBand,dimension:t.physics.rubberBandDimension??t.dimension}}function p_(t,e){let{coefficient:n,dimension:i}=Eh(e),r=Ls(e),s=e.snapPoints[0].extent,a=t>r?t-r:!e.dismissible&&t<s?s-t:0;return a<=0?1:Zx(Bu(a,i,n),i,n)}function Ls(t){return t.snapPoints[t.snapPoints.length-1].extent}function yg(t){return t.snapPoints.map(e=>e.extent)}var Wt,xg,Ah=st(()=>{Mh(),Jx(),wh(),Wt=[],xg=1}),su,_g,f_=st(()=>{dg(),Ah(),su=[],_g={claim(t,e,n,i){if(!(!e.scroll||hg({towardMore:n,scrollAtStart:e.scroll.atStart,atLargest:t.extent>=Ls(i)-.5,expandOnScroll:i.expandOnScroll})!=="scroll"))return{phase:"scrolling",extent:t.extent,restingIndex:t.restingIndex,lastY:e.y}},move(t,e){return e.y>t.lastY&&e.scroll?.atStart?{state:gg(t,e.y),effects:su}:{state:{...t,lastY:e.y},effects:su}},drag(t,e,n,i,r){let s=e.scroll;if(!s)return;if(t.isScrollingContent&&(n>0?!s.atEnd:!s.atStart)){let l=[{type:"scroll",delta:n}];return{state:{...t,lastY:e.y},effects:l}}let a=Ls(r);if(!(n>0&&i>a&&t.extent<=a&&!s.atEnd))return;let o=[{type:"scroll",delta:i-a}];return t.extent!==a&&o.unshift({type:"move",extent:a}),{state:{...t,extent:a,anchorY:e.y,anchorExtent:a,lastY:e.y,isScrollingContent:!0},effects:o}},release(t,e,n){if(!t.isScrollingContent)return;let i=n.snapPoints.length-1,r=[{type:"fling-scroll",velocity:-e.velocity}];return t.restingIndex!==i&&r.push({type:"snap",id:n.snapPoints[i].id,reason:"swipe"}),{state:Gt(t.extent,i),effects:r}}}}),to,m_=st(()=>{to={ios:{response:.34,dampingRatio:1,momentumDampingRatio:.88,projectionRate:.99,minFlingVelocity:.5,skipSnapPoints:!0,rubberBand:1.9,rubberBandDimension:24,touchSlop:8,mouseSlop:4,dim:.2,velocityHorizon:70}}});function g_(t){return String(t)}function v_(t,e){if(typeof t=="number")return t<=1?t*e.container:t;if(t==="content")return e.content;let n=parseFloat(t);return t.endsWith("rem")?n*e.rootFontSize:t.endsWith("%")?n/100*e.container:t.endsWith("px")?n:NaN}function y_(t,e){let n=t.map((r,s)=>({value:r,index:s,extent:Math.min(v_(r,e),e.content)})).filter(r=>r.extent>0).sort((r,s)=>r.extent-s.extent||r.index-s.index),i=[];for(let r of n){let s=g_(r.value),a=i[i.length-1];if(a&&r.extent-a.extent<1){a.ids.push(s),r.index>a.index&&Object.assign(a,{id:s,value:r.value,index:r.index}),a.extent=Math.max(a.extent,r.extent);continue}i.push({id:s,value:r.value,extent:Math.round(r.extent*100)/100,ids:[s],index:r.index})}return i.map(({index:r,...s})=>s)}function Mr(t,e){if(e==null)return-1;let n=String(e);return t.findIndex(i=>i.ids.includes(n))}function x_(t,e,n){let i=Mr(t,n),r=Mr(t,e);return i>=0&&r>=0&&r<=i}var __=st(()=>{});function hf(t){let e=t;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e?.tagName?e.isContentEditable||e.tagName==="TEXTAREA"||e.tagName==="IFRAME"?!0:e.tagName==="INPUT"&&!bg.has(e.type):!1}var bg,b_=st(()=>{bg=new Set(["button","checkbox","color","file","hidden","image","radio","range","reset","submit"])});function M_(t){let e={width:0,height:0},n=t.matchMedia?.("(any-pointer: coarse)"),i=t.matchMedia?.("(pointer: fine)"),r=t.outerHeight;return(s,a)=>{let o={width:s.width*s.scale,height:s.height*s.scale};t.outerHeight!==r&&(r=t.outerHeight,i?.matches&&Math.abs(o.width-e.width)<=1&&(e=o));let l=a?.type==="focusout"&&hf(a.relatedTarget);return n&&!n.matches?0:!hf(t.document.activeElement)&&!l?(a?.type.startsWith("focus")||(e=o),0):(Math.abs(o.width-e.width)>1&&(e={width:o.width,height:s.layoutHeight*s.scale}),Math.max(0,Math.round((e.height-o.height)/s.scale)))}}function S_(t,e,n){return n>0||Mg(t,e,0)>0}function Mg(t,e,n){let i=Math.max(0,e.layoutHeight-e.offsetTop-e.height);return Math.abs(e.height-e.layoutHeight)<=1&&zu.set(t,e.scale),n>0?Math.round(Math.min(n,i)):e.scale>(zu.get(t)??1)+.01?0:Math.round(i)}function w_(t,e){let n=t.ownerDocument.defaultView,i=n?.visualViewport;if(!n||!i)return()=>{};let r=null,s=(c,u)=>{let d=`${u}px`;t.style.getPropertyValue(c)!==d&&t.style.setProperty(c,d)},a=(c,u)=>{let d=Mg(n,c,0),h=r!==null&&d!==r;r=d,h&&e?.before(),s("--keyboard-inset",d),s("--visual-viewport-width",Math.round(c.width)),s("--visual-viewport-height",Math.round(c.height)),s("--visual-viewport-top",Math.round(c.offsetTop)),t.toggleAttribute("data-keyboard",S_(n,c,u)),h&&e?.after()},o=wg.get(n),l=E_(n,a,o&&o.layoutHeight-o.offsetTop-o.height<=1?o:Ch(n,i));return()=>{l();for(let c of["--keyboard-inset","--visual-viewport-width","--visual-viewport-height","--visual-viewport-top"])t.style.removeProperty(c);t.removeAttribute("data-keyboard")}}function Ch(t,e){return{width:e.width,layoutHeight:t.innerHeight,height:e.height,offsetTop:e.offsetTop,scale:e.scale}}function Sg(t){let e=t.visualViewport;return e?Ch(t,e):{width:t.innerWidth,layoutHeight:t.innerHeight,height:t.innerHeight,offsetTop:0,scale:1}}function T_(t,e){let n=new Set,i=M_(t),r={followers:n,height:0,stop:()=>{}},s=(c,u)=>{let d=i(c,u);r.height=d;for(let h of n)h(c,d,u)},a=c=>s(Sg(t),c),o=t.visualViewport,l=o?C_(t,o,s):()=>{};return t.addEventListener("resize",a),t.document.addEventListener("focusin",a),t.document.addEventListener("focusout",a),r.stop=()=>{l(),t.removeEventListener("resize",a),t.document.removeEventListener("focusin",a),t.document.removeEventListener("focusout",a),So.delete(t)},r.height=i(e),So.set(t,r),r}function E_(t,e,n=Sg(t)){let i=So.get(t)??T_(t,n),{followers:r,stop:s}=i;return r.add(e),e(n,i.height),()=>{r.delete(e)&&!r.size&&s()}}function A_(t,e){let n=new Set,i=s=>{let a=Ch(t,e);for(let o of n)o(a,s)};e.addEventListener("resize",i),e.addEventListener("scroll",i);let r={followers:n,stop:()=>{e.removeEventListener("resize",i),e.removeEventListener("scroll",i),wo.delete(e)}};return wo.set(e,r),r}function C_(t,e,n){let{followers:i,stop:r}=wo.get(e)??A_(t,e);return i.add(n),()=>{i.delete(n)&&!i.size&&r()}}var zu,So,wo,wg,R_=st(()=>{b_(),zu=new WeakMap,So=new WeakMap,wo=new WeakMap,wg=new WeakMap});function df(t,e){return xh(t,ug(t)?yh(e):!1)}function yr(t,e,n,i){let r=vn(t);return i.y=(r?n:e)*Rh(t),i.x=r?e:n,i}function Ba(t,e){let n=`${Math.round(e*Rh(t)*100)/100}px`;return vn(t)?`0 ${n}`:`${n} 0`}function P_(t,e){return vn(e)?t.offsetHeight:t.offsetWidth}function L_(t,e,n){let i=Tg(t,e,n);if(!i)return null;let{start:r,end:s}=D_(i,n);return{atStart:r,atEnd:s,area:i}}function Tg(t,e,n){let i=e.ownerDocument.defaultView;if(!i||!(t instanceof Element)||!e.contains(t))return null;let r=vn(n);for(let s=t;s&&s!==e.parentElement;s=s.parentElement){if(!(r?s.scrollHeight>s.clientHeight+1:s.scrollWidth>s.clientWidth+1)||!(s instanceof HTMLElement))continue;let a=r?i.getComputedStyle(s).overflowY:i.getComputedStyle(s).overflowX;if(/auto|scroll/.test(a))return s}return null}function I_(t,e){if(vn(e)){let s=t.scrollHeight-t.clientHeight;return{position:e==="bottom"?t.scrollTop:s-t.scrollTop,max:s}}let n=t.scrollWidth-t.clientWidth,i=Math.abs(t.scrollLeft),r=yh(t)?n-i:i;return{position:e==="right"?r:n-r,max:n}}function D_(t,e){let{position:n,max:i}=I_(t,e);return{start:n<=.5,end:n>=i-1}}function pf(t,e,n){if(vn(e))t.scrollTop+=e==="bottom"?n:-n;else{let i=e==="right"?n:-n;t.scrollLeft+=yh(t)?-i:i}}var vn,Rh,Eg=st(()=>{rn(),bh(),vn=t=>t==="bottom"||t==="top",Rh=t=>t==="bottom"||t==="right"?1:-1});function Ph(t,e){e>performance.now()?t.pause():t.startTime=e}function Ag(t,e){t.requestAnimationFrame(()=>t.requestAnimationFrame(e))}function au(t){return t==="bottom"?-nn:-32}function Cg(t,e){let n=[];for(let i=0;i<t.duration;i+=1e3/60)n.push(e(t.extentAt(i)));return n.push(e(t.extentAt(t.duration))),n}function Rg(t,e,n){let i=n?Lg:Pg,r=o=>1-(1-o)**3,s=o=>Math.min(1,Math.max(0,o/i)),a=Math.max(t,e);return{duration:i,easing:"cubic-bezier(0.33, 1, 0.68, 1)",extentAt:n?o=>{let l=s(o);return l===1?e:a*(t<e?l:1-l)}:o=>t+(e-t)*r(s(o))}}function Is(t,e){let n=Object.entries(e).map(([i,r])=>Bi(t,i,r));return()=>n.forEach(i=>i())}var Lh,nn,Pg,Lg,Yo=st(()=>{jt(),Lh=1e3,nn=120,Pg=200,Lg=150});function N_(t,e,n=-1){let i=n<0?0:e[n],r=n<0?e[0]:e[n+1];return r===void 0||r<=i?t>i?1:0:$o((t-i)/(r-i))}function U_(t,e){let n=e[e.length-1],i=e.length>1?e[e.length-2]:0;return n<=i?t>=n?1:0:$o((t-i)/(n-i))}function F_(t,e){let n=e[e.length-1];return n>0?$o(t/n):0}var $o,k_=st(()=>{$o=t=>Math.max(0,Math.min(1,t))});function Ig(t){let e=t.defaultView?.CSS;if(!(Eo.has(t)||!e?.registerProperty)){Eo.add(t);for(let n of To)try{e.registerProperty({name:n,syntax:"<number>",inherits:!1,initialValue:"0"})}catch{}}}function O_(){typeof document<"u"&&!Eo.has(document)&&rg(()=>Ig(document))}function B_(t){Ig(t.sheet.ownerDocument);let e=[1],n=-1,i=[],r=new Map,s={dim:0,progress:0,expand:0},a;function o(R){e=R.snapExtents.length?R.snapExtents:[1],n=R.undimmedIndex}function l(R,C=s){return C.dim=Ts(N_(R,e,n)),C.progress=Ts(F_(R,e)),C.expand=Ts(U_(R,e)),C}let c=!1;function u(R,{rest:C=!1}={}){if(!c){M(),l(R),d(s.dim),g(t.sheet,s),p(s.progress);for(let D of t.outlets())g(D.el,s),D.keyframes&&v(D,s.expand,C);C&&t.themeColor?.(s.dim)}}function d(R){let C=t.backdrop();C&&(C.style.opacity=String(R));let D=h();D&&(D.currentTime=R*1e3)}function h(){return!t.dimmed||a||(a=t.dimmed.animate({opacity:[0,1]},{...Gu,duration:1e3,fill:"both"}),a.pause(),a.currentTime=0),a}function p(R){let C=t.ancestors();for(let D=0;D<C.length;D++)C[D].style.setProperty("--drawer-stack",String(D+R))}function g(R,{dim:C,progress:D,expand:$}){R.style.setProperty("--drawer-progress",String(D)),R.style.setProperty("--drawer-dim",String(C)),R.style.setProperty("--drawer-expand",String($))}function v(R,C,D){let $=r.get(R.el);$||($=R.el.animate(Hu(R.keyframes),{duration:1e3,fill:"both"}),$.pause(),r.set(R.el,$)),$.currentTime=C*1e3,D&&($.commitStyles?.(),$.cancel(),r.delete(R.el))}function f(R){if(c)return;if(M(),S(),!Ko())return u(R.type==="settle"?R.extentAt(R.duration):0,{rest:!0});let C=x(R);h();let D=R.type==="settle"?{duration:Math.max(1,R.duration),fill:"both"}:{timeline:R.timeline,fill:"both"},$=(Y,te,he,B)=>{let ne=Y.animate(te,{...D,...B,easing:z_(he)});R.type==="settle"&&Ph(ne,R.startTime),i.push(ne)},V=t.backdrop();V&&$(V,{opacity:[0,1]},C.dim),t.dimmed&&$(t.dimmed,{opacity:[0,1]},C.dim,Gu),m(t.sheet,C,$),t.ancestors().forEach((Y,te)=>$(Y,{"--drawer-stack":[te,te+1]},C.progress));for(let Y of t.outlets())m(Y.el,C,$),Y.keyframes&&$(Y.el,Hu(Y.keyframes),C.expand);if(R.type!=="settle")return;let re=R.extentAt(R.duration);y(re);let z=i;z[0]&&(z[0].onfinish=()=>i===z&&M())}function m(R,C,D){D(R,{"--drawer-progress":[0,1]},C.progress),D(R,{"--drawer-dim":[0,1]},C.dim),D(R,{"--drawer-expand":[0,1]},C.expand)}function y(R){let C=l(R,{dim:0,progress:0,expand:0});d(C.dim),g(t.sheet,C),p(C.progress);for(let D of t.outlets())if(g(D.el,C),!!D.keyframes)for(let[$,V]of Object.entries(D.keyframes)){let re=V[C.expand>=.5?V.length-1:0];D.el.style.setProperty(ff($),String(re))}t.themeColor?.(C.dim)}function x(R){let C={dim:[],progress:[],expand:[]},D={dim:0,progress:0,expand:0},$=R.type==="settle"?Math.max(2,Math.ceil(R.duration/Vu)+1):61;for(let V=0;V<$;V++){let re=V/($-1),z=R.type==="settle"?R.extentAt(Math.min(R.duration,V*Vu)):R.extentAt(re);l(z,D),C.dim.push(D.dim),C.progress.push(D.progress),C.expand.push(D.expand)}return C}function b(R){for(let C of i)C.startTime=R}function M(){if(i.length){for(let R of i)R.cancel();i=[]}}function S(){for(let R of r.values())R.cancel();r.clear()}function P(){c=!0,M(),S(),t.backdrop()?.style.removeProperty("opacity"),a?.cancel();for(let R of To.slice(0,3))t.sheet.style.removeProperty(R);for(let R of t.outlets()){for(let C of To.slice(0,3))R.el.style.removeProperty(C);for(let C of Object.keys(R.keyframes??{}))R.el.style.removeProperty(ff(C))}}return{configure:o,compute:l,apply:u,play:f,sync:b,follow:f,stop:M,destroy:P}}function z_(t){return`linear(${t.map(Ts).join(", ")})`}function ff(t){return t.startsWith("--")?t:t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}var Vu,To,Eo,Ko,Ts,Gu,Hu,Zo=st(()=>{k_(),rn(),jt(),Yo(),Vu=1e3/60,To=["--drawer-progress","--drawer-dim","--drawer-expand","--drawer-stack"],Eo=new WeakSet,Ko=()=>cg("animation-timing-function","linear(0, 1)"),Ts=t=>Math.round(t*1e4)/1e4,Gu={pseudoElement:"::backdrop"},Hu=t=>t});function V_(t,e,n=0,i=t.length){let r=i-n;if(r<2)return 0;let s=t[i-1];if(r<4)return mf(t,e,n,i);let a=0,o=0,l=0,c=0,u=0,d=0,h=0,p=0;for(let v=n;v<i;v++){let f=t[v]-s,m=e[v],y=f*f;a+=1,o+=f,l+=y,c+=y*f,u+=y*y,d+=m,h+=m*f,p+=m*y}let g=a*(l*u-c*c)-o*(o*u-c*l)+l*(o*c-l*l);return Math.abs(g)<1e-9?mf(t,e,n,i):(a*(h*u-c*p)-d*(o*u-c*l)+l*(o*p-h*l))/g}function mf(t,e,n,i){let r=0,s=0,a=i-n;for(let c=n;c<i;c++)r+=t[c]/a,s+=e[c]/a;let o=0,l=0;for(let c=n;c<i;c++){let u=t[c]-r;o+=u*(e[c]-s),l+=u*u}return l>0?o/l:0}function G_(t={}){let{horizon:e,staleAfter:n,maxSpeed:i,capacity:r}={...Dg,...t},s=new Float64Array(r),a=new Float64Array(r),o=new Float64Array(r),l=new Float64Array(r),c=0,u=-1;function d(g,v){c>0&&g<=s[u]||(u=(u+1)%r,s[u]=g,a[u]=v,c=Math.min(c+1,r))}function h(g){if(c<2)return 0;let v=s[u];if(g-v>n)return 0;let f=0;for(let y=c-1;y>=0;y--){let x=(u-y+r)%r;v-s[x]>e||(o[f]=s[x],l[f]=a[x],f++)}let m=V_(o,l,0,f);return Math.max(-i,Math.min(i,m))}function p(){c=0,u=-1}return{add:d,velocity:h,reset:p}}var Dg,H_=st(()=>{Dg={horizon:70,staleAfter:40,maxSpeed:8,capacity:20}});function W_(t,e=!1,n,i=[]){let r=t.defaultView??window,s=u=>n===void 0||!("pointerId"in u)||u.pointerId===n,a=u=>{s(u)&&(i.some(d=>d.contains(u.target))||(u.preventDefault(),u.stopPropagation()),t.removeEventListener("click",a,!0),t.removeEventListener("auxclick",a,!0))},o=()=>{t.removeEventListener("click",a,!0),t.removeEventListener("auxclick",a,!0),t.removeEventListener("pointerdown",l,!0),t.removeEventListener("pointerup",c,!0),t.removeEventListener("pointercancel",c,!0)},l=u=>s(u)&&o(),c=u=>s(u)&&r.setTimeout(o);if(t.addEventListener("click",a,!0),t.addEventListener("auxclick",a,!0),t.addEventListener("pointerdown",l,!0),!e)return r.setTimeout(o);t.addEventListener("pointerup",c,!0),t.addEventListener("pointercancel",c,!0)}var gf,no,j_=st(()=>{gf=new WeakSet,no=t=>gf.has(t)});function X_(t){let{sheet:e}=t,n=e.ownerDocument,i=n.defaultView??window,r=Gt(0,-1),s=0,a=null,o=0,l=0,c=null,u=null,d=null,h=null,p=null,g=null,v=null,f=!1,m=!1,y=null,x=null,b=null,M={x:0,y:0},S=G_({horizon:t.config().physics.velocityHorizon}),P=[We(n,"touchstart",ae,{capture:!0,passive:!0}),We(n,"touchmove",se,{capture:!0,passive:!1}),We(n,"touchend",H,{capture:!0,passive:!0}),We(n,"touchcancel",H,{capture:!0,passive:!0}),We(e,"pointerdown",pe)],R=!1;function C(_){R||(e.style.translate=Ba(t.side(),t.size()-_),s=_)}function D(_,A){if(R)return;let k=mg(r,_,t.config());r=k.state;let L="time"in _?_.time:performance.now();for(let N of k.effects)$(N,L,A);let E=r.phase==="dragging";E!==f&&(f=E,t.onDragChange(f))}function $(_,A,k){switch(_.type){case"move":c?(z(),C(_.extent),t.onFrame(_.extent)):(a=_.extent,te());return;case"settle":return V(_,A);case"scroll":return o+=_.delta,te();case"fling-scroll":return p&&(h={velocity:_.velocity,startTime:A,startScroll:0,area:p}),te();case"snap":return x=_.id,t.onSnap(_.id,_.reason,k);case"dismiss":return _.reason!=="swipe"?void 0:(d="swipe",t.onDismiss(k));case"attempt-dismiss":return t.onDismissAttempt(k)}}function V(_,A){z(),a=null;let k=t.closedExtent(),L=_.from<=0?k:_.from,E=_.to<=0?k:_.to,N=t.reducedMotion()&&(L===k||E===k),q=t.reducedMotion()?Rg(L,E,N):re(L,E,_);if(C(N?Math.max(L,E):E),Math.abs(E-L)<.5&&_.velocity===0||q.duration===0)return Y();let I=t.size(),X=t.side();c=N?e.animate({opacity:L===k?[0,1]:[1,0]},{duration:q.duration,fill:"both"}):Math.abs(E-L)<1||!Ko()?e.animate({translate:Cg(q,le=>Ba(X,I-le))},{duration:q.duration,fill:"backwards"}):e.animate({translate:[Ba(X,I-L),Ba(X,I-E)]},{duration:q.duration,easing:q.easing,fill:"backwards"}),N&&(u=c);let Z=c;c.onfinish=()=>{c===Z&&Y()},Ph(c,A),t.onMotion({type:"settle",extentAt:q.extentAt,startTime:A,duration:q.duration})}function re(_,A,k){let L=Sh(k.response,k.dampingRatio,_-A,k.velocity),E=pg(L);return{duration:E,easing:fg(L,_,A,E),extentAt:N=>A+L.position(N)}}function z(){c?.cancel(),c=null,u&&(u.cancel(),u=null)}function Y(){if(z(),D({type:"settled"}),r.phase==="idle"){if(r.restingIndex<0)return d=null,x=null,C(t.closedExtent()),t.onRest(null);x=t.config().snapPoints[r.restingIndex].id,t.onRest(x)}}function te(){l||=i.requestAnimationFrame(he)}function he(_){l=0,o&&p&&(pf(p,t.side(),o),o=0),h&&B(_),a!==null&&(C(a),a=null,t.onFrame(s))}function B(_){if(!h)return;let A=Math.max(0,_-h.startTime),k=h.velocity*(io**A-1)/Math.log(io);pf(h.area,t.side(),k-h.startScroll),h.startScroll=k,Math.abs(h.velocity*io**A)<.01?h=null:te()}function ne(_){return _ instanceof Element&&_.closest(Ng)!==null}function ce(_){let A=L_(_,e,t.side());return p=A?.area??null,A&&{atStart:A.atStart,atEnd:A.atEnd}}function ae(_){let A=y!==null&&no(y);if(y=null,g||_.touches.length>1||d||u||A||!t.owns(_.target)||ne(_.target))return;let k=_.changedTouches[0];g={id:k.identifier,originX:k.clientX,originY:k.clientY},h=null,S.reset(),yr(t.side(),k.clientX,k.clientY,M),S.add(_.timeStamp,M.y),D({type:"down",time:_.timeStamp,x:M.x,y:M.y,pointer:"touch"},_)}function se(_){let A=ee(_.changedTouches);if(!A)return;yr(t.side(),A.clientX,A.clientY,M),S.add(_.timeStamp,M.y);let k=r.phase==="dragging",L=ce(_.target);if(D({type:"move",time:_.timeStamp,x:M.x,y:M.y,scroll:L},_),r.phase==="pending")return K(_,A,L);r.phase==="dragging"&&(_.cancelable?_.preventDefault():!k&&p&&(p.style.overscrollBehavior="none"))}function K(_,A,k){if(!_.cancelable||!g)return;let L=yr(t.side(),g.originX,g.originY,{x:0,y:0});if(Math.abs(M.y-L.y)<Math.abs(M.x-L.x))return;let E=t.config().snapPoints.at(-1)?.extent??0;(k?hg({towardMore:M.y<L.y,scrollAtStart:k.atStart,atLargest:s>=E-.5,expandOnScroll:t.config().expandOnScroll}):"sheet")==="sheet"&&_.preventDefault()}function H(_){if(!ee(_.changedTouches))return;g=null,p&&p.style.removeProperty("overscroll-behavior");let A=_.type==="touchcancel"?0:S.velocity(_.timeStamp);D({type:"up",time:_.timeStamp,velocity:A},_)}function ee(_){if(!g)return null;for(let A=0;A<_.length;A++)if(_[A].identifier===g.id)return _[A];return null}function pe(_){if(y=_,_.pointerType==="touch"||_.button!==0||v!==null||d||u)return;let A=_.target;if(!t.owns(A)||ne(A)||!(A instanceof Element)||!t.canMouseDrag(A))return;v=_.pointerId,m=!1,b=r.phase==="settling"&&r.targetIndex>=0?x:null,h=null,S.reset(),yr(t.side(),_.clientX,_.clientY,M),S.add(_.timeStamp,M.y),Q=[We(n,"pointermove",w,{capture:!0}),We(n,"pointerup",T,{capture:!0}),We(n,"pointercancel",T,{capture:!0})];let k=_.pointerType==="pen"?"pen":"mouse";D({type:"down",time:_.timeStamp,x:M.x,y:M.y,pointer:k},_)}let Q=[];function w(_){if(_.pointerId!==v)return;if(y&&no(y))return G(_,0,b);let A=_.getCoalescedEvents?.();for(let k of A?.length?A:[_])S.add(k.timeStamp,yr(t.side(),k.clientX,k.clientY,M).y);if(yr(t.side(),_.clientX,_.clientY,M),D({type:"move",time:_.timeStamp,x:M.x,y:M.y,scroll:ce(_.target)},_),!(r.phase!=="dragging"||m)){m=!0,n.getSelection()?.removeAllRanges(),e.style.userSelect="none";try{e.setPointerCapture(_.pointerId)}catch{}}}function T(_){if(_.pointerId===v){if(y&&no(y))return G(_,0,b);G(_,_.type==="pointercancel"?0:S.velocity(_.timeStamp))}}function G(_,A,k=null){v=null,y=null,Q.forEach(N=>N()),Q=[],e.style.removeProperty("user-select");let L=_.timeStamp,E=t.config().snapPoints.findIndex(N=>N.id===k);k!==null&&E>=0?(r=Gt(r.extent,E),D({type:"snap-to",time:L,id:k,reason:"imperative"})):D({type:"up",time:L,velocity:A},_),m&&W_(n)}let F=()=>{let _=vn(t.side())?/height|block-size/:/width|inline-size/;return!!e.getAnimations?.().some(A=>"transitionProperty"in A&&_.test(A.transitionProperty))};return{open(_,A){d=null,x=_,z();let k=t.config().snapPoints.findIndex(E=>E.id===_);if(!A&&k>=0)return r=Gt(t.config().snapPoints[k].extent,k),C(r.extent),t.onRest(_);r=Gt(0,-1),C(t.closedExtent()),D({type:"snap-to",time:performance.now()+Lh,id:_,reason:"imperative"});let L=c;L&&Ag(i,E=>{c!==L||r.phase!=="settling"||(L.startTime=E,r={...r,startTime:E},t.onMotionStart(E))})},close(){let _=d;d="close",_||D({type:"close",time:performance.now()})},snapTo(_,A){d!=="close"&&(d=null,D({type:"snap-to",time:performance.now(),id:_,reason:A}),r.phase==="settling"&&(x=t.config().snapPoints[r.targetIndex]?.id??x))},nudge(){!d&&!t.reducedMotion()&&D({type:"nudge",time:performance.now()})},relayout(_,A){let k=t.config().snapPoints;if(d||x===null||r.phase==="dragging"||r.phase==="pending")return C(s);let L=k.findIndex(X=>X.id===x),E=k.findIndex(X=>X.id===A),N=L>=0?L:E>=0?E:Er(k.map(X=>X.extent),s),{id:q,extent:I}=k[N];if(r.phase==="idle"){let X=Math.min(s,t.size());if(r=Gt(X,L),_||F()||Math.abs(I-X)<.5){if(r=Gt(I,N),C(I),!_&&q===x){t.onFrame(I);return}return q!==x&&$({type:"snap",id:q,reason:"content-resize"},performance.now()),t.onRest(q)}}D({type:"snap-to",time:performance.now(),id:q,reason:"content-resize"})},target:()=>d?null:x,isMoving:()=>r.phase!=="idle",destroy(){R=!0,z(),l&&i.cancelAnimationFrame(l),P.forEach(_=>_()),Q.forEach(_=>_()),f&&t.onDragChange(!1);for(let _ of["translate","user-select","opacity"])e.style.removeProperty(_)}}}var io,Ng,q_=st(()=>{dg(),Ah(),Mh(),wh(),H_(),Xt(),j_(),Eg(),Yo(),Zo(),io=.998,Ng='input, textarea, select, [contenteditable]:not([contenteditable="false"]), [data-drawer-no-drag]'});function Y_(t){let e=-1/0,n=!1;return{wheel(i,r){let s=i.shiftKey&&!i.deltaX,a=s?i.deltaY:i.deltaX,o=s?0:i.deltaY;return(r?o:a)?(e=performance.now(),!0):!1},holds(){return n=performance.now()-e<t,n},held:()=>n}}var $_=st(()=>{});function K_(t){let{sheet:e,host:n}=t,i=e.ownerDocument,r=i.defaultView??window,s=Gt(0,-1),a=0,o=[],l=null,c=null,u=!1,d=!1,h=!1,p=0,g=Y_(xr),v=!1,f=!1,m=null,y,x=0,b=0,M=null,S=new Map,P=new Map,R=null,C=Is(n,{inset:`0 0 calc(var(--keyboard-inset, 0px) - ${nn}px) 0`,display:"block","overflow-y":"scroll","overflow-x":"hidden","scroll-snap-type":"y mandatory","scrollbar-width":"none","overscroll-behavior":"contain","pointer-events":"auto"}),D=Is(e,{position:"absolute",left:"0",right:"0"}),$="onscrollend"in n,V=r.ScrollTimeline,re=[We(n,"scroll",se,{passive:!0}),...$?[We(n,"scrollend",w)]:[],We(n,"touchstart",()=>{u=!0,v=!1,l&&!m&&F()},{passive:!0}),We(n,"touchend",pe,{passive:!0}),We(n,"touchcancel",pe,{passive:!0}),We(n,"touchmove",H,{passive:!0}),We(n,"wheel",K,{passive:!0})],z=Mo()?1:nn+1,Y=new IntersectionObserver(T,{root:n,rootMargin:`0px 0px -${z}px 0px`,threshold:0});Y.observe(e);let te=()=>t.config().dimension,he=()=>t.config().snapPoints.at(-1)?.extent??0,B=()=>he()+Ug-a,ne=()=>Math.min(n.scrollTop+a,he());function ce(){let I=t.config();a=I.dismissible?-nn:I.snapPoints[0].extent,e.style.top=`${te()-a}px`;for(let Z of o)Z.remove();let X=I.snapPoints.map(Z=>Z.extent);o=(I.dismissible?[a,...X]:X).map(Z=>ae(Z-a,"start")),o.push(ae(B()+n.clientHeight-1,"none")),n.append(...o);for(let Z of S.keys())e.contains(Z)||(S.delete(Z),P.delete(Z));for(let Z of J_(e))S.has(Z)||S.set(Z,[Z.style.getPropertyValue("overflow-y"),Z.style.getPropertyPriority("overflow-y")]),!P.has(Z)&&!Z_(Z,e)&&P.set(Z,Bi(Z,"overscroll-behavior","auto"))}function ae(I,X){let Z=i.createElement("div");return Z.setAttribute("aria-hidden","true"),Z.style.cssText=`position:absolute;left:0;width:1px;height:1px;top:${I}px;scroll-snap-align:${X};pointer-events:none`,Z}function se(){l||m||((u||h)&&(d=!0),R&&u&&Math.abs(n.scrollTop-R.offsetTop)>1&&_(),u&&!f&&Q(!0),V||(b||=r.requestAnimationFrame(ee)),r.clearTimeout(x),(!$||g.held())&&!u&&(x=r.setTimeout(w,xr)))}function K(I){g.wheel(I,!0)&&H()}function H(){h=!0,r.clearTimeout(p),u||(p=r.setTimeout(()=>h=!1,xr))}function ee(){b=0,t.onFrame(ne())}function pe(){if(u=!1,h&&H(),Q(!1),R){_();let I=t.config().snapPoints,X=Er(I.map(Z=>Z.extent),ne());return q(I[X].id,"swipe")}!t.config().dismissible&&n.scrollTop<-2&&t.onDismissAttempt(),(v||!$)&&(x=r.setTimeout(w,xr)),v=!1}function Q(I){f!==I&&(f=I,t.onDragChange(I))}function w(){if(u){v=!0;return}if(l||m)return;if(g.holds()){r.clearTimeout(x),x=r.setTimeout(w,xr);return}let I=t.config(),X=I.snapPoints.find(le=>le.id===M);if(!d&&X&&ne()<I.snapPoints[0].extent-1)return A(X.extent,ne(),performance.now(),()=>E(X.id));if(I.dismissible&&M!==null&&n.scrollTop+a<=Fg-nn)return G();let Z=mg(s,{type:"rest",extent:ne()},I);s=Z.state;for(let le of Z.effects)le.type==="snap"&&(M=le.id,t.onSnap(le.id,le.reason));s.restingIndex>=0&&E(I.snapPoints[s.restingIndex].id)}function T(I){I[I.length-1].isIntersecting||!d||l||m||M===null||!t.config().dismissible||G()}function G(){m="swipe",M=null,t.onDismiss()}function F(){if(!l)return;let I=Math.max(0,l.extentAt(performance.now()-l.startTime)-a);L(),R=ae(I,"start"),n.append(R),n.scrollTop=I,ee(),N()}function _(){R?.remove(),R=null}function A(I,X,Z,le){L();let fe=t.reducedMotion(),Me=fe&&Math.min(X,I)<=-nn,Ee=Me?Math.max(X,I):I,_e=Math.max(a,Ee);n.scrollTop=_e-a;let Ce=fe?Rg(X,I,Me):k(X,I),ve=Ce.easing===null,ye=e.animate(Me?{opacity:X<I?[0,1]:[1,0]}:{translate:ve?Cg(Ce,W=>`0 ${_e-W}px`):[`0 ${_e-X}px`,`0 ${_e-I}px`]},{duration:Ce.duration,easing:Me?"linear":Ce.easing??"linear",fill:"both"});Ph(ye,Z),l={animation:ye,to:I,extentAt:Me?()=>Ee:Ce.extentAt,startTime:Z,isFade:Me},t.onMotion({type:"settle",extentAt:Ce.extentAt,startTime:Z,duration:Ce.duration}),ye.onfinish=()=>{if(l?.animation===ye){if(l=null,le(),I<=-nn){c=ye;return}if(ye.cancel(),Mo()){let{minHeight:W}=e.style;e.style.minHeight=`${e.offsetHeight+1}px`,n.scrollHeight,e.style.minHeight=W}}}}function k(I,X){let Z=t.config().physics,le=Sh(Z.response,Z.dampingRatio,I-X,0),fe=Math.max(1,pg(le)),Me=Math.abs(X-I)<.5;return{duration:fe,easing:Me?"linear":Ko()?fg(le,I,X,fe):null,extentAt:Ee=>X+le.position(Math.max(0,Ee))}}function L(){l?.animation.cancel(),l=null,c?.cancel(),c=null}function E(I){let X=t.config(),Z=X.snapPoints.findIndex(fe=>fe.id===I);s=Gt(X.snapPoints[Z].extent,Z),M=I,d=!1,n.style.pointerEvents=t.isInteractive(I)?"none":"auto";let le=Z===X.snapPoints.length-1;for(let[fe,[Me,Ee]]of S)le?fe.style.setProperty("overflow-y",Me,Ee):fe.style.overflowY="hidden";t.onRest(I),N()}function N(){if(!V)return;let I=B(),X=new V({source:n,axis:"block"});t.onMotion({type:"timeline",timeline:X,extentAt:Z=>Math.min(he(),Z*I+a)})}function q(I,X){let Z=t.config().snapPoints.find(fe=>fe.id===I);if(!Z||m==="close")return;m=null,I!==M&&(M=I,t.onSnap(I,X));let le=l?l.extentAt(performance.now()-l.startTime):ne();A(Z.extent,le,performance.now(),()=>E(I))}return{open(I,X){m=null,L(),y?.(),M=I,ce();let Z=t.config().snapPoints.find(fe=>fe.id===I);if(!Z)return;if(!X)return n.scrollTop=Z.extent-a,E(I);A(Z.extent,-nn,performance.now()+Lh,()=>E(I));let le=l;Ag(r,fe=>{!le||l!==le||(le.animation.startTime=fe,le.startTime=fe,t.onMotionStart(fe))})},close(){let I=m;if(m="close",I)return;M=null,y=Bi(n,"overflow-y","hidden");let X=l?l.extentAt(performance.now()-l.startTime):ne();A(-nn,X,performance.now(),()=>t.onRest(null))},snapTo:q,nudge(){if(m||t.reducedMotion()||M===null)return;let I=t.config().snapPoints.find(X=>X.id===M);I&&A(I.extent,I.extent-20,performance.now(),()=>E(I.id))},relayout(I,X){if(m||u)return;let Z=t.config().snapPoints,le=Z.findIndex(Ce=>Ce.id===M),fe=Z.findIndex(Ce=>Ce.id===X),Me=le>=0?le:fe>=0?fe:Er(Z.map(Ce=>Ce.extent),ne()),Ee=a;ce();let _e=Z[Me];if(_e.id!==M&&(M=_e.id,t.onSnap(_e.id,"content-resize")),l){let Ce=l,ve=performance.now();(Ce.to!==_e.extent||a!==Ee)&&(A(_e.extent,Ce.isFade?-nn:Ce.extentAt(ve-Ce.startTime),Ce.isFade?Ce.startTime:Math.max(ve,Ce.startTime),()=>E(_e.id)),l=Object.assign(Ce,l));return}n.scrollTop=_e.extent-a,E(_e.id)},target:()=>m?null:M,isMoving:()=>!!l||f,destroy(){L(),_(),r.clearTimeout(x),r.clearTimeout(p),b&&r.cancelAnimationFrame(b),Y.disconnect(),re.forEach(I=>I());for(let I of o)I.remove();for(let[I,[X,Z]]of S)I.style.setProperty("overflow-y",X,Z);P.forEach(I=>I()),f&&t.onDragChange(!1),e.style.removeProperty("top"),y?.(),D(),C()}}}function Z_(t,e){let n=t.closest("[popover]");return!!n&&n!==e&&e.contains(n)}function J_(t){let e=t.ownerDocument.defaultView??window;return Array.from(t.querySelectorAll("*")).filter(n=>/auto|scroll/.test(e.getComputedStyle(n).overflowY))}var xr,Ug,Fg,Q_=st(()=>{Ah(),Mh(),$_(),wh(),Xt(),rn(),jt(),Yo(),Zo(),xr=120,Ug=24,Fg=2});function eb(t){for(let e=t.parent;e;e=e.parent){let n=Ao.get(e);if(n)return n}}var Ao,tb=st(()=>{Ao=new WeakMap});function nb(t){let e=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(t);return e?[e[1],e[2],e[3]].map(Number):null}function ib(t,e){let n=Array.from(t.querySelectorAll('meta[name="theme-color"]')),i=n.map(l=>l.content),r=i.map(l=>nb(rb(t,l))),s=-1;function a(l){let c=Math.round(l*e*100)/100;c!==s&&(s=c,n.forEach((u,d)=>{let h=r[d];h&&(u.content=c?`rgb(${h.map(p=>Math.round(p*(1-c))).join(" ")})`:i[d])}))}function o(){n.forEach((l,c)=>l.content=i[c]),s=-1}return{write:a,restore:o}}function rb(t,e){let n=t.createElement("span");n.style.color=e,n.style.display="none",t.body.append(n);let i=t.defaultView?.getComputedStyle(n).color??e;return n.remove(),i}var sb=st(()=>{});function ab(t){return{side:()=>"bottom",snapPoints:()=>["content"],snapPoint:()=>null,dismissible:()=>!0,modalAbove:()=>{},driver:()=>"auto",expandOnScroll:()=>!0,physics:()=>{},backdrop:()=>{},hostBackdrop:!1,outlets:()=>[],parent:()=>{},themeColor:()=>!1,preventEdgeSwipe:()=>!1,canMouseDrag:kg,onSnap:_r,onRest:_r,onDismissAttempt:_r,onDragChange:_r,onLayout:_r,...ob(t)}}function ob(t){return Object.fromEntries(Object.entries(t).filter(([,e])=>e!==void 0))}function lb(t){for(let e=t instanceof Element?t:null;e;){if(Co.has(e))return e;let n=e.getRootNode();e=e.parentElement??(n instanceof ShadowRoot?n.host:null)}return null}function cb(t,e){let n=t.closest("[popover]");return!!n&&n!==e&&e.contains(n)}function ub(t,e){let n=e.driver();return n!=="auto"?n==="scroll-snap":e.modalAbove()===void 0&&e.expandOnScroll()&&!!t.matchMedia?.("(hover: none) and (pointer: coarse)").matches}function hb(t,e){let n=ab(e),{host:i}=n,r=t.ownerDocument,s=r.defaultView??window,a=s.matchMedia?.("(prefers-reduced-motion: reduce)"),o=df(n.side(),t),l=[],c=0,u,d=to.ios,h,p,g={snapPoints:[],dimension:0,dismissible:!0,expandOnScroll:!0,physics:d,contentScroll:_g},v=o==="bottom"&&ub(s,n);Co.add(t);let f=ju(i,o,t),m=[vf(i,o,f),db(t,v)],y=[],x=B_({sheet:t,backdrop:n.backdrop,dimmed:n.hostBackdrop?i:void 0,outlets:n.outlets,ancestors:()=>y,themeColor:Q=>h?.write(Q)});function b(){let Q=n.physics();return Q!==u&&(u=Q,d=Q?{...to.ios,...Q}:to.ios),g.physics=d,g.dismissible=n.dismissible(),g.expandOnScroll=n.expandOnScroll(),g}let M=!1;function S(){M=!0;let Q=df(n.side(),t),w=ju(i,Q,t);(Q!==o||w!==f)&&(o=Q,f=w,m[0](),m[0]=vf(i,o,f));let T=i.clientHeight-(v?nn:0),G=i.clientWidth,F=vn(o)?T:G;t.style.setProperty("--available-height",`${T}px`),t.style.setProperty("--available-width",`${G}px`),Y??=s.visualViewport?.height,c=P_(t,o);let _=parseFloat(s.getComputedStyle(r.documentElement).fontSize)||16,A=y_(n.snapPoints(),{container:F,content:c,rootFontSize:_});A.length||A.push({id:"content",value:"content",extent:c,ids:["content"]});let k=F!==g.dimension||A.length!==l.length||A.some((L,E)=>L.id!==l[E].id||Math.abs(L.extent-l[E].extent)>=.5);return l=A,g.dimension=F,g.snapPoints=l.map(({id:L,extent:E})=>({id:L,extent:E})),x.configure({snapExtents:g.snapPoints.map(L=>L.extent),undimmedIndex:Mr(l,n.modalAbove())}),k&&$(),k}let P=!1,R=Q=>Q===null?null:l.find(w=>w.id===Q)?.value??null,C={sheet:t,host:i,side:()=>o,config:b,size:()=>c,closedExtent:()=>au(o),reducedMotion:()=>!!a?.matches,owns:Q=>lb(Q)===t,canMouseDrag:n.canMouseDrag,onSnap:(Q,w,T)=>{let G=R(Q);G!==null&&n.onSnap(G,w,T)},onRest(Q){if(P)return;let w=l.find(T=>T.id===Q);x.apply(w?.extent??au(o),{rest:!0}),n.onRest(R(Q)),ae&&Q!==null&&K(),ae=!1},onDismiss:n.onDismiss,onDismissAttempt:n.onDismissAttempt,onDragChange:n.onDragChange,isInteractive:Q=>pe.isInteractiveAt(R(Q)),onFrame:Q=>P||x.apply(Q),onMotion:Q=>P||x.play(Q),onMotionStart:Q=>P||x.sync(Q)},D=!0;function $(){if(!D)return n.onLayout({side:o,snapPoints:l});queueMicrotask(()=>P||n.onLayout({side:o,snapPoints:l}))}b();let V=v?K_(C):X_(C);t.setAttribute("data-driver",v?"scroll-snap":"pointer"),D=!1;let re=new ResizeObserver(()=>{H(!1)});re.observe(t),re.observe(i);let z=0,Y,te=null,he=[w_(i,{before:()=>z=t.getBoundingClientRect().top,after:B}),...n.preventEdgeSwipe()?[We(r,"touchstart",ne,{capture:!0,passive:!1})]:[],...Mo()?[We(r,"touchend",ce,{capture:!0,passive:!1})]:[],We(t,"focusin",se)];function B(){H(!0),K();let Q=s.visualViewport?.height;if(Q===Y)return;Y=Q,te?.cancel(),te=null;let w=z-t.getBoundingClientRect().top;Math.abs(w)<1||a?.matches||(te=i.animate({translate:[`0 ${w}px`,"0 0"]},Og))}function ne(Q){if(!Q.cancelable)return;let w=Q.touches[0];if(!w||w.clientX>Wu&&w.clientX<s.innerWidth-Wu)return;let T=Q.target;T&&(i.contains(T)||n.backdrop()?.contains(T))&&Q.preventDefault()}function ce(Q){let w=Q.target;(w instanceof HTMLInputElement||w instanceof HTMLTextAreaElement)&&(!t.contains(w)||w===r.activeElement||V.isMoving()||!Q.cancelable||(Q.preventDefault(),w.focus({preventScroll:!0})))}let ae=!1;function se(){V.isMoving()?ae=!0:K()}function K(){let Q=r.activeElement;if(!(Q instanceof HTMLElement)||!t.contains(Q)||Q===t||cb(Q,t))return;let w=Tg(Q,t,"bottom");if(!w)return;let T=s.visualViewport,G=Math.min(w.getBoundingClientRect().bottom,T?T.offsetTop+T.height:s.innerHeight),{top:F,bottom:_}=Q.getBoundingClientRect(),A=16,k=w.getBoundingClientRect().top,L=_+A>G?_+A-G:F-A<k?F-A-k:0;L&&w.scrollBy({top:L,behavior:a?.matches?"instant":"smooth"})}function H(Q){let w=!M;S()&&!w&&V.relayout(Q,l[Mr(l,n.snapPoint())]?.id)}function ee(Q){let w=Mr(l,Q);return l[w>=0?w:0]?.id}let pe={element:t,parent:n.parent,open(Q){if(P)return;y=[];for(let T=n.parent();T;T=T.parent())y.push(T.element);S(),b(),n.themeColor()&&(h??=ib(r,d.dim)),Q&&x.apply(au(o)),p?.();let w=n.backdrop();p=w&&Is(w,{"will-change":"opacity"}),V.open(ee(n.snapPoint()),Q)},close:()=>P||V.close(),snapTo(Q,w){let T=Mr(l,Q);T>=0&&l[T].id!==V.target()&&V.snapTo(l[T].id,w)},nudge:()=>V.nudge(),snapPoints:()=>l,target:()=>R(V.target()),isInteractiveAt:Q=>x_(l,Q,n.modalAbove()),refresh(){H(!1)},destroy(){P=!0,re.disconnect(),te?.cancel(),he.forEach(Q=>Q()),V.destroy(),x.destroy(),p?.(),h?.restore(),m.forEach(Q=>Q()),t.style.removeProperty("--available-height"),t.style.removeProperty("--available-width"),t.removeAttribute("data-driver"),Co.delete(t)}};return pe}function vf(t,e,n){let i=vn(e);return Is(t,{position:"fixed",inset:"0 0 var(--keyboard-inset, 0px) 0",width:"auto",height:"auto","max-width":"none","max-height":"none",margin:"0",padding:"0",border:"0",background:"transparent",color:"inherit",overflow:"visible",display:"flex","flex-direction":i?"column":"row","justify-content":n?"flex-end":"flex-start","pointer-events":"none"})}function db(t,e){return Is(t,{"pointer-events":"auto","overscroll-behavior":e?"auto":"contain","will-change":"translate"})}var yf,kg,_r,Co,Wu,Og,ju,pb=st(()=>{f_(),m_(),__(),Xt(),R_(),rn(),Eg(),Yo(),Zo(),q_(),Q_(),sb(),yf='a[href], button, label, summary, [tabindex]:not([tabindex="-1"]), [role="button"], [role="checkbox"], [role="link"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"], [role="radio"], [role="slider"], [role="switch"], [role="tab"], [role="treeitem"]',kg=t=>!t.closest(yf),_r=()=>{},Co=new WeakSet,Wu=24,Og={duration:250,easing:"cubic-bezier(0.38, 0.7, 0.125, 1)"},ju=(t,e,n)=>vn(e)?e==="bottom":e==="right"!=(n.ownerDocument.defaultView?.getComputedStyle(t).direction==="rtl")}),Bg={};ng(Bg,{prepareVariables:()=>O_,presentSheet:()=>vb});function fb(t){let e=t.getAttribute("data-slot");e&&Lr(t.ownerDocument,`ui-sdk-sheet-${e}`,`@layer ui-sdk { :where([data-slot="${e}"])::backdrop { background: var(--sheet-backdrop, rgb(0 0 0 / 0.2)); pointer-events: auto } }`)}function mb(t,e){let n=[],i=r=>{for(let s of Array.from(r.children))e.includes(s)||(e.some(a=>a&&s.contains(a))?i(s):s instanceof HTMLElement&&n.push(Bi(s,"display","none")))};return i(t),()=>n.forEach(r=>r())}function gb(t,e,n){let i,r=e.bind(t,{...n,position:void 0,inline:!0,onShow(){let[s,a]=n.drillIn();return s&&(i=mb(s,[t,a])),()=>i?.()},onClose(){i?.(),i=Bi(t,"display","none")}});return()=>{r(),i?.()}}function vb(t,e,n){if(n.drillIn)return gb(t,e,n);let i=n.host?.()??t.parentElement;if(!i)return;fb(i);let r;return e.bind(t,{...n,position:void 0,host:()=>i,onShow(s){let a=yb(t,i,e,n,s);return r=a.sheet,()=>{a.hide(),r=void 0}},onClose:()=>r?.close()})}function yb(t,e,n,i,r){let s=null,a=eb(r),o=!i.backdrop?.(),l=hb(t,{host:e,snapPoints:()=>i.snapPoints??["content"],snapPoint:()=>s,backdrop:i.backdrop,hostBackdrop:o,dismissible:i.dismissible,onDismissAttempt:i.onDismissAttempt,parent:()=>a?.(),onSnap:d=>s=d,onDismiss(d){n.requestClose("swipe",d),requestAnimationFrame(()=>{let h=s??l.snapPoints()[0]?.value;r.active()&&h!==void 0&&l.snapTo(h,"imperative")})}});Ao.set(r,()=>l),i.onSheet?.(l);let c=We(t,"focusin",d=>{let h=l.snapPoints().at(-1);h&&l.snapPoints().length>1&&d.target.matches("input, textarea")&&l.snapTo(h.value,"imperative")}),u=o?getComputedStyle(t).getPropertyValue("--sheet-backdrop"):"transparent";return u&&e.style.setProperty("--sheet-backdrop",u),r.active()&&l.open(n.opener()!=="initial"),{sheet:l,hide(){c(),Ao.delete(r),l.destroy(),i.onSheet?.(void 0),e.style.removeProperty("--sheet-backdrop")}}}var xb=st(()=>{Xt(),jt(),pb(),tb(),Zo()}),_b=4,ci=(t,e)=>!!(t.compareDocumentPosition(e)&_b),zg=(t,e)=>ci(t,e)?-1:1,bb=16,xf=32;function Ro(t){let e=t.length;if(e<=1)return t;let n=t[0].el.parentNode;if(n){let r=!0,s=!0;for(let a=1;a<e;a++){let o=t[a].el;if(o.parentNode!==n){r=!1;break}s&&t[a-1].el.nextElementSibling!==o&&(s=!1)}if(r){if(s)return t;if("firstElementChild"in n){let a=new Map;for(let c=0;c<e;c++)a.set(t[c].el,t[c]);let o=[],l=e*xf;for(let c=n.firstElementChild;c&&l--;c=c.nextElementSibling){let u=a.get(c);if(u&&o.push(u)===e)return o}}}}let i=e<bb?null:n;for(;i;){let r=!0;for(let s=0;s<e;s++)if(!i.contains(t[s].el)){r=!1;break}if(r)break;i=i.parentNode}if(i){let r=new Map;for(let l=0;l<e;l++)r.set(t[l].el,t[l]);let s=[],a=t[0].el.ownerDocument.createTreeWalker(i,1),o=e*xf;for(let l=i;l&&o--;l=a.nextNode()){let c=r.get(l);if(c&&s.push(c)===e)return s}}return t.sort((r,s)=>zg(r.el,s.el))}function Mb(){let t=new Map,e,n=[],i=!1,r,s=new Set,a=u=>t.get(u.key)===u;function o(u,d){r??=new MutationObserver(()=>e=void 0);let h=d[d.length-1]?.el;for(let{el:p}of u)for(let g=p.parentNode;g&&!s.has(g)&&(s.add(g),r.observe(g,{childList:!0}),!g.contains(h));g=g.parentNode);}function l(){let u=[];for(let h of t.values())h.el.isConnected&&u.push(h);let d=Ro(u);return d.length<t.size?d:(typeof MutationObserver<"u"&&(r?.disconnect(),s.clear(),o(d,d)),e=d)}function c(u){let d=n.filter(a);if(d.some(p=>!p.el.isConnected))return;let h=u.filter(a);if(!(d.length*Math.log2(h.length+2)>h.length)){for(let p of d){let g=0,v=h.length;for(;g<v;){let f=g+v>>1;ci(h[f].el,p.el)?g=f+1:v=f}h.splice(g,0,p)}return r&&o(d,h),h}}return{list(){return r?.takeRecords().length&&(e=void 0),e&&(n.length||i)&&(e=c(e)),n=[],i=!1,e??l()},add(u){return e&&t.has(u.key)&&(i=!0),t.set(u.key,u),e&&n.push(u),()=>{a(u)&&(t.delete(u.key),i=!0,t.size||(r?.disconnect(),s.clear(),e=void 0))}},get:u=>t.get(u),size:()=>t.size}}var Jo=t=>t.isTrusted;jt();Xt();function Sb(t){return Object.getOwnPropertyDescriptor(Object.getPrototypeOf(t),"value")}function wb(t){let e=t.ownerDocument;return e.defaultView?e:globalThis.document??e}function Tb(t,e){setTimeout(()=>{t.defaultPrevented||e()})}function Eb(t,e){return jx(wb(t),"reset",n=>{n.target===t.form&&Tb(n,e)},!0)}var ro=new Set;function Ab(t,e){if(ro.has(t))return e();ro.add(t);try{e()}finally{ro.delete(t)}}function Vg(t){for(let e=t;e;e=e.parentElement)if(ro.has(e))return!0;return!1}function Cb(t,e,n){n?.asUser&&!Vg(t)?(Sb(t).set.call(t,e),t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))):t.value!==e&&(t.value=e)}function Rb(t,e){return t!==void 0&&e===void 0}var Ih=new WeakMap,so=new WeakMap;function Pb(t,e){return so.set(t,e),()=>{so.get(t)===e&&so.delete(t)}}function Lb(t){let e=so.get(t);e?e():t.focus()}var ou=new WeakSet;function Ib(t,e){let n=e??t.ownerDocument;ou.has(n)||(ou.add(n),setTimeout(()=>ou.delete(n)),Lb(t))}function Db(t,e,n){Ih.set(t,{internals:e,bind:n})}function Gg(t){return t?Ih.get(t)?.internals:void 0}var lu=new Map;function Nb(t){if(typeof document>"u")return"";if(!lu.has(t)){let e=t==="select"?document.createElement("select"):Object.assign(document.createElement("input"),{type:t});e.name="message",e.required=!0,lu.set(t,e.validationMessage)}return lu.get(t)}var Ub=new Set;function Hg(t){Ub.forEach(e=>e(t))}function Fb(t,e=["input","change"]){!t||Vg(t)||queueMicrotask(()=>{t.isConnected&&(e.includes("input")&&t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),e.includes("change")&&t.dispatchEvent(new Event("change",{bubbles:!0})))})}function kb(t){for(let e=t.parentElement;e;e=e.parentElement)if(!(!(e instanceof HTMLFieldSetElement)||!e.disabled)&&!e.querySelector(":scope > legend")?.contains(t))return!0;return!1}var Wg=`${vh};opacity:0;pointer-events:none`,PR=`@layer ui-sdk{:where(:is(input,textarea)[data-slot][aria-hidden="true"][tabindex="-1"]){${Wg}}}`;function Ob(t,e){let n=Eb(t,()=>{e.reset(),e.write()}),i=()=>e.focus();t.addEventListener("focus",i);let r=()=>`${t.checked} ${t.value}`,s,a=()=>{if(s)return;let l=r();t.style.inset="auto",s=e.subscribe(()=>{(r()!==l||t.validity.valid)&&(s?.(),s=void 0,t.style.inset="0")})};t.addEventListener("invalid",a);let o=jg(t,e.disabled);return()=>{n(),s?.(),t.removeEventListener("focus",i),t.removeEventListener("invalid",a),o()}}var Xu=new WeakMap;function jg(t,e){let n,i,r=!0,s=()=>{let o=null,l=!1;for(let c=t.parentElement;c;c=c.parentElement)c instanceof HTMLFieldSetElement&&(o=c,!l&&c.disabled&&(c.querySelector(":scope > legend")?.contains(t)||(l=!0)));if(o&&typeof MutationObserver<"u"){i??=new MutationObserver(s),i.disconnect();for(let c=t.parentElement;c&&(i.observe(c,{childList:!0,attributeFilter:["disabled"]}),c!==o);c=c.parentElement);}else i?.disconnect();l!==n&&e(n=l)},a=()=>{r&&(s(),Xu.set(t,s))};return t.isConnected?a():queueMicrotask(a),()=>{r=!1,i?.disconnect(),Xu.delete(t)}}var Bb=t=>Xu.get(t)?.(),Pt=t=>t.disabled||t.formDisabled,zb=(t,e)=>jg(t,n=>e.set({formDisabled:n}));function Vb(t,e){let n=()=>Cb(t,e.value());n();let i=s=>{!Jo(s)||t.value===e.value()||(e.autofill?.(t.value),n())};t.addEventListener("change",i);let r=[e.subscribe(n),Ob(t,{...e,write:n}),()=>t.removeEventListener("change",i)];return()=>r.forEach(s=>s())}function Gb(t,e){let n=Ih.get(t);return n?n.bind(t,n.internals,e):()=>{}}var Hb=globalThis[Symbol.for("ui-sdk.label-ids@1")]??={count:0};function Wb(t,e=t){return Gg(t)?Xg(e,()=>Dh(t),t):()=>{}}function Dh(t){let e=[],n=t.closest("label");return n?.control===t&&e.push(n),t.id&&t.getRootNode().querySelectorAll(`label[for="${CSS.escape(t.id)}"]`).forEach(i=>{i!==n&&i.control===t&&e.push(i)}),e.sort(zg)}function Xg(t,e,n=t){let i,r=()=>{let s=t.getAttribute("aria-labelledby");if(s!==null&&s!==i)return;if(t.hasAttribute("aria-label")){i!==void 0&&t.removeAttribute("aria-labelledby"),i=void 0;return}let a=e();for(let l of a)l.id||(l.id=`ui-sdk-native-label-${++Hb.count}`);let o=a.map(l=>l.id).join(" ");if(!o){i!==void 0&&t.removeAttribute("aria-labelledby"),i=void 0;return}i=o,s!==o&&t.setAttribute("aria-labelledby",o)};return queueMicrotask(r),n.addEventListener("focusin",r),()=>n.removeEventListener("focusin",r)}var tt=!1;function jb(t,e){return t}function Xb(t){t()}var qb=()=>!1,Yb=["escape-key","outside-press","focus-out","window-blur","back","swipe"];function $b(t){return Yb.includes(t)}var Kb=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),li,Zb,Es;function qg(t,e){if(li==="agent")return Zb??li;if(Kb.has(t))return t==="imperative"&&Es?Es:"programmatic";if(e){let n=e();return n==="programmatic"&&li?li:n}return li??"programmatic"}function Qo(t,e){let n=li,i=Es;li=t,Es=void 0;try{return e()}finally{li=n,Es=i}}function Yg(t,e,n=!0){if(!n)return{...t,source:e};let i=!1;return{...t,source:e,cancel:()=>{i=!0},get canceled(){return i}}}var Jb="Loading",Qb=1e3,$g=new WeakSet,Kg=t=>($g.add(t),t),eM=t=>!!t&&typeof t.then=="function"&&!$g.has(t),Zg=Symbol("canceled action");function tM(t,e,n){let i=a=>{n.failed(a)},r=()=>Qo(e,n.done),s;try{s=t({source:e})}catch(a){return i(a)}if(s!==Zg){if(!eM(s))return r();n.pending(!0),s.then(()=>{n.pending(!1),r()},a=>{n.pending(!1),i(a)})}}function nM(t,e){let n=()=>{let a=t.options().pendingAnnouncement??Jb;Promise.resolve().then(()=>(lg(),ag)).then(({announce:o})=>r&&o(a),()=>{})},i,r=!1,s=t.store.subscribe(()=>{let a=e();a!==r&&(r=a,clearTimeout(i),a&&(i=setTimeout(n,Qb)))});t.onDestroy(()=>{r=!1,clearTimeout(i),s()})}var iM=t=>["INPUT","TEXTAREA","SELECT"].includes(t.tagName)||!!t.isContentEditable,Jg=(t,e)=>t.tagName==="BUTTON"||iM(t)||t.matches("a[href]")&&(e==="Enter"||t.getAttribute("role")!=="button");function Qg(t,e){let n=()=>typeof e.click=="function"?e.click():e.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0}));Jo(t)?Qo("keyboard",n):n()}function rM(t,e){t.target!==e||Jg(e,t.key)||(t.key==="Enter"?(t.preventDefault(),t.repeat||Qg(t,e)):t.key===" "&&t.preventDefault())}function sM(t,e){t.target===e&&t.key===" "&&!Jg(e," ")&&Qg(t,e)}function aM(t){return t.tagName==="BUTTON"?"button":t.matches("a[href], [role=link]")?"link":"other"}function oM(t){return{role:(e,n)=>t(e,n)==="other"?"button":void 0,roles:["button"]}}function lM(t,e){let n=t==="button",i=t==="unknown",r=n||i,s=e.disabled&&!e.focusable,a=s&&!r?"-1":t==="other"?"0":void 0;return{type:e.type,disabled:r&&s?"":void 0,"aria-disabled":e.disabled&&(i||!(n&&s))?"true":void 0,tabindex:e.tabindex??a}}function Nh(t,e){if(t==null)return"";if(e)return e(t);if(typeof t=="string")return t;if(typeof t=="object"){let n=t.value??t.id;if(n!=null&&typeof n!="object")return String(n)}return String(t)}var js=new WeakMap,ui,cM=!1,_f=0;function uM(t){_f++;try{t()}finally{_f--}}function hM(t){let e=ui,n={starts:[]};ui=n;let i;try{i=t()}finally{ui=e}return js.set(i,n),e?e.starts.push(()=>(bf(i),()=>e0(i))):!cM&&typeof document<"u"&&bf(i),i}function Uh(t){ui&&ui.starts.push(t)}function dM(t,e){let n=ui,i={starts:[]};ui=i;try{e()}finally{ui=n}let r=js.get(t);if(r){r.starts.push(...i.starts);for(let s of r.stops?i.starts:[]){let a=s();a&&r.stops.push(a)}}}function bf(t){let e=js.get(t);if(!e||e.stops)return;let n=e.stops=[];for(let i of e.starts){let r=i();r&&n.push(r)}}function e0(t){let e=js.get(t),n=e?.stops;n&&(e.stops=void 0,n.forEach(i=>i()))}function pM(t){e0(t),js.delete(t)}var fM=Symbol.for("ui-sdk.controller.attach"),mM=Symbol.for("ui-sdk.controller.detach");function Mf(t,e){t?.[fM]?.(e)}function Sf(t,e){t?.[mM]?.(e)}function gM(t,e){let n=t.options().controller,i=!1;Uh(()=>(i=!0,Mf(n,e),()=>{i=!1,Sf(n,e)})),t.onOptions(({controller:r})=>{r!==n&&(Sf(n,e),n=r,i&&Mf(r,e))})}var Po=new WeakMap;function t0(t,e){let n=Po.get(t);n||Po.set(t,n=[]),n.push(e)}function Fh(t,e,n){t0(t.store,{from:"options",keys:e,derive:n})}function vM(t,e,n,{live:i=!0}={}){let{store:r}=t;t0(r,{from:"state",keys:e,derive:n}),r.subscribe(s=>{if(s&&!i)return;let a=n(r.get());a&&r.set(a)})}function yM(t,e,n,i){let r=Po.get(t);if(!r)return n;let s=n??{},a=!n,o=!!n;for(let l=0;l<r.length;l++){let c=r[l];if(!n&&c.from==="state")continue;let u=o?{...i,...s}:i,d=c.from==="state"?t.view(u,()=>c.derive(u)):c.derive(s,i,e);if(!(!d&&c.from==="options")){a||(s={...s},a=!0);for(let h=0;h<c.keys.length;h++){let p=c.keys[h];d&&p in d?(s[p]=d[p],o=!0):c.from==="state"&&(s[p]=u[p],o=!0)}}}return o?s:void 0}var xM=t=>Po.has(t),ao=new Set,As=!1;function el(t){ao.add(t),As||(As=!0,queueMicrotask(n0))}function n0(){As=!1;try{for(let t of ao)ao.delete(t),t()}finally{ao.size&&!As&&(As=!0,queueMicrotask(n0))}}function Ds(t){return t==="button"||t==="submit"||t==="reset"}function i0(t){return t==="button"||t==="input"||t.includes("-")}jt();Xt();var Lo=new WeakSet;function gn(t,e){return Object.is(t,e)?!0:!Array.isArray(t)||!Array.isArray(e)||t.length!==e.length||Lo.has(t)||Lo.has(e)?!1:t.every((n,i)=>Object.is(n,e[i]))}var wf=t=>{if(typeof t!="object"||t===null)return!1;let e=Object.getPrototypeOf(t);return e===Object.prototype||e===null};function _M(t,e){return qu(t,e,void 0)}function qu(t,e,n){if(Object.is(t,e))return!0;let i=Array.isArray(t)&&Array.isArray(e);if(!i&&!(wf(t)&&wf(e)))return!1;if(n){for(let s=0;s<n.length;s+=2)if(n[s]===t&&n[s+1]===e)return!0}let r=n??[];r.push(t,e);try{if(i){let l=t,c=e;if(l.length!==c.length||Lo.has(l)||Lo.has(c))return!1;for(let u=0;u<l.length;u++)if(!qu(l[u],c[u],r))return!1;return!0}let s=t,a=e,o=Object.keys(s);if(o.length!==Object.keys(a).length)return!1;for(let l of o)if(!(l in a)||!qu(s[l],a[l],r))return!1;return!0}finally{r.length-=2}}function bM(t,e){let n=t,i,r,s=!1,a,o=new Set,l=new Map,c,u={state:t,renders:0,writes:0,touch:()=>p([],n,!1,!1),skipping:l},d={get(){return a??h()},set(g,v=!1){if(i&&!v&&!s){let x=h();if(x!==n){let b={...x};for(let M in g)delete b[M];d.set(b,!0)}}let f;for(let x in g)gn(n[x],g[x])||(f??=[]).push(x);if(!f)return;let m=n;n={...n,...g},u.state=n;let y=e.length>0;if(y){for(let x=0;x<f.length;x++)if(!e.includes(f[x])){y=!1;break}}p(f,m,y,v)},subscribe(g){return o.add(g),()=>{o.delete(g)}},setFanout(g){c=g},follow(g){i=g},view(g,v){let f=a;a=g;try{return v()}finally{a=f}}};function h(){if(!i||s)return n;s=!0;let g;try{g=i(n)}finally{s=!1}if(!g)return n;if(r?.state===n&&r.over===g)return r.result;let v=n;for(let f in g)if(!gn(n[f],g[f])){v={...n,...g};break}return r={state:n,over:g,result:v},v}function p(g,v,f,m){f||u.renders++,m||u.writes++;for(let y of o)y(f,m,g);for(let[y,x]of l){let b=!g.length;if(!b){for(let M=0;M<g.length;M++)if(!Object.hasOwn(y,g[M])){b=!0;break}}if(b)for(let M of x)M(f,m,g)}c?.(g,v,f,m)}return zi.set(d,u),d}var zi=new WeakMap;function r0(t,e,n){return MM(zi.get(t).skipping,e,n)}function MM(t,e,n){let i=t.get(e);return i||t.set(e,i=new Set),i.add(n),()=>{i.delete(n),!i.size&&t.get(e)===i&&t.delete(e)}}var za=t=>zi.get(t).state,s0=t=>zi.get(t).renders,SM=(t,e)=>{zi.set(t,zi.get(e))},wM=t=>zi.get(t).touch(),Va=t=>typeof t=="object"&&t!==null&&!Array.isArray(t),Tf=new WeakMap;function TM(t){let e=Tf.get(t);if(e)return e;let n={selectors:new Map,selecting:new Map};return Tf.set(t,n),t.setFanout((i,r,s,a)=>{let o=t.get(),l=i,c,u=d=>{let h=c?.get(String(d));if(typeof h=="function")h(s,a,l);else if(h)for(let p of h)p(s,a,l)};for(let d=0;d<i.length;d++){let h=i[d],p=n.selecting.get(h);if(!p)continue;c=n.selectors.get(h);let g=r[h];for(let[v,{naming:f}]of p)if(v(g,o[h],u)===!0)for(let m of f)m(s,a,l)}}),n}function EM(t){return typeof t=="string"?`s${t.length}:${t}`:typeof t=="number"?`n:${t}`:typeof t=="boolean"?t?"t":"f":t===null?"0":t===void 0?"u":`o:${String(t)}`}function AM(t){let e=Object.entries(t).filter(([,a])=>Va(a)||typeof a=="function"||a.length>0),n=(a,o)=>Va(a)?a.values(o):typeof a=="function"?a(o):a,i=a=>{let o=t[a];return Va(o)?o.moved:cu},r=a=>{let o=`${a.length}:`;for(let l=0;l<a.length;l++)l&&(o+=","),o+=EM(a[l]);return o},s=e.length?e.every(([,a])=>Array.isArray(a))?e.map(([a,o])=>`${String(a)}=${r(o)}`).join("|"):void 0:"";return{reading(a,o,l){let c=Object.hasOwn(t,l)?t[l]:void 0;return c===void 0||Va(c)?void 0:typeof c=="function"?c(Rn(a,o)):c},selection(a,o){if(s!==void 0)return s;let l=Rn(a,o),c="";for(let u=0;u<e.length;u++){let[d,h]=e[u];u&&(c+="|"),c+=`${String(d)}=${r(n(h,l))}`}return c},subscribe(a,o,l){let{store:c}=a,u=r0(c,t,o);if(!e.length)return u;let d=TM(c),h=Rn(a,l),p=[];for(let v=0;v<e.length;v++){let[f,m]=e[v],y=n(m,h),x=i(f);p.push([f,y,x]);for(let b=0;b<y.length;b++)CM(d,f,y[b],o,x);x!==cu&&a0(d,f,x,o)}let g=!0;return()=>{if(g){g=!1,u();for(let v=0;v<p.length;v++){let[f,m,y]=p[v];for(let x=0;x<m.length;x++)RM(d,f,m[x],o,y);y!==cu&&o0(d,f,y,o)}}}}}}function CM(t,e,n,i,r){a0(t,e,r);let s=t.selectors.get(e);s||t.selectors.set(e,s=new Map);let a=String(n),o=s.get(a);o?typeof o=="function"?o!==i&&s.set(a,new Set([o,i])):o.add(i):s.set(a,i)}function RM(t,e,n,i,r){let s=t.selectors.get(e),a=String(n),o=s?.get(a);o===i?s.delete(a):typeof o=="object"&&(o.delete(i),o.size||s.delete(a)),s&&!s.size&&t.selectors.delete(e),o0(t,e,r)}function a0({selecting:t},e,n,i){let r=t.get(e);r||t.set(e,r=new Map);let s=r.get(n);s||r.set(n,s={held:0,naming:new Set}),s.held++,i&&s.naming.add(i)}function o0({selecting:t},e,n,i){let r=t.get(e),s=r?.get(n);!r||!s||(i&&s.naming.delete(i),!--s.held&&(r.delete(n),r.size||t.delete(e)))}function cu(t,e,n){if(t==null?t=Ef(e,t):e==null&&(e=Ef(t,e)),Yu(t)&&Yu(e)){for(let s in t)(!Object.hasOwn(e,s)||!Object.is(t[s],e[s]))&&n(s);for(let s in e)Object.hasOwn(t,s)||n(s);return}if(!Array.isArray(t)||!Array.isArray(e)){n(t),n(e);return}let i=0,r=0;for(;i<t.length&&t[i]===e[i];)i++;for(;r<t.length-i&&r<e.length-i&&t[t.length-1-r]===e[e.length-1-r];)r++;for(let s=i;s<t.length-r;s++)n(t[s]);for(let s=i;s<e.length-r;s++)n(e[s])}var Yu=t=>!!t&&Object.getPrototypeOf(t)===Object.prototype,PM=[],LM={},Ef=(t,e)=>Array.isArray(t)?PM:Yu(t)?LM:e,LR=Object.freeze({}),IM=Object.freeze({}),DM=Object.freeze({}),uu=Symbol(),Xs=t=>t.owner,yn=t=>Xs(t).slots[t.slot],NM=class{slot;key;mapKey;id;store;props;el=void 0;owner;leases=0;constructor(t,e,n,i,r,s,a){this.slot=t,this.key=e,this.mapKey=n,this.id=i,this.store=r,this.props=s,this.owner=a}get api(){return this.owner.api}},UM=class{id;key;props;[uu];constructor(t,e){this.id=t.id,this.key=t.key,this.props=e,this[uu]=t}get api(){return u0(this[uu])}},FM=class{el;id;key;props;store;#e;constructor(t,e){this.el=t.el,this.id=t.id,this.key=t.key,this.props=e,this.store=t.store,this.#e=t}get api(){return u0(this.#e)}};function Rn(t,e){let n=t;if(n.owner.sleeping)return new UM(n,e);let i=n.view;if(i&&i.props===e&&i.api===t.api)return i;let r={id:t.id,key:t.key,props:e,api:t.api};return e===t.props&&(n.view=r),r}var Af=(t,e=t.props)=>Xs(t).sleeping?new FM(t,e):{el:t.el,id:t.id,key:t.key,props:e,store:t.store,api:t.api};function l0(t){t.dropped&&!t.owner.parts.has(t.mapKey)&&(kh(t),t.dropped=!1),t.leases++;let e=!0;return()=>{if(!e||(e=!1,--t.leases))return;let{owner:n}=t;n.released?n.released.push(t):(n.released=[t],queueMicrotask(()=>c0(n)))}}function kM(t){let{owner:e}=t;e.released?e.released.push(t):(e.released=[t],queueMicrotask(()=>c0(e)))}function c0(t){let e=t.released;if(e){t.released=void 0;for(let n=0;n<e.length;n++){let i=e[n];if(!i.leases&&t.parts.get(i.mapKey)===i){t.parts.delete(i.mapKey);let r=t.keyed.get(i.slot);r===i?t.keyed.delete(i.slot):r instanceof Map&&r.get(i.key)===i&&r.delete(i.key),i.dropped=!0}}}}function Cf(t){let{parts:e}=t;if(t.unordered){t.unordered=!1;let n=0,i=!0;for(let r of e.values()){if(r.rank<n){i=!1;break}n=r.rank}if(!i){let r=[...e.values()].sort((s,a)=>s.rank-a.rank);e.clear();for(let s of r)e.set(s.mapKey,s)}}return e}function kh(t){let{owner:e}=t,{parts:n,keyed:i}=e;t.rank=++e.rank,n.set(t.mapKey,t);let r=i.get(t.slot);if(!r)i.set(t.slot,t);else if(r instanceof Map)r.set(t.key,t);else if(r.key===t.key)i.set(t.slot,t);else{let s=new Map;s.set(r.key,r),s.set(t.key,t),i.set(t.slot,s)}}function Vi(t,e=t.props,n=t.store.get()){let i=Xs(t),r=i.slots[t.slot],s=r.role,a=r.attrs||typeof s=="function"||tt&&r.live?Rn(t,e):void 0,o=r.attrs?.(n,a),l=typeof s=="function"?s(n,a):s;if(tt&&(t.slot,i.label,t.id,r.live?.read(n,a)),o){let h=Cs.get(r);if(h===void 0)Cs.set(r,Ku(o));else{let p=h|Ku(o);p!==h&&Cs.set(r,p)}}let c=e.id;t.made=c===void 0||o?.id!==c?o?.id??null:void 0;let u=i.slotNames[t.slot]??(i.slotNames[t.slot]=t.slot==="root"?i.name:`${i.name}-${t.slot}`),d=s===void 0?{"data-slot":u,...o}:{"data-slot":u,role:l,...o};return s!==void 0&&(d.role=l),t.el?.localName&&Ds(d.type)&&!i0(t.el.localName)&&(d.type=void 0),m0(t,d)}var wr=new Set(["for","aria-label","aria-labelledby","aria-description","aria-roledescription","aria-valuetext","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function OM(t,e,n){let i;for(let r in t)t[r]!==void 0&&wr.has(r)&&e(r)&&((i??={...t})[r]=void 0);return Ar(t["aria-labelledby"])&&e("aria-label")&&(!n||BM(n("aria-label")))&&((i??={...t})["aria-labelledby"]=void 0),i??t}var BM=t=>typeof t!="string"||t.trim()!=="",Ar=t=>typeof t=="string"&&t.split(/\s+/).every(e=>e.startsWith("ui-sdk-"));function Rf(t,e=t.props,n=t.store.get()){let i=yn(t).present;return i?i(n,Rn(t,e)):!0}function zM(t){return yn(t).present!==void 0}function VM(t,e=t.props){let n=yn(t).live;return n?m0(t,n.read(t.store.get(),Rn(t,e))):IM}var Pf=(t,e=t.props)=>yn(t).selects?.selection(t,e)??"",GM={};function Oh(t,e,n=t.props){let i=yn(t).selects,r=l0(t),s=i?i.subscribe(t,e,n):r0(t.store,GM,e);return()=>{r(),s()}}function HM(t){let e=t,n=yn(t);if(e.handlersFor===n&&e.handlers)return e.handlers;let{on:i,press:r}=n,s=$u(n);if(!i&&typeof r!="function"&&!s)return e.handlersFor=n,e.handlers=DM;let a={};for(let o in i){let l=i[o];a[o]=c=>{c.defaultPrevented||v0(c)||l(c,Af(t))}}return typeof r=="function"&&(a.click??=o=>{o.defaultPrevented||(e.owner.sleeping?.wake(),r(Af(t),o))}),s&&WM(e,a),e.handlersFor=n,e.handlers=a}var $u=t=>t.role==="button"||!!t.roles?.includes("button")||t.role===void 0&&typeof t.press=="function";function WM(t,e){let{keydown:n,keyup:i}=e,r=()=>{let o=yn(t).role;return typeof o=="function"?o(t.store.get(),Rn(t,t.props)):o??t.el?.getAttribute("role")},s=o=>o.target===t.el&&!v0(o)&&r()==="button",a=!1;e.keydown=o=>{n?.(o);let l=o.defaultPrevented||!s(o);o.key===" "&&(a=!l),l||rM(o,t.el)},e.keyup=o=>{i?.(o),!(o.key!==" "||!a)&&(a=!1,!o.defaultPrevented&&s(o)&&sM(o,t.el))}}function jM(t){t.propsListeners?.forEach(e=>e())}function u0(t){return Xs(t).sleeping?.wake(),t.api}function XM(t,e){let n=t.propsListeners??=new Set;return n.add(e),()=>{n.delete(e)}}var h0=1,d0=2,p0=4,Ku=t=>("hidden"in t?h0:0)|("id"in t?d0:0)|(Ds(t.type)?p0:0);function qM(t,e,n){if(i0(e.localName)){if(n.by==="framework"&&!e.hasAttribute("type")){let i=Vi(t).type;i&&e.setAttribute("type",String(i))}}else{let i=e.type;(i===void 0||Ds(i))&&e.removeAttribute("type")}}var Cs=new WeakMap,Lf=new WeakMap;function YM(t){let e=Lf.get(t);return e||(e=new Set(t),Lf.set(t,e)),e}function $M(t){let e=yn(t),n=Cs.get(e);if(n===void 0){let i=e.attrs?.(t.store.get(),Rn(t,t.props));n=i?Ku(i):0,Cs.set(e,n)}return n}function KM(t,e,n={by:"core"}){let i=t,{owner:r}=i,s=t.el?i:r.parts.get(i.mapKey);s?!t.el&&s===i&&i.rank!==r.rank&&(i.rank=++r.rank,r.unordered=!0):kh(i);let a=yn(t);if(tt){ZM(t,t.el,e);let{focus:h}=a;typeof h=="function"&&h(t.store.get(),Rn(t,t.props)),t.slot,r.label,t.id}let o={};t.el=e,i.binding=o;let l=[l0(i)],c=$M(t);if(c&p0&&e.localName&&qM(t,e,n),c&h0&&Hx(e.ownerDocument),(n.by==="core"||n.attaches!=="all")&&(a.on||typeof a.press=="function"||$u(a))){let h=n.by==="framework"&&n.attaches!=="all"?YM(n.attaches):void 0,p=n.by==="core";if(h){for(let g in a.on)if(!h.has(g)){p=!0;break}!p&&(typeof a.press=="function"&&!h.has("click")||$u(a)&&!(h.has("keydown")&&h.has("keyup")))&&(p=!0)}if(p){let g=HM(t);for(let v in g)(!h||!h.has(v))&&l.push(We(e,v,g[v]))}}a.live&&l.push(a.live.attach(t,e)),n.by==="framework"&&a.direct&&l.push(a.direct.attach(t,e));let u=a.asleep?.(e,t);u&&l.push(u);let{sleeping:d}=r;if(d&&a.bind){let h=()=>{let p=a.bind?.(e,t);p&&l.push(p)};d.binds.add(h),l.push(()=>d.binds.delete(h))}else if(a.bind){let h=a.bind(e,t);h&&l.push(h)}return c&d0&&typeof MutationObserver<"u"&&l.push(eS(i,e)),()=>{for(let h=0;h<l.length;h++)l[h]();i.binding===o&&(t.el=i.binding=void 0,i.own!==void 0&&Io(i))}}function ZM(t,e,n){!t.key||!e||e===n||queueMicrotask(()=>{if(t.el!==n||!e.isConnected||!n.isConnected)return;let{parts:i,label:r}=Xs(t);for(let s of i.values())if(s.el===e)return;`${t.slot}${t.key}`,t.id})}var JM=(t,e)=>yn(t).connect?.(e)??(()=>{}),Zu=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],f0=t=>yn(t).attrs?.(t.store.get(),Rn(t,{...t.props,id:void 0})).id;function m0(t,e){let{owner:n}=t;if(!n.named?.size||!Zu.some(s=>e[s]))return e;let i=QM(n,t.store);if(!i.size)return e;let r={...e};for(let s of Zu){let a=r[s];a&&(r[s]=a.split(" ").map(o=>i.get(o)??o).join(" "))}return r}function QM(t,e){let n=s0(e);if(t.aliases?.version===n)return t.aliases.map;let i=new Map;for(let r of t.named){let s=f0(r);s!==void 0&&s!==r.own&&i.set(s,r.own)}return t.aliases={version:n,map:i},i}function eS(t,e){let n=g0(e);(t.own!==void 0||n&&n!==t.made)&&Io(t);let i=Di.get(e);i?i instanceof Set?i.add(t):i!==t&&Di.set(e,new Set([i,t])):(Di.set(e,t),nS().observe(e,tS)),If++;let r=!0;return()=>{if(!r)return;r=!1;let s=Di.get(e);s===t?Di.delete(e):s instanceof Set&&(s.delete(t),s.size||Di.delete(e)),!--If&&Tr&&(Tr.disconnect(),Tr=void 0)}}var tS={attributeFilter:["id"]},Di=new WeakMap,Tr,If=0;function nS(){return Tr||(Tr=new MutationObserver(t=>{for(let{target:e}of t){let n=Di.get(e);if(n instanceof Set)for(let i of n)Io(i);else n&&Io(n)}})),Tr}function Io(t){let{owner:e}=t;e.unread||(e.unread=new Set,el(()=>iS(e,t.store))),e.unread.add(t)}function iS(t,e){let n=t.unread;t.unread=void 0;let i=t.renamed===!0;t.renamed=void 0;for(let r of n)i=rS(r,r.el&&g0(r.el))||i;i&&wM(e)}function g0(t){let e=t.id;return e&&typeof e=="object"?t.getAttribute("id"):e}function rS(t,e){let n=f0(t),i=e&&e!==n?e:void 0;if(i===t.own)return!1;let{owner:r}=t;return t.own=i,r.named??=new Set,i===void 0?r.named.delete(t):r.named.add(t),r.aliases=void 0,n!==void 0}function v0(t){return(t.type==="keydown"||t.type==="keyup")&&(typeof t.key!="string"||Ws(t))}var Ns={},bs=new Set,sS=new WeakMap;function aS(t,e,n,i){Uh(()=>{let r,s,a;if(Ns.add)r=Ns.add(t,e,n,i);else if(typeof document<"u"&&(bs.add(s=new WeakRef(t)),a={parts:e,definition:n,options:i},sS.set(t,a),bs.size%1e3===0))for(let o of bs)o.deref()||bs.delete(o);return()=>{(r??a?.unwatch)?.(),r=void 0,a&&(a.unwatch=void 0),s&&(bs.delete(s),s=void 0)}})}function y0(t){let e=t.slots(l=>l),n=Object.values(e).some(l=>Object.values(l.props??{}).some(c=>(typeof c=="object"?c.kind:c)==="key")),i=t.name,r=t.label??i,s={};for(let l in e)s[l]=l==="root"?i:`${i}-${l}`;let a=l=>{let c=l,u=l.id,d=t.state(c),h=t.sync?.(c),p=h?{...d,...h}:d,g=t.live??lS,v=bM(p,g),f,m,y=tt?{component:r,id:u}:void 0,x=tt?(t.controlled??["open","value","checked"]).filter(H=>H in v.get()):Df,b=tt&&(t.formField||t.options&&"form"in t.options)?x.filter(H=>H==="value"||H==="checked"):Df,M=tt?jb(e,y):e,S;function P(H){S?.has(H)||(S||(S=new Set,R.slots=Object.create(M)),S.add(H),Object.assign(R.slots,H.slots),(H.extend||Object.values(H.slots).some(ee=>!ee.asleep))&&(B(),H.extend?.(Y)))}let R={name:i,label:r,slots:M,slotNames:s,parts:new Map,keyed:new Map,rank:0},{parts:C}=R;function D(H={}){return H.id??(H.value==null?"":String(H.value))}let $;function V(H,ee={},pe=!1){let Q=D(ee),w=R.keyed.get(H),T=w instanceof Map?w.get(Q):w?.key===Q?w:void 0;if(T){if(pe)return T}else{let G=`${H}:${Q}`;T=R.sleeping?new NM(H,Q,G,u,v,ee,R):{slot:H,key:Q,mapKey:G,id:u,api:Y,store:v,props:ee,el:void 0,owner:R,leases:0},kh(T),pe&&kM(T)}return T.props=ee,jM(T),T}function re(H,ee){if(ee===void 0){for(let Q of Cf(R).values())if(Q.slot===H&&Q.el?.isConnected)return Q.el;return}let pe=C.get(`${H}:${ee}`)?.el;return pe?.isConnected?pe:void 0}let z={id:u,label:r,store:v,options:()=>c,onOptions:H=>{(m??=[]).push(H)},onDestroy:H=>{(f??=[]).push(H)},parts:()=>Cf(R).values(),element:re,props:(H,ee="")=>{let pe=$?.[H];return pe&&D(pe)===ee?pe:C.get(`${H}:${ee}`)?.props}},Y;function te(){if(Y=t.api(z),n){let H=Y.internal??={};H.keyOf??=ee=>Nh(ee)}if(R.api=Y,gM(z,Y),tt)for(let H of t.agent?.actions??[])typeof Y[H]!="function"&&`${H}`}let he=!1;function B(){let{sleeping:H}=R;if(!(!H||he)){he=!0,dM(K,te),R.sleeping=void 0;for(let ee of[...H.binds])ee()}}t.asleep?.(c)?R.sleeping={wake:B,binds:new Set}:te();let ne=!1,ce=!1,ae=!1,se=(H,ee)=>yM(v,H,t.sync?.(H),ee),K={types:void 0,name:i,id:u,get:v.get,subscribe:v.subscribe,get api(){return B(),Y},part:V,use:P,preview(H,ee=!1){let pe=se({...H,id:u},v.get()),Q=v.get();for(let w in pe)if(!(ee&&g.includes(w))&&!gn(Q[w],pe[w]))return{...Q,...pe}},get derives(){return xM(v)},view(H,ee,pe){let Q=$;$=pe;try{return v.view(H,ee)}finally{$=Q}},setOptions(H){let ee=za(v),pe=H.id===u?H:{...H,id:u},Q=tt&&ce?se(pe,ee):void 0;c=pe,R.sleeping&&!t.asleep(c)&&B();let w=se(c,ee);tt&&Q&&oS(Q,w,ee).length&&{...y};let T;ne=!0,Ju++;try{if(m)for(let F of m)T=F(c,w)??T;let G=za(v)===ee?w:se(c,za(v));G&&Qo(T,()=>v.set(G,!0))}finally{ne=!1,Ju--}},startState:H=>t.state({...H,id:u}),follow(H){ce=!0;let ee,pe,Q=(w=za(v),T)=>{if(T)return se({...T,id:u},w);if(ae)return pe;let G=H();if(ee?.options!==G||ee.state!==w){let F=se({...G,id:u},w);pe=ee?.options===G?hS(w,pe,F):F,ee={options:G,state:w}}return pe};return v.follow(Q),tt&&v.subscribe((w,T,G)=>{ne&&!T&&!qb()&&{...y,keys:[...G]}}),Q},destroy(){ae||(ae=!0,pM(K),f&&uM(()=>{for(let H=0;H<f.length;H++)f[H]()}),tt&&{...y})}};return SM(K,v),aS(K,C,t,z.options),tt&&{...y},K},o=l=>hM(()=>a(l));return Object.defineProperty(o,"name",{value:i}),Object.assign(o,{options:t.options,slots:e})}function oS(t,e,n){let i=t,r=e??{},s=n;return[...new Set([...Object.keys(i),...Object.keys(r)])].filter(a=>!gn(a in i?i[a]:s[a],a in r?r[a]:s[a]))}var lS=[],Df=[],Nf=new WeakMap;function cS(t){let e=Nf.get(t);if(!e){let{options:n,slots:i={}}=t;e={options:{debug:"boolean",...n},slots:Object.fromEntries(Object.entries(i).map(([r,s])=>[r,s.props??{}]))},Nf.set(t,e)}return e}var Ju=0,uS=()=>Ju>0,hu=t=>s0(t);function hS(t,e,n){if(!e||!n)return n;let i=n;for(let r in n)t[r]!==n[r]&&t[r]===e[r]&&_M(t[r],n[r])&&(i===n&&(i={...n}),i[r]=t[r]);return i}var dS=t=>`${t[0].toUpperCase()}${t.slice(1)}`,x0=(t,e)=>`on${dS(t)}${e}`;function _0(t,e,n,i,r){tt&&t.options().debug&&console.debug(`[ui-sdk] ${t.label}#${t.id} ${e}: ${String(n)} (${i}, ${r})`)}function pS(t,e){let{store:n,options:i}=t,r=new Map,s=new Map,a=new Map;return t.onOptions((o,l)=>{if(!l)return;let c;for(let[u,d]of r)u in l&&(gn(l[u],d.value)&&(c=d.source),r.delete(u));return c}),tt&&t.onDestroy(()=>{}),(o,l,c)=>{if(a.has(o)&&gn(a.get(o),l))return!1;let u=(s.get(o)??0)+1;s.set(o,u);let d=n.get()[o];if(gn(d,l))return!1;let{reason:h,event:p}=c,g=Yg(c,c.source??e(h,p));tt&&(t.label,t.id),_0(t,o,l,h,g.source);let v=i(),f=v[o]!==void 0,m=a.has(o),y=a.get(o);a.set(o,l);try{Qo(g.source,()=>{let x=x0(o,"Change"),b=v[x];if(typeof b=="function"){let S=tt&&!!p?.defaultPrevented;b(l,g),tt&&(t.label,t.id)}let M=s.get(o)!==u;!g.canceled&&!f&&!M&&n.set({[o]:l})})}finally{m?a.set(o,y):a.delete(o)}return tt&&(t.label,t.id,g.source,g.canceled),g.canceled?(Ns.cancel?.(t.id,o,g.source),!1):(Ns.change?.(t.id,o,l,g,d),f&&(r.set(o,{value:l,source:g.source}),tt&&(t.label,t.id,g.source)),!0)}}function b0(t,e,n,i){let r=i.source??qg(i.reason);tt&&(t.label,t.id,i.reason),_0(t,e,n,i.reason,r)}var Bh="pointer",Uf=new WeakSet,Ff=!1,kf=!1,Of=!1,zh=!1,Us="mouse",Qu=!1,fS=()=>Qu=!1,M0=new WeakMap,Do=null,mS=()=>Do=null;function S0(t){t.key!=="Enter"&&t.key!==" "||(Do=t.target,setTimeout(mS))}function gS(t){S0(t),zh=!1;let e=t.metaKey||t.ctrlKey||t.altKey||/^(Meta|Control|Alt|Shift)$/.test(t.key);(t.key==="Tab"||!e)&&(Bh="keyboard")}function Bf(t){if(Bh="pointer",zh=!1,!("pointerType"in t)){Qu||(Us="touch");return}Qu=!0,setTimeout(fS);let e=t.pointerType;Us=T0(t)?"virtual":e==="touch"||e==="pen"?e:"mouse"}function vS(t){let e=t.relatedTarget;e&&M0.set(t.composedPath()[0],new WeakRef(e))}function yS(t,e){let n=new Set,i=t;for(;i&&e(i)&&!n.has(i);)n.add(i),i=M0.get(i)?.deref();return i&&!e(i)?i:void 0}function Fs(t=typeof document>"u"?void 0:document){if(!t||Uf.has(t))return;Uf.add(t),t.addEventListener("keydown",gS,!0),t.addEventListener("keyup",S0,!0),t.addEventListener("pointerdown",Bf,!0),t.addEventListener("focusin",vS,!0),t.addEventListener("touchstart",Bf,{capture:!0,passive:!0});let e=t.defaultView;e?.addEventListener("blur",n=>{n.target===e&&(zh=!0)})}function w0(t){if(t){Fs(t.ownerDocument);return}Ff||(Ff=!0,queueMicrotask(()=>Fs()))}function T0(t){return t.type==="pointermove"?!1:t.width===0&&t.height===0&&t.pressure===0?!0:t.pointerType==="mouse"&&typeof navigator<"u"&&navigator.maxTouchPoints>0&&t.width===1&&t.height===1&&t.pressure===0&&t.detail===0}function xS(t){return t.detail>0?Us:Do&&Do.contains(t.target)?"keyboard":"virtual"}function _S(t){let{pointerType:e}=t;return t.type==="contextmenu"&&t.button!==2&&!t.ctrlKey&&e!=="touch"&&e!=="pen"}var zf=()=>Bh==="keyboard"?"keyboard":Us;function tl(t){if(Fs(),!t)return zf();if(!Jo(t))return"programmatic";if(t.type.startsWith("key")||_S(t))return"keyboard";if(t.type.startsWith("touch"))return"touch";if(t.type==="click")return xS(t);let e=t.pointerType;return e==="mouse"||e==="touch"||e==="pen"?T0(t)?"virtual":e:"button"in t?Us:zf()}function bS(t){Fs(t.ownerDocument),kf=!0;try{t.focus({preventScroll:!0})}finally{kf=!1}}function du(t){Fs(t.ownerDocument),Of=!0;try{t.focus({preventScroll:!0})}finally{Of=!1}}var MS=t=>/^(pointer|touch|hover|mouse|pen)$/.test(t)?"pointer":"keyboard";function SS(t,e,n){let i=e,r,s=u=>{i=u,t.getAttribute("data-modality")!==u&&t.setAttribute("data-modality",u)};s(e);let a=u=>{let{metaKey:d,ctrlKey:h,key:p}=u;if(d||h||/^(Meta|Control|Alt|Shift)$/.test(p))return;let g=u.composedPath();(g.includes(t)||n?.().some(v=>v&&g.includes(v)))&&s("keyboard")},o=u=>{tl(u)!=="virtual"&&s("pointer")},l=u=>{let d={x:u.clientX,y:u.clientY},h=r&&Math.hypot(d.x-r.x,d.y-r.y)>2;r=d,h&&i!=="pointer"&&s("pointer")},c=n?new Set([t.getRootNode(),t.ownerDocument]):[t];return c.forEach(u=>u.addEventListener("keydown",a,!0)),t.addEventListener("pointerdown",o,!0),t.addEventListener("pointermove",l,!0),()=>{c.forEach(u=>u.removeEventListener("keydown",a,!0)),t.removeEventListener("pointerdown",o,!0),t.removeEventListener("pointermove",l,!0),t.removeAttribute("data-modality")}}var nl=(t,e)=>qg(t,e&&(()=>tl(e)));function E0(){return w0(),nl}function A0(t,e=E0()){return pS(t,e)}function wS(t){let{store:e,options:n}=t,i=E0(),r=(s,a,o)=>{gn(e.get()[s],a)||(e.set({[s]:a}),b0(t,s,a,{reason:"action",source:o}))};return nM(t,()=>e.get().pending),{internal:{press(s,a=o=>n().action?.(s,o)){let o=e.get();if(Pt(o)||o.pending)return s?.preventDefault();let l=i("action",s);r("error",void 0,l),tM(a,l,{pending:c=>r("pending",c,l),done:()=>{},failed:c=>r("error",c,l)})}}}}var TS=wS,ES=y0({name:"button",options:{disabled:"boolean",focusableWhenDisabled:"boolean",type:"string",pendingAnnouncement:"string",action:"action"},state:t=>({disabled:!!t.disabled,formDisabled:!1,focusableWhenDisabled:!!t.focusableWhenDisabled,type:t.type??"button",element:"unknown",pending:!1,error:void 0}),sync:t=>({disabled:!!t.disabled,focusableWhenDisabled:!!t.focusableWhenDisabled,type:t.type??"button"}),api:t=>TS(t),slots:t=>({root:t({...oM(e=>e.element),focus:"tab-stop",state:e=>({disabled:Pt(e),pending:e.pending,error:e.error}),attrs:e=>({...lM(e.element,{type:e.type,disabled:Pt(e),focusable:e.focusableWhenDisabled}),...e.pending&&!Pt(e)&&{"aria-disabled":"true"},"aria-busy":e.pending?"true":void 0,"data-disabled":Pt(e)?"":void 0,"data-pending":e.pending?"":void 0}),press:({api:e},n)=>e.internal.press(n),bind(e,{store:n}){return n.set({element:aM(e)}),zb(e,n)}})})}),AS=ES;function Rs(t,e){let n=[...t.parts()].filter(i=>i.slot===e&&!!i.el?.isConnected);return Ro(n).map(({el:i,key:r,props:s})=>({el:i,key:r,props:s}))}rn();function eh(){return Nt&&typeof HTMLElement.prototype.showPopover=="function"}var No=new Set;function CS(t){let e=new WeakRef(t);return No.add(e),()=>{No.delete(e)}}function C0(t){if(t){for(let e of No){let n=e.deref();n?n(t):No.delete(e)}return t}return Nt&&!eh()?document.body:null}var R0=new WeakMap;function RS(t,e){R0.set(t,e)}function Vf(t,e){let n=e;for(;n&&!t.contains(n);){let i=R0.get(n)?.();n=i?.isConnected?i:n.parentNode??n.host}return!!n}function gt(t=document){let e=t.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function il(t){let e=[t],n=t;for(;n;){let i=n.assignedSlot??n.parentNode??n.host;i&&i!==n.parentNode&&e.push(i),n=i}return e}function Tt(t,e){return il(e).some(n=>t.contains(n))}function Vh(t,e){for(let n of il(t)){let i=n.closest?.(e);if(i)return i}return null}var Gf,PS;function LS(){return Gf?Gf==="apple":PS??=Nt&&/Mac|iPhone|iPad|iPod/.test(navigator.platform||navigator.userAgent)}function pu(t,e,n,i){if(e==="first")return 0;if(e==="last")return n-1;let r=t+e;return i?(r%n+n)%n:Math.max(0,Math.min(n-1,r))}function IS(t,e,n,i,r=0,s=0){return n-r<t?Math.max(0,n-r):n+i+s>t+e?Math.max(0,n+i+s-e):t}rn();function DS(t,e){if(!Nt)return()=>{};let n=t?.ownerDocument??document,i=!0,r=!1,s=setTimeout(()=>{r=!0}),a=()=>{i=!1,clearTimeout(s),n.removeEventListener("focusin",l,!0),n.removeEventListener("focusout",u,!0),n.removeEventListener("pointerdown",c,!0),n.removeEventListener("keydown",c,!0)},o=(d,h)=>{i&&(a(),e(d,h))},l=d=>o(d.target,d),c=d=>o(null,d),u=d=>{r&&t&&d.target===t&&!d.relatedTarget&&queueMicrotask(()=>{t.isConnected&&n.activeElement!==t&&o(null)})};return n.addEventListener("focusin",l,!0),n.addEventListener("focusout",u,!0),n.addEventListener("pointerdown",c,!0),n.addEventListener("keydown",c,!0),a}function P0(t){try{return Intl.getCanonicalLocales(t?t.split(/[.@]/)[0].replaceAll("_","-"):[])[0]}catch{}}function L0(){if(!(typeof navigator>"u"))return P0(navigator.languages?.[0]??navigator.language)}function NS(t){if(typeof document>"u")return;let e=(t??document.documentElement).closest("[lang]")?.getAttribute("lang");return P0(e)??L0()}function US(t,e){let n=()=>e(NS(t)??null);t.isConnected?n():queueMicrotask(n)}var Hf=t=>t.locale??t.pageLocale??"en-US",FS="abcdefghijklmnopqrstuvwxyz",kS=/\p{Diacritic}/gu,OS=/\p{Script=Latin}/u,BS=/^[\u0000-\u007f]*$/,zS=/^(tr|az|lt)\b/i;function VS(t){let e=new Intl.Collator(t,{sensitivity:"base",usage:"search"}),n=zS.test(t??"")?o=>o.toLocaleLowerCase(t):o=>o.toLowerCase(),i=new Map,r=new Map;function s(o){let l=i.get(o);if(l!==void 0)return l;let c=n(o);if(o<"\x80")return i.set(o,c),c;let u=n(o.normalize("NFD").replace(kS,""));return u.length===o.length&&u!==c&&e.compare(o,u)===0?l=u:OS.test(o)&&(l=[...FS].find(d=>e.compare(o,d)===0)),l??=c.length===o.length?c:o,i.set(o,l),l}function a(o){let l=r.get(o);if(l!==void 0)return l;if(BS.test(o))l=n(o);else{l="";for(let c of o)l+=s(c)}return r.size>5e4&&r.clear(),r.set(o,l),l}return{locale:t,fold:a}}var oo,Wf=0,jf=!1;function GS(){return oo||(!jf&&typeof window<"u"&&typeof window.addEventListener=="function"&&(jf=!0,window.addEventListener("languagechange",()=>{Wf++,oo=void 0})),Wf++,oo=VS(L0()))}var Gi=t=>(oo??GS()).fold(t);function I0(t){let e=0;for(;e<t.length&&t.charCodeAt(e)<=32;)e++;return e}var HS=(()=>{let t=new Uint8Array(128);for(let e of" -_/.:,()[]@#")t[e.charCodeAt(0)]=1;return t})(),WS=(t,e)=>e===0||HS[t.charCodeAt(e-1)]===1;function jS(t,e,n){let i=Gi(e.trim());if(!i)return[];let r=Gi(t),s=r.indexOf(i);if(n==="startsWith"){let a=I0(r);return r.startsWith(i,a)?[{start:a,end:a+i.length}]:[]}if(s!==-1){let a=n==="fuzzy"?XS(r,i,s):s;return[{start:a,end:a+i.length}]}return n==="fuzzy"?qS(r,i):[]}function XS(t,e,n){for(let i=n;i!==-1;i=t.indexOf(e,i+1))if(WS(t,i))return i;return n}function qS(t,e){let n=[],i=0;for(let r of e){if(r===" ")continue;let s=t.indexOf(r,i);if(s===-1)return[];let a=s+r.length,o=n.at(-1);o&&o.end===s?o.end=a:n.push({start:s,end:a}),i=a}return n}function YS(t,e){if(!e.length)return[{text:t,match:!1}];let n=[],i=0;for(let{start:r,end:s}of e)r>i&&n.push({text:t.slice(i,r),match:!1}),n.push({text:t.slice(r,s),match:!0}),i=s;return i<t.length&&n.push({text:t.slice(i),match:!1}),n}function Xf(t){let e=Gi(t),n=e.length;if(!n)return e;let i=e.charCodeAt(0),r=e.charCodeAt(n-1);return i>32&&i<127&&r>32&&r<127?e:e.trim()}function qf(t){return t.key.length===1&&!t.ctrlKey&&!t.metaKey&&!t.altKey}function D0(t){let e="";for(let n=t.firstChild;n;n=n.nextSibling)if(n.nodeType===3)e+=n.nodeValue;else if(n.nodeType===1){let i=n;if(i.hasAttribute("hidden")||i.hasAttribute("aria-hidden")&&i.getAttribute("aria-hidden")==="true")continue;e+=i.firstElementChild?D0(i):i.textContent??""}return e}function N0(t){return t.hasAttribute("aria-hidden")&&t.getAttribute("aria-hidden")==="true"?"":t.firstElementChild?D0(t):t.textContent??""}function $S(t){return N0(t).replace(/\s+/g," ").trim()||(t.getAttribute("aria-label")??"")}function Yf(t,e){return e.length===1?t+1:Math.max(t,0)}function KS(t=500){let e="",n="",i=!1,r;function s(){e="",n="",i=!1,clearTimeout(r)}function a(l,c,u){let d=l.length;for(let h=0;h<d;h++){let p=((u+h)%d+d)%d;if(Xf(l[p]).startsWith(c))return p}return-1}function o(l,c,u){if(l.length!==1||l===" "&&!e)return-1;clearTimeout(r),r=setTimeout(s,t);let d=Xf(l)||l;if(i=d===n&&(i||e.length===1),n=d,e+=d,i){let h=a(c,e,Math.max(u,0));return h!==-1?h:a(c,d,Yf(u,d))}return a(c,e,Yf(u,e))}return Object.assign(o,{reset:s,active:()=>e.length>0})}function Cr(t){return typeof t=="string"?{value:t,label:t}:t}var qs=t=>typeof t=="object"&&"type"in t&&t.type==="group",Rr=t=>typeof t=="object"&&"type"in t&&t.type==="separator";function ZS(t,e){let n=[],i=e,r=!1;for(let s of t){if(i<=0){r=!0;break}if(qs(s)){let a=s.items.slice(0,i);i-=a.length,r||=a.length<s.items.length,n.push(r?{...s,items:a}:s)}else n.push(s),i-=Rr(s)?0:1}if(!r)return t;for(;n.length&&Rr(n[n.length-1]);)n.pop();return n}function JS(t,e){let n=[];for(let i=0;i<t.length;i++){let r=t[i];if(!Rr(r)){if(qs(r)){let s=`group-${i}`;for(let a=0;a<r.items.length;a++)n.push($f(Cr(r.items[a]),e,s));continue}n.push($f(Cr(r),e))}}return n}function $f(t,e,n){return{key:e(t.value),value:t.value,label:t.label,keywords:t.keywords,disabled:!!t.disabled,group:n}}function U0(t,e){for(let n=t.parentElement;n;n=n.parentElement){let i=getComputedStyle(n);if(/(auto|scroll)/.test(i.overflowY)&&n.scrollHeight>n.clientHeight){let r=n.getBoundingClientRect(),s=n.offsetHeight,a=s>0&&r.height>0&&Math.abs(s-r.height)>.5?s/r.height:1,o=(t.getBoundingClientRect().top-r.top)*a-n.clientTop+n.scrollTop,l=parseFloat(i.scrollPaddingTop)||0,c=parseFloat(i.scrollPaddingBottom)||0,u=IS(n.scrollTop,n.clientHeight,o,t.offsetHeight,l,c),d=Math.min(u,n.scrollHeight-n.clientHeight);d!==n.scrollTop&&(n.scrollTop=d);return}if(n===e)return}}function QS(t,e){let n=t.ownerDocument,i=n.activeElement,r=i?.getAttribute("aria-controls")?.split(/\s+/),s=!!e&&!!i&&(e.contains(i)||!!e.id&&!!r?.includes(e.id)),a=n.defaultView;if(!s||!a)return;let{top:o,bottom:l}=t.getBoundingClientRect();(o<0||l>a.innerHeight)&&t.scrollIntoView?.({block:"nearest",inline:"nearest"})}function ew(t,e){let{store:n}=t,i=typeof t.focus=="function"?t.focus:()=>t.focus,r=Mb(),s=new Map,a=KS(),o=new Set,l,c,u,d,h=0,p=0,g=(W,ie)=>{let J=t.toKey(W.value),ge=!!W.disabled;return{key:J,value:W.value,label:W.label,keywords:W.keywords,get disabled(){return ge||!!r.get(J)?.meta().disabled},group:ie}};function v(W){let ie=[];for(let J=0;J<W.length;J++){let ge=W[J];if(!Rr(ge)){if(qs(ge)){let Se=`group-${J}`;for(let Pe=0;Pe<ge.items.length;Pe++)ie.push(g(Cr(ge.items[Pe]),Se));continue}ie.push(g(Cr(ge)))}}return ie}let f=(W,ie)=>{if(ie?.data===W)return ie;let J=v(W),ge=new Map;for(let Se=0;Se<J.length;Se++)ge.set(J[Se].key,J[Se]);return{data:W,flat:J,byKey:ge}},m,y;function x(W,ie){if(m!==W){m=W,y=new Map;for(let J=0;J<W.length;J++){let ge=W[J].key;y.has(ge)||y.set(ge,J)}}return y.get(ie)??-1}function b(){let W=t.items();if(W)return l=f(W,l)}function M(){let W=t.emptyItems?.();return W&&(c=f(W,c))}function S(){if(!(!t.items()||!(t.showEmpty?.()??!t.query().trim())))return M()}function P(W){return b()?.byKey.get(W)??M()?.byKey.get(W)}function R(){let W=S()??b();if(!W)return;let ie=t.query(),J=t.filter(),ge=t.rank?.()??!1,Se=t.maxVisible?.();if(u?.data!==W.data||u.query!==ie||u.filter!==J||u.rank!==ge||u.maxVisible!==Se){let Pe=e.data(W.data,ie,J,{rank:ge}),Re=Se===void 0?Pe:ZS(Pe,Math.max(0,Se));u={data:W.data,query:ie,filter:J,rank:ge,maxVisible:Se,list:Re,flat:Re===W.data?W.flat:v(Re)}}return u}function C(){let W=t.query().trim()||t.maxVisible?.()!==void 0?R():void 0;return W&&(W.keys??=new Set(W.flat.map(({key:ie})=>ie)))}let D=(W,ie=C())=>!ie||ie.has(W)||!P(W);function $(W,ie){let J=r.get(W)?.el;if(!J||J===ie||!J.isConnected)return;let ge=ie.getAttribute("data-slot")??"";`${W}`,ge.replace(/-item$/,"")}function V(W,ie){let J=ie.meta(),ge=J.label??$S(ie.el);if(J.pinned)return ge;let Se=s.get(W);return Se?.label!==ge&&(s.set(W,{...Se,label:ge,value:J.value}),h++),ge}function re(W,ie){let J=ie.meta();return{key:W,value:J.value,label:V(W,ie),keywords:J.keywords,get disabled(){return!!ie.meta().disabled},group:J.group,pinned:J.pinned}}let z=new Map,Y=new Set,te=new Set,he=(W,ie)=>b()?D(W):ne(W,ie);function B(W,ie){z.set(W,ie),ie.index!==void 0?Y.add(W):Y.size&&Y.delete(W);let J=he(W,ie);return J?te.size&&te.delete(W):te.add(W),J}function ne(W,ie){let J=r.get(W),ge=ie.label??(J?V(W,J):s.get(W)?.label||(typeof ie.value=="string"?ie.value:""));return e.matches({value:ie.value,label:ge,keywords:ie.keywords},t.query(),t.filter())}function ce(W){if(!o.size)return W;let ie=W.length?r.get(W[0].key)?.el:void 0,J=[],ge=[];for(let Se of o){let Pe=r.get(Se);Pe?.el.isConnected&&(ie?.isConnected&&ci(Pe.el,ie)?J:ge).push(re(Se,Pe))}return J.length||ge.length?[...J,...W,...ge]:W}function ae(W,ie){if(ie===-1||!o.size||!R())return ie;if(W[ie].pinned)return-1;let J=0;for(;W[J].pinned;)J++;return ie-J}function se(){let W=r.list(),ie=t.query(),J=t.filter();if(d?.order===W&&d.query===ie&&d.filter===J&&d.version===h)return d.list;let ge=J!==!1&&J!==void 0&&!!ie.trim(),Se=[];for(let Pe=0;Pe<W.length;Pe++){let Re=W[Pe],Fe=re(Re.key,Re);(!ge||Fe.pinned||e.matches({value:Fe.value,label:Fe.label,keywords:Fe.keywords},ie,J))&&Se.push(Fe)}return d={order:W,query:ie,filter:J,version:h,list:Se},Se}function K(){let W=R();return W?ce(W.flat):se()}let H=W=>W.disabled||!!t.blocked?.(W);function ee(W){if(W===null)return;let ie=P(W);if(ie)return ie;let J=r.get(W);if(J)return re(W,J);let ge=s.get(W);if(ge)return{key:W,value:ge.value,label:ge.label,disabled:!1}}let pe=0;function Q(W,ie,J=!1){if(i()==="real"&&ie&&t.active()&&W.focus({preventScroll:!0}),t.keepInView?.()!==!1){if(J&&typeof requestAnimationFrame=="function"){pe||=requestAnimationFrame(()=>{pe=0;let ge=n.get().highlighted,Se=ge===null?void 0:r.get(ge)?.el;Se?.isConnected&&Q(Se,!1)});return}U0(W,(t.scrollRoot??t.container)?.()),QS(W,t.container?.())}}let w=null,T,G;function F(W,{focus:ie=!0,event:J}={}){if(n.set({highlighted:W}),t.onHighlight||t.onLastReached){let Se=K(),Pe=W===null?-1:x(Se,W);if(t.onHighlight?.(W,ae(Se,Pe),J),t.onLastReached&&Pe!==-1){let Re=Se.length-1;if(t.skipDisabled)for(;Re>0&&Se[Re].disabled;)Re--;Pe===Re&&t.onLastReached()}}if(W===null)return;let ge=r.get(W)?.el;if(ge?.isConnected){w=W;let Se=t.query(),Pe=t.items(),Re=Se!==T||Pe!==G;T=Se,G=Pe,Q(ge,ie,Re)}}function _(W,{loop:ie=t.loop()&&Math.abs(Number(W))===1}={}){let J=K(),ge=J.length;if(!ge)return;let Se=n.get().highlighted;if(!t.skipDisabled){let U=Se===null?-1:x(J,Se);return U!==-1||typeof W!="number"?J[pu(U,W,ge,ie)].key:J[W>0?0:ge-1].key}if(W==="first"){for(let U=0;U<ge;U++)if(!J[U].disabled)return J[U].key;return}if(W==="last"){for(let U=ge-1;U>=0;U--)if(!J[U].disabled)return J[U].key;return}let Pe=Se===null?-1:x(J,Se);if(Pe===-1){if(W>0){for(let U=0;U<ge;U++)if(!J[U].disabled)return J[U].key}else for(let U=ge-1;U>=0;U--)if(!J[U].disabled)return J[U].key;return}if(W===1){for(let U=Pe+1;U<ge;U++)if(!J[U].disabled)return J[U].key;if(ie){for(let U=0;U<=Pe;U++)if(!J[U].disabled)return J[U].key;return}if(!J[Pe].disabled)return J[Pe].key;for(let U=0;U<Pe;U++)if(!J[U].disabled)return J[Pe].key;return}if(W===-1){for(let U=Pe-1;U>=0;U--)if(!J[U].disabled)return J[U].key;if(ie){for(let U=ge-1;U>=Pe;U--)if(!J[U].disabled)return J[U].key;return}if(!J[Pe].disabled)return J[Pe].key;for(let U=Pe+1;U<ge;U++)if(!J[U].disabled)return J[Pe].key;return}let Re=[],Fe=-1,He=0;for(let U=0;U<ge;U++)J[U].disabled||(U===Pe?Fe=Re.length:U<Pe&&He++,Re.push(J[U]));if(Re.length)return Fe!==-1?Re[pu(Fe,W,Re.length,ie)].key:!ie&&He===(W>0?Re.length:0)?J[Pe].key:Re[pu(W>0?He-1:He,W,Re.length,ie)].key}function A(W,ie){let J=_(W);J!==void 0&&F(J,{event:ie})}function k(W,ie){let J=K().filter(Se=>!Se.pinned),ge=a(W,J.map(Se=>H(Se)?"":Se.label),J.findIndex(Se=>Se.key===ie));return ge===-1?void 0:J[ge]}function L(W){let ie=W.ownerDocument;return!ie.activeElement||ie.activeElement===ie.body}let E,N;function q(W){typeof MutationObserver>"u"||(E||(E=new MutationObserver(I)),N||(N=new WeakSet),N.has(W)||(N.add(W),E.observe(W,{childList:!0})))}function I(){let W=n.get().highlighted,ie=W===null?void 0:r.get(W)?.el;ie?.isConnected&&L(ie)&&Q(ie,!0)}let X,Z;function le(){let W=X;if(X=void 0,!!W)for(let ie=0;ie<W.length;ie++){let J=W[ie];r.get(J.key)!==J||!J.el.isConnected||(V(J.key,J),n.get().highlighted===J.key&&w!==J.key&&(w=J.key,Q(J.el,!1)),J.el.parentNode&&q(J.el.parentNode))}}function fe(){let W=Z;if(Z=void 0,!!W)for(let ie=0;ie<W.length;ie++)ve(W[ie][0],W[ie][1])}let Me,Ee=!1;t.onDestroy?.(()=>{Ee=!0,Me?.()});function _e(W,ie){let J=()=>n.get().highlighted===W&&t.active();i()!=="real"||!J()||ie.ownerDocument.activeElement===ie||queueMicrotask(()=>{J()&&ie.isConnected&&(Me?.(),Q(ie,!0))})}function Ce(W,ie,J){p++,tt&&$(W,ie),T===void 0&&(T=t.query(),G=t.items());let ge={key:W,el:ie,meta:J},Se=r.add(ge),Pe=J();if(Pe.index!==void 0&&Y.add(W),Pe.pinned)o.add(W);else{let Re=s.get(W);Pe.label!==void 0&&Re?.label!==Pe.label&&h++,s.set(W,{...Re,label:Pe.label??Re?.label??"",value:Pe.value,keywords:Pe.keywords,group:Pe.group})}return X?X.push(ge):(X=[ge],queueMicrotask(le)),t.onRegister?.(W),_e(W,ie),()=>{r.get(W)===ge&&(Se(),p++,o.delete(W),r.size()||(E?.disconnect(),N=void 0),t.onRegister?.(W),Z?Z.push([W,ie]):(Z=[[W,ie]],queueMicrotask(fe)))}}function ve(W,ie){if(Ee||r.get(W)||n.get().highlighted!==W)return;let J=i()==="real"&&t.active()&&L(ie);if(P(W)){J&&ye(W,ie);return}n.set({highlighted:null}),t.onHighlight?.(null,-1),J&&t.container?.()?.focus({preventScroll:!0})}function ye(W,ie){Me?.(),Me=DS(ie,()=>{Me=void 0,n.get().highlighted===W&&(n.set({highlighted:null}),t.onHighlight?.(null,-1))})}return{entries:K,visibleData:R,dataItems:()=>b()?.flat,find:ee,disabled:H,isItemDisabled:W=>!!ee(W)?.disabled,highlight:F,move:A,stepKey:_,firstEnabled:()=>K().find(W=>!W.pinned&&!H(W))?.key,search:k,register:Ce,typing:()=>a.active(),resetTyping:()=>a.reset(),labelOf(W){let ie=P(W);if(ie)return ie.label;let J=r.get(W);return J?V(W,J):s.get(W)?.label},valueOf(W){let ie=P(W);return ie?ie.value:r.get(W)?.meta().value??s.get(W)?.value},matches:B,listing(W,ie,J){let ge=b()?C():void 0,Se=!!ge||!b()&&!!t.query().trim();if(!Se&&(!W||ie!==void 0)){if(!Y.size&&(!ie||!ie.length))return tw;let oe={};if(Y.size){let we=String(K().length),Ke=ie?.length?new Set(ie):void 0;for(let ut of Y)(z.get(ut)??r.get(ut)?.meta())?.index!==void 0?oe[ut]=Ke?.has(ut)?`${we}s`:we:Y.delete(ut)}if(ie)for(let we=0;we<ie.length;we++){let Ke=ie[we];typeof oe[Ke]!="string"&&(oe[Ke]="s")}return oe}let Pe={},Re=new Set,Fe,He=Se&&!ge?new Set(se().map(oe=>oe.key)):void 0,U=(oe,we,Ke)=>{if(Re.has(oe))return;Re.add(oe);let ut=r.get(oe),zn=Ke?we:ut?.meta()??we,Tn=(ge?D(oe,ge):!He||He.has(oe)||!ut?.el.isConnected&&ne(oe,zn))?"":"-";zn.index!==void 0&&(Tn+=Fe??=K().length),W&&(Tn+=W(oe,zn.value)),(Tn||te.size&&te.delete(oe)&&typeof J?.[oe]!="string")&&(Pe[oe]=Tn)};for(let[oe,we]of z)U(oe,we,!0);for(let[oe,we]of s)U(oe,we,!1);let it=b()?.flat;if(it)for(let oe=0;oe<it.length;oe++){let we=it[oe];U(we.key,we,!1)}let lt=M()?.flat;if(lt)for(let oe=0;oe<lt.length;oe++){let we=lt[oe];U(we.key,we,!1)}return Pe},listingInputs:()=>[t.items()?o.size:p,t.items()?0:h,t.query(),t.filter(),t.items(),t.emptyItems?.(),t.showEmpty?.(),t.rank?.(),t.maxVisible?.()],selectable(W){let ie=[];for(let J of K())J.pinned||J.disabled||W!==void 0&&(r.get(J.key)?.meta().group??J.group)!==W||ie.push(J.key);return ie},count(){let W=0;for(let ie of K())ie.pinned||W++;return W},groupMatches(W){return b()||!t.query().trim()?!0:r.list().some(ie=>ie.meta().group===W&&ne(ie.key,ie.meta()))},element:W=>r.get(W)?.el,labelsVersion:()=>h,remember(W,ie,J,ge){let Se=s.get(W),Pe=Se?.keywords,Re=Se?.label===ie&&(!ge||Pe?.length===ge.length&&ge.every((Fe,He)=>Fe===Pe[He]));if(Se&&Re){Se.value!==J&&s.set(W,{...Se,value:J});return}s.set(W,{...Se,label:ie,value:J,...ge&&{keywords:ge}}),h++}}}var tw=Object.freeze({});function Uo(t,e,n){let i=Gi(t);return n==="startsWith"?i.startsWith(e,I0(i)):i.includes(e)}function Gh(t,e,n){if(Uo(t.label,e,n))return!0;let i=t.keywords;if(i){for(let r=0;r<i.length;r++)if(Uo(i[r],e,n))return!0}return!1}function nw(t,e,n){if(n===!1||n===void 0||!e.trim())return 1;if(typeof n=="function"){let r=n(t,e);return typeof r=="number"?Math.max(0,r):r?1:0}let i=Gi(e.trim());return!i||Gh(t,i,n)?1:0}function iw(t,e,n){return nw(t,e,n)>0}function rw(t,e,n,{rank:i=!1}={}){if(n===!1||n===void 0)return t;let r=e.trim();if(!r)return t;if(i)return sw(t,e,r,n);let s=typeof n=="function"?"":Gi(r);if(typeof n!="function"&&!s)return t;let a=u=>{if(typeof n=="function"){let d=n(Cr(u),e);return typeof d=="number"?d>0:!!d}return typeof u=="string"?Uo(u,s,n):Gh(u,s,n)},o=[],l,c=u=>{l&&o.length&&o.push(l),l=void 0,o.push(u)};for(let u=0;u<t.length;u++){let d=t[u];if(Rr(d)){l=d;continue}if(qs(d)){let h=[];for(let p=0;p<d.items.length;p++){let g=d.items[p];a(g)&&h.push(g)}h.length&&c({...d,items:h});continue}a(d)&&c(d)}return o}var Kf=(t,e)=>e.score-t.score;function sw(t,e,n,i){let r=typeof i=="function"?"":Gi(n),s=h=>{if(typeof i=="function"){let p=i(Cr(h),e);return typeof p=="number"?Math.max(0,p):p?1:0}return r?(typeof h=="string"?Uo(h,r,i):Gh(h,r,i))?1:0:1},a=[],o=!0,l=1/0,c,u=(h,p)=>{p>l&&(o=!1),l=p,a.push({entry:h,score:p,separator:a.length?c:void 0}),c=void 0};for(let h=0;h<t.length;h++){let p=t[h];if(Rr(p)){c=p;continue}if(qs(p)){let v=[],f=!0,m=1/0;for(let x=0;x<p.items.length;x++){let b=p.items[x],M=s(b);M>0&&(M>m&&(f=!1),m=M,v.push({entry:b,score:M}))}if(!v.length)continue;f||v.sort(Kf);let y=[];for(let x=0;x<v.length;x++)y.push(v[x].entry);u({...p,items:y},v[0].score);continue}let g=s(p);g>0&&u(p,g)}if(!o){a.sort(Kf);let h=[];for(let p=0;p<a.length;p++)h.push(a[p].entry);return h}let d=[];for(let h=0;h<a.length;h++){let p=a[h];p.separator&&d.push(p.separator),d.push(p.entry)}return d}var aw={data:rw,matches:iw};function ow(t){return ew(t,aw)}function lw(t,e){return n=>{if(n!==null)return n==="false"?!1:t.includes(n)?n:e}}function rl(t){return{"data-open":t?"":void 0,"data-closed":t?void 0:""}}function cw(t){return{"data-checked":t===!0?"":void 0,"data-unchecked":t===!1?"":void 0,"data-indeterminate":t==="indeterminate"?"":void 0}}var uw=/[\s%]/;function sl(t){return uw.test(t)?t.replace(/[\s%]/g,encodeURIComponent):t}var ks="\0select-all",hw=t=>t===void 0?ks:`${ks}:${t}`,F0=t=>t.startsWith(ks);function k0(t,e){return e.startsWith("\0")?`${t}-${e.slice(1).replace(/[^\w-]/g,"-")}`:`${t}-option-${sl(e)}`}var dw={};function pw(t,e,n){let i;vM({store:t},["listing"],r=>{let s=[...e.listingInputs(),...n?.inputs()??[]];if(!i||!gn(s,i.inputs)){let a=e.listing(n?.entry,n?.selectedKeys?.(),r.listing);i={inputs:s,listing:fw(r.listing,a)?r.listing:a}}return{listing:i.listing}},{live:!1})}function fw(t,e){for(let n in t)if(t[n]!==e[n])return!1;for(let n in e)if(typeof t[n]!="string")return!1;return!0}var fu=new WeakMap;function Hh(t,e){let n=fu.get(t);if(n)return void n.push(e);let i=[e];fu.set(t,i),el(()=>{fu.delete(t);let r={};for(let s of i)s(r);t.set(r)})}function mw(t,e,n){let i=a=>Hh(t,o=>{o[e]=a(o[e]??t.get()[e])}),r=!0,s=!1;return i(a=>r?(s=!0,[...a,n]):a),()=>{r=!1,i(a=>{if(!s)return a;let o=a.indexOf(n);return o===-1?a:a.filter((l,c)=>c!==o)})}}function O0(t,e,{now:n=!1}={}){let i=r=>n?t.set({[e]:r}):Hh(t,s=>s[e]=r);return i(!0),()=>i(!1)}function gw(t,e){Hh(t,n=>{n[e]===void 0&&t.get()[e]===null&&(n[e]=!1)})}rn();jt();var lo=new WeakMap,Hi=new Map,Os=[],Bs;function co(t,e){if(lo.get(t)?.(),Hs.delete(t))t.setAttribute("data-starting-style",""),vw(t);else{let s=t.getAnimations?.({subtree:!0}).filter(th);t.setAttribute("data-starting-style",""),s?.every(a=>Fo(a)!==t)&&al(t.getAnimations({subtree:!0}).filter(a=>th(a)&&!s.some(o=>_w(a,o))))}let n,i,r=requestAnimationFrame(()=>i=setTimeout(()=>{t.removeAttribute("data-starting-style"),e&&(n=G0(t,e))}));return()=>{Hi.delete(t),cancelAnimationFrame(r),clearTimeout(i),n?.(),t.removeAttribute("data-starting-style")}}function vw(t){let e=t.ownerDocument?.defaultView?.MutationObserver;if(!e)return al(Wh(t,0,new Map));Hi.size||queueMicrotask(yw),Bs??=new e(n=>Os.push(...n)),B0(),Bs.observe(t,{attributes:!0,childList:!0,subtree:!0}),Hi.set(t,Os.length)}function B0(){Os.push(...Bs?.takeRecords()??[])}function z0(){B0();let t=new Map;return Os.forEach((e,n)=>{(e.type==="attributes"?[e.target]:e.addedNodes).forEach(i=>t.set(i,n))}),t}function yw(){let t=z0();Bs?.disconnect(),Bs=void 0;let e=[...Hi].map(([n,i])=>Wh(n,i,t));Hi.clear(),Os=[],e.forEach(al)}function Wh(t,e,n){return(t.getAnimations?.({subtree:!0})??[]).filter(i=>{let r=Fo(i);for(;r&&r!==t;r=r.parentNode)if((n.get(r)??-1)>=e)return!1;return th(i)})}function al(t){for(let e of t)try{e.finish()}catch{}}function xw(t,e){return Hs.add(t),co(t,e)}var th=t=>"transitionProperty"in t,Fo=t=>t.effect?.target,_w=(t,e)=>Fo(t)===Fo(e)&&t.transitionProperty===e.transitionProperty;function Zf(t){return t.split(",").map(e=>{let n=parseFloat(e)||0;return e.trim().endsWith("ms")?n/1e3:n})}function bw(t){return Math.max(Jf(getComputedStyle(t)),Jf(getComputedStyle(t,"::backdrop")))}function Jf(t){let e=(n,i,r="1")=>{let s=Zf(n),a=Zf(i),o=r.split(",").map(l=>l.trim()==="infinite"?1:parseFloat(l)||1);return s.map((l,c)=>(l*(o[c%o.length]??1)+(a[c%a.length]??0))*1e3)};return Math.max(0,...e(t.transitionDuration,t.transitionDelay),...e(t.animationDuration,t.animationDelay,t.animationIterationCount))}function Mw(t){let e=0;for(let n of t){let i=n.effect?.getComputedTiming(),r=Number(i?.endTime);if(!i||!Number.isFinite(r))continue;let s=r-(Number(i.localTime)||0);e=Math.max(e,s+(ww(n)?Sw:0))}return e}var Sw=1e3,ww=t=>t.playState==="paused"&&t.startTime===null&&!Number(t.currentTime),V0=t=>!t.timeline||!("source"in t.timeline),Tw=t=>t.playState==="paused"||t.pending&&Number(t.currentTime)>0,Ew=t=>V0(t)&&!Tw(t)&&(t.pending||typeof t.startTime!="number"||t.startTime+2>=Number(t.timeline?.currentTime??1/0));function G0(t,e,n=V0){let i=!1,r=t.getAnimations?.({subtree:!0}).filter(n)??[],s=()=>{i||(i=!0,clearTimeout(a),e())},a=r.length?setTimeout(s,Math.max(bw(t),Mw(r))+50):void 0;return r.length?Promise.allSettled(r.map(o=>o.finished)).then(s):tt?Xb(s):s(),()=>{i=!0,clearTimeout(a)}}function Qf(t,e){t.toggleAttribute("data-open",e),t.toggleAttribute("data-closed",!e)}function Aw(t,e){let n=t.length,i=!1,r=[],s=t.map(a=>Rw(a,(o,l)=>{r.push(o),i||=l,!(--n>0)&&(r.forEach(c=>c(i)),e())}));return()=>s.forEach(a=>a())}var Cw=t=>({"data-ending-style":t?"":void 0});function Rw(t,e){lo.get(t)?.();let n=Hi.get(t);n!==void 0&&(Hi.delete(t),al(Wh(t,n,z0()))),t.removeAttribute("data-starting-style"),t.setAttribute("data-ending-style","");let i=t.hasAttribute("inert");i||t.setAttribute("inert","");let r=t.ownerDocument?.defaultView?.MutationObserver,s=!1,a=r&&new r(()=>s=!0);a?.observe(t,{attributeFilter:["inert"]});let o=0,l=!1,c=()=>{l||(l=!0,cancelAnimationFrame(o),lo.delete(t),t.removeAttribute("data-ending-style"),s||=!!a?.takeRecords().length,a?.disconnect(),s||t.toggleAttribute("inert",i))},u=p=>{if(!p)return c();lo.set(t,c),o=requestAnimationFrame(()=>{o=requestAnimationFrame(c)})},d=!1,h=G0(t,()=>e(u,d),Ew);return d=!0,()=>{h(),c()}}var em=new Map;function tm(t,{maxLabels:e,getMoreLabel:n}={},i="en-US"){if(e===void 0)return t.join(", ");let r=t.length>e?[...t.slice(0,e),(n??(o=>`${o} more`))(t.length-e)]:t;if(typeof Intl.ListFormat!="function")return r.join(", ");let s=n?i:"en-US",a=em.get(s);return a||em.set(s,a=new Intl.ListFormat(s,{type:"conjunction"})),a.format(r)}function uo(t){return Array.isArray(t)?t:t==null?[]:[t]}var Pw=(t,e)=>Array.isArray(e)?gn(t.values,e):t.value===e;function Lw(t){let{store:e,options:n,listbox:i,toKey:r,onDestroy:s}=t,a,o=!1,l=!1,c=[],u=0,d,h,p=!1,g=!1,v=e.get().value,f,m=z=>x(z).keys.join(`
`),y=e.subscribe(()=>{let{value:z}=e.get();if(z===v)return;let Y=f??=m(v);f=m(z),v=z,!p&&f!==Y&&(g=!0,y())});s(b),s(y),Fh({store:e},["value","initial"],(z,Y,te)=>{if(z.multiple===void 0||z.multiple===Y.multiple)return;let he=B=>z.multiple?uo(B):Array.isArray(B)?B[0]??null:B;return{initial:he(Y.initial),...te.value===void 0&&{value:he(Y.value)}}});function x(z){let Y=n(),{itemToValue:te}=Y,he=d?.value===z?d:void 0,B=a?.restoring===he?a:void 0;if(B&&B.value===z&&B.options===Y)return B;if(B&&B.itemToValue===te&&Pw(B,z))return B.value=z,B.options=Y,B;let ne=[...uo(z)],ce=ne.map((ae,se)=>he?.keys.get(se)??r(ae));return a={value:z,options:Y,itemToValue:te,values:ne,keys:ce,set:new Set(ce),restoring:he}}function b(){h?.(),h=d=void 0}function M(){let z=d;if(!z)return;if(e.get().value!==z.value)return b();let Y=[...uo(z.value)],te=new Map(z.keys);for(let[B,ne]of z.keys){let ce=i.valueOf(ne);ce!==void 0&&(Y[B]=ce,te.delete(B))}if(te.size===z.keys.size)return;let he=Array.isArray(z.value)?Y:Y[0];te.size?d={value:he,keys:te}:b(),p=!0;try{e.set({value:he})}finally{p=!1}}let S=()=>x(e.get().value).values,P=()=>x(e.get().value).keys;function R(z,Y){let te=n().isItemEqualToValue;return te&&Y!==void 0?S().some(he=>te(Y,he)):x(e.get().value).set.has(z)}function C(z){let Y=n().itemToLabel;if(Y)return Y(z);let te=i.labelOf(r(z));return te!==void 0?te:typeof z=="string"?z:r(z)}function D(){o||(o=!0,queueMicrotask(()=>{o=!1,e.set({labels:i.labelsVersion()+u})}))}function $(){if(!n().itemToLabel)return;let z=c;queueMicrotask(()=>{V()!==z&&(u++,e.set({labels:i.labelsVersion()+u}))})}function V(){let z=S().map(C);return(z.length!==c.length||z.some((Y,te)=>Y!==c[te]))&&(c=z),c}let re=()=>P().filter(z=>i.labelOf(z)===void 0);return{values:S,keys:P,keysOf:z=>x(z).keys,isSelected:R,isChanged:()=>g,labelOf:C,labels:V,relabel:$,queueLabels:D,learn(z){if(n().itemToLabel)return!1;let Y=new Set(P().filter(B=>!i.element(B)));if(!Y.size)return!1;let te=i.labelsVersion();for(let{value:B,label:ne}of z(Y))i.remember(r(B),ne,B);let he=i.labelsVersion()!==te;return he&&l&&D(),l=!0,he},needsItems:z=>re().length>0||z&&P().length>0,toggled(z,Y){return R(z,Y)?S().filter(te=>r(te)!==z):[...S(),Y]},without:z=>S().filter(Y=>r(Y)!==z),empty:()=>e.get().multiple?[]:null,restore(z,Y){b();let te=[];try{let K=JSON.parse(z);Array.isArray(K)&&(te=K)}catch{}let{multiple:he}=e.get();he||(te=te.slice(0,1));let B=new Map,ne=te.map((K,H)=>{let ee=i.valueOf(K);return ee===void 0&&B.set(H,K),ee??K}),ce=he?ne:ne[0]??null;if(!B.size)return Y(ce);let ae={value:ce,keys:B};if(d=ae,Y(ce),d!==ae)return;let se=e.get().value;if(!gn(se,ce))return b();d={value:se,keys:B},h=e.subscribe(M)},stopRestoring:b,isFilling:()=>p}}var Iw=[],mu=["ArrowDown","ArrowUp","PageDown","PageUp","ctrl+n","ctrl+p"],gu=t=>Pt(t)||t.readOnly,nh=t=>({"data-disabled":Pt(t)?"":void 0,"data-readonly":t.readOnly?"":void 0,"data-required":t.required?"":void 0});function Dw(t,e,n){let i=t.ownerDocument.createDocumentFragment(),r=()=>{e()&&i.childNodes.length?t.append(i):!e()&&t.childNodes.length&&i.append(...Array.from(t.childNodes))};r();let s=n(r);return()=>{s(),i.childNodes.length&&t.append(i)}}function H0(t,e,n,i=()=>!1){Nt&&setTimeout(()=>{!t.isConnected||i()||t.getAttribute("aria-labelledby")||t.getAttribute("aria-label")||Dh(t).length},300)}function Nw(t,e){return t===void 0?{}:{"aria-posinset":String(t+1),"aria-setsize":String(e.entries().length)}}function Uw(t,{api:e,key:n,props:i}){return e.internal.listbox.register(n,t,()=>{let r=e.internal.itemProps(n)??i;return{value:r.value,label:r.label,keywords:r.keywords,disabled:r.disabled,group:r.group,index:r.index}})}function Fw(t,{api:e,key:n,props:i}){let r=Uw(t,{api:e,key:n,props:i});return e.internal.selection.isSelected(n,i.value)&&e.internal.selection.queueLabels(),r}function kw(){return{props:{id:"id"},role:"group",attrs:(t,{id:e,key:n,api:i})=>({"aria-labelledby":Ow(t,e,n),hidden:i.internal.listbox.groupMatches(n)?void 0:""})}}var Ow=(t,e,n)=>t.groupLabels.includes(n)?`${e}-group-${sl(n)}`:void 0;function Bw(){return{role:"none",attrs:(t,{api:e})=>({"aria-hidden":"true",hidden:e.internal.filterQuery()&&!t.items?"":void 0})}}function zw(){let t=(e,n)=>n.internal.isEmpty(e);return{props:{stash:"boolean"},state:(e,{api:n})=>({loading:e.status==="loading",empty:t(e,n),query:e.query}),role:"status",attrs:(e,{api:n})=>({"aria-live":"polite","aria-atomic":"true","data-empty":t(e,n)?"":void 0,"data-loading":e.status==="loading"?"":void 0}),bind(e,{api:n,store:i,props:r}){if(r.stash)return Dw(e,()=>t(i.get(),n),i.subscribe)}}}function Vw(){return{state:(t,{api:e})=>({status:t.status,loading:t.status==="loading",count:e.internal.itemCount()}),role:"status",attrs:t=>({"aria-live":"polite","aria-atomic":"true","data-loading":t.status==="loading"?"":void 0})}}function Gw({focusOnSelfClick:t}){return{attrs:e=>({...nh(e),...rl(e.open)}),bind:(e,n)=>Hw(e,n,{focusOnSelfClick:t})}}function Hw(t,{api:e,store:n},{focusOnSelfClick:i}){let{selection:r}=e.internal,s=Gb(t,{value:()=>{let l=r.keys();return n.get().multiple?l:l[0]??null},name:()=>n.get().name,state:()=>JSON.stringify(r.keys()),restore:e.internal.restore,valueMissing:()=>n.get().required&&r.keys().length===0,message:()=>Nb("select"),anchor:e.internal.controlElement,focus:e.focus,reset:e.internal.reset,disabled:e.internal.setFormDisabled,subscribe:n.subscribe}),a=()=>{};queueMicrotask(()=>{let l=e.internal.controlElement();l&&(a=Wb(t,l))});let o=l=>{l.target===t&&e.focus()};return i&&t.addEventListener("click",o),()=>{s(),a(),t.removeEventListener("click",o)}}function Ww(t){return{attrs:(e,{id:n,api:i})=>{let r=i.internal.selection.keysOf(e.value);return{id:`${n}-${t}`,name:e.multiple?void 0:e.name,value:e.multiple?r.join(","):r[0]??"",form:e.form,autocomplete:e.autoComplete,required:e.required?"":void 0,disabled:e.disabled?"":void 0,"aria-hidden":"true",tabindex:"-1",style:Wg}},bind:(e,{api:n,store:i})=>Vb(e,{value:()=>{let r=n.internal.selection.keys();return i.get().multiple?r.join(","):r[0]??""},subscribe:i.subscribe,focus:n.focus,autofill:n.internal.autofill,reset:n.internal.reset,disabled:n.internal.setFormDisabled})}}function jw(){return{props:{value:"string"},attrs:(t,{props:e})=>({type:"hidden",name:t.name,value:e.value,form:t.form,disabled:Pt(t)?"":void 0})}}function Xw(){return{props:{item:{kind:"string",from:"item.value",required:!0},keepMounted:"boolean",id:"id"},present:(t,{props:e,api:n})=>!!e.keepMounted||n.internal.selection.isSelected(e.item),state:(t,{props:e,api:n})=>({selected:n.internal.selection.isSelected(e.item)}),attrs:(t,{props:e,api:n})=>({"aria-hidden":"true","data-selected":n.internal.selection.isSelected(e.item)?"":void 0}),bind:(t,{api:e,props:n})=>e.internal.selection.isSelected(n.item)&&e.internal.selection.isChanged()?xw(t):void 0}}function qw(){return{props:{id:{kind:"string",from:"group.id",required:!0},group:{kind:"string",from:"group.id",required:!0}},attrs:(t,{id:e,props:n})=>({id:`${e}-group-${sl(n.group)}`}),bind:(t,{store:e,props:n})=>mw(e,"groupLabels",n.group)}}function Yw(){return{present:t=>t.presentation!=="sheet",state:t=>({open:t.open}),attrs:t=>({"aria-hidden":"true",...rl(t.open)}),bind(t,{api:e}){e.internal.popup.checkPlacement()}}}lg();function $w(t){return t.type==="removed"?`${t.label} removed`:t.loading?"Loading":t.count?t.count===1?"1 result":`${t.count} results`:"No results"}function Kw(t){return t==="contains"||t==="startsWith"||t==="fuzzy"?t:void 0}var Zw=t=>({segments:[{text:t,match:!1}],matched:!1});function Jw(){let t=new WeakMap,e=(n,i,r)=>{let{matchQuery:s,matchMode:a}=n.internal,o=a()?s():"",l=t.get(n);l||t.set(n,l=new Map);let c=l.get(i);if(c&&c.text===r&&c.query===o)return c.state;let u=o.trim()?jS(r,o,a()):[],d=u.length?{segments:YS(r,u),matched:!0}:c&&!c.state.matched&&c.text===r?c.state:Zw(r);return l.set(i,{text:r,query:o,state:d}),d};return{props:{text:"string",write:"boolean",id:"id"},state:(n,{api:i,key:r,props:s})=>e(i,r,s.text),attrs:(n,{api:i,key:r,props:s})=>({"data-matched":e(i,r,s.text).matched?"":void 0}),bind(n,{api:i,key:r,props:s,store:a}){if(!s.write)return;let o,l=()=>{let u=e(i,r,s.text);u!==o&&(o=u,n.replaceChildren(...u.segments.map(({text:d,match:h})=>{if(!h)return d;let p=n.ownerDocument.createElement("mark");return p.textContent=d,p})))};l();let c=a.subscribe(l);return()=>{c(),n.textContent=s.text}}}}var Qw=t=>!!t&&Jo(t)&&tl(t)==="virtual",eT=500;function tT({store:t,query:e,count:n,loading:i,shown:r,silent:s,empty:a,announcement:o,onDestroy:l}){let c,u=e(),d=i(),h=!1,p=()=>{if(c=void 0,!r()||s()||!e().trim())return;let g={type:"results",count:n(),query:e(),loading:i()};if(!g.count&&!g.loading&&a()){h=!1;return}let v=(o()??$w)(g);v&&og(v),h=g.loading};t.subscribe(()=>{let g=e(),v=i(),f=g!==u,m=d&&!v&&h;u=g,d=v,!(!f&&!m)&&(clearTimeout(c),c=setTimeout(p,eT))}),l(()=>clearTimeout(c))}function nT({count:t,query:e,status:n,onLoadMore:i}){let r=-1,s="";function a(){let l=i(),c=n();!l||c==="loading"||t()===r&&e()===s&&c!=="error"||(r=t(),s=e(),l())}function o(l){let c=u=>{let d=u.target;d instanceof HTMLElement&&d.scrollTop+d.clientHeight>=d.scrollHeight-40&&a()};return l.addEventListener("scroll",c,{capture:!0,passive:!0}),()=>l.removeEventListener("scroll",c,{capture:!0})}return{reached:a,bind:o}}function iT(t,e=t.query??t.defaultQuery??""){let n=()=>t.multiple?[]:null,i=t.value!==void 0?t.value:t.defaultValue??n();return{open:t.defaultOpen??!1,mounted:t.open??t.defaultOpen??!1,payload:void 0,titled:!1,described:!1,modal:!1,value:i,initial:t.defaultValue??n(),highlighted:null,trigger:null,prepared:!1,listed:!1,multiple:!!t.multiple,disabled:!!t.disabled,readOnly:!!t.readOnly,required:!!t.required,name:t.name,form:t.form,formDisabled:!1,items:t.items,labels:0,icons:0,pageLocale:null,query:e,composingFrom:null,focusInList:!1,status:t.status??"idle",mounts:0,settled:!1,presentation:"popover",groupLabels:[],listing:dw}}function rT(t){return{multiple:!!t.multiple,disabled:!!t.disabled,readOnly:!!t.readOnly,required:!!t.required,name:t.name,form:t.form,items:t.items,status:t.status??"idle",...t.defaultValue===void 0?{}:{initial:t.defaultValue},...t.open===void 0?{}:{open:t.open},...t.value===void 0?{}:{value:t.value},...t.query===void 0?{}:{query:t.query}}}function sT(t,e){let{id:n,store:i,options:r,element:s}=t,a=A0(t),o=m=>Nh(m,r().itemToValue),l=nT({count:()=>u.count(),query:e.query,status:()=>i.get().status,onLoadMore:()=>r().onLoadMore}),c=!1,u=ow({store:i,onDestroy:t.onDestroy,focus:e.focus,items:()=>i.get().items,emptyItems:()=>r().emptyItems,showEmpty:e.showEmpty,toKey:o,filter:e.filter,rank:()=>typeof r().filter=="function",query:e.query,loop:()=>r().loop??!0,skipDisabled:!0,active:()=>i.get().open,blocked:e.blocked?m=>e.blocked(m,d):void 0,onHighlight:(m,y,x)=>r().onHighlight?.(m===null||F0(m)||e.skip?.(m)?null:u.valueOf(m)??null,{index:y,event:x}),onLastReached:l.reached,container:e.container??(()=>s("list")??e.contentElement()),scrollRoot:e.contentElement,onRegister(){c||(c=!0,el(()=>{c=!1,i.set({mounts:i.get().mounts+1})}))}}),d=Lw({store:i,options:r,listbox:u,toKey:o,onDestroy:t.onDestroy});t.onOptions(d.relabel);let h=()=>{let m=s("root");return Gg(m)?m:s("form-input")};function p(m,{reason:y="imperative",event:x}={}){let b=i.get();if(y!=="reset"&&(Pt(b)||b.readOnly))return!1;d.stopRestoring();let M=a("value",m,{reason:y,event:x});return M&&y!=="reset"&&y!=="restore"&&Fb(h()),M}let g=()=>t.props("value-icon")!==void 0,v=()=>i.get().items||r().itemToLabel?g()&&d.keys().length>0:d.needsItems(g()),f={options:r,listbox:u,selection:d,store:i,changeValue:p,hasValueIcon:g,needsList:v,loadMore:l,matchMode:()=>Kw(r().filter??"contains"),isEmpty:m=>(!!m.items||m.settled)&&u.count()===0,itemCount:()=>u.count(),activeDescendant(m){let{highlighted:y}=m;if(!(!m.open||m.focusInList||y===null)&&u.element(y)?.isConnected)return k0(n,y)},formElement:h,keyOf:o,isSelected:d.isSelected,labels:d.labels,queueLabels:d.queueLabels,serialized:d.keys,arrowElement:()=>s("arrow"),adoptValue:m=>i.set({value:m}),setFormDisabled(m){i.set({formDisabled:m})},restore(m){d.restore(m,y=>a("value",y,{reason:"restore"}))}};return{change:a,toKey:o,loadMore:l,listbox:u,selection:d,formElement:h,setValue:p,hasValueIcon:g,needsList:v,internal:f}}function W0(t,e,n,i){let r=t.element(e);if(r?.matches("a[href]"))return r.click();n(e,i)}var nm=10;function aT(t,{apple:e}){let{key:n}=t;if(n==="ArrowDown")return t.metaKey?"last":1;if(n==="ArrowUp")return t.metaKey?"first":-1;if(n==="PageDown")return nm;if(n==="PageUp")return-nm;let i=e&&t.ctrlKey&&!t.metaKey&&!t.altKey&&!t.shiftKey;if(i&&n==="n")return 1;if(i&&n==="p")return-1}Xt();Xt();function oT(t,e){let{x:n,y:i}=t,{borders:r}=e,s=n>=r.left&&n<e.width-r.right&&i>=r.top&&i<e.height-r.bottom,a=n>=e.clientLeft&&n<e.clientLeft+e.clientWidth&&i>=e.clientTop&&i<e.clientTop+e.clientHeight;return s&&!a}function lT(t,e){if(!(e instanceof Element))return!1;let n=e.ownerDocument;if(e===n.documentElement)return t.clientX>=e.clientWidth||t.clientY>=e.clientHeight;if(e.clientWidth===0&&e.clientHeight===0)return!1;let i=e.getBoundingClientRect(),r=getComputedStyle(e);return oT({x:t.clientX-i.left,y:t.clientY-i.top},{width:i.width,height:i.height,clientLeft:e.clientLeft,clientTop:e.clientTop,clientWidth:e.clientWidth,clientHeight:e.clientHeight,borders:{top:parseFloat(r.borderTopWidth)||0,right:parseFloat(r.borderRightWidth)||0,bottom:parseFloat(r.borderBottomWidth)||0,left:parseFloat(r.borderLeftWidth)||0}})}var _t=globalThis[Symbol.for("ui-sdk.layers@2")]??={stack:[],listening:new Map};function j0(){return _t.persistent??=new Set}function cT(t){for(let e of j0())if(Tt(e,t))return!0;return!1}function uT(){return[...j0()].filter(t=>t.isConnected)}function hT(){return _t.pushed??0}function vu(t){return Ir().some(e=>(e.order??0)>t)}function Ir(){return _t.stack.filter(t=>t.active())}function Ms(){return Ir()}function dT(){return _t.escapeAt??-1/0}function ho(t,e,n){return X0(t,il(e),n)}function X0(t,e,n){return e.some(i=>t.contains(i,n))?!0:Ir().some(i=>i.parent===t&&(e.some(r=>i.covers?.(r))||X0(i,e,n)))}function pT(t,e){let n=!1,i,r;function s(h,p,g){let v=[],f=!1;if(cT(p))return{dismissed:v,consume:f};for(let m of[..._t.stack].reverse())if(m.active()){if(ho(m,p,h)||m.shield&&f||(m.modal!==!1&&(f=!0),v.push(m),m.shield))break}else if(m.exiting?.()){if(ho(m,p,h))break;if(m.modal===!1)continue;m.overBackdrop?.(g.x,g.y)&&(f=!0);break}return{dismissed:v,consume:f}}function a(h,p,g){let{dismissed:v,consume:f}=s(h,p,g);for(let m of v)m.onOutsidePress?.(h);return f}let o=We(e,"pointerdown",h=>{n=!1;let p=h.composedPath()[0];if(h.pointerType==="touch"){i={x:h.clientX,y:h.clientY,target:p};return}if(i=void 0,r=void 0,lT(h,p))return;let g={x:h.clientX,y:h.clientY},{dismissed:v,consume:f}=s(h,p,g);if(v[0]?.outsidePress==="click"){if(h.button!==0)return;r={layer:v[0],target:p,point:g},f&&(h.preventDefault(),n=!0);return}f&&(h.preventDefault(),n=!0);for(let m of v)m.onOutsidePress?.(h)},{capture:!0}),l=We(e,"pointerup",h=>{let p=r;r=void 0,!(!p||!p.layer.active())&&(ho(p.layer,h.composedPath()[0],h)||a(h,p.target,p.point))},{capture:!0}),c=We(e,"click",h=>{if(n&&h.detail){n=!1,h.preventDefault(),h.stopPropagation();return}if(n=!1,!i)return;let p=i;i=void 0,!(Math.hypot(h.clientX-p.x,h.clientY-p.y)>10)&&a(h,p.target,{x:p.x,y:p.y})&&(h.preventDefault(),h.stopPropagation())},{capture:!0}),u=We(t,"keydown",h=>q0(t,h)),d=We(e,"blur",h=>{for(let p of Ir().reverse())p.onBlur?.(h)});return()=>{if(o(),l(),u(),d(),!n)return c();let h=()=>(c(),p(),g()),p=We(e,"pointerdown",h,{capture:!0}),g=We(e,"click",h,{capture:!0})}}function Ga(t,e){return ho(t,e)}function Ha(t){let e=il(t);return Ir().reverse().find(n=>e.some(i=>n.contains(i)))}function fT(t){_t.closed=t,setTimeout(()=>{_t.closed===t&&(_t.closed=void 0)})}function im(){return _t.closed}function rm(){tt&&_t.stack.map(t=>({component:t.component??"popup",id:t.id??"",modal:t.modal,blocking:!!t.blocking,el:t.el}))}function mT(t){let e=t.defaultView;if(!e)return()=>{};let n=_t.listening.get(t);n||_t.listening.set(t,n={layers:0,stop:pT(t,e)});let i=n;return i.layers++,()=>{--i.layers>0||(_t.listening.delete(t),i.stop())}}function jh(t){return t.el?.ownerDocument??document}function gT(t){return Ir().reverse().find(e=>jh(e)===t&&e.takesEscape?.()!==!1)}function q0(t,e,n){if(e.key!=="Escape"||e.defaultPrevented||Ws(e))return;let i=gT(t);!i?.onEscape||n&&i!==n||(_t.escapeAt=performance.now(),i.onEscape(e))}function vT(t,e){q0(jh(t),e,t)}function yT(t){_t.pushed=(_t.pushed??0)+1,t.order=_t.pushed,_t.stack.push(t);let e=mT(jh(t));rm();let n=!1;return()=>{if(n)return;n=!0;let i=_t.stack.indexOf(t);i!==-1&&_t.stack.splice(i,1),e(),rm()}}Xt();rn();jt();var mn=globalThis[Symbol.for("ui-sdk.modal@2")]??={holders:new WeakMap,thaw:new WeakMap,inert:new WeakMap},br=mn.watches??=new WeakMap;function xT(t=document,e){let n={},i=mn.holders.get(t);i||mn.holders.set(t,i=new Set),i.size||mn.thaw.set(t,bT(t)),i.add(n);let r=e&&Mo()?LT(e):void 0;return()=>{i.delete(n)&&(r?.(),!i.size&&(mn.thaw.get(t)?.(),mn.thaw.delete(t)))}}function _T({scrollbar:t,gutter:e,padding:n}){let i={overflow:"hidden","scroll-behavior":"auto"};return t>0&&(e?i["scrollbar-gutter"]="stable":i["padding-right"]=`${n+t}px`),i}function bT(t){let{scroller:e,viewport:n,gutter:i,padding:r}=MT.get(t)??ST(t),s=_T({scrollbar:i,gutter:cg("scrollbar-gutter","stable"),padding:r}),a=Object.entries(s).map(([o,l])=>Bi(n&&o==="scrollbar-gutter"?t.documentElement:e,o,l));return i>0&&a.push(Bi(t.documentElement,"--scrollbar-width",`${i}px`)),()=>a.forEach(o=>o())}var MT=new WeakMap;function ST(t){let e=t.defaultView??window,n=t.documentElement,i=wT(t,e),r=i===n||e.getComputedStyle(n).overflowY==="visible",s=e.getComputedStyle(i);return{scroller:i,viewport:r,gutter:r?e.innerWidth-n.clientWidth:TT(i,s),padding:parseFloat(s.paddingRight)||0}}function wT(t,e){let{body:n,documentElement:i}=t;if(!n)return i;let r=e.getComputedStyle(n),s=e.getComputedStyle(i),a=r.overflowY;return s.overflowY==="visible"?a!=="visible"&&s.overflowX==="visible"&&!sm(r)&&!sm(s)?n:i:/auto|scroll/.test(a)?n:i}var sm=t=>!!t.contain&&t.contain!=="none"||!!t.contentVisibility&&t.contentVisibility!=="visible";function TT(t,e){let n=(parseFloat(e.borderLeftWidth)||0)+(parseFloat(e.borderRightWidth)||0);return t.offsetWidth-t.clientWidth-n}function ET(t,e){let n=e.getComputedStyle(t),i=/auto|scroll/.test(n.overflowY)&&t.scrollHeight>t.clientHeight,r=/auto|scroll/.test(n.overflowX)&&t.scrollWidth>t.clientWidth;return i||r}function AT(t,e){let{body:n,documentElement:i}=t.ownerDocument;for(let r=t;r&&r!==n&&r!==i;r=r.parentElement??(r.parentNode instanceof ShadowRoot?r.parentNode.host:null))if(ET(r,e))return!0;return!1}function CT(t){return t.fingers>1||t.zoomed?"browser":t.scroller||t.slider||t.selecting?"element":"page"}var RT="@layer ui-sdk { [data-scroll-guard], [data-scroll-guard] * { overscroll-behavior: contain } }",PT=8;function LT(t){let e=t.ownerDocument,n=e.defaultView??window;Lr(e,"ui-sdk-scroll-guard",RT);let i=!t.hasAttribute("data-scroll-guard");i&&t.setAttribute("data-scroll-guard","");let r="browser",s={x:0,y:0},a=!1,o=!0,l=We(e,"touchstart",d=>{let[h]=d.composedPath(),p=h instanceof Element?h:null,g=d.touches[0];s={x:g?.clientX??0,y:g?.clientY??0},a=!1,o=!0,r=CT({fingers:d.touches.length,zoomed:(n.visualViewport?.scale??1)!==1,scroller:!!p&&AT(p,n),slider:!!p?.closest('input[type="range"]'),selecting:e.getSelection()?.type==="Range"})},{capture:!0,passive:!0}),c=We(e,"touchmove",d=>{let h=d.touches[0];(!h||Math.hypot(h.clientX-s.x,h.clientY-s.y)>PT)&&(o=!1),r==="page"&&d.cancelable&&(d.preventDefault(),a=!0)},{passive:!1}),u=We(e,"touchend",d=>{let[h]=d.composedPath();d.defaultPrevented||!a||!o||!d.cancelable||!(h instanceof n.Element)||(d.preventDefault(),h.closest("input, textarea, select, [contenteditable]")?.focus(),h instanceof n.HTMLElement?h.click():h.dispatchEvent(new n.MouseEvent("click",{bubbles:!0,cancelable:!0,composed:!0})))},{passive:!1});return()=>{l(),c(),u(),i&&t.removeAttribute("data-scroll-guard")}}var IT=['[aria-live]:not([data-slot="carousel-content"]):not([data-slot="calendar-heading"])','[role="status"]','[role="alert"]','[role="log"]',"output"].map(t=>`${t}:not([aria-live="off"])`).join(",");function am(t){let e=t.parentNode;return e instanceof ShadowRoot?e.host:e}function om(t){let e=t[0]?.ownerDocument??document,n=[...t,...Array.from(e.querySelectorAll(IT)),...uT()],i=n.filter(a=>!n.some(o=>o!==a&&o.contains(a))),r=new Set;for(let a of i)for(let o=a;o;o=am(o))r.add(o);let s=[];for(let a of i)for(let o=a;o&&o!==e.body;o=am(o))for(let l of Array.from(o.parentNode?.children??[])){if(r.has(l)||!(l instanceof HTMLElement))continue;let c=mn.inert.get(l)??(l.inert?1/0:0);c!==1/0&&(c===0&&(br.get(l)?.(),br.delete(l),l.inert=!0),br.has(l)||DT(l),mn.inert.set(l,c+1),s.push(l))}return Object.assign(()=>{for(let a of s){let o=mn.inert.get(a);if(o!==void 0)if(o<=1){let l=br.get(a)?.();br.delete(a),a.inert=!!l,mn.inert.delete(a)}else mn.inert.set(a,o-1)}},{changed:s})}function DT(t){let e=t.ownerDocument.defaultView?.MutationObserver;if(!e)return;let n=!1,i=!1,r=a=>{n||=a.length>0,i||=a.some(o=>o.oldValue===null)},s=new e(r);s.observe(t,{attributeFilter:["inert"],attributeOldValue:!0}),br.set(t,()=>(r(s.takeRecords()),s.disconnect(),n&&!i&&t.hasAttribute("inert")))}function NT(t){let e=t,n=om(e),i=!1,r=t[0]?.ownerDocument.defaultView?.MutationObserver,s=c=>c.isConnected&&!e.some(u=>u.contains(c)),a=r&&new r(c=>{let u=c.some(h=>h.addedNodes.length)&&n.changed.some(h=>e.some(p=>p.contains(h))),d=c.some(h=>[...h.removedNodes].some(s));(u||d)&&l(e)}),o=()=>{a?.disconnect();for(let c of e)a?.observe(c,{childList:!0,subtree:!0})},l=c=>{let u=n;e=c,n=om(c),u(),o()};return o(),Object.assign(()=>{i||(i=!0,a?.disconnect(),n())},{keep(c){return i?()=>{}:(l([...e,c]),()=>{i||l(e.filter(u=>u!==c))})}})}rn();jt();var Gn={tab:"close",blur:"always",outsidePress:"pointerdown",shield:!1,keepTrigger:!0,focusOnMount:!1,dismissOnFocusLoss:!0,closeWatcher:!1,blocking:!1,movesFocus:!0},lm=t=>t.trapFocus?"trap":"flow",UT={menu:{...Gn,closeWatcher:!0},select:{...Gn,closeWatcher:!0},combobox:{...Gn,tab:"native",closeWatcher:!0},popover:{...Gn,tab:lm,blur:"iframe",closeWatcher:!0},dialog:{...Gn,tab:lm,blur:"never",outsidePress:"click",shield:!0,keepTrigger:!1,focusOnMount:!0,dismissOnFocusLoss:!1,closeWatcher:!0,blocking:t=>t.inertAndLock},tooltip:{...Gn,tab:"native",movesFocus:!1},hoverCard:{...Gn,tab:"flow"},navigationMenu:{...Gn,tab:"flow",blur:"never"}};function FT(t,e){let n={...UT[t]};for(let i of Object.keys(Gn)){let r=e[i];r!==void 0&&Object.assign(n,{[i]:r})}return n}var kT=()=>globalThis[Symbol.for("ui-sdk.popup-elements@1")]??=new WeakMap;function Xh(t){let e=kT();e.set(t,(e.get(t)??0)+1);let n=!1;return()=>{if(n)return;n=!0;let i=(e.get(t)??1)-1;i>0?e.set(t,i):e.delete(t)}}function OT(t,e,n=`[data-slot="${t.getAttribute("data-slot")}"]`){return e.target.closest(n)===t}Xt();var Y0=["a[href]","area[href]","button","input:not([type='hidden'])","select","textarea","iframe","summary","audio[controls]","video[controls]","[contenteditable]:not([contenteditable='false'])","[tabindex]"].join(",");function qh(t){return!(t instanceof HTMLElement)||t.tabIndex<0||t.matches(":disabled")||t.closest("[inert]")||(t.checked?[]:$0(t)).some(e=>e.checked&&qh(e))?!1:typeof t.checkVisibility=="function"?t.checkVisibility({visibilityProperty:!0}):t.getClientRects().length>0&&getComputedStyle(t).visibility!=="hidden"}function $0(t){return!(t instanceof HTMLInputElement)||t.type!=="radio"||!t.name?[]:(t.form?Array.from(t.form.elements):Array.from(t.getRootNode().querySelectorAll(`input[name="${CSS.escape(t.name)}"]`))).filter(e=>e instanceof HTMLInputElement&&e.type==="radio"&&e.name===t.name&&e.form===t.form)}function Ss(t){return Array.from(t.querySelectorAll(Y0)).filter(qh)}function ko(t){let e=r=>[...r.filter(s=>s.index>0).sort((s,a)=>s.index-a.index),...r.filter(s=>s.index<=0)].flatMap(s=>s.stops),n=(r,s)=>{for(let a of r){let o=a.hasAttribute("tabindex")?a.tabIndex:0;if(a.hasAttribute("inert")||a.shadowRoot&&o<0)continue;let l=a.matches(Y0)&&!a.shadowRoot?.delegatesFocus&&qh(a)?[a]:[],c=a instanceof HTMLSlotElement?a.assignedElements():[];if(a.shadowRoot||c.length){let u=[];n(a.shadowRoot?.children??c,u),s.push({index:o,stops:[...l,...e(u)]})}else s.push({index:o,stops:l}),n(a.children,s)}},i=[];return n(t.children,i),i.flatMap(r=>r.stops)}function BT(t,e){let n=i=>{for(let r=i;r&&r!==e;r=r.parentElement)if(r.assignedSlot)return!0;return!1};return t.filter(i=>i.tabIndex>0&&!n(i)).sort((i,r)=>i.tabIndex-r.tabIndex)}function zT(t,e){let n=t.ownerDocument??document;return Ss(n.body).find(i=>!i.contains(t)&&!e?.contains(i)&&ci(t,i))}var VT="position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;outline:none";function GT(t,e){let n=t.ownerDocument,i,r=[],s=()=>{r.forEach(h=>h.remove()),r=[],i=void 0},a=()=>{let h=n.createElement("span");return h.tabIndex=0,h.setAttribute("aria-hidden","true"),h.style.cssText=VT,h},o=()=>{let h=gt(n);r.length||!e()||!(h instanceof HTMLIFrameElement)||!Tt(t,h)||(i=h,r=[a(),a()],h.before(r[0]),h.after(r[1]))},l=()=>{o(),setTimeout(o)},c=We(n.defaultView??window,"blur",l),u=We(n,"focusout",l),d=We(n,"focusin",h=>{let p=r.indexOf(h.composedPath()[0]),g=i;if(s(),p<0||!g)return;let v=ko(t),f=p===0?-1:1;(v.at((v.indexOf(g)+f)%v.length)??t).focus({preventScroll:!0})});return()=>{c(),u(),d(),s()}}var po=t=>t===t.ownerDocument.body||!t.isConnected||t.matches(":disabled")||Vh(t,"[inert]")!==null||t.checkVisibility?.({visibilityProperty:!0})===!1;function ih(t){return{consumeOutsidePress:t===!0||t==="pointer",trapFocus:t===!0||t==="trap-focus",inertAndLock:t===!0}}var HT={mouse:"pointer",pen:"pointer",touch:"touch",keyboard:"keyboard",virtual:"keyboard",programmatic:"imperative",agent:"imperative"},WT=t=>t?HT[tl(t)]:"imperative",jT=new Set;function XT(t){return t==="initial"||t==="hover"?"none":t==="touch"?"popup":"auto"}function qT(t){return t.focusable&&!t.consumed?!1:t.type==="pointerdown"?"later":!0}var YT=new Set(["text","search","url","tel","email","password"]);function $T(t){t.localName==="input"&&YT.has(t.type)&&t.value&&t.getAttribute("aria-expanded")!=="true"&&t.select()}function cm(t,e){for(let n of t){let i=n();if(i&&e(i))return i}}function K0(t,e,n){Fh(t,e,(i,r)=>"open"in i&&i.open!==r.open?n(!!i.open,r):void 0)}function KT(t){return{hidden:t.mounted?void 0:"",...rl(t.open),...Cw(!t.open&&t.mounted)}}function ZT(t,e){return{id:`${e}-content`,tabindex:"-1",...KT(t)}}var JT="a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]";function QT(t,e){return typeof t=="function"?t()??void 0:typeof t=="string"?e.querySelector(t)??void 0:t}function yu(t){return t.isConnected&&!Vh(t,"[inert]")}function um(t){let e=t.getRangeAt(0).cloneRange(),n=!e.collapsed&&t.anchorNode===e.endContainer&&t.anchorOffset===e.endOffset;return{range:e,backward:n}}function Wa(){let t=gt();return!t||po(t)}function xu(t,e){return t.x<e.left||t.x>e.right||t.y<e.top||t.y>e.bottom}function hm(t){return t.getRootNode().activeElement}var ja;function e2(t){let e=globalThis.CloseWatcher;if(!e||!/Android/.test(navigator.userAgent))return;let n,i=!1,r=()=>{if(i)return;try{n=new e}catch{return}let s=!1;n.addEventListener("cancel",a=>{let o=!ja;if(o){let l=ja=[];setTimeout(()=>{ja=void 0;for(let c of l.reverse())c()})}o&&performance.now()-dT()>=100?(s=!0,t(a)&&a.preventDefault()):a.preventDefault()}),n.addEventListener("close",()=>{s||ja?.push(r)})};return r(),()=>{i=!0,n?.destroy()}}var dm=new WeakSet,pm=new WeakMap,fm=new WeakMap,fo=new WeakSet,_u=new WeakMap;function mm(t,e){for(let n=t;n;n=n.parent)if(n===e||fo.has(n)&&(n.order??0)>(e.order??0))return!0;return!1}function t2(t){let e=FT(t.preset,t),n=()=>typeof e.tab=="function"?e.tab(t.modal()):e.tab,{store:i}=t,r,s,a,o=!1,l,c,u,d,h=i.get().open?"initial":"imperative",p=e.focusOnMount&&i.get().open,g=!1,v=!1,f=!1,m=!0,y=!1,x,b,M,S=!1,P,R=i.get().open,C=()=>{},D=[],$=t.returnTrigger??t.trigger,V,re,z,Y,te=(E,N)=>t.onOpenChangeComplete?.(E,N),he=E=>E||!!s?.el&&Nt;K0({store:i},["mounted"],E=>he(E)===E?{mounted:E}:void 0);function B(E){let N=gt();if(!(!N||N===N.ownerDocument.body))return E?yS(N,q=>Tt(E,q)):N}function ne(E){x=E;let N=E?.isContentEditable?E.ownerDocument.getSelection():null;P=N?.rangeCount&&E.contains(N.anchorNode)?um(N):void 0;let q=x&&Ha(x),I=q?void 0:im();C=q?.returnTarget??(()=>I)}function ce(){if(ae(),b=void 0,!Nt||r||!e.movesFocus)return;let E=new Map,N=I=>{let X=I;for(;X&&!E.has(X);)E.set(X,[X.scrollTop,X.scrollLeft]),X=X.parentElement??X.getRootNode().host};N(t.trigger()??x??document.scrollingElement);let q=I=>N(I instanceof Element?I:I.host);M={watch:q,stop:CS(q)},b=E}function ae(){M?.stop(),M=void 0}let se=i.get().open;i.subscribe(()=>{let{open:E}=i.get();if(E===se)return;if(se=E,E){if(Y?.(!0),t.onOpenChange?.(!0),l?.(),l=c=void 0,s)for(let U of[s.el,s.backdrop])U&&Qf(U,!0);let Re=t.trigger();y=h==="imperative"&&!!Re&&jT.has(Re),p=!y,g=!0,m=!0,ne(Nt?B(r?.el):void 0),ce();let Fe=$();R=h==="imperative"||f&&!!x&&!Ha(x)&&!im()&&!(Fe&&Tt(Fe,x));let He=!!s;i.set({mounted:!0}),r?(He&&A(),G()):Nt||(g=!1,te(!0));return}ae();let N=e.movesFocus&&!y&&m;m=!0,p=!1,g=!1,h="imperative",f=!1;let q=Y?.(!1);o=q?.reason==="outside-press";let I=s?.el;u?.(),u=void 0,a&&fT(ee());let X=C,Z=P;if(P=void 0,!I||!Nt){t.onOpenChange?.(!1,q),i.set({mounted:!1}),te(!1,q);return}let le=gt(),fe=t.trigger(),Me=!le||le===I.ownerDocument.body||Tt(I,le)||!!a&&Ga(a,le)&&!(fe&&Tt(fe,le));t.onOpenChange?.(!1,q),r?.config.onClose?.();let Ee=hT(),_e=t.finalFocus?.()??"trigger",Ce=[I,...s?.backdrop?[s.backdrop]:[]];Ce.forEach(Re=>Qf(Re,!1));let ve=N===!0&&Me&&uS(),ye=!1,W,ie=()=>{ye=!0,l=c=void 0,i.set({mounted:!1}),A(),te(!1,q)},J=Aw(Ce,()=>{ve?W=ie:ie()});if(!ye){let Re=()=>{W=void 0,J()};l=Re,c=()=>{Re(),ie()}}if(d?.(),d=void 0,!N||!Me)return;if(N===!0){let Re=Fe=>{Q(I,X,!1,Z,Fe);let He=gt();setTimeout(()=>{He&&!He.isConnected&&Wa()&&!vu(Ee)&&Q(I,X,!1,void 0,Fe)})};ve?queueMicrotask(()=>{vu(Ee)||Re(t.finalFocus?.()??_e),ve=!1,W?.()}):Re(_e);return}if(N==="unless-moved"){queueMicrotask(()=>{let Re=gt();!(Re&&Re!==I.ownerDocument.body&&!Tt(I,Re))&&!vu(Ee)&&Q(I,X,!1,Z,_e)});return}let ge=()=>{Se(),clearTimeout(Pe),setTimeout(()=>{let Re=gt();(Wa()||Re&&Tt(I,Re))&&Q(I,X,!1,Z,_e)})},Se=We(window,"pointerup",ge,{capture:!0}),Pe=setTimeout(ge,1e3)});function K(E,N,q=C,I=!1){let X=()=>q(N,I),Z=()=>pe(E,I);return R?[()=>x,X,$,Z,t.trigger]:[$,()=>x,X,Z,t.trigger]}let H=!1;function ee(E=yu,N=!1){if(!H){H=!0;try{return cm(K(s?.el,E,C,N),E)}finally{H=!1}}}function pe(E,N=!1){let q=D[0]?.node;if(q?.isConnected&&!E?.contains(q)){for(let ve of[...D.slice(1).map(ye=>ye.node),q.ownerDocument.body]){let ye=Ss(ve).filter(ie=>!E?.contains(ie)),W=ye.find(ie=>ci(q,ie)&&!q.contains(ie))??ye.filter(ie=>ci(ie,q)).pop();if(W)return W}return}let I=D.findIndex((ve,ye)=>!ve.node.isConnected&&D[ye+1]?.node.isConnected);if(I===-1)return;let X=D[I],Z=X.next?.deref(),le=X.previous?.deref(),fe=D[I+1].node,Me=ve=>!!ve?.isConnected&&ve.parentNode===fe,Ee=Me(Z)?Z.previousElementSibling===(X.previous?le:null):!X.next&&(X.previous?Me(le)&&!le.nextElementSibling:!fe.firstElementChild);if(N&&!Ee)return;let _e=(ve,ye)=>ve.contains(ye)||ci(ve,ye),Ce=Me(Z)?ve=>_e(Z,ve):Me(le)?ve=>ci(le,ve)&&!le.contains(ve):ve=>_e(fe,ve);for(let{node:ve}of D.slice(I+1)){let ye=Ss(ve).filter(J=>!E?.contains(J)),W=Me(le)?ye.filter(J=>!_e(le,J)||le.contains(J)).pop():void 0,ie=ye.find(Ce)??W??ye[0];if(ie)return ie}}function Q(E,N,q=!1,I,X=t.finalFocus?.()??"trigger"){if(X==="none")return;let Z=fe=>{if(!yu(fe)||E.contains(fe))return!1;let Me=fe.ownerDocument.getSelection(),Ee=I&&fe===x?Me?.rangeCount&&fe.contains(Me.anchorNode)?um(Me):I:void 0;if(bS(fe),gt()!==fe)return!1;if(Ee&&fe.contains(Ee.range.startContainer)){let{startContainer:_e,startOffset:Ce,endContainer:ve,endOffset:ye}=Ee.range;Ee.backward?Me?.setBaseAndExtent(ve,ye,_e,Ce):Me?.setBaseAndExtent(_e,Ce,ve,ye)}return!0},le=K(E,Z,N,q);X!=="trigger"&&le.unshift(()=>QT(X,E.ownerDocument)),cm(le,Z)}function w(E,N){if(!p||!s||!i.get().open||!e.movesFocus)return;p=!1;let q=XT(h),I=h==="initial"&&e.focusOnMount||q==="popup"&&N?.()?"auto":q;if(I==="none")return;let X=()=>{if(!s||!i.get().open)return;let Z=I==="popup"?s.el:E?.();if(!Z||(du(Z),!s||!i.get().open))return;let le=gt();if(!le||!Tt(Z,le)&&!Tt(s.el,le)){du(s.el);return}$T(Z)};v?requestAnimationFrame(()=>{let Z=gt();(!s||!Z||!Tt(s.el,Z))&&X()}):X()}function T(E,N,q){let I=[],X=t.trigger(),Z=N.host?.()??E;ae(),h==="initial"&&!x&&ne(B(E));let le=E.hasAttribute("hidden");E.removeAttribute("hidden"),Z.removeAttribute("hidden");let fe=s?.backdrop;if(fe){let oe=F(fe,N.inline);I.push(()=>{oe(),_(fe)})}if(!N.inline){Z.setAttribute("popover","manual");try{Z.showPopover()}catch{}let oe=b&&gt();if(oe&&Tt(E,oe))for(let[we,[Ke,ut]]of b)we.scrollTo({top:Ke,left:ut,behavior:"instant"})}if(b=void 0,(q||le)&&Hs.add(E),N.position&&t.position){let oe=t.position(()=>N.anchor?.()??t.trigger(),E,N.position,()=>t.close("anchor-hidden",{focus:!1}));V=oe.place,re=oe.follow,I.push(oe,()=>V=re=void 0),N.rendered&&I.push(N.rendered(oe.follow))}!N.inline&&!eh()&&!Z.style.zIndex&&(Z.style.zIndex="2147483000"),I.push(co(E,g?()=>{g=!1,te(!0)}:void 0)),w0(E);let Me=y?ih(!1):t.modal(),Ee=e.blur,_e=t.persistent?.()??[],Ce=(oe,we)=>oe===E&&!!we&&"clientX"in we&&xu({x:we.clientX,y:we.clientY},E.getBoundingClientRect()),ve=$()??(!X&&x?.isConnected?x:void 0);(ve||!X)&&(D=[]);for(let oe=ve??null;oe&&oe!==E.ownerDocument.body;oe=oe.parentElement){let{nextElementSibling:we,previousElementSibling:Ke}=oe;D.push({node:oe,next:we&&new WeakRef(we),previous:Ke&&new WeakRef(Ke)})}let ye={parent:t.parent?.()??(X?Ha(X):Ms().reverse().find(oe=>{let we=fm.get(oe)??oe.el;return!!we&&Vf(we,E)})),active:()=>i.get().open,exiting:()=>!i.get().open&&i.get().mounted,modal:Me.consumeOutsidePress,blocking:typeof e.blocking=="function"?e.blocking(Me):e.blocking,outsidePress:e.outsidePress,shield:e.shield,component:t.owner?.component,id:t.owner?.id,el:E,covers:oe=>Z.contains(oe),contains:(oe,we)=>E.contains(oe)&&!Ce(oe,we)||_e.some(Ke=>Ke.contains(oe))||(t.contains?t.contains(oe,we):!!t.trigger()?.contains(oe)),overBackdrop:(oe,we)=>o&&!!s?.backdrop&&!xu({x:oe,y:we},s.backdrop.getBoundingClientRect())&&xu({x:oe,y:we},E.getBoundingClientRect()),returnTarget:ee,onOutsidePress:oe=>{let we=oe.composedPath()[0];t.close("outside-press",{event:oe,focus:qT({type:oe.type,focusable:!!we?.closest?.(JT),consumed:Me.consumeOutsidePress})})},takesEscape:t.takesEscape,onEscape:k,onBlur:Ee==="never"?void 0:Ee==="always"?oe=>t.close("window-blur",{event:oe,focus:!1}):(oe=>setTimeout(()=>{let we=hm(E)??E.ownerDocument.activeElement;we?.tagName==="IFRAME"&&!E.contains(we)&&t.close("focus-out",{event:oe,focus:!1})}))};a=ye,pm.set(ye,[E,...fe?[fe]:[]]),fm.set(ye,Z),I.push(yT(ye)),_u.set(ye,{inside:oe=>Vf(oe,E)||!!X&&oe.contains(X),again:()=>{let oe=gt();A();for(let we of[Z,fe])try{we?.hidePopover()}catch{}G(),oe&&oe!==gt()&&oe.focus({preventScroll:!0})}}),Me.inertAndLock&&fo.add(ye);for(let oe of[t.onShow,N.onShow]){let we=oe?.(ye);we&&I.push(we)}let W,ie,J,ge=()=>{let oe=[E,...s?.backdrop?[s.backdrop]:[],..._e];X&&e.keepTrigger&&oe.push(X);for(let Ke of Ms())Ke!==ye&&mm(Ke,ye)&&oe.push(...pm.get(Ke)??[]);W=xT(E.ownerDocument,E);let we=NT(oe);ye.keep=we.keep,u=ie=we},Se=()=>{J?.(),ie?.(),W?.(),u===ie&&(u=void 0),ie=W=ye.keep=void 0};Me.inertAndLock&&(J=Wx(()=>{if(J=void 0,!i.get().open)return;let oe=gt();ge(),n()==="trap"&&oe&&!yu(oe)&&(p=!0,w(N.initialFocus,N.chosenFocus))})),z=()=>{let oe=y?ih(!1):t.modal();ye.modal=oe.consumeOutsidePress,ye.blocking=typeof e.blocking=="function"?e.blocking(oe):e.blocking,oe.inertAndLock?fo.add(ye):fo.delete(ye),oe.inertAndLock&&!Me.inertAndLock&&i.get().open?ge():!oe.inertAndLock&&Me.inertAndLock&&Se(),Me=oe},I.push(Se,()=>z=void 0);let Pe=new Set(Ms());for(let oe=ye.parent;oe;oe=oe.parent)Pe.add(oe);Pe.delete(ye);for(let oe of Pe)if(oe.keep&&mm(ye,oe))for(let we of[E,...fe?[fe]:[]])I.push(oe.keep(we));if(n()==="flow"&&e.dismissOnFocusLoss){let oe;I.push(We(E.ownerDocument,"mousedown",we=>{oe=we,S=!1,setTimeout(()=>{oe===we&&(oe=void 0)})},{capture:!0}),We(E.ownerDocument,"focusin",we=>{S=!1;let Ke=hm(E)??we.target;!i.get().open||Ga(ye,Ke)||oe&&ye.contains(Ke,oe)||t.close("focus-out",{event:we,focus:!1})}),We(E,"focusout",we=>{!S||we.relatedTarget||setTimeout(()=>{let Ke=gt(E.ownerDocument);i.get().open&&!(Ke&&Ga(ye,Ke))&&t.close("focus-out",{event:we,focus:!1})})}))}if(e.movesFocus){let oe,we,Ke=St=>{clearTimeout(we),we=setTimeout(()=>{let Rt=gt(E.ownerDocument);i.get().open&&po(St)&&(!Rt||po(Rt))&&du(E)})},ut=new MutationObserver(St=>{if(!oe)return;let Rt=oe,ys=St.some(mr=>mr.type==="attributes"&&mr.target!==E&&Tt(mr.target,Rt));(!oe.isConnected||ys&&po(oe))&&(Ke(oe),oe=void 0)}),zn={childList:!0,subtree:!0,attributes:!0},Tn=St=>{oe=St;for(let Rt=St.getRootNode();Rt instanceof ShadowRoot&&Rt!==E.getRootNode();Rt=Rt.host.getRootNode())ut.observe(Rt,zn)};ut.observe(E,zn);let Li=gt(E.ownerDocument);Li&&Tt(E,Li)&&Tn(Li);let vs=St=>dm.has(St)?!1:(dm.add(St),!0);I.push(We(E,"focusin",St=>{vs(St)&&Tn(St.composedPath()[0])}),We(E,"focusout",St=>{vs(St)&&(oe=void 0,St.relatedTarget||Ke(St.composedPath()[0]))}),()=>{ut.disconnect(),clearTimeout(we)})}if(I.push(GT(E,()=>n()==="trap")),e.closeWatcher){let oe=e2(we=>(t.close("back",{event:we,focus:!0}),i.get().open));oe&&(d=oe,I.push(()=>{oe(),d===oe&&(d=void 0)}))}let Re,Fe=(oe,we=oe.target)=>{Re=oe;let Ke=oe.submitter,ut=Ke?.getAttribute("formmethod")??we.getAttribute("method");oe.defaultPrevented||ut?.toLowerCase()!=="dialog"||Ha(we)!==ye||(oe.preventDefault(),t.close("close-press",{event:oe,focus:!0,returnValue:Ke?.value||void 0}))},He,U=oe=>{let we=oe.target;He=setTimeout(()=>Re!==oe&&Fe(oe,we))},it=E.getRootNode();it.addEventListener("submit",Fe),E.addEventListener("submit",U,!0),I.push(()=>{it.removeEventListener("submit",Fe),E.removeEventListener("submit",U,!0),clearTimeout(He)}),i.get().open&&!p&&n()==="trap"&&Wa()&&(p=!0);let lt=()=>{let oe=Ms().filter(we=>we!==ye&&(we.order??0)<(ye.order??0)&&_u.get(we)?.inside(Z));for(let we of oe){let Ke=_u.get(we);oe.some(ut=>ut!==we&&ut.el instanceof HTMLElement&&Ke.inside(ut.el))||Ke.again()}};return lt(),queueMicrotask(()=>a===ye&&lt()),queueMicrotask(()=>w(N.initialFocus,N.chosenFocus)),()=>{if(I.forEach(oe=>oe()),a===ye&&(a=void 0),!i.get().mounted&&(E.toggleAttribute("hidden",!0),!N.inline))try{Z.hidePopover()}catch{}}}function G(E=!1){if(!r||s)return;let{el:N,config:q}=r;s={el:N,cleanup:()=>{},backdrop:q.backdrop?.()},s.cleanup=T(N,q,E)}function F(E,N=!1){if(E.removeAttribute("hidden"),N)return co(E);E.setAttribute("popover","manual");try{E.showPopover()}catch{}return!eh()&&!E.style.zIndex&&(E.style.zIndex="2147483000"),co(E)}function _(E){if(!i.get().mounted){E.toggleAttribute("hidden",!0);try{E.hidePopover()}catch{}}}function A(){if(!s)return;let{cleanup:E}=s;s=void 0,E()}function k(E){E.preventDefault(),t.onEscape?t.onEscape(E):t.close("escape-key",{event:E,focus:!0})}function L(E){if(S=E.key==="Tab",E.key==="Escape"&&a)return vT(a,E);if(E.key==="Escape"&&i.get().open&&!Ms().length&&!E.defaultPrevented&&!Ws(E))return k(E);let N=s?.el;if(E.key!=="Tab"||!N)return;let q=n();if(q==="native")return;if(q==="close")return t.close("focus-out",{event:E,focus:!1});let I=Ss(N),X=ko(N),Z=X[0],le=X.at(-1),fe=gt(),Me=!Z||fe===Z||fe===N,Ee=!le||fe===le,_e=q==="trap"?BT(I,N):[];if(_e.length){let ve=[..._e,...I.filter(Se=>!_e.includes(Se))],ye=ve.indexOf(fe),W=fe===N?ve.at(E.shiftKey?-1:0):ve.at((ye+(E.shiftKey?-1:1))%ve.length),ie=_e.includes(fe)||!!W&&_e.includes(W),J=fe?.shadowRoot,ge=!E.shiftKey&&!!J&&Ss(J).length>0;if(fe!==N&&(ye<0||!ie||ge))return;E.preventDefault(),W?.focus({preventScroll:!0});return}if(q==="trap"){if(E.shiftKey?Me:Ee){E.preventDefault(),((E.shiftKey?le:Z)??N).focus({preventScroll:!0});return}let ve=I.indexOf(fe),ye=ve<0?void 0:I[ve+(E.shiftKey?-1:1)],W=ye&&!ye.checked?$0(ye):[];if(W.some(ie=>ie.checked)&&!W.includes(fe)){E.preventDefault(),ye?.focus({preventScroll:!0});return}setTimeout(()=>{let ie=gt(N.ownerDocument);s?.el===N&&!(ie&&(Tt(N,ie)||a&&Ga(a,ie)))&&((E.shiftKey?le:Z)??N).focus({preventScroll:!0})});return}let Ce=t.trigger()??(x?.isConnected?x:void 0);if(Ce){if(E.shiftKey&&Me)E.preventDefault(),Ce.focus({preventScroll:!0});else if(!E.shiftKey&&Ee){let ve=zT(Ce,N);if(!ve)return;E.preventDefault(),ve.focus()}}}return{bind(E,N={}){let q=!1,I=Xh(E),X=()=>{r={el:E,config:N},i.get().mounted&&(s&&s.el!==E&&A(),G(!0))};return E.isConnected?X():queueMicrotask(()=>{!q&&E.isConnected&&X()}),()=>{q=!0;let Z=t.finalFocus?.()??"trigger";if(I(),r?.el===E&&(r=void 0,s?.el===E)){let le=gt(),fe=i.get().open&&e.movesFocus&&!y&&(!le||le===E.ownerDocument.body||Tt(E,le)),Me=C;if(c?.(),A(),fe){let Ee=P;P=void 0,queueMicrotask(()=>{!r&&!E.isConnected&&Wa()&&Q(E,Me,!0,Ee,Z)})}}}},keydown:L,triggerKeydown(E){let N=s?.el;E.key!=="Tab"||E.shiftKey||!N||!i.get().open||n()==="flow"&&(E.preventDefault(),(ko(N)[0]??N).focus({preventScroll:!0}))},opening(E,N){h=E,v=N?.type==="pointerdown",f=N?.type==="keydown"},opener:()=>h,observe(E){Y=E},requestClose:(E,N)=>t.close(E,{event:N,focus:!0}),returnFocus(E){m=E},initialFocus:w,place:()=>V?.(),checkPlacement:()=>re?.(),updateModal:()=>z?.(),layer:()=>a,element:()=>s?.el,mountedAs:he,backdrop(E){if(!s||s.backdrop===E)return()=>{};let{el:N}=s,q=r?.config.host?.()??N,I=!!r?.config.inline;s.backdrop=E;let X=F(E,I),Z=gt();if(!I)try{q.hidePopover(),q.showPopover()}catch{}Z&&Z!==gt()&&Z.focus({preventScroll:!0});let le=a?.keep?.(E);return()=>{le?.(),X(),s?.backdrop===E&&(s.backdrop=void 0),_(E)}}}}function n2(t){let e=t.labels;return e&&typeof e.item=="function"?[...e]:[]}function gm(t,e){return Kg(Promise.resolve({reason:t,source:nl(t,e)}))}function i2(t){let{popup:e,store:n,rules:i={}}=t,r="imperative",s="trigger-press",a,o,l;e.observe(m=>{let y=m?void 0:o??{reason:r,source:"programmatic"};if(o=void 0,!!y)return a?.resolve(y),a=void 0,y}),t.onDestroy(()=>{a?.resolve({reason:"unmount",source:"programmatic"}),a=void 0});function c(m){if(!a){let y;a={promise:Kg(new Promise(x=>y=x)),resolve:y}}if(m&&!m.aborted){let y=()=>e.requestClose("imperative");m.addEventListener("abort",y,{once:!0}),a.promise.then(()=>m.removeEventListener("abort",y))}return a.promise}let u,d=(m,y)=>{let x=u;u=m;try{return t.change(m,y)}finally{u=x}};function h(m={},y){return p(m,y).result}function p(m,y){let{event:x,signal:b}=m;if(b?.aborted)return{opened:!1,result:gm(r)};let M=m.reason??(x?s:r),S=y??M,P={...m,reason:S,payloadReason:M},R=!1,C=(D=m.by??"imperative")=>{l=m.anchor;let $=t.payload?.opening(m.trigger,m.payload,{reason:M,event:x});return e.opening(D,x),R=d(!0,{reason:S,event:x}),R||$?.(),R};return n.get().open?(e.opener()==="hover"&&m.by!=="hover"&&e.opening(m.by??"imperative",x),m.trigger===void 0&&t.payload?.reopening(m,{reason:M})&&m.anchor&&(l=m.anchor),i.reopen?.(P,C),{opened:R,result:c(b)}):(i.open?i.open(P,C):C(),{opened:R,result:R?c(b):gm(S,x)})}function g(m={}){if(!n.get().open)return!1;let{event:y,returnValue:x}=m,b=m.reason??r;if(t.dismissal&&!t.dismissal.allows(b,y))return!1;let M=!1,S=()=>{o={reason:b,source:nl(b,y),returnValue:x},e.returnFocus(m.focus??t.returnFocus??!0);let P=d(!1,{reason:b,event:y,...x!==void 0&&{returnValue:x}});return P||(e.returnFocus(!0),o=void 0),M=P,P};return i.close?i.close({...m,reason:b},S):S(),M}function v({trigger:m,payload:y,anchor:x,reason:b,event:M}){l=x,t.payload?.handOver(m,y,{reason:b,event:M})}let f=(m,y)=>p({reason:r,event:y},m).opened;return{api:{isOpen:()=>n.get().open,setOpen:(m,{reason:y,event:x}={})=>m!==(u??n.get().open)&&(m?f(y,x):g({reason:y,event:x})),open:(m={})=>h({...m,reason:m.reason??r}),close:({reason:m,event:y,returnValue:x}={})=>g({reason:m,event:y,returnValue:x}),toggle:({reason:m,event:y}={})=>n.get().open?g({reason:m,event:y}):f(m,y)},show:h,attempt:p,hide:g,takeOver:v,result:c,anchor:()=>l}}function r2(t,e){let n=t,{store:i,element:r,options:s}=n,{preset:a}=e,o=e.slot??"content",l=e.trigger??"trigger",c=A0(n),u=B=>B!==void 0&&n.props(o,B)||Rs(n,o)[0]?.props||n.props(o)||{},d=()=>{if(y?.trigger)return y.trigger();let B=i.get().trigger;return B!==null&&r(l,B)||r(l)},h=null,p,g=()=>{let B=i.get().trigger;if(y?.trigger||B===null||B===h)return d();let ne=p??Rs(n,l).length<=1;return r(l,B)??(ne?r(l):void 0)},v=i.get().open;i.subscribe(()=>{let{open:B,trigger:ne}=i.get();B!==v&&(v=B,B&&(h=ne!==null&&!r(l,ne)?ne:null,p=Rs(n,l).length<=1))});function f(B){for(let ne of n.parts())if(ne.slot===l&&ne.key!==B&&ne.el?.isConnected)return ne.key}let m={label:n.label,role:e.role??a.role,store:i,options:s,onOptions:n.onOptions,onDestroy:n.onDestroy,element:r,parts:n.parts,preset:a,get popup(){return z},get control(){return Y},triggerElement:d,triggerSlot:l,nextTrigger:f,firstTrigger(){for(let B of n.parts())if(B.slot===l)return f()??B.key},triggerDisabled:B=>!!n.props(l,B)?.disabled,contentProps:u},y=m.rules=e.rules?.(m),x=a.dismissal?.(s,y),b=a.presentation?.(m,x),M=a.press?.(m),S=a.group?.(m),P=a.hover?.(m,S),R=a.focus?.(m),C=a.triggerName?.(m),D=a.modality?.(m);a.resetStyles?.prepare(n.label,o),a.placement?.prepare();function $(B,ne){if(a.modal!==void 0)return{modal:B.modal??(ne.presentation==="sheet"?!0:a.modal)}}function V(){let B=$(s(),i.get());B&&i.set(B)}function re(B,ne){y?.dismiss?y.dismiss(B,ne):Y.hide({reason:B,...ne})}let z=t2({...e.behavior,preset:a.behavior,position:a.placement?.position,owner:{component:n.label,id:n.id},store:i,trigger:d,returnTrigger:g,contains:(B,ne)=>y?.contains?y.contains(B,ne):!!d()?.contains(B)||!!M?.contains(B,ne),close:re,modal:()=>y?.modal?.()??ih(i.get().modal),parent:()=>y?.parent?.(),persistent:()=>y?.persistent?.()??[],finalFocus:()=>u().finalFocus,takesEscape:y?.takesEscape,onEscape:B=>y?.onEscape?y.onEscape(B):re("escape-key",{event:B,focus:!0}),onShow(B){let ne=y?.onShow?.(B),ce=D&&z.element();if(!ce)return ne;let ae=D(ce);return()=>{ne?.(),ae()}},onOpenChange(B,ne){if(y?.onOpenChange?.(B,ne),S?.change(B),P?.change(B),B){b?.open(),V();return}P?.clear(),R?.clear()},onOpenChangeComplete(B,ne){y?.onOpenChangeComplete?.(B,ne),s().onOpenChangeComplete?.(B)}}),Y=i2({dismissal:x,popup:z,store:i,payload:a.payload?.(i,(B,ne)=>c("payload",B,ne)),change:(B,ne)=>c("open",B,{...ne,...y?.details?.()}),onDestroy:n.onDestroy,get returnFocus(){return y?.returnFocus},rules:{open(B,ne){P?.clear(),S?.opening(B.event),y?.open?y.open(B,ne):ne()},reopen(B){if(P?.clear(),y?.reopen)return y.reopen(B);let{trigger:ne,payload:ce,payloadReason:ae,event:se}=B;ne!==void 0&&ne!==i.get().trigger&&Y.takeOver({trigger:ne,payload:ce,reason:ae,event:se})},close(B,ne){return P?.closing(),y?.close?y.close(B,ne):ne()}}});V(),Fh(n,["modal"],(B,ne,ce)=>$(ce,{...ne,...B}));let te=i.get().modal;i.subscribe(()=>{let{modal:B}=i.get();B!==te&&(te=B,z.updateModal())});let he={dismissal:x,presentation:b,press:M,group:S,hover:P,focus:R,triggerName:C,rules:y};return{...Y.api,getPayload:()=>i.get().payload,focus:()=>d()?.focus(),internal:Object.assign(m,he)}}function s2(t,e={}){let n=()=>t().dismissible!==!1,i=(r,s)=>t().onDismissAttempt?.({reason:r,event:s});return{allows(r,s){let a=e.refusal?.(r)??($b(r)&&!n()?"attempt":void 0);return a?(a==="attempt"&&r!=="focus-out"&&r!=="window-blur"&&(i(r,s),e.refused?.(r)),!1):!0},sheet:{dismissible:n,onDismissAttempt:r=>i("swipe",r)}}}rn();bh();var vm;function a2(){return vm??=typeof CSS<"u"&&typeof CSS.supports=="function"&&["position-anchor: --a","position-try-fallbacks: flip-y","position-visibility: always"].every(t=>CSS.supports(t)),vm}var Z0=t=>{let e=document.documentElement;return!t.x&&!t.y&&Math.abs(t.width-e.clientWidth)<1&&Math.abs(t.height-e.clientHeight)<1};function o2(t,e,n,i,r){if(!a2()||t.getRootNode()!==n.getRootNode()||!(e.width||e.height)||!Z0(r))return!1;let s=a=>a.split(",").some(o=>parseFloat(o)>0);return!s(i.transitionDuration)&&(i.animationName==="none"||!s(i.animationDuration))}function l2(t,e,n,i,r){let{sideOffset:s,alignOffset:a,collisionPadding:o}=i,l=e==="top"||e==="bottom",[c,u]=l?["left","right"]:["top","bottom"],d=l?r.width:r.height,h=n==="start"?`anchor(${c}) + ${a}px`:n==="end"?`anchor(${u}) - ${d+a}px`:`anchor(center) - ${d/2-a}px`,p=_h[e];return{[p]:`round(anchor(${e}), 1px)`,[e]:"auto",[`margin-${p}`]:`${s}px`,[`margin-${e}`]:`${o}px`,[c]:`round(min(max(${h}, min(${o}px, anchor(${u}))), max(100% - ${d+o}px, anchor(${c}) - ${d}px)), 1px)`,"position-anchor":t,"position-try-fallbacks":l?"flip-y":"flip-x","position-visibility":"always"}}var rh=new WeakMap,c2=globalThis[Symbol.for("ui-sdk.anchor-names@1")]??={count:0};function ym(t){let e=rh.get(t);if(e||(e=`--ui-anchor-${++c2.count}`,rh.set(t,e)),!t.style.getPropertyValue("anchor-name").split(",").some(n=>n.trim()===e)){let n=getComputedStyle(t).getPropertyValue("anchor-name");t.style.setProperty("anchor-name",n&&n!=="none"?`${n}, ${e}`:e)}return e}function u2(t){let e=rh.get(t),n=t.style.getPropertyValue("anchor-name").split(",").map(i=>i.trim()).filter(i=>i&&i!==e);n.length?t.style.setProperty("anchor-name",n.join(", ")):t.style.removeProperty("anchor-name"),t.getAttribute("style")||t.removeAttribute("style")}var Sr=new Map,J0=()=>{},bu=J0,Q0=t=>Sr.forEach((e,n)=>t.target instanceof Node&&e?.contains(t.target)||n()),e1=t=>Sr.forEach((e,n)=>t.some(i=>i.attributeName!="aria-activedescendant"&&!e?.contains(i.target))&&n());function h2(){let t=new AbortController,e={capture:!0,passive:!0,signal:t.signal},n=[[document,["scroll","load","input","pointermove","focusin","transitionstart","animationstart"]],[window,["resize"]],[window.visualViewport,["resize","scroll"]],[document.fonts,["loadingdone"]]];for(let[r,s]of n)for(let a of s)r?.addEventListener(a,Q0,e);let i=new MutationObserver(e1);return i.observe(document,{subtree:!0,childList:!0,attributes:!0,characterData:!0}),()=>{t.abort(),i.disconnect()}}var Xa=new Map;function d2(t){let e=new AbortController,n={capture:!0,passive:!0,signal:e.signal};for(let r of["scroll","load","transitionstart","animationstart"])t.addEventListener(r,Q0,n);let i=new MutationObserver(e1);return i.observe(t,{subtree:!0,childList:!0,attributes:!0,characterData:!0}),()=>{e.abort(),i.disconnect()}}function p2(t){let e=[];for(let n=t;n;)n.nodeType===11&&"host"in n?(e.push(n),n=n.host):n=n.assignedSlot??n.parentNode;return e}function f2(t){let e=[...t];for(let n of e){let i=Xa.get(n)??{count:0,stop:d2(n)};i.count++,Xa.set(n,i)}return()=>{for(let n of e.splice(0)){let i=Xa.get(n);--i.count||(i.stop(),Xa.delete(n))}}}function m2(t,e){Sr.size||(bu=h2());let n=typeof ResizeObserver=="function"?new ResizeObserver(t):void 0;return e&&n?.observe(e),Sr.set(t,n&&e),()=>{n?.disconnect(),Sr.delete(t),!Sr.size&&(bu(),bu=J0)}}bh();jt();function g2(t){let e=t;if(!t.getClientRects().length&&(getComputedStyle(t).display!=="contents"||(e=t.ownerDocument.createRange(),e.selectNodeContents(t),!e.getClientRects().length)))return;let{x:n,y:i,width:r,height:s}=e.getBoundingClientRect();return{x:n,y:i,width:r,height:s}}function v2(t){let e="getBoundingClientRect"in t?t.getBoundingClientRect():{width:0,height:0,...t};return{x:e.x,y:e.y,width:e.width,height:e.height,left:e.x,top:e.y,right:e.x+e.width,bottom:e.y+e.height}}var Ni=t=>t==="top"||t==="bottom";function xm(t,e,n,i,r){let{sideOffset:s,alignOffset:a}=r,o=n==="top"||n==="bottom",l=0,c=0;return n==="bottom"&&(c=t.y+t.height+s),n==="top"&&(c=t.y-e.height-s),n==="right"&&(l=t.x+t.width+s),n==="left"&&(l=t.x-e.width-s),o?(i==="start"&&(l=t.x+a),i==="center"&&(l=t.x+t.width/2-e.width/2+a),i==="end"&&(l=t.x+t.width-e.width-a)):(i==="start"&&(c=t.y+a),i==="center"&&(c=t.y+t.height/2-e.height/2+a),i==="end"&&(c=t.y+t.height-e.height-a)),{x:l,y:c}}function Mu(t,e,n,i,r){return t==="bottom"?e.y+n.height-(i.y+i.height-r):t==="top"?i.y+r-e.y:t==="right"?e.x+n.width-(i.x+i.width-r):i.x+r-e.x}function y2(t,e,n,i){let{sideOffset:r,collisionPadding:s}=i,a=t==="bottom"?n.y+n.height-s-(e.y+e.height+r):t==="top"?e.y-r-s-n.y:n.height-s*2,o=t==="right"?n.x+n.width-s-(e.x+e.width+r):t==="left"?e.x-r-s-n.x:n.width-s*2;return{width:Math.max(0,o),height:Math.max(0,a)}}var t1=(t,e,n=!1)=>n&&Ni(t)&&e!=="center"?e==="start"?"end":"start":e,ai=(t,e,n)=>Math.min(Math.max(t,e),Math.max(e,n));function qa(t,e,n,i){let r={x:0,y:0,...n},s={...i,side:xh(i.side,i.rtl)},a=t1(s.side,s.align,s.rtl),o=s.side,l=xm(t,e,o,a,s),c=Mu(o,l,e,r,s.collisionPadding);if(c>0){let p=_h[o],g=xm(t,e,p,a,s);Mu(p,g,e,r,s.collisionPadding)<c&&(o=p,l=g)}let u=s.collisionPadding,d=y2(o,t,r,s),h=!1;if(Mu(o,l,e,r,u)>0&&((o==="top"||o==="bottom")&&e.height&&(t.height>=e.height||s.inside)?(h=!0,l.y=ai(ai(l.y,r.y+u,r.y+r.height-e.height-u),t.y,t.y+t.height-e.height),d.height=Math.max(0,r.height-u*2)):(o==="left"||o==="right")&&e.width&&(t.width>=e.width||s.inside)&&(h=!0,l.x=ai(ai(l.x,r.x+u,r.x+r.width-e.width-u),t.x,t.x+t.width-e.width),d.width=Math.max(0,r.width-u*2))),o==="top"||o==="bottom"){let p=ai(l.x,r.x+u,r.x+r.width-e.width-u);l.x=p===l.x?p:ai(p,t.x-e.width,t.x+t.width)}else{let p=ai(l.y,r.y+u,r.y+r.height-e.height-u);l.y=p===l.y?p:ai(p,t.y-e.height,t.y+t.height)}return{...l,side:o,align:s.align,available:d,inside:h}}var x2=3,_2=500,n1=["--available-height","--available-width"],_m=!1;function b2(){_m||(_m=!0,rg(()=>ig(n1)))}function bm(t){let e=new Map,n=(i,r)=>e.get(i)===r?!1:(e.set(i,r),!0);return{style(i,r){n(`style:${i}`,r)&&t.style.setProperty(i,r)},attribute(i,r){n(i,r)&&(r===null?t.removeAttribute(i):t.setAttribute(i,r))},reset:()=>e.clear()}}function M2(){let t=window.visualViewport;return{x:t?.offsetLeft??0,y:t?.offsetTop??0,width:t?.width??document.documentElement.clientWidth,height:t?.height??document.documentElement.clientHeight}}function S2(t,e,n={},i){let r=()=>typeof n=="function"?n():n,s=()=>typeof t=="function"?t():t,a=ce=>({side:ce.side??"bottom",align:ce.align??"start",sideOffset:Number(ce.sideOffset??4),alignOffset:Number(ce.alignOffset??0),collisionPadding:Number(ce.collisionPadding??8)});ig(n1),Object.assign(e.style,{position:"fixed",inset:"auto",margin:"0",left:"0",top:"0"});let o=bm(e),l=getComputedStyle(e),c,u="",d="",h=!1,p,g=!1,v=!1,f=[],m=()=>{},y=!1,x,b={left:"0",top:"0"},M,S=new Set;function P(ce={left:"0",top:"0"}){x&&u2(x.anchor),x=void 0;for(let ae of S)o.style(ae,"");S.clear(),u="",o.style("inset","auto"),o.style("margin","0"),o.style("left",ce.left),o.style("top",ce.top)}function R(){if(v)return!1;let ce=r(),ae=a(ce),se=Number(ce.arrowPadding??6),K=s();if(!K)return!1;let H="nodeType"in K?K:void 0,ee=H&&g2(H);if(H&&h&&(!H.isConnected||!ee))return x&&P(b),H.isConnected&&p===H&&(p=void 0,i?.()),!1;p=ee?H:void 0;let pe=H?p2(H):[];(pe.length!==f.length||pe.some((U,it)=>U!==f[it]))&&(m(),f=pe,m=f2(pe)),g=!H&&"getBoundingClientRect"in K;let Q=M2();if(x&&(H!==x.anchor||!Z0(Q))&&P(),y)x&&ym(x.anchor);else if(y=!0,H&&ee&&o2(H,ee,e,l,Q))x={anchor:H,name:ym(H)};else for(let U of w2)e.style.getPropertyValue(U)&&e.style.removeProperty(U);let w=!h,T=w&&Hs.has(e),G=e.style.transition;w&&!T&&(e.style.transition="none");let F=v2(ee??K),_={width:e.offsetWidth,height:e.offsetHeight},A=Su(ce),k=A?{width:A.offsetWidth,height:A.offsetHeight}:void 0,L=`${F.x},${F.y},${F.width},${F.height},${Q.x},${Q.y},${Q.width},${Q.height},${ae.side},${ae.align},${ae.sideOffset},${ae.alignOffset},${ae.collisionPadding}`,E=`${e.scrollWidth},${e.scrollHeight}`,N=`${L},${_.width},${_.height},${E},${k?.width??""},${k?.height??""},${se}`;if(N===u&&(!A||A===c?.el))return!1;u=N;let q={left:e.clientLeft,top:e.clientTop,width:e.clientWidth,height:e.clientHeight},I=l.direction==="rtl",X=Sm(l,_);if(x){let U=xh(ae.side,I),it=l2(x.name,U,t1(U,ae.align,I),ae,X);for(let[lt,oe]of Object.entries(it))S.add(lt),o.style(lt,oe)}let Z=E2(e.getBoundingClientRect(),X,l),{scale:le}=Z,fe={width:X.width*le.x,height:X.height*le.y},Me={...ae,inside:d===L,sideOffset:ae.sideOffset*(Ni(ae.side)?le.y:le.x),alignOffset:ae.alignOffset*(Ni(ae.side)?le.x:le.y),rtl:I},Ee={x:F.x,y:F.y,width:F.width,height:F.height},_e=qa(Ee,fe,Q,Me),Ce=Ni(_e.side),ve=Ce?"height":"width",ye=Ce?"--available-height":"--available-width",W=e.style.getPropertyValue(ye),ie=!1;if(X[ve]>=parseFloat(W)-1){let U=qa(Ee,{...fe,[ve]:fe[ve]+1},Q,Me);if(U.side!==_e.side){let it=Ce?le.y:le.x;e.style.setProperty(ye,`${U.available[ve]/it}px`);let lt=Sm(l,{width:e.offsetWidth,height:e.offsetHeight});e.style.setProperty(ye,W);let oe={...fe,[ve]:lt[ve]*it},we=qa(Ee,oe,Q,Me);we.side!==_e.side&&(fe=oe,_e=we,ie=!0)}}d=_e.inside?L:"";let J=M;M=Ee;let ge=U=>Math.abs(Z.x-U.x)<=1&&Math.abs(Z.y-U.y)<=1;if(x){let U=ge(_e),it=!U&&(ie||!!J&&ge(qa(J,fe,Q,Me)));if(!U&&!it)return P(),T||(e.style.transition=G),R();it&&(u=""),b={left:`${parseFloat(l.left)+parseFloat(l.marginLeft)}px`,top:`${parseFloat(l.top)+parseFloat(l.marginTop)}px`}}else{let U={x:Z.x-(parseFloat(l.left)||0)*le.x,y:Z.y-(parseFloat(l.top)||0)*le.y},it=e.ownerDocument.defaultView?.devicePixelRatio||1,lt=oe=>Math.round(oe*it)/it;o.style("left",`${lt((_e.x-U.x)/le.x)}px`),o.style("top",`${lt((_e.y-U.y)/le.y)}px`)}let Se=Ni(_e.side)?le.x:le.y;w&&(h=!0,T||(l.left,e.style.transition=G)),o.attribute("data-side",_e.side),o.attribute("data-align",_e.align),o.style("--available-height",`${_e.available.height/le.y}px`),o.style("--available-width",`${_e.available.width/le.x}px`),o.style("--anchor-width",`${F.width/le.x}px`),o.style("--anchor-height",`${F.height/le.y}px`);let[Pe,Re]=R2(_e.side,_e.align,I,F,fe,_e);o.style("--transform-origin",`${Math.round(Pe/le.x)}px ${Math.round(Re/le.y)}px`);let Fe={x:_e.x+q.left*le.x,y:_e.y+q.top*le.y,width:q.width*le.x,height:q.height*le.y},He=C2(F,Fe,_e.side,se*Se);if(o.style("--arrow-offset",`${Math.round(He/Se)}px`),A&&k){let U={...Fe,...fe},it={width:k.width*le.x,height:k.height*le.y},lt=A2(F,U,it,_e.side,se*Se),oe=Math.round(lt.offset/Se);c?.el!==A&&(c={el:A,write:bm(A)});let{write:we}=c;we.style("position","absolute"),we.style("left",Ni(_e.side)?`${oe}px`:""),we.style("top",Ni(_e.side)?"":`${oe}px`),we.attribute("data-side",_e.side),we.attribute("data-align",_e.align),we.attribute("data-arrow-clamped",lt.clamped?"":null)}return!0}let C=0,D=0;function $(){C=0,D=R()?0:D+1,(D<x2||g)&&(C=requestAnimationFrame($))}function V(){D=0,C||=requestAnimationFrame($)}let re=m2(V,e),z=setInterval(()=>C||R()&&V(),_2);R(),V();let Y=()=>{cancelAnimationFrame(C),clearInterval(z),re(),m(),f=[],v=!0},te=r(),he=Mm(te),B=Su(te);function ne(){let ce=r(),ae=Mm(ce),se=Su(ce);ae===he&&se===B||(he=ae,B=se,V())}return Object.assign(Y,{follow:ne,place(){h=!1,u="",o.reset(),c?.write.reset(),R()}})}var w2=["position-anchor","position-try-fallbacks","position-visibility"],Su=t=>typeof t.arrow=="function"?t.arrow():t.arrow,Mm=t=>[t.side,t.align,t.sideOffset,t.alignOffset,t.collisionPadding,t.arrowPadding].join();function Sm(t,e){let n=o=>parseFloat(t.getPropertyValue(o))||0,i=(o,l)=>t.boxSizing==="border-box"?0:n(`padding-${o}`)+n(`padding-${l}`)+n(`border-${o}-width`)+n(`border-${l}-width`),r=parseFloat(t.width)+i("left","right"),s=parseFloat(t.height)+i("top","bottom"),a={width:Math.abs(r-e.width)<1,height:Math.abs(s-e.height)<1};return{width:a.width?r:e.width,height:a.height?s:e.height,exact:a}}var T2=t=>{let e=parseFloat(t)||0;return t.endsWith("turn")?e*2*Math.PI:t.endsWith("grad")?e*Math.PI/200:t.endsWith("rad")?e:e*Math.PI/180},Ya=(t,e,n=!1)=>e>.01&&Math.abs(t-e)>=(n?.05:1)?t/e:1;function E2(t,e,n){let i=!!n.translate&&n.translate!=="none",r=!!n.rotate&&n.rotate!=="none",s=!!n.scale&&n.scale!=="none",a=!!n.transform&&n.transform!=="none";if(!i&&!r&&!s&&!a)return{x:t.x,y:t.y,scale:{x:Ya(t.width,e.width,e.exact?.width),y:Ya(t.height,e.height,e.exact?.height)}};let[o=0,l=0]=n.transformOrigin.split(" ").map(G=>parseFloat(G)||0),c=(G,F)=>G?G.endsWith("%")?parseFloat(G)/100*F:parseFloat(G)||0:0,u=i?n.translate.split(" "):[],d=c(u[0],e.width),h=c(u[1],e.height),p=r?n.rotate.split(" "):[],g={x:[1,0,0],y:[0,1,0],z:[0,0,1]}[p[0]],[v,f,m]=g??(p.length===4?p.slice(0,3).map(parseFloat):[0,0,1]),y=Math.hypot(v,f,m)||1,[x,b,M]=[v/y,f/y,m/y],S=p.length?T2(p[p.length-1]):0,[P,R]=[Math.cos(S),Math.sin(S)],C=[P+(1-P)*x*x,(1-P)*x*b-R*M,(1-P)*x*b+R*M,P+(1-P)*b*b],[D=1,$=D]=s?n.scale.split(" ").map(parseFloat):[],V=a?/^matrix(3d)?\((.*)\)$/.exec(n.transform):null,re=V?.[2].split(",").map(parseFloat)??[],[z,Y,te,he,B,ne,ce,ae,se]=V?V[1]?[re[0],re[1],re[4],re[5],re[12],re[13],re[3],re[7],re[15]]:[...re,0,0,1]:[1,0,0,1,0,0,0,0,1],K=(G,F)=>{let[_,A]=[G-o,F-l],k=ce*_+ae*A+se||1,L=D*(z*_+te*A+B)/k,E=$*(Y*_+he*A+ne)/k;return[o+d+C[0]*L+C[1]*E,l+h+C[2]*L+C[3]*E]},H=[K(0,0),K(e.width,0),K(0,e.height),K(e.width,e.height)],ee=H.map(([G])=>G),pe=H.map(([,G])=>G),Q=Math.min(...ee),w=Math.min(...pe),T={x:Ya(t.width,Math.max(...ee)-Q,e.exact?.width),y:Ya(t.height,Math.max(...pe)-w,e.exact?.height)};return{x:t.x-T.x*Q,y:t.y-T.y*w,scale:T}}function A2(t,e,n,i,r){let s=i==="top"||i==="bottom",a=s?n.width:n.height,o=(s?t.x+t.width/2-e.x:t.y+t.height/2-e.y)-a/2,l=(s?e.width:e.height)-a-r,c=Math.max(r,Math.min(o,l));return{offset:Math.round(c),clamped:Math.abs(c-o)>.5}}function C2(t,e,n,i){let r=n==="top"||n==="bottom",s=r?t.x+t.width/2-e.x:t.y+t.height/2-e.y,a=r?e.width:e.height;return Math.round(Math.min(Math.max(s,i),Math.max(i,a-i)))}function R2(t,e,n,i,r,s){if(t==="top"||t==="bottom"){let o=n?i.right-s.x:i.left-s.x,l=n?i.left-s.x:i.right-s.x,c=e==="center"?i.left+i.width/2-s.x:e==="start"?o:l;return s.inside?[c,t==="bottom"?0:r.height]:[c,(t==="bottom"?i.bottom:i.top)-s.y]}let a=e==="center"?i.top+i.height/2-s.y:e==="start"?i.top-s.y:i.bottom-s.y;return s.inside?[t==="right"?0:r.width,a]:[(t==="right"?i.right:i.left)-s.x,a]}var P2=new WeakMap;function L2(t){return P2.get(t)?.()}function I2(t,e){let n=t.ownerDocument.defaultView?.getComputedStyle(t).display;return!!n&&n!=="inline"&&(!n.startsWith("inline")||!!e.trim())}var D2=[["button","button"],["a[href]","link"],["input[type=checkbox][switch]","switch"],["input[type=checkbox]","checkbox"],["input[type=radio]","radio"],["input[type=range]","slider"],["dialog","dialog"],["h1, h2, h3, h4, h5, h6","heading"]],N2=new Set(["button","cell","checkbox","columnheader","gridcell","heading","link","menuitem","menuitemcheckbox","menuitemradio","option","radio","row","rowheader","switch","tab","treeitem"]);function U2(t){return t.getAttribute("role")?.trim().split(/\s+/)[0]||(D2.find(([n])=>t.matches(n))?.[1]??"")}function wm(t){if(t.hasAttribute("hidden")||t.getAttribute("aria-hidden")==="true")return!0;let e=t.ownerDocument.defaultView?.getComputedStyle(t);return e?.display==="none"||e?.visibility==="hidden"}function F2(t,e){return t.getRootNode().getElementById?.(e)??null}function i1(t){return(t.getAttribute("aria-labelledby")??"").split(/\s+/).map(e=>e&&F2(t,e)).filter(e=>!!e).map(e=>e.getAttribute("aria-label")??Ys(e,!0)).join(" ")}function r1(t){if(t.localName==="img")return t.getAttribute("alt")??"";if(t.localName==="fieldset"){let e=[...t.children].find(n=>n.localName==="legend");return e?Ys(e):""}return t.localName!=="svg"?"":[...t.children].find(e=>e.localName==="title")?.textContent??""}function k2(t,e,n){if(t.matches("input, select, textarea"))return"";let i=!e&&i1(t)||t.getAttribute("aria-label")?.trim()||r1(t);if(i)return` ${i} `;if(t.localName==="svg")return"";let r=Ys(t,e,n),s=t.getAttribute("title");return r||(s?` ${s} `:"")}function Ys(t,e=!1,n){let i="";for(let r of t.childNodes)if(r.nodeType===Node.TEXT_NODE)i+=r.nodeValue;else if(r.nodeType===Node.ELEMENT_NODE){if(n??=wm(t),!n&&wm(r))continue;let s=k2(r,e,n);i+=I2(r,s)?` ${s} `:s}return i}var O2=t=>t.replace(/\s+/g," ").trim(),B2=t=>n2(t).map(e=>Ys(e)).join(" "),z2=t=>t.getAttribute("aria-label")??"",V2=t=>N2.has(U2(t))?Ys(t):"",G2=t=>t.getAttribute("title")??"",H2=[i1,z2,B2,r1,V2,G2];function W2(t,e){for(let n of e){let i=O2(n(t));if(i)return i}return""}function j2(t){return W2(t,H2)}function X2(t,e="auto",n){if(e!=="none"){if(e==="content")return t;if(e==="auto"){let i=ko(t)[0],r=i&&L2(i);return n?.()??(r&&Tt(t,r)?r:i)??t}return typeof e=="function"?e()??t:typeof e=="string"?t.querySelector(e)??t:Nt&&e instanceof HTMLElement?e:t}}function s1(t,e,n){if(typeof e!="string")return e??n();let i=t.getRootNode();return(i===t.ownerDocument?null:i.querySelector(e))??t.ownerDocument.querySelector(e)}function a1(t,e,n){return{side:t.side??e.side??"bottom",align:t.align??e.align,sideOffset:t.sideOffset??e.sideOffset??4,alignOffset:t.alignOffset??e.alignOffset??0,collisionPadding:t.collisionPadding,arrow:n,arrowPadding:t.arrowPadding}}var q2={position:S2,prepare:()=>Uh(b2),anchor:s1,options:a1};function Y2(t){return e=>SS(e,MS(t.popup.opener()),()=>t.rules?.modalityKeys?t.rules.modalityKeys():[t.triggerElement()])}rn();var o1,Tm=()=>o1??=Promise.resolve().then(()=>(xb(),Bg)),l1=t=>Nt&&typeof matchMedia=="function"&&matchMedia(t).matches;function $2(){return l1("(max-width: 640px) and (pointer: coarse)")}function K2(t,e,n,i,r){let s=()=>{let l=n();return l==="sheet"||l==="auto"&&$2()?"sheet":i},a=()=>t.set({presentation:s()}),o=n();return o==="sheet"&&a(),Nt&&!o1&&(o==="sheet"||o==="auto"&&l1("(pointer: coarse)"))&&(window.requestIdleCallback??setTimeout)(()=>Tm().then(l=>l.prepareVariables())),{open:a,resolve:s,bind(l,c){let u=e();if(n()==="auto"&&u.opener()==="initial"&&t.get().open&&queueMicrotask(a),t.get().presentation!=="sheet")return u.bind(l,c);let d,h=!1,p=()=>l.hidden||(l.hidden=!0),g=new MutationObserver(p),v=m=>{g.disconnect(),h||(d=m())};Tm().then(({presentSheet:m})=>v(()=>m(l,u,{...r?.sheet,...c})),()=>v(()=>u.bind(l,c))),p(),g.observe(l,{attributeFilter:["hidden"]});let f=Xh(l);return()=>{h=!0,g.disconnect(),f(),d?.()}}}}function Z2(t,e){let n=t.preset.behavior==="dialog";return n&&t.store.set({presentation:"dialog"}),K2(t.store,()=>t.popup,()=>t.rules?.presentation?t.rules.presentation():t.options().presentation,n?"dialog":"popover",e)}var J2={behavior:"select",modal:"pointer",dismissal:s2,placement:q2,presentation:Z2,modality:Y2};jt();var Em=new WeakMap;function Am(t,e){let n=Em.get(t);return n||Em.set(t,n={}),n[e]=(n[e]??0)+1,n[e]===1&&t.setAttribute(e,""),()=>{n[e]--,n[e]===0&&t.removeAttribute(e)}}var Q2="@layer ui-sdk{:where([data-mirror][aria-hidden]){display:inline-block}:where([data-mirror][aria-hidden]:dir(rtl)){scale:-1 1}}";function eE(t){Lr(t,"ui-sdk-mirror",Q2)}function tE(t,e,n,i){let r,s,a,o=!0,l=()=>{let u=t.parentElement?.closest(e.item);if(!u)return!1;if(r||(r=Am(u,"data-has-icon"),i(u)),!e.list)return!0;let d=u.parentElement?.closest(e.list);return d&&(s=Am(d,"data-has-icons")),!!d},c=()=>{l()&&(a?.(),a=void 0)};return l()||queueMicrotask(()=>{o&&!l()&&(a=n(c))}),()=>{o=!1,a?.(),r?.(),s?.()}}function nE(t){return{props:{mirror:"boolean",id:"id",item:{kind:"string",from:"item.value"}},state:(e,{props:n})=>({mirror:!!n.mirror}),attrs:(e,{props:n})=>({"aria-hidden":"true","data-mirror":n.mirror?"":void 0}),bind(e,{api:n,props:i,id:r,store:s}){eE(e.ownerDocument);let a=u=>tt&&queueMicrotask(()=>{u.isConnected&&t.component}),o=t.subscribe?.(n),l=tE(e,t,u=>{let d=[s.subscribe(u),o?.(u)];return()=>d.forEach(h=>h?.())},a),c=t.register?.(e,{api:n,props:i});return()=>{l(),c?.()}}}}function iE(t){let e=new Map,n=!1,i=()=>{n||(n=!0,queueMicrotask(()=>{n=!1,t.set({icons:t.get().icons+1})}))};return{get:r=>e.get(r),register(r,s,a){return e.set(r,s),i(),()=>{e.get(r)===s&&a&&e.set(r,a(s))}}}}function rE(t){return{slots:{"item-icon":nE(t),"value-icon":lE()},extend(e){e.internal.hooks.icons=iE(e.internal.store)}}}var sE=t=>t.cloneNode(!0),aE={item:'[role="option"]',list:'[role="listbox"]'};function oE(t,{api:e,props:n}){return n.item===void 0?()=>{}:e.internal.icons.register(n.item,t,sE)}function wu(t){let e=t.internal.selection.keys();return e.length===1?t.internal.icons.get(e[0]):void 0}function Cm(t,e){e.replaceChildren(...Array.from(t?.childNodes??[],n=>n.cloneNode(!0))),e.toggleAttribute("data-mirror",!!t?.hasAttribute("data-mirror"))}function lE(){return{present:(t,{api:e})=>wu(e)!==void 0,attrs:()=>({"aria-hidden":"true"}),bind(t,{api:e,store:n}){let i,r,s=()=>{let o=wu(e);if(o===i)return;i=o,Cm(o,t),r?.disconnect();let l=o?.isConnected?o.ownerDocument.defaultView:null;o&&l?.MutationObserver&&(r??=new l.MutationObserver(()=>{wu(e)===i?Cm(i,t):s()}),r.observe(o,{childList:!0,subtree:!0,characterData:!0,attributes:!0}))};s();let a=n.subscribe(s);return()=>{a(),r?.disconnect()}}}}Xt();rn();var cE=/[\u1100-\u11ff\u3130-\u318f\uac00-\ud7af]/;function uE(t,e,n){let i=!!e&&Ws(e)&&!Yx()&&!cE.test(e.data??""),r=t.get().composingFrom!==null;return i&&!r?t.set({composingFrom:n()}):!i&&r&&t.set({composingFrom:null}),i}function hE(t,e,n,i,r){if(e.get().composingFrom===null)return;e.set({composingFrom:null});let s=Yg({reason:"input-change",event:r,composing:!1},nl("input-change",r));b0(t,n,i,s);let a=t.options()[x0(n,"Change")];typeof a=="function"&&a(i,s),Ns.change?.(t.id,n,i,s,i)}var dE='input, textarea, select, [contenteditable]:not([contenteditable="false"])';function Oo(t,{el:e}){let n=t.target.closest(dE);n&&!n.contains(e??null)||t.preventDefault()}var pE={pointerdown:Oo,mousedown:Oo};function fE(t,e,n,i,r){let{aligned:s}=r,a=!0;el(()=>a&&n.set({settled:!0}));let o=i.loadMore.bind(t),l=i.presentation.bind(t,{snapPoints:r.snapPoints,anchor:()=>s1(t,i.contentProps(e).anchor,()=>s?.()||r.anchor()),position:()=>{let c=i.contentProps(e),u=s?.()?{...c,side:"bottom",align:"start",sideOffset:0}:c;return a1(u,{align:"start"},i.arrowElement())},rendered:c=>XM(r.part,c),initialFocus:i.initialFocus,chosenFocus:i.chosenFocus});return()=>{a=!1,o(),l(),n.set({settled:!1})}}var c1=(t,e)=>(t==="aria-labelledby"||t==="for")&&Ar(e);function Bo(t){return{read:t,attach(e,n){let i=`live:${e.id}`,r=()=>Pm(n,VM(e),i);r();let s=Oh(e,r);return()=>{s(),Pm(n,{},i)}}}}function Rm(t){let e=new WeakMap;return{names:t,attach:(n,i)=>{let r=Vi(n),s=e.get(i);if(s){for(let[o,l]of s)r[o]===void 0&&i.getAttribute(o)===l&&i.removeAttribute(o);s.clear()}let a=o=>{for(let l=0;l<t.length;l++){let c=t[l],u=o[c];if(u===void 0){r[c]!==void 0&&i.getAttribute(c)===r[c]&&i.removeAttribute(c);continue}let d=i.getAttribute(c);if(c==="aria-labelledby"&&Ar(u)){let h=i.getAttribute("aria-label");if(h?.trim()&&h!==o["aria-label"]){d!==null&&d===r[c]&&i.removeAttribute(c);continue}}d!==u&&(wr.has(c)&&d!==null&&d!==r[c]||(i.setAttribute(c,u),s||e.set(i,s=new Map),s.set(c,u)))}r=o};return a(r),Oh(n,()=>a(Vi(n)))}}}var di=new WeakMap,Fi=new WeakMap,mo;function Pm(t,e,n="render"){$h(t,e,n,!1)}function mE(t,e,n=[]){let i=di.get(t)?.[e],r={};for(let s of n)r[s]=i?.get(s);$h(t,r,e,!0)}function Yh(t,e){if(t!==mo){for(let n of Object.values(di.get(t)??{}))n.delete(e);for(let n of Object.values(Fi.get(t)??{}))n.delete(e)}}function gE(t,e){let n=t.getAttribute(e);if(n===null)return!1;for(let i of Object.values(di.get(t)??{}))if(i.get(e)===n)return!1;return!0}function $h(t,e,n,i,r){let s=mo;mo=t;try{r&&!di.get(t)?.[n]&&r(t,e,n,di.get(t)),vE(t,e,n,i)}finally{mo=s}}function vE(t,e,n,i){let r=di.get(t);if(!r&&!i){yE(t,e,n);return}xE(t,e,n,i,r)}function yE(t,e,n){let i=new Map;if(e.style!==void 0)for(let[s,a]of d1(e.style))i.set(`style:${s}`,a),t.style.getPropertyValue(s)!==a&&t.style.setProperty(s,a);let r=Ar(e["aria-labelledby"])&&!!t.getAttribute("aria-label")?.trim();for(let[s,a]of Object.entries(e)){if(a===void 0||s==="style")continue;let o=t.getAttribute(s);if(!(s==="id"&&u1(o,{},n))){if(s==="aria-labelledby"&&r){Ar(o)&&(zs(t,n,s,o),t.removeAttribute(s));continue}o!==null&&o!==a&&wr.has(s)&&!c1(s,o)||(i.set(s,a),o!==null&&zs(t,n,s,o),o!==a&&(s==="value"&&h1(t)&&t.value!==a&&(t.value=a),t.setAttribute(s,a)))}}di.set(t,{[n]:i})}function xE(t,e,n,i,r){let s=r?.[n],a=!1,o=!1;for(let v in e)e[v]!==void 0&&(a=!0,wr.has(v)&&(o=!0));if(!s&&!a){i&&delete Fi.get(t)?.[n];return}r||di.set(t,r={});let l=new Map,c=e.style===void 0?void 0:d1(e.style);if(c)for(let v=0;v<c.length;v++)l.set(`style:${c[v][0]}`,c[v][1]);for(let v in e){let f=e[v];f!==void 0&&v!=="style"&&l.set(v,f)}let u=l.has("id")||s?.has("id")?t.getAttribute("id"):null,d=u1(u,r,n);if(d&&l.delete("id"),!o&&s){for(let v of s.keys())if(wr.has(v)){o=!0;break}}let h,p;if(o){h=new Set,p=new Map;let v=f=>{if(!wr.has(f)||p.has(f))return;let m=t.getAttribute(f);if(p.set(f,m),!(m===null||m===l.get(f)||c1(f,m))){for(let y in r)if(r[y].get(f)===m)return;h.add(f)}};for(let f of l.keys())v(f);if(s)for(let f of s.keys())v(f);for(let f of h)l.delete(f)}let g=l.get("aria-labelledby");if(g!==void 0&&Ar(g)&&gE(t,"aria-label")&&t.getAttribute("aria-label")?.trim()&&l.delete("aria-labelledby"),s)for(let v of s.keys()){if(l.has(v)||h?.has(v)||v==="id"&&d)continue;if(v.startsWith("style:")){t.style.removeProperty(v.slice(6));continue}if(!i){t.removeAttribute(v),zs(t,n,v,null);continue}let f=t.getAttribute(v);if(f!==s.get(v))continue;let m=Fi.get(t)?.[n]?.get(v);m===void 0?t.removeAttribute(v):f!==m&&t.setAttribute(v,m)}if(c)for(let v=0;v<c.length;v++){let[f,m]=c[v];t.style.getPropertyValue(f)!==m&&t.style.setProperty(f,m)}for(let v in e){let f=e[v];if(f===void 0||!l.has(v))continue;let m=v==="id"?u:p?.has(v)?p.get(v):t.getAttribute(v);m!==(s?.get(v)??null)&&zs(t,n,v,m),m!==f&&(v==="value"&&h1(t)&&t.value!==f&&(t.value=f),t.setAttribute(v,f))}if(l.size?r[n]=l:delete r[n],i){let v=Fi.get(t)?.[n];for(let[f,m]of v??[])!s?.has(f)&&!t.hasAttribute(f)&&t.setAttribute(f,m);for(let f of v?[...v.keys()]:[])l.has(f)||v.delete(f)}}function zs(t,e,n,i){let r=i==null||n==="id"?void 0:Zu.includes(n)?_E(i):i;if(r===void 0)return void Fi.get(t)?.[e]?.delete(n);let s=Fi.get(t);s||Fi.set(t,s={}),(s[e]??=new Map).set(n,r)}var _E=t=>t.split(/\s+/).filter(e=>e&&!e.startsWith("ui-sdk-")).join(" ")||void 0;function u1(t,e,n){if(t===null||t===e[n]?.get("id"))return!1;if(!t.startsWith("ui-sdk-"))return!0;for(let i in e)if(e[i].get("id")===t)return!0;return!1}var h1=t=>t.localName==="textarea"||t.localName==="input"&&t.type!=="file";function d1(t){let e=[];for(let n of t.split(";")){let i=n.indexOf(":");i>0&&e.push([n.slice(0,i).trim(),n.slice(i+1).trim()])}return e}var bE=t=>t===ks?void 0:t.slice(ks.length+1);function p1({listbox:t,selection:e,limit:n},i){let r=t.selectable(bE(i)),s=0;for(let l of r)e.isSelected(l)&&s++;let a=n?.(),o=a===void 0||e.keys().length+r.length-s<=a;return{keys:r,selected:s,fits:o}}function Lm(t,e,n){let{keys:i,selected:r,fits:s}=p1(t.internal,e),a=i.length>0&&r===i.length;return{checked:a,indeterminate:r>0&&!a,highlighted:n===e,disabled:!i.length||!a&&!s}}function ME(t,e){let{listbox:n,selection:i}=t.internal,{keys:r,selected:s,fits:a}=p1(t.internal,e);if(!r.length)return;if(s===r.length){let l=new Set(r);return i.values().filter(c=>!l.has(i.keysOf([c])[0]))}if(!a)return;let o=r.filter(l=>!i.isSelected(l));for(let l of o){let c=n.find(l);c&&n.remember(l,c.label,c.value)}return[...i.values(),...o.map(l=>n.valueOf(l))]}function SE({focus:t}){return{slots:{"select-all":wE({focus:t})},extend(e){e.internal.hooks.choose=(n,i)=>{let r=ME(e,n);r&&e.internal.changeValue(r,{reason:"item-press",event:i})}}}}function wE({focus:t}){return{present:e=>e.multiple,state:(e,{api:n,key:i})=>Lm(n,i,e.highlighted),role:"option",focus:t,attrs:(e,{id:n,api:i,key:r})=>{let{checked:s,indeterminate:a,disabled:o}=Lm(i,r,e.highlighted);return{id:k0(n,r),tabindex:t==="roving"||e.focusInList?"-1":void 0,"aria-selected":String(s),"aria-checked":s?"true":a?"mixed":"false","aria-disabled":o?"true":void 0,"data-disabled":o?"":void 0,...cw(a?"indeterminate":s)}},live:Bo((e,{key:n})=>({"data-highlighted":e.highlighted===n?"":void 0})),on:{...pE,pointermove:(e,{api:n,key:i})=>n.internal.hover(i,e)},press:({api:e,key:n},i)=>e.internal.choose(n,i),bind:(e,{api:n,key:i})=>n.internal.listbox.register(i,e,()=>({value:i,label:N0(e),pinned:!0}))}}Xt();Xt();var TE=200,EE=4;function AE({store:t,listbox:e,selection:n,show:i,hide:r,choose:s,setValue:a,prepare:o,searchElement:l,popupKeyDown:c}){let u=!1;function d(b){let M=t.get();if(M.multiple||M.readOnly||Pt(M))return!1;let S=e.search(b.key,n.keys()[0]??null);if(!S)return b.key!==" ";let P=e.find(S.key)??S;return e.remember(P.key,P.label,P.value),a(P.value,{reason:"list-navigation",event:b}),!0}function h(b,M){let{open:S,virtualFocus:P,searchable:R,focusInList:C}=t.get();if(S){P&&!R&&!C&&g(b,M);return}if(b.key===" "&&e.typing()&&(b.preventDefault(),d(b)))return;let D=CE(b.key);if(D){b.preventDefault(),i({event:b,by:"keyboard",focus:D});return}if(M?.tagName!=="BUTTON"&&(b.key==="Enter"||b.key===" ")){b.preventDefault(),i({event:b,by:"keyboard"});return}qf(b)&&b.key!==" "&&(o(),d(b)&&b.preventDefault())}function p(b){b.target!==l()&&g(b)}function g(b,M){let{highlighted:S}=t.get();if(b.altKey&&b.key==="ArrowDown")return;if(b.altKey&&b.key==="ArrowUp")return f(b);let P=f1(b,{field:!1});if(P!==void 0)return v(b,P);switch(b.key){case"Tab":return M?r({reason:"focus-out",event:b,focus:!1}):c(b);case"Escape":return c(b);case"Enter":case" ":return m(b,S)}qf(b)&&y(b,S)}function v(b,M){b.preventDefault(),e.move(M,b)}function f(b){let{highlighted:M,multiple:S}=t.get();b.preventDefault(),M!==null&&!S?s(M,b):r({reason:"item-press",event:b})}function m(b,M){if(b.key===" "&&e.typing()){if(y(b,M))return;e.resetTyping()}b.preventDefault(),M!==null&&W0(e,M,s,b)}function y(b,M){let S=e.search(b.key,M);return S?(b.preventDefault(),e.highlight(S.key,{event:b}),!0):!1}function x(b,M){u=!0;let S=!t.get().open;S?i({event:M,by:"pointer"}):r({reason:"trigger-press",event:M});let P={x:M.clientX,y:M.clientY},R=We(b.ownerDocument,"pointerup",C=>{R();let D=C.composedPath()[0];if(Tt(b,D)||(u=!1),!S)return;let $=C.timeStamp-M.timeStamp>=TE,V=Math.hypot(C.clientX-P.x,C.clientY-P.y)>EE;if(!$&&!V||Tt(b,D))return;let re=Vh(D,'[role="option"]'),z=re&&e.entries().find(Y=>e.element(Y.key)===re);z&&s(z.key,C)})}return{onTriggerKeyDown:h,onContentKeyDown:p,pointerPress:x,consumePressClick(){let b=u;return u=!1,b}}}function f1(t,{field:e}){return t.key==="PageUp"||!e&&t.key==="Home"?"first":t.key==="PageDown"||!e&&t.key==="End"?"last":aT(t,{apple:LS()})}function CE(t){if(t==="ArrowDown"||t==="ArrowUp")return"selected";if(t==="Home")return"first";if(t==="End")return"last"}var go=t=>(t.searchable||t.virtualFocus)&&!t.focusInList;function RE(t){return{...iT(t),labeled:null,autoComplete:t.autoComplete,placeholder:t.placeholder,searchable:!1,virtualFocus:!!t.virtualFocus}}function PE(t){return{...rT(t),virtualFocus:!!t.virtualFocus,autoComplete:t.autoComplete,placeholder:t.placeholder}}function LE(t){let{id:e,store:n,options:i,element:r}=t;K0(t,["highlighted","prepared"],se=>se?void 0:{highlighted:null,prepared:!0});let s="selected",a,o=()=>r("trigger"),l=se=>o()?.focus(se),c=()=>R.element()??r("content"),u=()=>r("input"),d=()=>go(n.get()),h=()=>{let{searchable:se,mounted:K,query:H,composingFrom:ee}=n.get();return se&&K?ee??H:""},p=NaN,g=NaN,v=sT(t,{focus:()=>d()?"virtual":"real",showEmpty:()=>n.get().searchable&&n.get().mounted&&!(n.get().composingFrom??n.get().query).trim(),filter:()=>n.get().searchable?i().filter??"contains":void 0,query:h,contentElement:c}),{change:f,listbox:m,selection:y,setValue:x,needsList:b}=v;pw(n,m,{entry:(se,K)=>y.isSelected(se,K)?"s":"",selectedKeys:()=>i().isItemEqualToValue?void 0:y.keys(),inputs:()=>[n.get().value]});let M={},S=r2(t,{preset:J2,rules:()=>({dismiss(se,{event:K,focus:H}){if(se==="focus-out")return o()?.focus({preventScroll:!0}),$({reason:se,event:K,focus:!1});$({reason:se,event:K,focus:H})},onOpenChange(se){if(se){a=void 0;return}m.resetTyping(),n.set({highlighted:null})},onOpenChangeComplete(se,K){K&&(n.set({focusInList:!1}),n.get().query&&Y("",K.reason))},onShow(){n.get().presentation==="sheet"&&queueMicrotask(V)},open(se,K){let{event:H,by:ee}=se;if(Pt(n.get()))return;s=se.focus??"selected";let pe=Qw(H);n.set({focusInList:pe}),K(pe?"keyboard":ee??WT(H))}})}),{control:P,popup:R}=S.internal,C=S.internal.presentation,{show:D,hide:$}=P;function V(){let se=m.entries().find(H=>y.isSelected(H.key,H.value)),K=se&&m.element(se.key);K&&U0(K,c())}let re=()=>(S.internal.contentProps().initialFocus??"auto")!=="auto";function z(){let se=m.entries().filter(T=>!T.pinned&&!m.disabled(T)),K=se.find(T=>y.isSelected(T.key,T.value)),H=s==="last"?se.at(-1):s==="first"?se[0]:K??se[0];s="selected";let ee=S.internal.contentProps().initialFocus??"auto",pe=c(),Q=ee==="auto"||!pe?null:X2(pe,ee),w=(Q&&se.find(T=>m.element(T.key)?.contains(Q)))??H;return w&&m.highlight(w.key,{focus:!1}),Q!==null?Q:d()?u()??(n.get().virtualFocus?o():void 0)??c():H?m.element(H.key)??c():c()}function Y(se,K,H,ee=!1){return f("query",se,{reason:K,event:H,composing:ee})?(te(H),!0):!1}function te(se){if(!n.get().open)return;let K=m.firstEnabled()??null;M.settling?.(!0);try{n.get().highlighted!==K&&m.highlight(K,{focus:!1,event:se})}finally{M.settling?.(!1)}M.onHighlightFirst?.(K)}function he(se,K){let H=n.get();if(F0(se)){!Pt(H)&&!H.readOnly&&M.choose?.(se,K);return}let ee=m.find(se);if(!(!ee||m.disabled(ee)||Pt(H)||H.readOnly)){if(m.remember(se,ee.label,ee.value),H.multiple){x(y.toggled(se,ee.value),{reason:"item-press",event:K});return}x(ee.value,{reason:"item-press",event:K}),$({reason:"item-press",event:K})}}function B(){n.get().prepared||n.set({prepared:!0})}let ne=AE({store:n,listbox:m,selection:y,show:D,hide:$,choose:he,setValue:x,prepare:B,searchElement:u,popupKeyDown:se=>R.keydown(se)});function ce(se){let K=o();if(!K||R.opener()==="touch")return null;let H=m.entries().find(F=>y.isSelected(F.key,F.value)),ee=H&&m.element(H.key);if(!ee)return null;let pe=K.getBoundingClientRect(),Q=se.getBoundingClientRect(),w=ee.getBoundingClientRect();a??=w.top-Q.top+w.height/2;let T=pe.top+pe.height/2-a,G=se.ownerDocument.documentElement;return T<8||T+Q.height>G.clientHeight-8?null:{getBoundingClientRect:()=>({x:pe.x,y:T,width:pe.width,height:0})}}let ae=n.get().value;return n.subscribe(()=>{let{value:se,prepared:K}=n.get();se!==ae&&(ae=se,!K&&b()&&n.set({prepared:!0}))}),{id:e,...S,getValue:()=>n.get().value,setValue:(se,{reason:K,event:H}={})=>x(se,{reason:K,event:H}),clear:({reason:se,event:K}={})=>x(y.empty(),{reason:se,event:K}),getQuery:()=>n.get().query,setQuery:(se,{reason:K="imperative",event:H}={})=>Y(se,K,H),focus:()=>l(),internal:{...v.internal,context:t,focusTrigger:l,hooks:M,get icons(){return M.icons},popup:R,presentation:C,show:D,hide:$,choose:he,prepare:B,initialFocus:z,chosenFocus:re,searchElement:u,filterQuery:h,matchQuery:h,setQuery:Y,highlightFirst:te,hover(se,K){let{open:H,highlighted:ee}=n.get();if(K.pointerType==="touch")return;let pe=p!==K.clientX||g!==K.clientY;if(p=K.clientX,g=K.clientY,!H||m.isItemDisabled(se)||!pe&&ee!==null)return;let Q=m.element(se),w=d()||Q?.ownerDocument.activeElement===Q;(ee!==se||!w)&&m.highlight(se,{event:K})},alignedAnchor:ce,triggerElement:o,controlElement:o,onContentKeyDown:ne.onContentKeyDown,onTriggerKeyDown:ne.onTriggerKeyDown,pointerPress:ne.pointerPress,consumePressClick:ne.consumePressClick,learnLabels:y.learn,scrollElement:()=>r("list")??c(),itemProps:se=>t.props("item",se),contentProps:se=>S.internal.contentProps(se),reset(){Rb(i().value,i().defaultValue)||x(n.get().initial,{reason:"reset"})},autofill(se){let K=se.toLowerCase(),H=m.entries().find(ee=>ee.key.toLowerCase()===K||ee.label.toLowerCase()===K);H&&!n.get().multiple&&x(H.value,{reason:"item-press"})}}}}var IE=LE,DE=.5;function NE(t,e,n){let i=t.ownerDocument.defaultView,r=0,s=0,a=()=>{i.cancelAnimationFrame(r),r=0},o=()=>{let h=(e<0?n.scrollTop:n.scrollHeight-n.clientHeight-n.scrollTop)<1;t.hidden!==h&&(t.hidden=h),h&&a()},l=h=>{n.scrollTop+=e*DE*(s?h-s:16),s=h,r=i.requestAnimationFrame(l)},c=h=>{h.pointerType!=="touch"&&!r&&(s=0,r=i.requestAnimationFrame(l))};o();let u=typeof ResizeObserver>"u"?void 0:new ResizeObserver(o);u?.observe(n);let d=new MutationObserver(o);return d.observe(n,{childList:!0,subtree:!0,attributeFilter:["hidden"]}),n.addEventListener("scroll",o,{passive:!0}),t.addEventListener("pointerenter",c),t.addEventListener("pointerleave",a),()=>{a(),u?.disconnect(),d.disconnect(),n.removeEventListener("scroll",o),t.removeEventListener("pointerenter",c),t.removeEventListener("pointerleave",a)}}function Im(t){return{attrs:()=>({"aria-hidden":"true"}),bind(e,{api:n}){let i,r=!0;return queueMicrotask(()=>{let s=n.internal.scrollElement();r&&s&&(i=NE(e,t,s))}),()=>{r=!1,i?.()}}}}var Kh=t=>uo(t.value).length>0;function Dm(t,e){return{open:t.open,disabled:Pt(t)||!!e.disabled,readOnly:t.readOnly,required:t.required,placeholder:!Kh(t)}}function Nm(t,e,n,i){return{highlighted:t.highlighted===e,selected:i.internal.selection.isSelected(e,n.value),disabled:!!n.disabled}}function m1(t,{api:e}){return{open:t.open,presentation:t.presentation,multiple:t.multiple,items:e.internal.listbox.visibleData()?.list??Iw,status:t.status}}function g1(t,e,n){if(t.labeled)return{"aria-labelledby":`${e}-label`};let i=t.open&&t.labeled===!1?n.internal.triggerElement():void 0,r=i&&j2(i)||void 0;return{"aria-labelledby":r?void 0:`${e}-trigger`,"aria-label":r}}var UE={open:[],mounted:[],value:[],initial:[],trigger:[],prepared:[],listed:[],labeled:[],multiple:[],disabled:[],readOnly:[],required:[],name:[],form:[],autoComplete:[],formDisabled:[],placeholder:[],items:[],labels:[],icons:[],pageLocale:[],query:[],composingFrom:[],searchable:[],focusInList:[],virtualFocus:[],status:[],mounts:[],settled:[],presentation:[],groupLabels:[],payload:[],titled:[],named:[],described:[],modal:[]},FE=t=>t.searchable&&!t.focusInList,kE=t=>({root:t(Gw({focusOnSelfClick:!0})),label:t({attrs:(e,{id:n})=>({id:`${n}-label`,...nh(e)}),press:({api:e})=>e.focus(),bind:(e,{store:n})=>O0(n,"labeled")}),trigger:t({role:"combobox",focus:"native",keys:e=>e.virtualFocus?[...mu,"Home","End","Enter"," ","Tab","typeahead"]:["ArrowDown","ArrowUp","Home","End","Enter"," ","typeahead"],props:{disabled:"boolean",named:{kind:"boolean",from:"field"}},state:(e,{props:n})=>Dm(e,n),attrs:(e,{id:n,props:i})=>{let{disabled:r,placeholder:s}=Dm(e,i);return{id:`${n}-trigger`,type:"button","aria-haspopup":"listbox","aria-expanded":String(e.open),"aria-controls":e.mounted?`${n}-${e.listed?"list":"content"}`:void 0,"aria-labelledby":e.labeled||e.labeled===null&&!i.named?`${n}-label`:void 0,"aria-readonly":e.readOnly?"true":void 0,"aria-required":e.required?"true":void 0,disabled:r?"":void 0,"data-placeholder":s?"":void 0,...rl(e.open),...nh(e),"data-disabled":r?"":void 0}},direct:Rm(["aria-labelledby"]),live:Bo((e,{api:n})=>({"aria-activedescendant":e.virtualFocus&&!e.searchable?n.internal.activeDescendant(e):void 0})),on:{keydown:(e,{api:n,el:i})=>n.internal.onTriggerKeyDown(e,i),pointerdown(e,{api:n,el:i,props:r,store:s}){e.button!==0||e.pointerType==="touch"||r.disabled||Pt(s.get())||n.internal.pointerPress(i,e)},pointerenter:(e,{api:n})=>n.internal.prepare(),focusin:(e,{api:n})=>n.internal.prepare()},press({api:e,props:n,store:i},r){n.disabled||e.internal.consumePressClick()||(i.get().open?e.internal.hide({reason:"trigger-press",event:r}):e.internal.show({event:r,reason:"trigger-press"}))},bind(e,{api:n,id:i,store:r}){gw(r,"labeled"),US(e,s=>r.set({pageLocale:s})),queueMicrotask(()=>n.internal.needsList()&&n.internal.prepare()),tt&&H0(e,"The trigger has no accessible name. Add a SelectLabel, a Field label or an aria-label.",{component:"select",id:i},()=>!!r.get().labeled)}}),value:t({props:{placeholder:"string",maxLabels:"number",getMoreLabel:"value",text:"boolean"},state:(e,{api:n,props:i})=>{let r=n.internal.selection.labels();return{value:e.value,label:tm(r,i,Hf(e)),labels:r,placeholder:r.length===0}},attrs:(e,{id:n})=>({id:`${n}-value`,"data-placeholder":Kh(e)?void 0:""}),bind(e,{api:n,store:i,props:r}){if(!r.text)return;let s=()=>{let a=n.internal.selection.labels(),o=a.length?tm(a,r,Hf(i.get())):r.placeholder??i.get().placeholder??"";e.textContent!==o&&(e.textContent=o)};return s(),i.subscribe(s)}}),content:t({props:{side:"string",align:"string",sideOffset:"number",alignOffset:"number",collisionPadding:"number",arrowPadding:"number",container:"value",anchor:"string",alignItemWithTrigger:"boolean",initialFocus:"string",finalFocus:"string",keepMounted:"boolean"},connect:Xh,state:m1,present:(e,{props:n})=>e.mounted||!!n.keepMounted||e.prepared,role:e=>e.listed?void 0:"listbox",roles:["listbox"],keys:e=>FE(e)?[...mu,"Enter","Tab"]:[...mu,"Home","End","Enter"," ","Tab","typeahead"],attrs:(e,{id:n,api:i})=>({...ZT(e,n),"aria-multiselectable":!e.listed&&e.multiple?"true":void 0,...e.listed?void 0:g1(e,n,i),"aria-busy":!e.listed&&e.status==="loading"?"true":void 0,"data-presentation":e.presentation}),on:{keydown(e,{api:n,el:i}){OT(i,e)&&n.internal.onContentKeyDown(e)}},bind(e,n){let{internal:i}=n.api;return fE(e,n.key,n.store,i,{part:n,anchor:i.triggerElement,aligned:()=>!!i.contentProps(n.key).alignItemWithTrigger&&i.alignedAnchor(e)})}}),viewport:t({present:e=>e.presentation==="sheet"}),item:t({role:"option",focus:e=>go(e)?"active-descendant":"roving",props:{label:"string",disabled:"boolean",index:"number",value:"key",group:{kind:"string",from:"group.id"}},selects:AM({highlighted:({key:e})=>[e],listing:({key:e})=>[e],...UE}),state:(e,{key:n,props:i,api:r})=>Nm(e,n,i,r),attrs:(e,{id:n,key:i,props:r,api:s})=>{let{selected:a,disabled:o}=Nm(e,i,r,s);return{id:`${n}-option-${sl(i)}`,tabindex:"-1","aria-selected":String(a),"aria-disabled":o?"true":void 0,...Nw(r.index,s.internal.listbox),hidden:s.internal.listbox.matches(i,r)?void 0:"","data-selected":a?"":void 0,"data-disabled":o?"":void 0}},direct:Rm(["hidden"]),live:Bo((e,{key:n})=>({"data-highlighted":e.highlighted===n?"":void 0})),on:{pointermove:(e,{api:n,key:i})=>n.internal.hover(i,e),pointerdown:(e,n)=>go(n.store.get())&&Oo(e,n),mousedown:(e,n)=>go(n.store.get())&&Oo(e,n)},press:({api:e,key:n},i)=>e.internal.choose(n,i),bind(e,n){return Fw(e,n)}}),group:t(kw()),"group-label":t(qw()),separator:t(Bw()),"scroll-up-arrow":t(Im(-1)),"scroll-down-arrow":t(Im(1)),"form-input":t(Ww("form-input")),"value-input":t(jw())}),pi=t=>t,Um={slots:{list:pi({role:"listbox",keys:{none:"The content around it handles them."},state:m1,attrs:(t,{id:e,api:n})=>({id:`${e}-list`,"aria-multiselectable":t.multiple?"true":void 0,...g1(t,e,n),"aria-busy":t.status==="loading"?"true":void 0}),bind:(t,{store:e})=>O0(e,"listed")}),input:pi({role:"combobox",focus:"native",keys:{none:"The content around it handles them as they bubble from the field."},state:t=>({open:t.open,disabled:Pt(t)}),attrs:(t,{id:e})=>({id:`${e}-input`,type:"text",value:t.query,autocomplete:"off",autocapitalize:"none",spellcheck:"false","aria-autocomplete":"list","aria-expanded":String(t.open),"aria-controls":`${e}-list`,disabled:Pt(t)?"":void 0}),live:Bo((t,{api:e})=>({"aria-activedescendant":e.internal.activeDescendant(t)})),on:{keydown(t,{api:e,store:n}){if(Ws(t))return;let{highlighted:i,multiple:r}=n.get();if(t.altKey&&t.key==="ArrowUp"){t.preventDefault(),i!==null&&!r?e.internal.choose(i,t):e.internal.hide({reason:"item-press",event:t});return}let s=f1(t,{field:!0});if(s!==void 0){t.preventDefault(),e.internal.listbox.move(s,t);return}switch(t.key){case"Tab":case"Escape":return e.internal.popup.keydown(t);case"Enter":t.preventDefault(),i!==null&&W0(e.internal.listbox,i,e.internal.choose,t)}},input:(t,{api:e,store:n})=>e.internal.setQuery(t.target.value,"input-change",t,uE(n,t,e.internal.filterQuery)),compositionend:(t,{api:e,store:n})=>{let i=t.target.value;i===n.get().query?(hE(e.internal.context,n,"query",i,t),e.internal.highlightFirst(t)):e.internal.setQuery(i,"input-change",t)}},bind(t,{api:e,id:n,store:i}){i.set({searchable:!0});let r=t,s=!1,a=()=>{!s&&r.value!==i.get().query&&(r.value=i.get().query)},o=()=>{s=!0,setTimeout(()=>{s=!1})};r.addEventListener("input",o,{capture:!0}),a(),tt&&H0(t,"The search field has no accessible name. Add an aria-label.",{component:"select",id:n});let l=i.subscribe(a);return()=>{l(),r.removeEventListener("input",o,{capture:!0}),queueMicrotask(()=>!e.internal.searchElement()&&i.set({searchable:!1}))}}})},extend(t){let{store:e,listbox:n,hooks:i,context:r,options:s,filterQuery:a,highlightFirst:o}=t.internal,l,c=!1,u=e.get().highlighted,d={items:e.get().items,mounts:e.get().mounts};i.settling=h=>{c=h},i.onHighlightFirst=h=>{l=h},e.subscribe(()=>{let h=e.get();(!h.open||h.highlighted!==u&&h.highlighted&&!c)&&(l=void 0),u=h.highlighted,!(h.items===d.items&&h.mounts===d.mounts)&&(d={items:h.items,mounts:h.mounts},queueMicrotask(()=>{let{open:p,searchable:g,highlighted:v}=e.get();if(!p||!g)return;let f=v!==null&&n.entries().some(m=>m.key===v);(v===null?l!==void 0:!f||v===l)&&o()}))}),tT({store:e,query:a,count:()=>n.count(),loading:()=>e.get().status==="loading",shown:()=>e.get().open&&e.get().searchable,silent:()=>Rs(r,"status").length>0,empty:()=>Rs(r,"empty").length>0,announcement:()=>s().announcement,onDestroy:r.onDestroy})}},OE={slots:{"item-text":pi(Jw())}},BE={slots:{"item-indicator":pi(Xw())}},zE={slots:{empty:pi(zw())}},VE={slots:{status:pi(Vw())}},GE={slots:{clear:pi({props:{keepMounted:"boolean"},present:(t,{props:e})=>!!e.keepMounted||Kh(t)&&!gu(t),state:t=>({disabled:gu(t)}),attrs:t=>({type:"button",disabled:Pt(t)?"":void 0,"data-disabled":gu(t)?"":void 0}),press({api:t}){t.internal.focusTrigger({preventScroll:!0}),t.clear({reason:"clear-press"})}})}},HE={slots:{arrow:pi(Yw())}},WE=SE({focus:"roving"}),Fm=rE({component:"select",...aE,register:oE}),sh=new WeakMap,v1=new WeakMap;function vo(t,e,...n){e==="customValidity"&&v1.set(t,n[0]);let i=sh.get(t)?.[e];return i?.(...n),!!i}function jE(t,e,n){let i="",r=()=>{let c=n.value();if(c instanceof FormData)e.setFormValue(c,n.state());else if(Array.isArray(c)){let p=new FormData,g=n.name?.();if(g)for(let v of c)p.append(g,v);e.setFormValue(p,n.state())}else e.setFormValue(c,n.state());let u=n.valueMissing(),d=v1.get(t),h=n.invalid?.();d?e.setValidity({customError:!0},d,n.anchor?.()??t):h?e.setValidity(h.flags,h.message,h.anchor??n.anchor?.()??t):u?e.setValidity({valueMissing:!0},n.message(),n.anchor?.()??t):e.setValidity({}),(h?.message??"")!==i&&(i=h?.message??"",Hg(t))};r();let s=n.subscribe(r),a=n.focus?Pb(t,n.focus):()=>{};kb(t)&&n.disabled(!0),sh.set(t,{reset:()=>{n.reset(),r()},disabled:c=>n.disabled(c),restore:c=>{typeof c=="string"&&n.restore(c)},customValidity:r});let o=Xg(t,()=>Dh(t)),l=()=>{n.focus&&Ib(t,e.form)};return t.addEventListener("invalid",l),()=>{t.removeEventListener("invalid",l),s(),o(),sh.delete(t),a()}}var XE=[["data-open","data-closed"],["data-checked","data-unchecked","data-indeterminate"]];function qE(t,e,n,i){let r;for(let s of XE){let a=s.filter(o=>o in e);if(!(a.length<2||a.every(o=>e[o]===void 0)))for(let o of a)e[o]!==void 0||!t.hasAttribute(o)||(r??=Object.values(i??{}),r.some(l=>l.has(o))||(zs(t,n,o,t.getAttribute(o)),t.removeAttribute(o)))}}function YE(t,e,n="render"){$h(t,e,n,!1,qE)}jt();function y1(){let t=[],e=!0;return{waitUntil:n=>{if(!e)throw new DOMException("waitUntil() can only be called while the event dispatches.","InvalidStateError");t.push(n)},done:()=>(e=!1,t)}}var $E=t=>(e,n)=>{let{waitUntil:i,done:r}=y1(),s=t.dispatchEvent(new CustomEvent("action",{cancelable:!0,composed:!0,detail:{...n,waitUntil:i}})),a=r();return s?a.length?Promise.all(a):void 0:Zg},Tu=new WeakMap,x1=0,km=new Set;function _1(t){return typeof customElements>"u"||km.has(t)?!1:customElements.get(t)?(`${t}`,!1):(km.add(t),!0)}function zo(t){return Tu.has(t)||Tu.set(t,`auto-${++x1}`),Tu.get(t)}var b1=t=>!!t.closest("[data-drag-preview]");function Ps(t){return t.querySelector(":scope > button, :scope > a, :scope > ui-button > button, :scope > ui-button > a")??t.firstElementChild}var KE=t=>e=>e.querySelector(`:scope > ${t}`)??e.firstElementChild,ZE=new WeakSet;function Ui(t,e){return e?e(t):t.hasAttribute("as-child")?t.firstElementChild:t}var M1=(t,e)=>t.id!==e.id||t.value!==e.value,Zh=t=>t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`),Vo=["role","aria-disabled"];function ah(t,e){if(e!==null){if(typeof t=="function")return t(e);if(t==="boolean")return e!=="false";if(t==="number"){let n=Number(e);return e.trim()===""||Number.isNaN(n)?void 0:n}return t==="list"?e.split(",").map(n=>n.trim()).filter(Boolean):e}}var S1=new Set(["disabled","required"]);function w1(t){return Object.entries(t).map(([e,n])=>[e,Zh(e),n,n==="boolean"&&S1.has(e)])}function T1(t,e,n,i){let r=t.getAttribute(e);return i?r===null?void 0:!0:ah(n,r)}var Go=new WeakMap;function E1(t,e,n){let i=Go.get(t);return i&&e in i?i[e]:T1(t,Zh(e),n,n==="boolean"&&S1.has(e))}function A1(t,e){let n={},i=Go.get(t);if(!e.length||!i&&!t.hasAttributes())return n;for(let[r,s,a,o]of e){let l=i&&r in i?i[r]:T1(t,s,a,o);l!==void 0&&(n[r]=l)}return n}var Om=(t,e)=>typeof e=="function"?e(t):e;function C1(t,e,n={},i=[]){for(let[r,s]of Object.entries(e)){if(r in t)continue;let a=Zh(r);Object.defineProperty(t,r,{configurable:!0,get(){return E1(this,r,s)??Om(this,n[r])??(s==="boolean"?!1:void 0)},set(o){let l=Go.get(this),c=this.getAttribute(a);if(typeof s=="function"&&typeof o=="object"&&o!==null){Go.set(this,{...l,[r]:o}),c===null?Bm(this,a):this.removeAttribute(a);return}let u=!!l&&r in l;u&&delete l[r];let d=o===!1&&s==="boolean"&&!i.includes(r)&&!Om(this,n[r]);o==null||d?this.removeAttribute(a):this.setAttribute(a,o===!0?"":Array.isArray(o)?o.join(","):String(o)),u&&this.getAttribute(a)===c&&Bm(this,a)}})}}var Bm=(t,e)=>t.attributeChangedCallback?.(e,null,null);function R1(t,e){for(let n of e){if(!Object.prototype.hasOwnProperty.call(t,n))continue;let i=t[n];delete t[n],t[n]=i}}var hi=new Set;function P1(t,e,n){hi.add(t);try{return vo(t,"restore",e,n)}finally{hi.delete(t)}}var ki=new Map;function oh(t){for(let e of ki.keys())e.contains(t)&&ki.delete(e)}function L1(t,e,n){let i={};ki.set(t,i),queueMicrotask(()=>{ki.get(t)===i&&(ki.delete(t),P1(t,e,n))})}function JE(t){let e=Oi.get(t);if(hi.has(t)||e&&hi.has(e))return!0;for(let n of hi)if(t.contains(n))return!0;return!1}function QE(t,e){return e===void 0&&!!t&&typeof t=="object"&&"reason"in t&&!(typeof Event<"u"&&t instanceof Event)}var lh=[],eA={};function ch(t,e,n=lh,i=lh,r=eA){let s;return new Proxy(e,{get(a,o){if(o in a||typeof o!="string"||!/^on[A-Z]/.test(o))return a[o];if(n.length&&n.includes(o))return;if(s&&o in s)return s[o];let l=r[o]??o.slice(2).toLowerCase(),c=o.endsWith("ChangeComplete"),u=i.length>0&&i.includes(o),d=(h,p)=>{if(JE(t)&&!c)return;let g=QE(h,p),{cancel:v,canceled:f,...m}=(g?h:p)??{},y=g?m:{...m,value:h},x=u?y1():void 0;x&&(y.waitUntil=x.waitUntil);let b=new CustomEvent(l,{detail:y,bubbles:!1,cancelable:typeof v=="function"||typeof h?.preventDefault=="function",composed:!0}),M=t.dispatchEvent(b),S=x?.done()??[];return M||(typeof v=="function"?v():h&&typeof h.preventDefault=="function"&&h.preventDefault()),S.length>1?Promise.all(S).then(P=>P.at(-1)):S[0]};return(s??={})[o]=d,d}})}var yo=new WeakMap;function I1(t){return t?yo.get(t):void 0}var tA=/^(?:get|is|can)[A-Z]|^focus$/;function nA(t,e,n){let i={};for(let r of n){let s=e[r];typeof s=="function"&&(i[r]=(...a)=>(tA.test(r)||oh(t),s.apply(e,a)))}return Object.freeze(i)}var D1=new Map,N1=new Set,Eu;function U1(){if(Eu)return Eu;let t=globalThis,e=Symbol.for("ui-sdk.web-styles@1");return t[e]=(t[e]??0)+1,Eu=`ui-sdk-web-${t[e]}`}var Ho="",Vs=0,zm=new WeakMap;function F1(t,e,n=!1){n&&N1.add(t),!(!e&&!n)&&(e&&D1.set(t,e),Ho=k1(),Lr(document,U1(),Ho),Vs++)}function k1(){return["@layer ui-sdk {",'  :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important }',...[...D1].map(([t,e])=>`  :where(${t}:not([hidden]), ${t}[hidden="until-found"]) { display: ${e} }`),...[...N1].map(t=>`  :where(${t}[align]) { text-align: inherit }`),"  :where([as-child]) { display: contents }","}"].join(`
`)}function uh(t){let e=t.getRootNode();if(!O1(e))return rA(t.ownerDocument);let n=iA(e.ownerDocument);!n||e.adoptedStyleSheets.includes(n)||(e.adoptedStyleSheets=[n,...e.adoptedStyleSheets])}var O1=t=>t.nodeType===11&&"host"in t;function iA(t){let e=t.defaultView;if(!e)return;let n=zm.get(t);return n||zm.set(t,n={sheet:new e.CSSStyleSheet,version:-1}),n.version!==Vs&&(n.sheet.replaceSync(k1()),n.version=Vs),n.sheet}var Vm=new WeakMap;function rA(t){if(!Ho)return;let e=Vm.get(t);if(e&&e.version===Vs&&e.el?.isConnected)return;let n=U1();Lr(t,n,Ho),Vm.set(t,{el:t.getElementById(n),version:Vs})}var $a,Gm=new Set;function sA(t,e){if(!t)return!1;let n=0;for(let r in t)if(t[r]!==void 0&&(n++,e[r]!==t[r]))return!1;let i=0;for(let r in e)e[r]!==void 0&&i++;return n===i}function aA(t,e){let n;return OM(e,i=>((n??=[]).push([i,t.getAttribute(i)]),!1)),n}function oA(t){if(!t.authored)return!0;for(let[e,n]of t.authored)if(t.el.getAttribute(e)!==n)return!1;return!0}var hh=new Set;function Hm(t){for(let e of hh)e!==t&&t.contains(e)&&e.reconfigure()}var Wo=new WeakMap,dh=new WeakMap;function lA(t,e){dh.set(t,e)}function cA(t){for(let e=t.parentElement;e;e=e.parentElement){let n=Wo.get(e);if(n)return dh.has(n)?dh.get(n):n}return null}var Oi=new WeakMap,uA=(t,e)=>Oi.get(t)===e,Pr=new WeakMap;function hA(t,e){for(let n=t.el;n&&n!==e;n=n.parentElement){let i=Pr.get(n);if(i===t)return;if(i?.el===t.el&&Gs.has(i))return i}}function dA(t){t.dataSlot=void 0;let e=[];for(let n=t.el;n;n=n.parentElement){let i=Pr.get(n);i&&i!==t&&i.el===t.el&&Gs.has(i)&&e.push(i)}if(e.length){t.el.removeAttribute("data-slot"),Yh(t.el,"data-slot");for(let n of e)n.lastAttrs=void 0,n.sync?.()}}var Gs=new WeakSet,Au=[],jo;function Wm(t){for(let e of t)try{e()}catch(n){queueMicrotask(()=>{throw n})}}function pA(t){Au.length||queueMicrotask(()=>{let e=jo=[];Wm(Au.splice(0)),jo=void 0,Wm(e)}),Au.push(t)}var ph=new WeakMap,B1=t=>t.value!==void 0&&typeof t.value!="string";function fA(t,e,n){for(let i=t.parentElement;i;i=i.parentElement){let r=Pr.get(i);if(!(r?.slot!==e||Oi.get(i)!==n))return r.keyed&&B1(r.props)?{...r.props,value:r.props.id}:r.props}}var jm=new Map,mA=/^[a-z][a-z0-9-]*$/;function gA(t){let e=jm.get(t);if(e)return e;let n=t.split(",").map(i=>i.trim());if(n.every(i=>mA.test(i)))if(n.length===1){let i=n[0];e=r=>r.localName===i}else{let i=new Set(n);e=r=>i.has(r.localName)}else e=i=>i.matches(t);return jm.set(t,e),e}function Ka(t,e){let n=gA(e),i=t.getAttribute("for");if(i){let r=t.getRootNode(),s="getElementById"in r?r.getElementById(i):null;if(s&&n(s))return s}for(let r=t.parentElement;r;r=r.parentElement){if(n(r))return r;let s=Oi.get(r);if(s&&n(s))return s}}var Xm=new WeakMap;function vA(t,e){for(let n=t.getRootNode();;n=n.host.getRootNode()){let i=n.querySelector(e);if(i)return i;if(!O1(n))break}return Xm.get(t)!==e&&`${t.localName}${e}`,Xm.set(t,e),null}function z1(t,e){queueMicrotask(()=>{t.isConnected||e()})}var V1=new WeakMap,yA=(t,e,n)=>(V1.set(t,n.state),jE(t,e,n));function G1(t){return class extends t{static formAssociated=!0;#e;constructor(){super(),this.#e=this.attachInternals(),Db(this,this.#e,yA)}get form(){return this.#e.form}get labels(){return this.#e.labels}get name(){return this.getAttribute("name")??""}set name(e){this.setAttribute("name",e)}get validity(){return this.#e.validity}get validationMessage(){return this.#e.validationMessage}get willValidate(){return this.#e.willValidate}checkValidity(){return this.#e.checkValidity()}reportValidity(){return this.#e.reportValidity()}setCustomValidity(e){vo(this,"customValidity",e)||this.#e.setValidity(e?{customError:!0}:{},e)}formResetCallback(){ki.delete(this),vo(this,"reset")}formDisabledCallback(e){vo(this,"disabled",e)}formStateRestoreCallback(e,n){ki.delete(this),P1(this,e,n)||L1(this,e,n)}}}var Cu=t=>`default${t[0].toUpperCase()}${t.slice(1)}`;function xA(t,e,n){if(!_1(t))return;let i={debug:"boolean",...n.attributes},r=w1(i);F1(t,n.display,"align"in i);let s=n.state??{},a=Object.entries(s),o=a.map(([v])=>v),l=o.map(Cu),c=Object.entries(n.host??{}),u=Object.entries(n.children??{}),d=[...o,...n.properties??[],...r.map(([v])=>v)],h=`ui-sdk-${t.replace(/^ui-/,"")}-`,p=!!n.options&&n.options.length>0,g=(v,f,m)=>{let y=A1(v,r);if(m.size)for(let b of m)delete y[b];for(let b in f){let M=f[b];M!==void 0&&(y[b]=M)}for(let b=0;b<o.length;b++){let M=o[b];if(!(M in y))continue;let S=l[b];S in y||(y[S]=y[M]),delete y[M]}let x=n.options?.(v);return x&&Object.assign(y,x),y};customElements.define(t,class xo extends(n.formAssociated?G1(HTMLElement):HTMLElement){static observedAttributes=[...r.map(([,f])=>f),...Vo];#e;#t;get#n(){return yo.get(this)}get api(){if(this.#n)return this.#e??=nA(this,this.#n.api,n.api??[])}#r=new Set;#i=new Set;#s=!1;#c=!1;#u=new Set;#h=new Set;#S=new Set;#d=!1;#p={};#f={};#_;static{for(let[f,{get:m,set:y}]of a)Object.defineProperty(xo.prototype,f,{get(){return f in this.#f?this.#f[f]:this.#n?m(this.#n.api):void 0},set(x){oh(this);let b=typeof x=="string"&&i[f]==="list"?ah("list",x):x;this.#n&&!this.#d?this.#w(()=>y(this.#n.api,b)):this.#f[f]=b}});for(let f of n.properties??[])Object.defineProperty(xo.prototype,f,{get(){return this.#p[f]},set(m){Object.is(this.#p[f],m)||(this.#p[f]=m,this.#s&&(this.#a(),this.#T()))}});C1(xo.prototype,i,n.defaults)}#a(f){this.#n?.setOptions(ch(this,{...g(this,this.#p,this.#u),...f,id:this.#n.id},n.silent,n.actions,n.events))}attributeChangedCallback(f,m,y){if(Yh(this,f),Vo.includes(f))return;let x=f.replace(/-(\w)/g,(S,P)=>P.toUpperCase());if(x in s&&y!==m&&!this.#c&&oh(this),!this.#c||y===null?this.#u.delete(x):m===null&&this.#u.add(x),!this.#s||(this.#a(),Hm(this),!(x in s)||y===m))return;let b=i[x],M=b==="boolean"?!1:b==="list"?[]:null;this.#w(()=>s[x].set(this.#n.api,y===null?M:ah(b,y)))}#w(f){let m=hi.has(this);hi.add(this);try{Ab(this,f)}finally{m||(hi.delete(this),Hg(this))}}connectedCallback(){if(uh(this),b1(this))return;if(this.#s){for(let M of this.#r)Bb(M.el),M.given=void 0;$a&&this.#b(),n.options&&this.#a();return}R1(this,d);for(let[M,S]of c)this.hasAttribute(M)||this.setAttribute(M,S);let f=Object.keys(this.#f).length>0,m=this.#d&&!f?this.#_:void 0,y={},x=!1;if(this.#d&&m===void 0)for(let[M,{get:S}]of a)y[M]=S(this.#n.api),x=!0;f&&(Object.assign(y,this.#f),this.#f={},x=!0),this.#d&&(yo.delete(this),this.#e=void 0,this.#d=!1,this.#_=void 0);let b=this.#n;if(b)this.#a();else{let M=g(this,this.#p,this.#u);if(x)for(let S in y)M[Cu(S)]=y[S];M.id=this.id||(this.#t??=`${h}${++x1}`),b=e(ch(this,M,n.silent,n.actions,n.events)),yo.set(this,b)}if(n.formAssociated&&x){let M=b.startState(g(this,this.#p,this.#u)),S={};for(let P in y)S[Cu(P)]=M[P];this.#a(S)}if(this.#s=!0,Gm.add(this.#b),p&&hh.add(this),n.self){let M=Ui(this,n.target);M?this.#E(M):`${t}`}for(let[M,S]of u){let P=S(this);P?this.#A(M,P):n.optionalChildren?.includes(M)||`${t}${M}`}if((n.children||n.target)&&(this.#y=new MutationObserver(()=>{this.#N(),this.#D()}),this.#y.observe(this,{childList:!0})),this.#T(),this.id){let M=this.getRootNode();for(let S of M.querySelectorAll(`[for="${CSS.escape(this.id)}"]`))ph.get(S)?.()}m!==void 0&&L1(this,m,"restore")}#g;#T(){this.#g?.(),this.#g=n.render?.(this,this.#n)||void 0}reconfigure(){this.#s&&this.#a()}#v=new Map;#y;#o;#E(f){this.#o={slot:n.self,el:f,props:{}},f!==this&&Pr.set(this,this.#o),this.register(this.#o)}#D(){if(!n.self||!n.target)return;let f=Ui(this,n.target);f!==this.#o?.el&&(this.#o&&this.unregister(this.#o),this.#o=void 0,this.#a(),f&&this.#E(f))}#A(f,m){let y={slot:f,el:m,props:n.childProps?.read?.(m)??{}};n.childProps&&(y.observer=new MutationObserver(()=>{y.props=n.childProps.read?.(m)??{},this.#a(),this.update(y,!1)}),y.observer.observe(m,{attributeFilter:n.childProps.attributes})),this.#v.set(f,y),this.register(y)}#N(){for(let[f,m]of Object.entries(n.children??{})){let y=m(this),x=this.#v.get(f);x?.el!==y&&(x&&(this.unregister(x),this.#v.delete(f)),y&&this.#A(f,y))}}disconnectedCallback(){z1(this,()=>{this.#_=V1.get(this)?.(),this.#g?.(),this.#g=void 0,this.#y?.disconnect(),this.#y=void 0,this.#v.clear(),this.#o=void 0,this.#s=!1,hh.delete(this),Gm.delete(this.#b);for(let f of this.#r)this.unregister(f);this.#n?.destroy(),this.#d=!0})}register(f){this.#r.add(f),Gs.add(f),f.sync=()=>this.#i.has(f)||this.#l(f),this.#i.size||pA(()=>this.#U()),this.#i.add(f)}#U(){let f=this.#i.size>1?Ro([...this.#i]):[...this.#i];this.#i.clear();for(let m of f)this.#r.has(m)&&(m.reread&&(m.props=m.reread()),m.feature&&this.#n.use(m.feature),this.#C(m),this.#l(m))}#C(f){let m=this.#n;f.unwatch?.();let y=m.part(f.slot,f.props);f.record=y,f.selected=Pf(y),f.version=hu(m),f.unwatch=Oh(y,x=>{if(Rf(y)!==f.shown)return f.version=hu(m),this.#l(f);if(x)return;let b=hu(m);b!==f.version&&(f.version=b,this.#l(f))})}unregister(f){this.#r.delete(f),f.unwatch?.(),f.unwatch=void 0,f.observer?.disconnect(),f.observer=void 0,this.#m(f),mE(f.el,this.#x,f.el.isConnected?[]:["src"]),$a?.release(f,`${this.#x}:given`),f.record=void 0,f.lastAttrs=void 0,f.disconnect?.(),f.disconnect=void 0,this.#M(f),Gs.delete(f),this.#i.delete(f),dA(f)}rebind(){let f=Ro([...this.#r].filter(m=>!this.#i.has(m)));for(let m of f)this.#m(m),m.record=void 0,m.lastAttrs=void 0;for(let m of f)this.#l(m)}update(f,m){if(!(this.#i.has(f)||!this.#r.has(f))){this.#R(f,m),this.#l(f);for(let y of this.#r)if(!(y===f||this.#i.has(y))){if(y.reread){let x=y.props;y.props=y.reread(),this.#R(y,M1(x,y.props))}this.#l(y)}Hm(f.el)}}#R(f,m){m&&(this.#m(f),f.lastAttrs=void 0);let y=this.#n.part(f.slot,f.props),x=y!==f.record||Pf(y)!==f.selected;f.record=y,x&&this.#C(f)}#l(f){if(this.#h.has(f))return void this.#S.add(f);uh(f.el);let m=this.#n,y=m.part(f.slot,f.props);if(f.record=y,f.disconnect??=JM(y,f.el),f.shown=Rf(y),f.shown){let x=this.#F(f);x!==void 0&&this.#k(f,x)&&(this.#m(f),this.#O(f,x));let b=Vi(y);b.hidden===void 0&&(zM(y)||"hidden"in b)&&f.el.removeAttribute("hidden"),this.#I(f,b),jo?jo.push(()=>{!f.unbind&&f.shown&&this.#r.has(f)&&this.#P(f,f.record??this.#n.part(f.slot,f.props))}):f.unbind||this.#P(f,y)}else f.unbind&&(this.#I(f,Vi(y)),this.#m(f)),f.lastAttrs=void 0,f.el.hasAttribute("hidden")||f.el.setAttribute("hidden",""),f.el.hasAttribute("data-slot")||f.el.setAttribute("data-slot",f.slot==="root"?m.name:`${m.name}-${f.slot}`),this.#M(f)}#P(f,m){let y,x=!1;f.unbind=()=>{x=!0,y?.()},y=KM(m,f.el),x&&y()}#m(f){let m=f.unbind;f.unbind=void 0,m?.()}#F(f){if(n.portal?.slots.includes(f.slot))return C0(n.portal.container(this,f))}#k(f,m){return m?f.el.parentNode!==m:!!f.placeholder}#O(f,m){this.#M(f),m&&(f.placeholder=document.createComment(`${t} ${f.slot}`),f.el.replaceWith(f.placeholder),m.appendChild(f.el),Wo.set(f.el,m),RS(f.el,()=>f.placeholder))}#L(f){$a?.give(this,e,f,`${this.#x}:given`)}#b=()=>{for(let f of this.#r)this.#L(f)};#I(f,m){let y=hA(f,this);if(y?.dataSlot&&(m={...m,"data-slot":y.dataSlot}),$a&&this.#L(f),sA(f.lastAttrs,m)&&oA(f))return;f.lastAttrs=m,f.dataSlot=m["data-slot"];let x=this.#c;this.#c=f.el===this,this.#h.add(f);try{YE(f.el,m,this.#x),f.authored=aA(f.el,m)}finally{this.#c=x,this.#h.delete(f)}this.#S.delete(f)&&this.#l(f)}get#x(){return`render:${zo(this)}`}#M(f){f.placeholder&&(f.placeholder.replaceWith(f.el),f.placeholder=void 0,Wo.delete(f.el))}})}var _A=new Set(["payload"]);function bA(t,e){if(!_1(t))return;let n=e.props??{},i=w1(n),r=e.properties??[],s=r.filter(u=>_A.has(u)),a=new Set(s),o=Object.entries(e.from??{}),l=e.ids??[],c=[...r,...i.map(([u])=>u)];F1(t,e.display,"align"in n),customElements.define(t,class fh extends(e.formAssociated?G1(HTMLElement):HTMLElement){static observedAttributes=[...i.map(([,d])=>d),...s,"for",...Vo];#e;#t;#n;static{for(let d of r){let h=a.has(d);Object.defineProperty(fh.prototype,d,{get(){let p=this.#n?.[d];return h?p!==void 0?p:this.getAttribute(d)??void 0:p??(n[d]&&E1(this,d,n[d]))},set(p){(this.#n??={})[d]=p,this.attributeChangedCallback("")}})}C1(fh.prototype,n,e.defaults,o.map(([d])=>d))}#r(){let d=A1(this,i);if(e.context){let h=e.context(this);for(let p in h)p in d||(d[p]=h[p])}for(let h of r){let p=this.#n?.[h];p!==void 0?d[h]=p:a.has(h)&&this.hasAttribute(h)&&(d[h]=this.getAttribute(h))}for(let[h,{slot:p,prop:g}]of o)d[h]??=fA(this,p,this.#e)?.[g];for(let h of l)d[h]??=zo(this);return d.value===void 0&&d.id===void 0&&(d.id=zo(this)),e.keyed&&B1(d)&&(d.id??=I1(this.#e)?.api.internal.keyOf(d.value)),ch(this,d,lh,e.actions)}#i;#s=new Set;connectedCallback(){if(b1(this))return;R1(this,c),uh(this),(e.target||this.hasAttribute("as-child"))&&!this.#i&&(this.#i=new MutationObserver(()=>this.#h()),this.#i.observe(this,{childList:!0})),e.target&&ZE.has(e.target)&&this.#u();let d=Ka(this,e.owner)??this.#e;if(!d)return queueMicrotask(()=>this.#c());if(!("register"in d)){customElements.whenDefined(d.localName).then(()=>this.isConnected&&this.connectedCallback());return}if(d===this.#e&&this.#t&&Gs.has(this.#t))return;this.#e&&this.#t&&this.#e.unregister(this.#t);let h=Ui(this,e.target);if(!h)return queueMicrotask(()=>{this.isConnected&&!this.#t&&!Ui(this,e.target)&&`${t}`});if(!this.#t&&(e.render?.(this),this.#t))return;this.#e=d;let p=!!(e.context||e.from);this.#t={slot:e.slot,feature:e.feature,el:h,props:p?{}:this.#r(),reread:p?()=>this.#r():void 0,keyed:e.keyed},Oi.set(this,d),Pr.set(this,this.#t),d.register(this.#t)}#c(){!this.isConnected||this.#e||(Ka(this,e.owner)?this.connectedCallback():e.alone?e.alone(Ui(this,e.target)??this,this):this.hasAttribute("for")||`${t}${e.owner}`)}#u(){for(let d of this.querySelectorAll(":not(:defined)")){let h=d.localName;if(!this.#s.has(h)){this.#s.add(h);let p=new WeakRef(this);customElements.whenDefined(h).then(()=>{let g=p.deref();g&&(g.#s.delete(h),g.#h())})}}}#h(){let d=this.#t?.el;if(!this.isConnected||d&&Wo.has(d))return;let h=Ui(this,e.target);h!==(d??null)&&(this.#e&&this.#t&&this.#e.unregister(this.#t),this.#e=void 0,this.#t=void 0,h&&this.connectedCallback())}disconnectedCallback(){z1(this,()=>{this.#i?.disconnect(),this.#i=void 0,this.#e&&this.#t&&this.#e.unregister(this.#t),Oi.delete(this),Pr.delete(this),this.#e=void 0,this.#t=void 0})}attributeChangedCallback(d){if(Yh(this,d),Vo.includes(d))return;if(d==="for"){if(this.hasAttribute("for")&&!ph.has(this)&&ph.set(this,()=>{this.isConnected&&this.connectedCallback()}),!this.isConnected)return;!Ka(this,e.owner)&&this.#e&&this.#t&&(this.#e.unregister(this.#t),this.#e=void 0,Oi.delete(this)),this.connectedCallback();return}if(!this.#e||!this.#t){e.alone&&this.isConnected&&!Ka(this,e.owner)&&e.alone(Ui(this,e.target)??this,this);return}let h=this.#t.props;this.#t.props=this.#r();let p=this.#t.props,g=M1(h,p)||!!e.rebind?.some(v=>h[v]!==p[v]);this.#e.update(this.#t,g),e.changed?.(this)}})}var Ru=new WeakMap,MA=new Map;function qm(t,e,n={},i=!1){let r={},s=[],a=[],o=[],l=!1,c={};for(let[u,d]of Object.entries({...t,...n})){if(!d)continue;if(typeof d=="object"){let[p,g=u]=d.from.split(".");if(p in e.slots&&(c[u]={slot:p,prop:g}),!(i&&p in e.slots)&&!(u in n))continue}let h=typeof d=="object"?d.kind:d;h==="value"?s.push(u):h==="action"?o.push(u):h==="id"?a.push(u):h==="key"&&(l=!0),!(h==="value"||h==="action"||h==="callback")&&(u!=="id"||u in n)&&(r[u]=h==="id"||h==="key"?"string":h)}return{attributes:r,properties:s,ids:a,actions:o,keyed:l,from:Object.keys(c).length?c:void 0}}var SA=["anchor","initialFocus","finalFocus"],Ym=t=>typeof t=="string"?{tag:t}:t;function $m(t,e,n,i,r=!1){let s=cS(t);if(e==="root"){let{tag:m,self:y,kinds:x,properties:b=[],...M}=Ym(n);Ru.set(t,[...new Set([...Ru.get(t)??[],m])]),MA.set(m,M.target);let{debug:S,...P}=s.options,R=qm(P,s,x),C={...M,self:y??("root"in s.slots&&!M.children?.root?"root":void 0),attributes:R.attributes,properties:[...new Set([...R.properties,...b])].filter(D=>!M.state?.[D]),actions:R.actions};return{kind:"owner",key:e,tagName:m,config:C}}let{tag:a,slot:o=e,owners:l=[],kinds:c,properties:u=[],...d}=Ym(n),h=Ru.get(t);if(!h)throw new Error(`<${a}> is a part of ${t.name}: define its root first.`);let p=s.slots[o]??(d.feature?.slots[o]&&(d.feature.slots[o].props??{}));if(!p)throw new Error(`<${a}>: ${t.name} has no ${o} slot.`);let{attributes:g,...v}=qm(p,s,c,r),f={...d,slot:o,owner:[...new Set([...i?[i]:[],...h,...l])].join(", "),props:g,...v,properties:[...new Set([...v.properties,...u,...SA.filter(m=>m in p)])]};return{kind:"part",key:e,tagName:a,config:f}}function wA(t,e,n=!1){let{root:i,...r}=e,s=$m(t,"root",i,void 0,n);return[s,...Object.entries(r).flatMap(([a,o])=>o?[$m(t,a,o,s.tagName,n)]:[])]}function TA(t,e){e.kind==="owner"?xA(e.tagName,t,e.config):bA(e.tagName,e.config)}var EA=t=>t.replace(/(^|-)(\w)/g,(e,n,i)=>i.toUpperCase());function H1(t,e,n=!1){let i={};for(let r of wA(t,e,n))TA(t,r),i[EA(r.key)]=typeof customElements>"u"?void 0:customElements.get(r.tagName);return i}var Za=new WeakMap;function AA(t){let e=Ps(t);if(!e)return;let n=e.getAttribute("type"),i=Za.get(e),r=Ds(i)?i:"button";(!Za.has(e)||n!==r)&&Za.set(e,n);let s=Za.get(e);return Ds(s)?s:void 0}function CA(){H1(AS,{root:{tag:"ui-button",target:Ps,display:"contents",kinds:{type:null},options:t=>({type:AA(t),action:$E(t)})}})}CA();function RA(t){if(t!==null)return t==="false"?!1:t==="pointer"?"pointer":!0}var PA=y0({name:"select",options:{container:"value",value:"string",defaultValue:"string",onValueChange:"callback",open:"boolean",defaultOpen:"boolean",onOpenChange:"callback",onOpenChangeComplete:"callback",multiple:"boolean",items:"value",emptyItems:"value",query:"string",defaultQuery:"string",onQueryChange:"callback",filter:lw(["contains","startsWith"],"contains"),status:"string",onLoadMore:"callback",announcement:"value",placeholder:"string",itemToValue:"value",itemToLabel:"value",isItemEqualToValue:"value",onHighlight:"callback",loop:"boolean",virtualFocus:"boolean",modal:RA,presentation:"string",disabled:"boolean",readOnly:"boolean",required:"boolean",name:"string",form:"string",autoComplete:"string",controller:"value",dismissible:"boolean",onDismissAttempt:"callback"},state:RE,live:["highlighted","labels"],controlled:["open","value","query"],sync:PE,api:IE,slots:t=>kE(t),agent:{actions:["setOpen","setValue","clear","setQuery"],closed:!0}}),LA=PA,Km={slots:["content"],container:(t,e)=>{let n=(e?.slot==="content"?e.el?.getAttribute("container")??null:null)??t.getAttribute("container");return n?vA(t,n):cA(t)}},Zm=new WeakMap,W1=new WeakSet,IA=t=>W1.has(t);function DA(t,e=Km.slots){return{slots:e,container(n,i){let r=i.slot==="content"?i.el?.parentElement:null,s=r?.closest(t);if(r&&s&&uA(s,n)&&!IA(s))return r;let a=Km.container(n,i),o=I1(n);if(!o||i.slot==="viewport"||Vi(o.part(i.slot,i.props))["data-presentation"]!=="sheet")return a;let l=Zm.get(n);if(!l){let d=n.ownerDocument.createElement(t);d.setAttribute("data-slot",Vi(o.part("viewport",{}))["data-slot"]??""),new MutationObserver(()=>d.hasChildNodes()||d.remove()).observe(d,{childList:!0}),Zm.set(n,d),W1.add(d),l=d}let c=C0(a),u=c??n;return l.parentNode!==u&&u.append(l),lA(l,c),l}}}var Jm={container:"string"},NA={open:{get:t=>t.isOpen(),set:(t,e)=>t.setOpen(!!e)}},j1=t=>t?.querySelector(":scope > template")??null;function Jh(t,e,n=!0){let i=t?.content.querySelector(e);return i?i.cloneNode(n):document.createElement(e)}function Ja(t,e={},n,i){let r=Jh(i,t);for(let[s,a]of Object.entries(e))a===void 0||a===!1||r.setAttribute(s,a===!0?"":a);if(n){let s=r.querySelector(`${t}-text`);s?s.textContent=n:r.prepend(n)}return r}function mh(t){return t.split(",").map(e=>e.trim()).filter(Boolean)}var UA={context:t=>({text:t.textContent||(t.parentElement?.closest(t.localName.replace(/-text$/,""))?.getAttribute("label")??""),write:!0}),kinds:{text:null,write:null}},FA={display:"block",context:()=>({stash:!0}),kinds:{stash:null}};function Xo(t,e,n=r=>String(r),i){return e.map(r=>{if(typeof r=="string")return Ja(`${t}-item`,{value:r,label:r},r,i);if("type"in r&&r.type==="separator")return Ja(`${t}-separator`,{},"",i);if("type"in r&&r.type==="group"){let o=Jh(i,`${t}-group`,!1);return r.label&&o.append(Ja(`${t}-group-label`,{},r.label,i)),o.append(...Xo(t,r.items,n,i)),o}let s=r,a=Ja(`${t}-item`,{value:n(s.value),label:s.label,disabled:s.disabled},s.label,i);return s.keywords&&a.setAttribute("keywords",s.keywords.join(",")),s.shortcut&&a.setAttribute("shortcut",s.shortcut),a})}function X1(t,e,n){if(!e)return t;let i=new Map(JS(e,r=>Nh(r,n)).map(r=>[r.key,r]));return t.map(r=>i.get(r)?.value??r)}function kA(t,e,n){let i=t.getAttribute("default-value")??t.getAttribute("value");if(i===null||!e||!n)return;let r=t.hasAttribute("multiple")&&t.getAttribute("multiple")!=="false",s=r?mh(i):[i],a=n.getValue();if(!(r?Array.isArray(a)&&a.length===s.length&&a.every((l,c)=>l===s[c]):a===s[0]))return;let o=X1(s,e,n.internal.options().itemToValue);o.every((l,c)=>l===s[c])||n.internal.adoptValue(r?o:o[0])}var ws=new WeakSet,Pu=new WeakMap,OA=t=>ws.has(t);function BA(t,e,n,i,r){let s=Array.from(t.querySelectorAll(`${e}-item`)).some(o=>!ws.has(o));if(!s&&Pu.get(t)===n)return;if(s){for(let o of Array.from(t.children))ws.has(o)&&o.remove();Pu.delete(t);return}Pu.set(t,n);let a=Xo(e,n,r,i);for(let o of a)ws.add(o),o.querySelectorAll(`${e}-item`).forEach(l=>ws.add(l));zA(t,a,OA,`${e}-select-all`)}var Qm=new WeakMap;function zA(t,e,n,i){let r=new Map;for(let d of t.children){let h=Qm.get(d);h!==void 0&&n(d)&&!r.has(h)&&r.set(h,d)}let s=e.map(d=>{let h=d.outerHTML,p=r.get(h);return p?(r.delete(h),p):(Qm.set(d,h),d)}),a=new Set(s);for(let d of Array.from(t.children))n(d)&&!a.has(d)&&d.remove();let o=Array.from(t.children).filter(n),l=Array.from(t.children).find(d=>!n(d)&&d.localName!==i)??null,c=new Set,u=0;for(let d of s){for(;o[u]&&c.has(o[u]);)u++;o[u]===d?u++:t.insertBefore(d,o[u]??l),c.add(d)}}var VA="ui-select",Lu=new WeakMap,eg=new WeakSet,_o=new WeakMap;function GA(){H1(LA,{root:{tag:VA,defaults:{loop:!0,dismissible:!0},formAssociated:!0,display:"contents",kinds:Jm,properties:["filter"],options:t=>{let e=t,n=t.hasAttribute("multiple")&&t.getAttribute("multiple")!=="false",i=t.getAttribute("default-value")??t.getAttribute("value"),r=e.items??gh(t),s=a=>X1(a,r,e.itemToValue);return{items:r,...(typeof e.filter=="function"||e.filter===!1)&&{filter:e.filter},itemToValue:e.itemToValue,itemToLabel:e.itemToLabel,isItemEqualToValue:e.isItemEqualToValue,container:void 0,...i!==null&&{defaultValue:n?s(mh(i)):s([i])[0]}}},state:{value:{get:t=>t.getValue(),set:(t,e)=>{if(typeof e!="string")return t.setValue(e);let n=(t.internal.options().multiple?mh(e):[e]).map(i=>t.internal.listbox.valueOf(i)??i);t.setValue(t.internal.options().multiple?n:n[0]??null)}},query:{get:t=>t.getQuery(),set:(t,e)=>t.setQuery(e??"")},...NA},api:["isOpen","setOpen","open","close","toggle","getValue","setValue","clear","getQuery","setQuery","focus"],portal:DA("ui-select-viewport"),render(t,e){let n=t,i=n.items??gh(t),r=Lu.get(t);if(!i){r?.remove(),Lu.delete(t);return}let{api:s,subscribe:a}=e,o=s.internal.keyOf,l=j1(t);if(kA(t,i,s),r){r.replaceChildren(...Xo("ui-select",i,o,l));return}let c=t.querySelector(":scope > ui-select-content");if(c&&!_o.has(t)&&_o.set(t,c.querySelector("ui-select-list")),_o.has(t))return tg(n,s),a(()=>tg(n,s));let u=Jh(l,"ui-select-content",!1);u.append(...Xo("ui-select",i,o,l)),Lu.set(t,u),t.append(u)}},label:{tag:"ui-select-label",display:"block"},trigger:{tag:"ui-select-trigger",display:"contents",target:Ps,render(t){let e=Ps(t);e&&!e.childNodes.length&&e.append(document.createElement("ui-select-value"))}},value:{tag:"ui-select-value",rebind:["placeholder","maxLabels","getMoreLabel"],render(t){!t.childNodes.length&&!t.hasAttribute("as-child")&&eg.add(t)},context:t=>({text:eg.has(t)}),kinds:{text:null}},clear:{tag:"ui-select-clear",display:"contents",target:Ps,feature:GE},content:{tag:"ui-select-content",kinds:Jm},list:{tag:"ui-select-list",display:"block",feature:Um},input:{tag:"ui-select-input",display:"contents",target:KE("input"),feature:Um},empty:{tag:"ui-select-empty",feature:zE,...FA},status:{tag:"ui-select-status",display:"block",feature:VE},"item-text":{tag:"ui-select-item-text",feature:OE,...UA},"select-all":{tag:"ui-select-select-all",display:"block",feature:WE,context:t=>{let e=t.closest("ui-select-group");return{id:hw(e?zo(e):void 0)}}},item:{tag:"ui-select-item",display:"block",properties:["value"]},"item-indicator":{tag:"ui-select-item-indicator",feature:BE},"item-icon":{tag:"ui-select-item-icon",feature:Fm},"value-icon":{tag:"ui-select-value-icon",feature:Fm},group:{tag:"ui-select-group",display:"block"},"group-label":{tag:"ui-select-group-label",display:"block"},separator:{tag:"ui-select-separator",display:"block"},arrow:{tag:"ui-select-arrow",display:"block",feature:HE},"scroll-up-arrow":{tag:"ui-select-scroll-up-arrow",display:"block"},"scroll-down-arrow":{tag:"ui-select-scroll-down-arrow",display:"block"}})}function tg(t,e){let n=_o.get(t),i=t.items??gh(t);if(!n||!i)return;let r=e.internal.listbox.visibleData()?.list??i;BA(n,"ui-select",r,j1(t),e.internal.keyOf)}var Iu=new WeakMap;function gh(t){return Iu.has(t)||Iu.set(t,HA(t)),Iu.get(t)}function HA(t){let e;for(let i=t.firstElementChild;i;i=i.nextElementSibling)(i.localName==="option"||i.localName==="optgroup")&&(e??=[]).push(i);if(!e)return;let n=i=>({value:i.value,label:i.label||i.textContent?.trim()||i.value,disabled:i.disabled||void 0});return e.map(i=>(i.hidden=!0,i instanceof HTMLOptGroupElement?{type:"group",label:i.label,items:Array.from(i.querySelectorAll("option")).map(n)}:n(i)))}GA();Qh();id();rd();async function nv(t,e,n){if(t.sampleRate!==44100)throw new Error("DRMS requires 44.1 kHz");let[i]=await Promise.all([fetch("synth.wasm").then(h=>h.arrayBuffer()).then(h=>WebAssembly.compile(h)),t.audioWorklet.addModule("./worklet.js")]),r=new AudioWorkletNode(t,"drms",{processorOptions:{module:i,bank:e},numberOfInputs:0,outputChannelCount:[2]}),s=10**(-2/20);n.gain.value=s;let a=t.createGain();a.gain.value=0;let o=t.createAnalyser();o.fftSize=4096,o.smoothingTimeConstant=.35,r.connect(a).connect(o).connect(t.destination);let l=new Float32Array(o.frequencyBinCount),c=new Uint8Array(128),u=!1;function d(h){let p=!!(h.mask||h.manual.some(v=>v!==null));if(p===u)return;u=p;let g=t.currentTime;a.gain.setTargetAtTime(p?s:0,g,.005),n.gain.setTargetAtTime(p?0:s,g,.005)}return{sync(h,p,g){d(g),r.port.postMessage({type:"sync",beat:h.beat,kit:h.kit,playing:h.playing&&h.sound,start:Math.round(p*44100),mix:g})},edit(h){r.port.postMessage({type:"mix",mix:h}),d(h)},spectrum(){if(u){o.getFloatFrequencyData(l);for(let h=0;h<64;h++){let p=31.25*2**(h/7)*o.fftSize/44100,g=-1/0;for(let v=Math.round(p*.952);v<=Math.round(p*1.051);v++)g=Math.max(g,l[v]);c[h]=Math.max(0,Math.min(255,Math.round((g+76)*4))),c[h+64]=Math.max(c[h],c[h+64]-9)}return c}}}}function iv(t,e,n){let i=new Map,r=new Map,s=t.beats[0].samples/44100,a={mask:0,manual:Array(6).fill(null),revision:0},o,l,c=0,u={beat:0,kit:0,waiting:!0,playing:!1,sound:!1},d,h,p=performance.now()/1e3,g=0,v=0,f,m=(B,ne)=>(B+ne)%ne,y=()=>u.sound?d.currentTime:performance.now()/1e3,x=()=>u.playing?Math.max(0,y()-p):g,b=B=>u.beat+"-"+m(u.kit+B,t.kits.length);async function M(B){let ne=await fetch("media/"+B);if(!ne.ok)throw new Error("Unavailable clip "+B);return ne.arrayBuffer()}function S(B){if(!i.has(B)){let ne={},ce=Math.ceil(t.beats[Number(B.split("-")[0])].samples/1470);ne.ready=M(B+".bin").then(ae=>{if(ae.byteLength!==ce*128)throw new Error("Incomplete spectrum");return ne.bands=new Uint8Array(ae),ne}).catch(ae=>{throw i.delete(B),ae}),i.set(B,ne),i.size>6&&i.delete(i.keys().next().value)}return i.get(B)}function P(){v++;for(let B of r.values())B.stop();r.clear()}function R(B,ne){return B.audio??=M(ne+".mp3").then(ce=>d.decodeAudioData(ce)).catch(ce=>{throw B.audio=void 0,ce}),B.audio}function C(B,ne,ce,ae){!u.playing||!u.sound||R(B,ne).then(se=>{if(ae!==v||r.has(ce))return;let K=Math.max(0,d.currentTime-ce);if(K>=s)return;let H=d.createBufferSource();H.buffer=se,H.connect(h),H.addEventListener("ended",()=>{r.get(ce)===H&&r.delete(ce)},{once:!0}),r.set(ce,H),H.start(Math.max(ce,d.currentTime),K,s-K)}).catch(()=>{ae===v&&(re(),n("Audio unavailable. Select Sound to retry."))})}function D(){let B=v,ne=b(0),ce=b(1);f=S(ne),f.ready.catch(()=>{B===v&&n("Kit unavailable. Try another kit.")}),C(f,ne,p,B);let ae=S(ce);ae.ready.catch(()=>{}),C(ae,ce,p+s,B)}function $(){if(!u.playing)return;let B=Math.floor(x()/s);B&&(u.kit=m(u.kit+B%t.kits.length,t.kits.length),p+=B*s,D(),e(u))}function V(B){P(),g=B,s=t.beats[u.beat].samples/44100,p=y()-B+(u.sound&&u.playing&&B===0?.09:0),o?.sync(u,p,a),D(),e(u)}function re(){let B=x();u.sound=!1,V(B)}async function z(){let B=++c;try{if(d||(d=new AudioContext({sampleRate:44100}),h=d.createGain(),h.connect(d.destination)),await d.resume(),B!==c||d.state!=="running")return;for(l??=nv(d,t,h).catch(ne=>{throw l=void 0,ne}),o=await l;B===c;){let ne=f;if(await R(ne,b(0)),B!==c)return;if(f!==ne)continue;let ce=x();u.sound=!0,u.waiting&&(u.waiting=!1,u.playing=!0),V(ce);return}}catch{if(B!==c)return;n(u.waiting?"Could not start audio. Try again or play muted.":"Select Sound to retry audio.")}}function Y(){u.waiting?(c++,u.waiting=!1,u.playing=!0,V(0)):u.sound?re():z()}function te(){if(u.waiting)return z();$();let B=x();u.playing=!u.playing,V(B)}function he(B,ne){u.beat=m(B,t.beats.length),u.kit=m(ne,t.kits.length),V(0)}return D(),e(u),setInterval($,500),{state:u,mix:a,edit(){a.revision++,o?.edit(a)},pause:te,sound:Y,select:he,read(){$();let B=Math.ceil(t.beats[u.beat].samples/1470),ne=Math.min(B-1,Math.floor(x()*30)),ce=u.sound&&u.playing&&o?.spectrum();return{frame:ne,bands:ce||f.bands}}}}nd();$p();var et=t=>document.querySelector("#"+t),bR=et("beats"),fs=et("picker"),ms=et("view"),Pi=(t,e)=>et(t).parentElement.addEventListener("action",e),Cx;function gs(t){document.body.classList.add("ready"),et("notice").textContent=t,clearTimeout(Cx),Cx=setTimeout(()=>et("notice").textContent="",4500)}async function MR(){let t=et("download");t.disabled=!0;try{let e=await fetch("https://api.github.com/repos/shawnroos/tracker-drms/releases/latest",{credentials:"omit"});if(e.status===404){gs("No public DRMS release yet.");return}if(!e.ok)throw new Error("GitHub unavailable");let{assets:n}=await e.json(),i=n.find(s=>/^DRMS[-_]v?\d+(?:\.\d+){2}\.zip$/i.test(s.name))??n.find(s=>/^DRMS\.zip$/i.test(s.name));if(!i){gs("The latest release has no DRMS installer yet.");return}let r=new URL(i.browser_download_url);if(r.origin!=="https://github.com"||!r.pathname.startsWith("/shawnroos/tracker-drms/releases/download/"))throw new Error("Unexpected download");location.assign(r.href)}catch{gs("Could not reach GitHub. Try again later.")}finally{t.disabled=!1}}Pi("download",MR);var SR=ol(),Qp=et("mark").getContext("2d");function Px(t){Qp.clearRect(0,0,112,32),SR.pixels.forEach((e,n)=>{e&&(Qp.fillStyle=e===1?t:"#fff9e6",Qp.fillRect(n%112,Math.floor(n/112),1,1))})}Px("#aeff32");function wR(t,e){let n=et("scrub"),i=et("timeline"),r=et("kit-range"),s=et("kit-tip"),a=t.map(()=>document.createElement("i"));i.append(...a),r.max=t.length;let o,l,c;function u(){a[l]?.removeAttribute("data-preview"),l=void 0,s.hidden=!0}function d(g){if(l===g)return;let v=n.getBoundingClientRect();u(),l=g,a[g].dataset.preview="",s.dataset.number=String(g+1).padStart(2,"0"),s.textContent=t[g].name,s.hidden=!1;let f=(g+.5)*v.width/t.length;s.style.left=f+"px",s.style.setProperty("--screen-x",v.left+f+"px")}function h(g){let{left:v,width:f}=n.getBoundingClientRect(),m=Math.floor((g.clientX-v)*t.length/f);return Math.max(0,Math.min(t.length-1,m))}n.addEventListener("click",g=>{g.detail||r.focus({preventScroll:!0})}),n.addEventListener("pointerdown",g=>{!g.isPrimary||g.button!==0||g.target===s||(c=g.pointerId,n.setPointerCapture(c),d(h(g)))}),n.addEventListener("pointermove",g=>{(c===g.pointerId||c===void 0&&g.pointerType==="mouse"&&g.target!==s)&&d(h(g))}),n.addEventListener("pointerup",g=>{if(c!==g.pointerId)return;c=void 0;let v=h(g);v!==o&&e(v),g.pointerType!=="mouse"||!n.matches(":hover")?u():d(v)});function p(){c=void 0,u()}return n.addEventListener("pointercancel",p),n.addEventListener("pointerleave",()=>{c===void 0&&u()}),r.addEventListener("focus",()=>d(o)),r.addEventListener("blur",u),r.addEventListener("input",()=>{e(r.valueAsNumber-1),d(o)}),document.addEventListener("keydown",g=>{g.key==="Escape"&&p()}),window.addEventListener("blur",p),window.addEventListener("resize",p),g=>{a[o]?.removeAttribute("data-active"),o=g,a[g].dataset.active="",r.value=g+1,r.setAttribute("aria-valuetext",g+1+": "+t[g].name),r.matches(":focus-visible")&&l!==void 0&&!n.matches(":hover")&&d(g)}}function TR(t){let{state:e,select:n,pause:i,sound:r}=t,s=l=>{e.waiting||n(e.beat,e.kit+l)},a=et("enter");async function o(){if(!(!e.waiting||a.hasAttribute("aria-busy"))){a.setAttribute("aria-busy","true"),a.querySelector("span").textContent="Starting\u2026";try{await i()}finally{a.removeAttribute("aria-busy"),a.querySelector("span").textContent="Play with sound"}}}Pi("enter",o),fs.addEventListener("valuechange",l=>{let c=Number(l.detail.value);c!==e.beat&&n(c,e.kit)}),document.addEventListener("keydown",l=>{if(!(fs.open||l.altKey||l.ctrlKey||l.metaKey||l.target===et("kit-range"))){if(e.waiting){if(l.code!=="Space"||l.target.closest("button"))return;l.preventDefault(),!l.repeat&&document.body.classList.contains("ready")&&o();return}if(l.key==="ArrowLeft"||l.key==="ArrowRight"){l.preventDefault();let c=l.key==="ArrowLeft"?-1:1;l.target.closest(".selector")?n(e.beat+c,e.kit):s(c)}l.code==="Space"&&!l.target.closest("button")&&(l.preventDefault(),l.repeat||i())}}),Pi("back",()=>n(e.beat-1,e.kit)),Pi("forward",()=>n(e.beat+1,e.kit)),Pi("previous",()=>s(-1)),Pi("next",()=>s(1)),Pi("sound",r),Pi("transport",i),ER(ms.closest("main"),s)}function ER(t,e){let n,i,r;function s(){n=i=r=void 0}function a(l){let c=l.clientX-n.clientX,u=l.clientY-n.clientY;return!i&&Math.max(Math.abs(c),Math.abs(u))>=9&&(i=Math.abs(c)>1.3*Math.abs(u)?"kit":"vertical"),c}function o(l){let c=r.getBoundingClientRect();r.value=Math.round(100-200*(l-c.top)/c.height),r.dispatchEvent(new Event("input"))}t.addEventListener("touchstart",l=>{s(),l.touches.length===1&&(n=l.touches[0],r=l.target.closest(".fader"),r&&l.cancelable&&l.preventDefault())},{passive:!1}),t.addEventListener("touchmove",l=>{if(n){if(l.touches.length!==1)return s();a(l.touches[0]),r&&i==="vertical"&&o(l.touches[0].clientY)}},{passive:!0}),t.addEventListener("touchcancel",s),t.addEventListener("touchend",l=>{if(!n)return;let c=l.changedTouches[0],u=a(c);i==="kit"?(l.cancelable&&l.preventDefault(),Math.abs(u)>=40&&e(u<0?1:-1)):r&&o(c.clientY),s()},{passive:!1})}function AR(){let t=matchMedia("(prefers-reduced-motion: reduce)"),e={tube:0,fill:0,starting:!0},n={tube:1,fill:1,starting:!1},i=!1,r,s=e;return a=>s===n?n:(i&&(r??=a),i=!0,(t.matches||r!==void 0&&a-r>=500)&&(s=n,document.body.classList.add("ready")),s)}function Rx(t){return et("stage").hidden=!0,et("flat").hidden=!1,{resize(){this.width=0},draw(e,n,i,r,s,a,o,l){if(et("flat").style.opacity=.24+.76*l.fill,e.style.opacity=Math.min(1,l.tube),et("flat").replaceChildren(e),!this.width){let c=e.getBoundingClientRect();this.width=Math.min(c.width,c.height*e.width/e.height);let u=this.width*e.height/e.width,d=c.top+c.height/2,h=e.width<e.height;t.place(h,c.left+(c.width-this.width)/2,d-u/2,this.width,u),h&&ll(ms.closest("main"),d,this.width,u)}}}}async function CR(){let t=await fetch("bank.json");if(!t.ok)throw new Error("Missing kit bank");let e=await t.json(),n=e.beats.map(M=>ev(M));fs.items=e.beats.map(({name:M},S)=>({value:String(S),label:M}));for(let M of fs.items){let S=document.createElement("ui-select-item");S.setAttribute("value",M.value),S.textContent=M.label,S.dataset.tempo=e.beats[M.value].bpm+" BPM",bR.append(S)}let i=wR(e.kits,M=>p.select(p.state.beat,M)),r,s,a=!0,o,l,c=-1,u,d;function h({beat:M,kit:S,playing:P,sound:R,waiting:C}){u={...e.kits[S],...n[M]},d?.name(u);let D=Dr[S%Dr.length];document.documentElement.style.setProperty("--color",D),Px(D),et("kit").textContent="Kit "+(S+1)+" of "+e.kits.length+": "+u.name,fs.value!==String(M)&&(fs.value=String(M)),i(S),et("transport").querySelector("use").setAttribute("href",P?"#pause":"#play");let $=!C&&document.body.classList.contains("waiting");document.body.classList.toggle("waiting",C),$&&(et("notice").textContent="",document.activeElement===et("enter")&&et("transport").focus({preventScroll:!0}));let V=P?"Pause":"Play";et("transport").querySelector("span").textContent=V,et("transport").setAttribute("aria-label",V),et("sound").setAttribute("aria-label",C?"Play muted":"Sound"),C?et("sound").removeAttribute("aria-pressed"):et("sound").setAttribute("aria-pressed",String(R)),et("sound").querySelector("span").textContent=C?"Play muted":R?"Sound on":"Sound off",c=-1,a=!0}let p=iv(e,h,gs);d=$1(ms,p,()=>{c=-1,a=!0}),d.name(u),TR(p);function g(){let M=ms.clientWidth<ms.clientHeight;M!==l&&(l=M,s=Q1(l)),r.resize(l,document.querySelector("header").getBoundingClientRect().bottom,document.querySelector("footer").getBoundingClientRect().top),c=-1,a=!0}try{let{stage:M}=await Promise.resolve().then(()=>(Ax(),Ex));r=M(et("stage"),d)}catch(M){console.warn("Using the flat display",M),r=Rx(d)}et("stage").addEventListener("webglcontextlost",()=>{r=Rx(d),g()}),g(),new ResizeObserver(g).observe(ms);let v=ox(document.documentElement,()=>{a=!0},et("stage").hidden?void 0:et("tilt"),gs),f=AR(),m=matchMedia("(prefers-reduced-motion: reduce)");m.addEventListener("change",()=>{a=!0});let y=et("stage"),x=-1/0;function b(M){let{frame:S,bands:P}=p.read(),{waiting:R,kit:C,playing:D}=p.state,$=R&&!y.hidden&&!m.matches&&M-x>=1e3/24;if(P&&(a||S!==c||$)){if(R&&(x=M),a=!1,c!==S){u.mix=p.mix;let z=u.moves.findLast(([Y])=>Y<=S*1470+735);d.values(z),o=s(u,C,S,P,z,R)}c=S;let V=f(M),re=r.draw(o,u,S,C*u.samples/44100+S/30,v(M),M,D,V,R);(V.starting||re&&!D)&&(a=!0)}requestAnimationFrame(b)}requestAnimationFrame(b)}CR().catch(t=>{console.error(t),gs("Could not load DRMS. Reload to retry.")});
