var Jb=Object.defineProperty;var Nt=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(i){throw n=[i],i}};var Qb=(t,e)=>{for(var n in e)Jb(t,n,{get:e[n],enumerable:!0})};function RC(t,e){let n=new Uint8Array(t*e);function i(s,a,o){s=Math.round(s),a=Math.round(a),s>=0&&s<t&&a>=0&&a<e&&(n[a*t+s]=o)}function r(s,a,o,l,c,u=1){let h=Math.max(1,Math.ceil(Math.hypot(o-s,l-a)));for(let d=0;d<=h;d++){let p=s+(o-s)*d/h,g=a+(l-a)*d/h;for(let y=0;y<u;y++)for(let f=0;f<u;f++)i(p+y,g+f,c)}}return{width:t,height:e,pixels:n,dot:i,line:r}}function Ml(){let t=RC(112,32),e=0;for(let n of PC){for(let[i,r]of n.entries())for(let[s,a]of[...r].entries())if(a!=="0")for(let o=0;o<3;o++)for(let l=0;l<3;l++){let c=e+s*3+l+Math.floor((26-i*3-o)/6);t.dot(c,i*3+o,2),i===8&&t.dot(c-1,29+o,o===1?0:1)}e+=(n[0].length+1)*3}return t}var PC,Rd=Nt(()=>{PC=[["11111100","11111110","11000111","11000111","11000111","11000111","11000111","11111110","11111100"],["11111110","11111111","11000111","11000111","11111110","11111100","11001110","11000111","11000111"],["111000111","111101111","111111111","110111011","110010011","110000011","110000011","110000011","110000011"],["01111111","11111111","11100000","11111110","01111111","00000111","00000111","11111111","11111110"]]});function ry(t,e){return e.map(n=>{let[i,r,s]=t[n];return{frame:Math.floor(i/1470),drum:Math.min(8,Math.floor((r-36)/6)),strength:s/127}})}function sy(t,e,n,i){if(!t.length||e<t[0].frame)return;let r=n?t.filter(p=>!(n&1<<p.drum)):t,s=r.findLastIndex(p=>p.frame<=e);if(s<0)return;let a=r[s],o=e-a.frame,l=r.length>1?s/(r.length-1):1,c=a.strength*Math.exp(-o/1.65),h=(i?4+1.85*l:5+2.25*l)*(1-.055*(1-c)*(1-l)),d=[];for(let p=s;p>=0;p--){let{frame:g,drum:y,strength:f}=r[p],m=e-g;if(m>9)break;let v=(r[p+1]?.frame??g+6)-g,x=(.04+.064*f+.046*l)*Math.min(1,.35+v/6),_=(m+1)*(p===r.length-1?.205:.285),S=p%2?-1:1;if(y===0)d.push((M,C)=>Math.abs(.85-C-_)<x);else if(y===2||y===3)d.push((M,C)=>Math.abs(1+S*M+.3*C-_*1.75)<x);else if(y===4)d.push((M,C)=>Math.abs(Math.abs(M)+Math.abs(C)-_*1.24)<x);else{let M=y===1?0:.56*S;d.push((C,P)=>Math.abs(Math.hypot(C-M,P)-_)<x)}}return{scale:h,energy:c,rise:s===0&&o===0?.62:1,crest(p,g){for(let y of d)if(y(p,g))return!0;return!1}}}var Pd=Nt(()=>{});function Ld(t){return t?{width:1080,height:1920,rows:[45,898,100,382,162,140],faders:[60,162,618,152]}:{width:1920,height:1080,rows:[816,52,110,1196,172,146],faders:[52,116,690,252]}}function ay(t,e,n){let{mix:i}=e,r=document.createElement("div");r.id="surface",t.append(r);function s(p,g){let y=document.createElement(p);return y.className=g,r.append(y),y}function a(){e.edit(),n()}let o=Array.from({length:9},(p,g)=>{let y=s("button","track");return y.setAttribute("aria-pressed","false"),y.addEventListener("click",()=>{i.mask^=1<<g,y.setAttribute("aria-pressed",String(!!(i.mask&1<<g))),y.title=i.mask&1<<g?"Unmute":"Mute",a()}),y}),l=i.manual.map((p,g)=>{let y=s("input","fader");y.type="range",y.min="-100",y.max="100",y.setAttribute("aria-orientation","vertical"),y.title="Drag to adjust. Double-click or press A to automate.";let f=s("button","restore");f.hidden=!0,f.title="Resume automation";function m(v){i.manual[g]=v,f.hidden=v===null,f.hidden&&u&&(y.value=Math.round(u[1][g])),a()}return y.addEventListener("input",()=>m(y.valueAsNumber)),y.addEventListener("dblclick",()=>m(null)),y.addEventListener("keydown",v=>{v.key.toLowerCase()==="a"&&(v.preventDefault(),m(null)),v.stopPropagation()}),f.addEventListener("click",()=>{m(null),y.focus({preventScroll:!0})}),{slider:y,reset:f}});function c(p){o.forEach((g,y)=>{g.setAttribute("aria-label","Mute "+p.sounds[y][0]),g.title=i.mask&1<<y?"Unmute":"Mute"}),l.forEach(({slider:g,reset:y},f)=>{let m=p.macros[f];g.setAttribute("aria-label",m),y.setAttribute("aria-label","Resume "+m+" automation")})}let u;function h(p){p!==u&&(u=p,l.forEach(({slider:g},y)=>{i.manual[y]===null&&(g.value=Math.round(p[1][y]))}))}function d(p,g,y,f,m){let v=Ld(p),[x,_,S,M,C,P]=v.rows,[R,L,q,V]=v.faders;Object.assign(r.style,{left:g+"px",top:y+"px",width:f+"px",height:m+"px"});function ie(B,Y,ne,de,$){Object.assign(B.style,{left:Y*100/v.width+"%",top:ne*100/v.height+"%",width:de*100/v.width+"%",height:$*100/v.height+"%"})}o.forEach((B,Y)=>ie(B,x-12,_+Y*S-15,M+3*C+P-x+24,S)),l.forEach(({slider:B,reset:Y},ne)=>{ie(B,R+ne*L,q,L,V),ie(Y,R+ne*L,q+V,L,p?98:90)})}return{name:c,place:d,values:h}}var Id=Nt(()=>{});function LC(t,e,n,i){let[r,s,a,o]=e;if(a<0)return t[r];let l=t[r]+(i[a]??n[a])*o/200;return Math.max(s,Math.min(s+1,l))}function oy(t,e,n){let i=t.routes.map(r=>Math.round(100*(LC(t.patch,r,e,n.manual)-r[1])));return[e.map((r,s)=>n.manual[s]??Math.round(r)),i]}var ly=Nt(()=>{});function Sl(t,e,n,i){let r=e+(cy/1920-.5)*i;t.style.setProperty("--title-y",r+"px"),t.style.setProperty("--title-rail",n*.43+"px")}function uy(t){let e=!t,n=Ld(t),i=()=>{let re=document.createElement("canvas");return re.width=n.width,re.height=n.height,re.getContext("2d",{alpha:!1})},r=i(),s=[i(),i()],a,o,l,c=0,u=["#040605",vi[0],"#fff9e6"],h=re=>String(re).padStart(2,"0");function d(re,te,j,H,ee=1){a.fillStyle=u[ee],a.fillRect(re,te,j,H)}function p(re,te,j,H=2,ee=2,he="left"){let J=(re.length*6-1)*H;he==="right"&&(te-=J),he==="center"&&(te-=Math.floor(J/2)),a.fillStyle=u[ee];for(let w of re){for(let[T,z]of DC.get(w)??[])a.fillRect(te+T*H,j+z*H,H,H);te+=H*6}}function g(re,te,j,H){for(let ee=0;ee<j;ee+=8)d(re+ee,te+3,4,2);H>0&&d(re,te,Math.round(H*j/100),8)}function y(re,te,j){let[H,ee,he,J]=n.faders;for(let w=0;w<6;w++){let T=H+w*ee+ee/2,z=e?84:94,F=T-z/2,b=he+J/2,A=te[w],k=Math.round((J/2-3)*A/100);d(F,he,z,2),d(F,he+J-2,z,2),d(F,he,2,J),d(F+z-2,he,2,J),k&&d(F+5,b-Math.max(k,0),z-10,Math.abs(k)),d(F-5,b-1,z+10,3,2);let I=he+J+(e?20:12),E=(A>0?"+":"")+A,N=re[w];if(j[w]!==null)d(F+2,b-k-3,z-4,6,2),p(E,T,Math.round(b+(A<0?-1:1)*J/4)-10,3,2,"center"),d(T-42,I-4,84,29,2),p("AUTO",T,I,3,0,"center");else if(p("M"+(w+1),T-49,I,3,1),E.length===4)for(let X=0;X<4;X++)p(E[X],T-11+X*16,I,3);else p(E,T+50,I,3,2,"right");let K=e&&N.length===7?15:18,D=T-Math.floor((K*(N.length-1)+15)/2);for(let X=0;X<N.length;X++)p(N[X],D+X*K,I+(e?36:31),3,2)}}let[f,m,v,x,_,S,M]=e?[52,44,700,586,11,11,25]:[64,82,954,524,15,9,21],C=e?22:19,P=m+C*7+(e?24:18);function R(re,te){let j=re.name.toUpperCase(),H=Math.min(C,Math.floor((t?740:v)/(6*j.length-1))),ee=t?Math.round(cy-3.5*H):m+7*(C-H),he=t?a.canvas.width/2:f+3,J=t?"center":"left";p(j,he,ee,H,1,J),p("KIT "+h(te+1)+" / 56",he,t?ee+7*H+18:P,e?4:3,2,J)}let[L,q,V,ie,B,Y]=n.rows;function ne(re,te){let[j,H]=oy(re,te[1],re.mix);a=r,d(0,0,r.canvas.width,r.canvas.height,0),y(re.macros,j,re.mix.manual);for(let[ee,he]of re.sounds.entries()){let J=q+V*ee,w=ie-L-56-24,T=(he[0].length*6-1)*4>w?3:4;p(he[0],L+56,J+(T===3?4:0),T),p("M"+(he[5]+1),L+56,J+(e?50:40),3,1);for(let z=0;z<4;z++){let F=ie+B*z,b=H[4*ee+z],A=he[z+1];if(t&&A.length===8)for(let[I,E]of[...A].entries())p(E,F+I*16,J+1,3,1);else p(A,F,J+1,3,1);let k=J+(e?49:39);p(b+"%",F,k,3),g(F+78,k+7,Y-78,b)}}}function de(re,te,j){let H=o.length===128?0:j*128,ee=f,he=x,J=re.looping?void 0:sy(re.fill,j,re.mix.mask,e),w=J?.rise??0,T=M+Math.round((Math.floor((x-m)/S)-M)*w),z=m+Math.round((x-m)*.55),F=!re.looping&&j>=re.frames-2;if(!J&&!F&&R(re,te),F&&j===re.frames-2)for(let A=0;A<64;A++)d(ee+A*_,z,_-2,S-2,2);else if(!F){let A=J?.energy??0,k=e?.63:.72,I=E=>{let N=k+(1-k)*Math.min(1,E/215+.33*A);return Math.round((T-1)*((1-w)*E/255+w*N))};for(let E=0;E<64;E++){let N=ee+E*_,K=I(o[H+E]),D=I(o[H+64+E]),X=_-(w?2:e?3:4),Z=S-(w?2:e?3:2);for(let oe=0;oe<K;oe++){let fe=he-(oe+1)*S,be=J?.crest((E-31.5)/32,(fe+Z/2-z)/(x-m)*1.65);d(N,fe,X,Z,be?2:1)}D&&d(N,he-(D+1)*S,X,Z,2)}if(J){let E=J.scale,N=ee+Math.round((v-Pn.width*E)/2),K=z-Math.round(Pn.height*E/2),D=X=>Math.round(X*E);for(let X=0;X<Pn.pixels.length;X++){if(!Pn.pixels[X])continue;let Z=X%Pn.width,oe=Math.floor(X/Pn.width);d(N+D(Z),K+D(oe),D(Z+1)-D(Z),D(oe+1)-D(oe),0)}}}let b=[[0,"31 Hz"],[14,"125"],[28,"500"],[42,"2k"],[53,"6k"],[63,"16k"]];for(let[A,k]of b){let I=ee+A*_;p(k,I+(A===0?0:A===63?_-3:Math.floor(_/2)),he+9,3,2,A===0?"left":A===63?"right":"center")}}let $,ce;function ae(re,te,j,H,ee,he){if(he){a=s[c^=1],a.fillStyle="#000",a.fillRect(0,0,n.width,n.height),u[1]=vi[te%vi.length];let I=e?10:8,E=(n.width-Pn.width*I)/2,N=e?158:530;for(let[K,D]of Pn.pixels.entries())D&&d(E+K%Pn.width*I,N+Math.floor(K/Pn.width)*I,I,I);return a.canvas}u[1]=vi[te%vi.length],o=H;let J=j*1470,w=J+735;(ee!==l||$!==re||ce!==re.mix.revision)&&(l=ee,$=re,ce=re.mix.revision,ne(re,ee)),a=s[c^=1],a.drawImage(r.canvas,0,0);let T=Math.min(63,Math.floor(w*64/re.samples)),z=Math.floor(T/16),F=Array(9).fill(null);for(let I of re.hits)I[0]<J+1470&&(F[I[1]]=I);de(re,te,j);let[b,A,k]=e?[52,650,11]:[64,584,15];for(let I=0;I<64;I++){let E=b+I*k+Math.floor(I/16)*0;I===T?d(E,A-6,k-3,18,2):d(E,A+(I%4?2:0),k-4,I%4?4:8,I<T?1:2)}for(let I=0;I<9;I++){let E=q+I*V;if(re.mix.mask&1<<I){a.globalAlpha=.74,d(L-3,E-4,ie+B*3+Y-L+6,V-12,0),a.globalAlpha=1,d(L,E,38,30,2),p("M",L+12,E+5,3,0),d(L+52,E+35,ie-L-55,40,0),p("MUTED",L+56,E+(e?50:40),3,2);continue}let N=F[I],K=N?Math.max(0,1-Math.max(0,w-N[0])/10200):0,D=N?Math.ceil(K*(N[2]/127)**.5*64):0;D>0?d(L+1,E+64-D,38,D,K>.7?2:1):d(L+1,E+62,38,2),K>.24&&d(L+1,E,38,30,1),p(h(I+1),L+4,E+5,3,K>.24?0:1);let X=e?15:12;for(let Z=0;Z<16;Z++){let oe=16*z+Z,fe=re.grid[I][oe],be=fe?5+Math.round(fe*15/127):3,Ee=L+106+X*Z,_e=E+(e?70:60);d(Ee,_e-be,X-4,be,fe?2:1),T===oe&&d(Ee-1,_e+4,X-2,4,2)}}return a.canvas}return ae}var Pn,IC,DC,vi,cy,Dd=Nt(()=>{Rd();Pd();Id();ly();Pn=Ml(),IC={\u00C9:"02041f101e10101f",A:"0e11111f111111",B:"1e11111e11111e",C:"0f10101010100f",D:"1e11111111111e",E:"1f10101e10101f",F:"1f10101e101010",G:"0f10101311110f",H:"1111111f111111",I:"0e04040404040e",J:"0702020212120c",K:"11121418141211",L:"1010101010101f",M:"111b1515111111",N:"11191915131311",O:"0e11111111110e",P:"1e11111e101010",Q:"0e11111115120d",R:"1e11111e141211",S:"0f10100e01011e",T:"1f040404040404",U:"1111111111110e",V:"111111110a0a04",W:"1111111515150a",X:"11110a040a1111",Y:"11110a04040404",Z:"1f01020408101f",a:"00000e010f110f",b:"10101e1111111e",c:"00000f1010100f",d:"01010f1111110f",e:"00000e111f100e",f:"0608081e080808",g:"00000f11110f010e",h:"10101e11111111",i:"04000c0404040e",j:"020006020202120c",k:"101011121c1211",l:"0c04040404040e",m:"00001a15151515",n:"00001e11111111",o:"00000e1111110e",p:"00001e11111e1010",q:"00000f11110f0101",r:"00001619101010",s:"00000f100e011e",t:"08081e08080906",u:"0000111111110f",v:"00001111110a04",w:"0000111115150a",x:"0000110a040a11",y:"00001111110f010e",z:"00001f0204081f",0:"0e11131519110e",1:"040c040404040e",2:"0e11010204081f",3:"1e01010e01011e",4:"02060a121f0202",5:"1f10101e01011e",6:"0e10101e11110e",7:"1f010204080808",8:"0e11110e11110e",9:"0e11110f01010e",".":"00000000000606","/":"01010204081010","\u2013":"0000001f000000","-":"0000000e000000","+":"0004041f040400",":":"00060600060600","%":"19190204081313","&":"0c12140815120d","!":"04040404040004",",":"0000000000060604",">":"00100804081000","<":"00010204020100","?":"0e110102040004"},DC=new Map(Object.entries(IC).map(([t,e])=>{let n=[];for(let[i,r]of e.match(/../g).entries()){let s=Number.parseInt(r,16);for(let a=0;a<5;a++)s&16>>a&&n.push([a,i])}return[t,n]})),vi=["#aeff32","#ff8555","#6ce4ef","#f99ce5","#ffd95c","#8abfff","#78edda","#fca1aa","#c19bff","#ffb134"],cy=82+133/2});function hy({notes:t,samples:e,bpm:n,moves:i,fill:r}){let s=e/64,a=Array.from({length:64},()=>new Array(4).fill(null)),o=Array.from({length:9},()=>new Array(64).fill(0));return{hits:t.map(([c,u,h])=>{let d=Math.min(8,Math.floor((u-36)/6)),p=Math.min(63,Math.round(c/s)),g=[0,1,2,2,3,3,3,3,3][d];if(a[p][g]&&(g=a[p].indexOf(null)),g<0)throw new Error("Too many notes on step "+p);let y="C- C# D- D# E- F- F# G- G# A- A# B-".split(" ")[u%12]+Math.floor(u/12),f=m=>Math.round(m).toString().padStart(3);return a[p][g]=[y,"S1","m"+f(Math.max(0,c/s-p)*100),"V"+f(h*100/127)],o[d][p]=h,[c,d,h]}),grid:o,fill:ry(t,r),rows:a,notes:t,samples:e,bpm:n,moves:i,frames:Math.ceil(e/1470)}}function dy(){let t=document.createElement("canvas");t.width=800,t.height=480;let e=t.getContext("2d",{alpha:!1}),n=(u,h,d,p="#fff",g=17,y="left")=>{e.fillStyle=p,e.font="bold "+g+"px Menlo, monospace",e.textAlign=y,e.textBaseline="middle",e.fillText(d,u,h)};function i(u,h,d,p,g){e.fillStyle=g,e.fillRect(u,h,d,p)}let r=u=>String(u).padStart(2,"0"),s=["#00e8be","#fef749","#bb58f1","#57f1ff"],a=["#003933","#453b1b","#321f3a","#183744"],o,l,c;return({rows:u,samples:h,bpm:d},p,g)=>{let y=Math.min(63,Math.floor((p+.5)*1470*64/h)),f=Math.floor(g);if(u===o&&y===l&&f===c)return null;o=u,l=y,c=f,i(0,0,800,480,"#080808"),n(6,14,"Pattern 1"),n(194,14,"S1  DRMS","#fef749"),n(536,14,d+".0 BPM"),n(676,14,"\u25B6","#30cb3f"),n(701,14,"00:"+r(Math.floor(f/60)%60)+":"+r(f%60)),i(0,27,800,1,"#575757");for(let m=0;m<15;m++){let v=28+m*26,x=(y+m+57)%64;x%4===0&&i(0,v,800,26,"#161616"),m===7&&(i(0,v,800,26,"black"),i(28,v,185,26,"#30cb3f"),i(71,v+2,140,22,"black"));for(let _ of[13,786])n(_,v+13,r(x+1),m===7?"white":"#979797",17,"center");u[x].forEach((_,S)=>{let M=27+S*186;i(M,v,2,26,"black"),(_??["---","--","m---","V---"]).forEach((P,R)=>n(M+[8,52,86,140][R],v+13,P,m===7&&!S&&!R?"white":(_?s:a)[R],R===3?17:18))})}return["Pattern","Length","Step jump","Fill","Preview","Undo","Redo","More"].forEach((m,v)=>{let x=[0,1,2,4,7].includes(v),_=v*100;i(_+1,424,98,56,x?"#282828":"#171717"),n(_+50,v<3?440:450,m,x?"white":"#717171",15,"center"),v<3&&n(_+50,462,["1","64","1"][v],"white",17,"center")}),t}}var Nd=Nt(()=>{Pd()});function af(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function ya(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Ox(){let t=ya("canvas");return t.style.display="block",t}function of(...t){let e="THREE."+t.shift();as?as("log",e,...t):console.log(e,...t)}function ke(...t){let e="THREE."+t.shift();as?as("warn",e,...t):console.warn(e,...t)}function Ke(...t){let e="THREE."+t.shift();as?as("error",e,...t):console.error(e,...t)}function os(...t){let e=t.join(" ");e in yy||(yy[e]=!0,ke(...t))}function Bx(t,e,n){return new Promise(function(i,r){setTimeout(function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}},n)})}function yr(){let t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,n=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Ut[255&t]+Ut[t>>8&255]+Ut[t>>16&255]+Ut[t>>24&255]+"-"+Ut[255&e]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[63&n|128]+Ut[n>>8&255]+"-"+Ut[n>>16&255]+Ut[n>>24&255]+Ut[255&i]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]).toLowerCase()}function $e(t,e,n){return Math.max(e,Math.min(n,t))}function hp(t,e){return(t%e+e)%e}function da(t,e,n){return(1-n)*t+n*e}function ns(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Vt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(4294967295*t);case Uint16Array:return Math.round(65535*t);case Uint8Array:return Math.round(255*t);case Int32Array:return Math.round(2147483647*t);case Int16Array:return Math.round(32767*t);case Int8Array:return Math.round(127*t);default:throw new Error("Invalid component type.")}}function UC(){let t={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(r,s,a){return this.enabled!==!1&&s!==a&&s&&a&&(this.spaces[s].transfer===rt&&(r.r=$n(r.r),r.g=$n(r.g),r.b=$n(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(r.r=rs(r.r),r.g=rs(r.g),r.b=rs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?ga:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return os("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return os("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[ir]:{primaries:e,whitePoint:i,transfer:ga,toXYZ:_y,fromXYZ:My,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:_y,fromXYZ:My,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),t}function $n(t){return t<.04045?.0773993808*t:Math.pow(.9478672986*t+.0521327014,2.4)}function rs(t){return t<.0031308?12.92*t:1.055*Math.pow(t,.41666)-.055}function kd(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?tc.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}function Bd(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){Qi.fromArray(t,s);let o=r.x*Math.abs(Qi.x)+r.y*Math.abs(Qi.y)+r.z*Math.abs(Qi.z),l=e.dot(Qi),c=n.dot(Qi),u=i.dot(Qi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function Jd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+6*(e-t)*n:n<.5?e:n<2/3?t+6*(e-t)*(2/3-n):t}function XC(){let t=new ArrayBuffer(4),e=new Float32Array(t),n=new Uint32Array(t),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[256|l]=32768,r[l]=24,r[256|l]=24):c<-14?(i[l]=1024>>-c-14,i[256|l]=1024>>-c-14|32768,r[l]=-c-1,r[256|l]=-c-1):c<=15?(i[l]=c+15<<10,i[256|l]=c+15<<10|32768,r[l]=13,r[256|l]=13):c<128?(i[l]=31744,i[256|l]=64512,r[l]=24,r[256|l]=24):(i[l]=31744,i[256|l]=64512,r[l]=13,r[256|l]=13)}let s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;!(8388608&c);)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:n,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function zl(t,e,n,i,r,s,a,o,l,c){t.getVertexPosition(o,Ul),t.getVertexPosition(l,Fl),t.getVertexPosition(c,kl);let u=(function(h,d,p,g,y,f,m,v){let x;if(x=d.side===1?g.intersectTriangle(m,f,y,!0,v):g.intersectTriangle(y,f,m,d.side===0,v),x===null)return null;Bl.copy(v),Bl.applyMatrix4(h.matrixWorld);let _=p.ray.origin.distanceTo(Bl);return _<p.near||_>p.far?null:{distance:_,point:Bl.clone(),object:h}})(t,e,n,i,Ul,Fl,kl,Dy);if(u){let h=new W;Yn.getBarycoord(Dy,Ul,Fl,kl,h),r&&(u.uv=Yn.getInterpolatedAttribute(r,o,l,c,h,new Me)),s&&(u.uv1=Yn.getInterpolatedAttribute(s,o,l,c,h,new Me)),a&&(u.normal=Yn.getInterpolatedAttribute(a,o,l,c,h,new W),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new W,materialIndex:0};Yn.getNormal(Ul,Fl,kl,d.normal),u.face=d,u.barycoord=h}return u}function xr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function zt(t){let e={};for(let n=0;n<t.length;n++){let i=xr(t[n]);for(let r in i)e[r]=i[r]}return e}function lf(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}function By(t,e,n,i,r,s,a){let o=pp.distanceSqToPoint(t);if(o<n){let l=new W;pp.closestPointToPoint(t,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function cf(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let d=(a-s)/c-(o-s)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;d*=u,p*=u,r(a,o,d,p)},calc:function(s){let a=s*s;return t+e*s+n*a+i*(a*s)}}}function zy(t,e,n,i,r){let s=.5*(i-e),a=.5*(r-n),o=t*t;return(2*n-2*i+s+a)*(t*o)+(-3*n+3*i-2*s-a)*o+s*t+n}function pa(t,e,n,i){return(function(r,s){let a=1-r;return a*a*s})(t,e)+(function(r,s){return 2*(1-r)*r*s})(t,n)+(function(r,s){return r*r*s})(t,i)}function fa(t,e,n,i,r){return(function(s,a){let o=1-s;return o*o*o*a})(t,e)+(function(s,a){let o=1-s;return 3*o*o*s*a})(t,n)+(function(s,a){return 3*(1-s)*s*s*a})(t,i)+(function(s,a){return s*s*s*a})(t,r)}function eR(t,e,n=2){let i=e&&e.length,r=i?e[0]*n:t.length,s=Vy(t,0,r,n,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=(function(u,h,d,p){let g=[];for(let y=0,f=h.length;y<f;y++){let m=Vy(u,h[y]*p,y<f-1?h[y+1]*p:u.length,p,!1);m===m.next&&(m.steiner=!0),g.push(lR(m))}g.sort(sR);for(let y=0;y<g.length;y++)d=aR(g[y],d);return d})(t,e,s,n)),t.length>80*n){o=t[0],l=t[1];let u=o,h=l;for(let d=n;d<r;d+=n){let p=t[d],g=t[d+1];p<o&&(o=p),g<l&&(l=g),p>u&&(u=p),g>h&&(h=g)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Ia(s,a,n,o,l,c,0),a}function Vy(t,e,n,i,r){let s;if(r===(function(a,o,l,c){let u=0;for(let h=o,d=l-c;h<l;h+=c)u+=(a[d]-a[h])*(a[h+1]+a[d+1]),d=h;return u})(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=Gy(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=Gy(a/i|0,t[a],t[a+1],s);return s&&ds(s,s.next)&&(Na(s),s=s.next),s}function ur(t,e){if(!t)return t;e||(e=t);let n,i=t;do if(n=!1,i.steiner||!ds(i,i.next)&&mt(i.prev,i,i.next)!==0)i=i.next;else{if(Na(i),i=e=i.prev,i===i.next)break;n=!0}while(n||i!==e);return e}function Ia(t,e,n,i,r,s,a){if(!t)return;!a&&s&&(function(l,c,u,h){let d=l;do d.z===0&&(d.z=fp(d.x,d.y,c,u,h)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let g,y=1;do{let f,m=p;p=null;let v=null;for(g=0;m;){g++;let x=m,_=0;for(let M=0;M<y&&(_++,x=x.nextZ,x);M++);let S=y;for(;_>0||S>0&&x;)_!==0&&(S===0||!x||m.z<=x.z)?(f=m,m=m.nextZ,_--):(f=x,x=x.nextZ,S--),v?v.nextZ=f:p=f,f.prevZ=v,v=f;m=x}v.nextZ=null,y*=2}while(g>1)})(d)})(t,i,r,s);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(s?nR(t,i,r,s):tR(t))e.push(l.i,t.i,c.i),Na(t),t=c.next,o=c.next;else if((t=c)===o){a?a===1?Ia(t=iR(ur(t),e),e,n,i,r,s,2):a===2&&rR(t,e,n,i,r,s):Ia(ur(t),e,n,i,r,s,1);break}}}function tR(t){let e=t.prev,n=t,i=t.next;if(mt(e,n,i)>=0)return!1;let r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,u=Math.min(r,s,a),h=Math.min(o,l,c),d=Math.max(r,s,a),p=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=p&&ha(r,o,s,l,a,c,g.x,g.y)&&mt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function nR(t,e,n,i){let r=t.prev,s=t,a=t.next;if(mt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,u=r.y,h=s.y,d=a.y,p=Math.min(o,l,c),g=Math.min(u,h,d),y=Math.max(o,l,c),f=Math.max(u,h,d),m=fp(p,g,e,n,i),v=fp(y,f,e,n,i),x=t.prevZ,_=t.nextZ;for(;x&&x.z>=m&&_&&_.z<=v;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=f&&x!==r&&x!==a&&ha(o,u,l,h,c,d,x.x,x.y)&&mt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=p&&_.x<=y&&_.y>=g&&_.y<=f&&_!==r&&_!==a&&ha(o,u,l,h,c,d,_.x,_.y)&&mt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=m;){if(x.x>=p&&x.x<=y&&x.y>=g&&x.y<=f&&x!==r&&x!==a&&ha(o,u,l,h,c,d,x.x,x.y)&&mt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=y&&_.y>=g&&_.y<=f&&_!==r&&_!==a&&ha(o,u,l,h,c,d,_.x,_.y)&&mt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function iR(t,e){let n=t;do{let i=n.prev,r=n.next.next;!ds(i,r)&&Hx(i,n,n.next,r)&&Da(i,r)&&Da(r,i)&&(e.push(i.i,n.i,r.i),Na(n),Na(n.next),n=t=r),n=n.next}while(n!==t);return ur(n)}function rR(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&cR(a,o)){let l=Wx(a,o);return a=ur(a,a.next),l=ur(l,l.next),Ia(a,e,n,i,r,s,0),void Ia(l,e,n,i,r,s,0)}o=o.next}a=a.next}while(a!==t)}function sR(t,e){let n=t.x-e.x;return n===0&&(n=t.y-e.y,n===0)&&(n=(t.next.y-t.y)/(t.next.x-t.x)-(e.next.y-e.y)/(e.next.x-e.x)),n}function aR(t,e){let n=(function(r,s){let a=s,o=r.x,l=r.y,c,u=-1/0;if(ds(r,a))return a;do{if(ds(r,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let y=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(y<=o&&y>u&&(u=y,c=a.x<a.next.x?a:a.next,y===o))return c}a=a.next}while(a!==s);if(!c)return null;let h=c,d=c.x,p=c.y,g=1/0;a=c;do{if(o>=a.x&&a.x>=d&&o!==a.x&&Gx(l<p?o:u,l,d,p,l<p?u:o,l,a.x,a.y)){let y=Math.abs(l-a.y)/(o-a.x);Da(a,r)&&(y<g||y===g&&(a.x>c.x||a.x===c.x&&oR(c,a)))&&(c=a,g=y)}a=a.next}while(a!==h);return c})(t,e);if(!n)return e;let i=Wx(n,t);return ur(i,i.next),ur(n,n.next)}function oR(t,e){return mt(t.prev,t,e.prev)<0&&mt(e.next,t,t.next)<0}function fp(t,e,n,i,r){return(t=1431655765&((t=858993459&((t=252645135&((t=16711935&((t=(t-n)*r|0)|t<<8))|t<<4))|t<<2))|t<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*r|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function lR(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function Gx(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function ha(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&Gx(t,e,n,i,r,s,a,o)}function cR(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!(function(n,i){let r=n;do{if(r.i!==n.i&&r.next.i!==n.i&&r.i!==i.i&&r.next.i!==i.i&&Hx(r,r.next,n,i))return!0;r=r.next}while(r!==n);return!1})(t,e)&&(Da(t,e)&&Da(e,t)&&(function(n,i){let r=n,s=!1,a=(n.x+i.x)/2,o=(n.y+i.y)/2;do r.y>o!=r.next.y>o&&r.next.y!==r.y&&a<(r.next.x-r.x)*(o-r.y)/(r.next.y-r.y)+r.x&&(s=!s),r=r.next;while(r!==n);return s})(t,e)&&(mt(t.prev,t,e.prev)||mt(t,e.prev,e))||ds(t,e)&&mt(t.prev,t,t.next)>0&&mt(e.prev,e,e.next)>0)}function mt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function ds(t,e){return t.x===e.x&&t.y===e.y}function Hx(t,e,n,i){let r=Kl(mt(t,e,n)),s=Kl(mt(t,e,i)),a=Kl(mt(n,i,t)),o=Kl(mt(n,i,e));return r!==s&&a!==o||!(r!==0||!$l(t,n,e))||!(s!==0||!$l(t,i,e))||!(a!==0||!$l(n,t,i))||!(o!==0||!$l(n,e,i))}function $l(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Kl(t){return t>0?1:t<0?-1:0}function Da(t,e){return mt(t.prev,t,t.next)<0?mt(t,e,t.next)>=0&&mt(t,t.prev,e)>=0:mt(t,e,t.prev)<0||mt(t,t.next,e)<0}function Wx(t,e){let n=mp(t.i,t.x,t.y),i=mp(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function Gy(t,e,n,i){let r=mp(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Na(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function mp(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hy(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function Wy(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}function jy(t,e,n){let i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`;return n.has(i)!==!0&&n.has(r)!==!0&&(n.add(i),n.add(r),!0)}function Zl(t,e){return t&&t.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t):t}function hR(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function hf(t,e,n,i){let r=(function(s){switch(s){case ii:case Mp:return{byteLength:1,components:1};case vs:case Sp:case gr:return{byteLength:2,components:1};case Qc:case eu:return{byteLength:2,components:4};case mr:case Jc:case Sn:return{byteLength:4,components:1};case wp:case Tp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)})(i);switch(n){case 1021:return t*e;case tu:case nu:return t*e/r.components*r.byteLength;case 1030:case 1031:return t*e*2/r.components*r.byteLength;case 1022:return t*e*3/r.components*r.byteLength;case wn:case 1033:return t*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}var Xy,vp,qy,yp,Yy,Fn,fs,tn,kn,ti,Fa,pr,xp,bp,$y,ms,Ky,Zy,Jy,Qy,ex,tx,nx,ix,rx,sx,ax,ox,lx,cx,ux,hx,dx,px,fx,Gc,Hc,Wc,ka,jc,Xc,qc,Yc,mx,gx,vx,ni,yx,xx,bx,_x,Mx,Sx,wx,_p,gs,fr,$c,Kc,Oa,ss,Ei,Ql,Un,Tx,Ba,jt,Zc,Mn,ii,Mp,Sp,vs,Jc,mr,Sn,gr,Qc,eu,ys,wp,Tp,Ex,Ax,wn,za,Va,tu,nu,Ep,Ap,Cp,iu,ru,su,au,Rp,Pp,Lp,Ip,Dp,Np,Up,Fp,kp,Op,Bp,zp,Vp,Gp,Hp,Wp,jp,Xp,qp,Yp,$p,Kp,Zp,Jp,Qp,ef,tf,nf,ma,ec,Jl,op,lp,cp,Cx,Rx,Px,vr,Kt,ir,ga,rt,nr,Lx,Ix,Dx,rf,Nx,Ux,Fx,kx,up,sf,Kn,va,yy,as,Zn,Ut,xy,is,ls,Ii,Me,Qt,W,Ud,by,Ge,Fd,_y,My,nt,Wr,tc,FC,cs,kC,Od,yt,ot,nc,on,xa,ic,ln,Hn,xn,Tl,jr,Xr,qr,yi,xi,Ji,sa,El,Al,Qi,OC,aa,zd,cn,Wn,Vd,Cl,bi,Gd,Rl,Hd,rr,Ue,Yr,bn,BC,zC,_i,Pl,Yt,Sy,wy,un,ba,VC,Ty,$r,jn,Ll,oa,GC,HC,Ey,Ay,Cy,Ry,WC,Kr,Wd,Jt,_n,Xn,jd,qn,Zr,Jr,Py,Xd,qd,Yd,$d,Kd,Zd,Yn,zx,Mi,Il,tt,Ft,jC,Ai,hn,FP,Mt,Dl,qC,Ot,_a,Ma,Ne,YC,sn,Qd,Qr,$t,la,It,at,Ly,er,Nl,Iy,Ul,Fl,kl,ep,Ol,Dy,Bl,gt,Jn,Vx,At,Ci,Si,Ny,Uy,kt,es,rc,Sa,sc,an,$C,us,sr,kP,OP,BP,zP,VP,GP,HP,WP,jP,XP,qP,YP,$P,KP,ZP,JP,QP,e5,t5,n5,i5,r5,s5,a5,ar,o5,l5,Qn,ts,Fy,Vl,ky,KC,ca,ua,wa,tp,ZC,JC,Dn,tr,QC,Gl,or,Ln,In,ac,dp,c5,u5,h5,d5,p5,f5,m5,g5,v5,y5,x5,b5,_5,M5,S5,w5,T5,E5,A5,C5,oc,Oy,pp,Hl,Wl,Ta,lr,cr,Ea,lc,cc,ei,uc,Ri,hc,jl,Xl,np,ql,dc,en,hs,pc,Yl,ip,rp,sp,fc,Aa,mc,Ca,gc,Ra,Pa,La,vc,yc,Pi,Li,gp,Nn,hr,uR,xc,ps,bc,Bt,_c,Mc,Sc,wc,Tc,Ec,Ac,Cc,R5,Rc,Pc,dr,Lc,Ic,Dc,Zt,wi,Nc,Uc,Fc,Ua,Ti,kc,Oc,jx,Bc,P5,L5,I5,D5,N5,U5,zc,F5,k5,O5,Vc,B5,z5,V5,G5,H5,W5,j5,X5,q5,uf,dR,ap,pR,fR,mR,ct,Y5,$5,K5,Z5,J5,Q5,eL,tL,nL,iL,rL,sL,aL,oL,lL,cL,uL,hL,dL,pL,fL,mL,gL,vL,df=Nt(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */Xy=0,vp=1,qy=2,yp=1,Yy=2,Fn=3,fs=0,tn=1,kn=2,ti=0,Fa=1,pr=2,xp=3,bp=4,$y=5,ms=100,Ky=101,Zy=102,Jy=103,Qy=104,ex=200,tx=201,nx=202,ix=203,rx=204,sx=205,ax=206,ox=207,lx=208,cx=209,ux=210,hx=211,dx=212,px=213,fx=214,Gc=0,Hc=1,Wc=2,ka=3,jc=4,Xc=5,qc=6,Yc=7,mx=0,gx=1,vx=2,ni=0,yx=1,xx=2,bx=3,_x=4,Mx=5,Sx=6,wx=7,_p=300,gs=301,fr=302,$c=303,Kc=304,Oa=306,ss=1e3,Ei=1001,Ql=1002,Un=1003,Tx=1004,Ba=1005,jt=1006,Zc=1007,Mn=1008,ii=1009,Mp=1010,Sp=1011,vs=1012,Jc=1013,mr=1014,Sn=1015,gr=1016,Qc=1017,eu=1018,ys=1020,wp=35902,Tp=35899,Ex=1021,Ax=1022,wn=1023,za=1026,Va=1027,tu=1028,nu=1029,Ep=1030,Ap=1031,Cp=1033,iu=33776,ru=33777,su=33778,au=33779,Rp=35840,Pp=35841,Lp=35842,Ip=35843,Dp=36196,Np=37492,Up=37496,Fp=37808,kp=37809,Op=37810,Bp=37811,zp=37812,Vp=37813,Gp=37814,Hp=37815,Wp=37816,jp=37817,Xp=37818,qp=37819,Yp=37820,$p=37821,Kp=36492,Zp=36494,Jp=36495,Qp=36283,ef=36284,tf=36285,nf=36286,ma=2300,ec=2301,Jl=2302,op=2400,lp=2401,cp=2402,Cx=3201,Rx=0,Px=1,vr="",Kt="srgb",ir="srgb-linear",ga="linear",rt="srgb",nr=7680,Lx=512,Ix=513,Dx=514,rf=515,Nx=516,Ux=517,Fx=518,kx=519,up=35044,sf="300 es",Kn=2e3,va=2001;yy={},as=null;Zn=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xy=1234567,is=Math.PI/180,ls=180/Math.PI;Ii={DEG2RAD:is,RAD2DEG:ls,generateUUID:yr,clamp:$e,euclideanModulo:hp,mapLinear:function(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)},inverseLerp:function(t,e,n){return t!==e?(n-t)/(e-t):0},lerp:da,damp:function(t,e,n,i){return da(t,e,1-Math.exp(-n*i))},pingpong:function(t,e=1){return e-Math.abs(hp(t,2*e)-e)},smoothstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*(3-2*t)},smootherstep:function(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e))*t*t*(t*(6*t-15)+10)},randInt:function(t,e){return t+Math.floor(Math.random()*(e-t+1))},randFloat:function(t,e){return t+Math.random()*(e-t)},randFloatSpread:function(t){return t*(.5-Math.random())},seededRandom:function(t){t!==void 0&&(xy=t);let e=xy+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(t){return t*is},radToDeg:function(t){return t*ls},isPowerOfTwo:function(t){return!(t&t-1)&&t!==0},ceilPowerOfTwo:function(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))},floorPowerOfTwo:function(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))},setQuaternionFromProperEuler:function(t,e,n,i,r){let s=Math.cos,a=Math.sin,o=s(n/2),l=a(n/2),c=s((e+i)/2),u=a((e+i)/2),h=s((e-i)/2),d=a((e-i)/2),p=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":t.set(o*u,l*h,l*d,o*c);break;case"YZY":t.set(l*d,o*u,l*h,o*c);break;case"ZXZ":t.set(l*h,l*d,o*u,o*c);break;case"XZX":t.set(o*u,l*g,l*p,o*c);break;case"YXY":t.set(l*p,o*u,l*g,o*c);break;case"ZYZ":t.set(l*g,l*p,o*u,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}},normalize:Vt,denormalize:ns},Me=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=$e(this.x,e.x,n.x),this.y=$e(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=$e(this.x,e,n),this.y=$e(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],d=s[a+0],p=s[a+1],g=s[a+2],y=s[a+3];if(o<=0)return e[n+0]=l,e[n+1]=c,e[n+2]=u,void(e[n+3]=h);if(o>=1)return e[n+0]=d,e[n+1]=p,e[n+2]=g,void(e[n+3]=y);if(h!==y||l!==d||c!==p||u!==g){let f=l*d+c*p+u*g+h*y;f<0&&(d=-d,p=-p,g=-g,y=-y,f=-f);let m=1-o;if(f<.9995){let v=Math.acos(f),x=Math.sin(v);m=Math.sin(m*v)/x,l=l*m+d*(o=Math.sin(o*v)/x),c=c*m+p*o,u=u*m+g*o,h=h*m+y*o}else{l=l*m+d*o,c=c*m+p*o,u=u*m+g*o,h=h*m+y*o;let v=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=v,c*=v,u*=v,h*=v}}e[n]=l,e[n+1]=c,e[n+2]=u,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],d=s[a+1],p=s[a+2],g=s[a+3];return e[n]=o*g+u*h+l*p-c*d,e[n+1]=l*g+u*d+c*h-o*p,e[n+2]=c*g+u*p+o*d-l*h,e[n+3]=u*g-o*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),d=l(i/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"YXZ":this._x=d*u*h+c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"ZXY":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h-d*p*g;break;case"ZYX":this._x=d*u*h-c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h+d*p*g;break;case"YZX":this._x=d*u*h+c*p*g,this._y=c*p*h+d*u*g,this._z=c*u*g-d*p*h,this._w=c*u*h-d*p*g;break;case"XZY":this._x=d*u*h-c*p*g,this._y=c*p*h-d*u*g,this._z=c*u*g+d*p*h,this._w=c*u*h+d*p*g;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],u=n[6],h=n[10],d=i+o+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,u=n._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n<=0)return this;if(n>=1)return this.copy(e);let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,n=Math.sin(n*c)/u,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(by.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(by.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*n-s*r),h=2*(s*i-a*n);return this.x=n+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=$e(this.x,e.x,n.x),this.y=$e(this.y,e.y,n.y),this.z=$e(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=$e(this.x,e,n),this.y=$e(this.y,e,n),this.z=$e(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ud.copy(this).projectOnVector(e),this.sub(Ud)}reflect(e){return this.sub(Ud.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,4*n)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,3*n)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=2*Math.random()-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ud=new W,by=new Qt,Ge=class t{constructor(e,n,i,r,s,a,o,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=n,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],d=i[2],p=i[5],g=i[8],y=r[0],f=r[3],m=r[6],v=r[1],x=r[4],_=r[7],S=r[2],M=r[5],C=r[8];return s[0]=a*y+o*v+l*S,s[3]=a*f+o*x+l*M,s[6]=a*m+o*_+l*C,s[1]=c*y+u*v+h*S,s[4]=c*f+u*x+h*M,s[7]=c*m+u*_+h*C,s[2]=d*y+p*v+g*S,s[5]=d*f+p*x+g*M,s[8]=d*m+p*_+g*C,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return n*a*u-n*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,d=o*l-u*s,p=c*s-a*l,g=n*h+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=h*y,e[1]=(r*c-u*i)*y,e[2]=(o*i-r*a)*y,e[3]=d*y,e[4]=(u*n-r*l)*y,e[5]=(r*s-o*n)*y,e[6]=p*y,e[7]=(i*l-c*n)*y,e[8]=(a*n-i*s)*y,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Fd.makeScale(e,n)),this}rotate(e){return this.premultiply(Fd.makeRotation(-e)),this}translate(e,n){return this.premultiply(Fd.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fd=new Ge,_y=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),My=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt=UC();tc=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Wr===void 0&&(Wr=ya("canvas")),Wr.width=e.width,Wr.height=e.height;let r=Wr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Wr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=ya("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=255*$n(s[a]/255);return i.putImageData(r,0,0),n}if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(255*$n(n[i]/255)):n[i]=$n(n[i]);return{data:n,width:e.width,height:e.height}}return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},FC=0,cs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:FC++}),this.uuid=yr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(kd(r[a].image)):s.push(kd(r[a]))}else s=kd(r);i.url=s}return n||(e.images[this.uuid]=i),i}};kC=0,Od=new W,yt=class t extends Zn{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=t.DEFAULT_ANISOTROPY,u=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kC++}),this.uuid=yr(),this.name="",this.source=new cs(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Od).x}get height(){return this.source.getSize(Od).y}get depth(){return this.source.getSize(Od).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){ke(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];r!==void 0?r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i:ke(`Texture.setValues(): property '${n}' does not exist.`)}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_p)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ss:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case Ql:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ss:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case Ql:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yt.DEFAULT_IMAGE=null,yt.DEFAULT_MAPPING=_p,yt.DEFAULT_ANISOTROPY=1;ot=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],g=l[9],y=l[2],f=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-y)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+y)<.1&&Math.abs(g+f)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(c+1)/2,_=(p+1)/2,S=(m+1)/2,M=(u+d)/4,C=(h+y)/4,P=(g+f)/4;return x>_&&x>S?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=M/i,s=C/i):_>S?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=M/r,s=P/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=C/s,r=P/s),this.set(i,r,s,n),this}let v=Math.sqrt((f-g)*(f-g)+(h-y)*(h-y)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(f-g)/v,this.y=(h-y)/v,this.z=(d-u)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=$e(this.x,e.x,n.x),this.y=$e(this.y,e.y,n.y),this.z=$e(this.z,e.z,n.z),this.w=$e(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=$e(this.x,e,n),this.y=$e(this.y,e,n),this.z=$e(this.z,e,n),this.w=$e(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nc=class extends Zn{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new ot(0,0,e,n),this.scissorTest=!1,this.viewport=new ot(0,0,e,n);let r={width:e,height:n,depth:i.depth},s=new yt(r);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let n={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new cs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends nc{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},xa=class extends yt{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Un,this.minFilter=Un,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ic=class extends yt{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Un,this.minFilter=Un,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ln=class{constructor(e=new W(1/0,1/0,1/0),n=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(xn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(xn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=xn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xn):xn.fromBufferAttribute(s,a),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tl.copy(i.boundingBox)),Tl.applyMatrix4(e.matrixWorld),this.union(Tl)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),El.subVectors(this.max,sa),jr.subVectors(e.a,sa),Xr.subVectors(e.b,sa),qr.subVectors(e.c,sa),yi.subVectors(Xr,jr),xi.subVectors(qr,Xr),Ji.subVectors(jr,qr);let n=[0,-yi.z,yi.y,0,-xi.z,xi.y,0,-Ji.z,Ji.y,yi.z,0,-yi.x,xi.z,0,-xi.x,Ji.z,0,-Ji.x,-yi.y,yi.x,0,-xi.y,xi.x,0,-Ji.y,Ji.x,0];return!!Bd(n,jr,Xr,qr,El)&&(n=[1,0,0,0,1,0,0,0,1],!!Bd(n,jr,Xr,qr,El)&&(Al.crossVectors(yi,xi),n=[Al.x,Al.y,Al.z],Bd(n,jr,Xr,qr,El)))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(xn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new W,new W,new W,new W,new W,new W,new W,new W],xn=new W,Tl=new ln,jr=new W,Xr=new W,qr=new W,yi=new W,xi=new W,Ji=new W,sa=new W,El=new W,Al=new W,Qi=new W;OC=new ln,aa=new W,zd=new W,cn=class{constructor(e=new W,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):OC.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);let n=aa.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=.5*(i-this.radius);this.center.addScaledVector(aa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(zd)),this.expandByPoint(aa.copy(e.center).sub(zd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wn=new W,Vd=new W,Cl=new W,bi=new W,Gd=new W,Rl=new W,Hd=new W,rr=class{constructor(e=new W,n=new W(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Wn.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,n),Wn.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Vd.copy(e).add(n).multiplyScalar(.5),Cl.copy(n).sub(e).normalize(),bi.copy(this.origin).sub(Vd);let s=.5*e.distanceTo(n),a=-this.direction.dot(Cl),o=bi.dot(this.direction),l=-bi.dot(Cl),c=bi.lengthSq(),u=Math.abs(1-a*a),h,d,p,g;if(u>0)if(h=a*l-o,d=a*o-l,g=s*u,h>=0)if(d>=-g)if(d<=g){let y=1/u;h*=y,d*=y,p=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-a*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(h=Math.max(0,-(a*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+d*(d+2*l)+c);else d=a>0?-s:s,h=Math.max(0,-(a*d+o)),p=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Vd).addScaledVector(Cl,d),p}intersectSphere(e,n){Wn.subVectors(e.center,this.origin);let i=Wn.dot(this.direction),r=Wn.dot(Wn)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0?!0:e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||s>r?null:((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||o>r?null:((o>i||i!=i)&&(i=o),(l<r||r!=r)&&(r=l),r<0?null:this.at(i>=0?i:r,n)))}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,n,i,r,s){Gd.subVectors(n,e),Rl.subVectors(i,e),Hd.crossVectors(Gd,Rl);let a,o=this.direction.dot(Hd);if(o>0){if(r)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}bi.subVectors(this.origin,e);let l=a*this.direction.dot(Rl.crossVectors(bi,Rl));if(l<0)return null;let c=a*this.direction.dot(Gd.cross(bi));if(c<0||l+c>o)return null;let u=-a*bi.dot(Hd);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class t{constructor(e,n,i,r,s,a,o,l,c,u,h,d,p,g,y,f){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,u,h,d,p,g,y,f)}set(e,n,i,r,s,a,o,l,c,u,h,d,p,g,y,f){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=p,m[7]=g,m[11]=y,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/Yr.setFromMatrixColumn(e,0).length(),s=1/Yr.setFromMatrixColumn(e,1).length(),a=1/Yr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=a*u,p=a*h,g=o*u,y=o*h;n[0]=l*u,n[4]=-l*h,n[8]=c,n[1]=p+g*c,n[5]=d-y*c,n[9]=-o*l,n[2]=y-d*c,n[6]=g+p*c,n[10]=a*l}else if(e.order==="YXZ"){let d=l*u,p=l*h,g=c*u,y=c*h;n[0]=d+y*o,n[4]=g*o-p,n[8]=a*c,n[1]=a*h,n[5]=a*u,n[9]=-o,n[2]=p*o-g,n[6]=y+d*o,n[10]=a*l}else if(e.order==="ZXY"){let d=l*u,p=l*h,g=c*u,y=c*h;n[0]=d-y*o,n[4]=-a*h,n[8]=g+p*o,n[1]=p+g*o,n[5]=a*u,n[9]=y-d*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let d=a*u,p=a*h,g=o*u,y=o*h;n[0]=l*u,n[4]=g*c-p,n[8]=d*c+y,n[1]=l*h,n[5]=y*c+d,n[9]=p*c-g,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,y=o*c;n[0]=l*u,n[4]=y-d*h,n[8]=g*h+p,n[1]=h,n[5]=a*u,n[9]=-o*u,n[2]=-c*u,n[6]=p*h+g,n[10]=d-y*h}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,y=o*c;n[0]=l*u,n[4]=-h,n[8]=c*u,n[1]=d*h+y,n[5]=a*u,n[9]=p*h-g,n[2]=g*h-p,n[6]=o*u,n[10]=y*h+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(BC,e,zC)}lookAt(e,n,i){let r=this.elements;return Yt.subVectors(e,n),Yt.lengthSq()===0&&(Yt.z=1),Yt.normalize(),_i.crossVectors(i,Yt),_i.lengthSq()===0&&(Math.abs(i.z)===1?Yt.x+=1e-4:Yt.z+=1e-4,Yt.normalize(),_i.crossVectors(i,Yt)),_i.normalize(),Pl.crossVectors(Yt,_i),r[0]=_i.x,r[4]=Pl.x,r[8]=Yt.x,r[1]=_i.y,r[5]=Pl.y,r[9]=Yt.y,r[2]=_i.z,r[6]=Pl.z,r[10]=Yt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],d=i[9],p=i[13],g=i[2],y=i[6],f=i[10],m=i[14],v=i[3],x=i[7],_=i[11],S=i[15],M=r[0],C=r[4],P=r[8],R=r[12],L=r[1],q=r[5],V=r[9],ie=r[13],B=r[2],Y=r[6],ne=r[10],de=r[14],$=r[3],ce=r[7],ae=r[11],re=r[15];return s[0]=a*M+o*L+l*B+c*$,s[4]=a*C+o*q+l*Y+c*ce,s[8]=a*P+o*V+l*ne+c*ae,s[12]=a*R+o*ie+l*de+c*re,s[1]=u*M+h*L+d*B+p*$,s[5]=u*C+h*q+d*Y+p*ce,s[9]=u*P+h*V+d*ne+p*ae,s[13]=u*R+h*ie+d*de+p*re,s[2]=g*M+y*L+f*B+m*$,s[6]=g*C+y*q+f*Y+m*ce,s[10]=g*P+y*V+f*ne+m*ae,s[14]=g*R+y*ie+f*de+m*re,s[3]=v*M+x*L+_*B+S*$,s[7]=v*C+x*q+_*Y+S*ce,s[11]=v*P+x*V+_*ne+S*ae,s[15]=v*R+x*ie+_*de+S*re,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14];return e[3]*(+s*l*h-r*c*h-s*o*d+i*c*d+r*o*p-i*l*p)+e[7]*(+n*l*p-n*c*d+s*a*d-r*a*p+r*c*u-s*l*u)+e[11]*(+n*c*h-n*o*p-s*a*h+i*a*p+s*o*u-i*c*u)+e[15]*(-r*o*u-n*l*h+n*o*d+r*a*h-i*a*d+i*l*u)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],g=e[12],y=e[13],f=e[14],m=e[15],v=h*f*c-y*d*c+y*l*p-o*f*p-h*l*m+o*d*m,x=g*d*c-u*f*c-g*l*p+a*f*p+u*l*m-a*d*m,_=u*y*c-g*h*c+g*o*p-a*y*p-u*o*m+a*h*m,S=g*h*l-u*y*l-g*o*d+a*y*d+u*o*f-a*h*f,M=n*v+i*x+r*_+s*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/M;return e[0]=v*C,e[1]=(y*d*s-h*f*s-y*r*p+i*f*p+h*r*m-i*d*m)*C,e[2]=(o*f*s-y*l*s+y*r*c-i*f*c-o*r*m+i*l*m)*C,e[3]=(h*l*s-o*d*s-h*r*c+i*d*c+o*r*p-i*l*p)*C,e[4]=x*C,e[5]=(u*f*s-g*d*s+g*r*p-n*f*p-u*r*m+n*d*m)*C,e[6]=(g*l*s-a*f*s-g*r*c+n*f*c+a*r*m-n*l*m)*C,e[7]=(a*d*s-u*l*s+u*r*c-n*d*c-a*r*p+n*l*p)*C,e[8]=_*C,e[9]=(g*h*s-u*y*s-g*i*p+n*y*p+u*i*m-n*h*m)*C,e[10]=(a*y*s-g*o*s+g*i*c-n*y*c-a*i*m+n*o*m)*C,e[11]=(u*o*s-a*h*s-u*i*c+n*h*c+a*i*p-n*o*p)*C,e[12]=S*C,e[13]=(u*y*r-g*h*r+g*i*d-n*y*d-u*i*f+n*h*f)*C,e[14]=(g*o*r-a*y*r-g*i*l+n*y*l+a*i*f-n*o*f)*C,e[15]=(a*h*r-u*o*r+u*i*l-n*h*l-a*i*d+n*o*d)*C,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,u=a+a,h=o+o,d=s*c,p=s*u,g=s*h,y=a*u,f=a*h,m=o*h,v=l*c,x=l*u,_=l*h,S=i.x,M=i.y,C=i.z;return r[0]=(1-(y+m))*S,r[1]=(p+_)*S,r[2]=(g-x)*S,r[3]=0,r[4]=(p-_)*M,r[5]=(1-(d+m))*M,r[6]=(f+v)*M,r[7]=0,r[8]=(g+x)*C,r[9]=(f-v)*C,r[10]=(1-(d+y))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,s=Yr.set(r[0],r[1],r[2]).length(),a=Yr.set(r[4],r[5],r[6]).length(),o=Yr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],bn.copy(this);let l=1/s,c=1/a,u=1/o;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=c,bn.elements[5]*=c,bn.elements[6]*=c,bn.elements[8]*=u,bn.elements[9]*=u,bn.elements[10]*=u,n.setFromRotationMatrix(bn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,n,i,r,s,a,o=2e3,l=!1){let c=this.elements,u=2*s/(n-e),h=2*s/(i-r),d=(n+e)/(n-e),p=(i+r)/(i-r),g,y;if(l)g=s/(a-s),y=a*s/(a-s);else if(o===Kn)g=-(a+s)/(a-s),y=-2*a*s/(a-s);else{if(o!==va)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);g=-a/(a-s),y=-a*s/(a-s)}return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=2e3,l=!1){let c=this.elements,u=2/(n-e),h=2/(i-r),d=-(n+e)/(n-e),p=-(i+r)/(i-r),g,y;if(l)g=1/(a-s),y=a/(a-s);else if(o===Kn)g=-2/(a-s),y=-(a+s)/(a-s);else{if(o!==va)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);g=-1/(a-s),y=-s/(a-s)}return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Yr=new W,bn=new Ue,BC=new W(0,0,0),zC=new W(1,1,1),_i=new W,Pl=new W,Yt=new W,Sy=new Ue,wy=new Qt,un=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Sy.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sy,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return wy.setFromEuler(this),this.setFromQuaternion(wy,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";ba=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},VC=0,Ty=new W,$r=new Qt,jn=new Ue,Ll=new W,oa=new W,GC=new W,HC=new Qt,Ey=new W(1,0,0),Ay=new W(0,1,0),Cy=new W(0,0,1),Ry={type:"added"},WC={type:"removed"},Kr={type:"childadded",child:null},Wd={type:"childremoved",child:null},Jt=class t extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:VC++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new W,n=new un,i=new Qt,r=new W(1,1,1);n._onChange(function(){i.setFromEuler(n,!1)}),i._onChange(function(){n.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Ge}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return $r.setFromAxisAngle(e,n),this.quaternion.multiply($r),this}rotateOnWorldAxis(e,n){return $r.setFromAxisAngle(e,n),this.quaternion.premultiply($r),this}rotateX(e){return this.rotateOnAxis(Ey,e)}rotateY(e){return this.rotateOnAxis(Ay,e)}rotateZ(e){return this.rotateOnAxis(Cy,e)}translateOnAxis(e,n){return Ty.copy(e).applyQuaternion(this.quaternion),this.position.add(Ty.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Ey,e)}translateY(e){return this.translateOnAxis(Ay,e)}translateZ(e){return this.translateOnAxis(Cy,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ll.copy(e):Ll.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(oa,Ll,this.up):jn.lookAt(Ll,oa,this.up),this.quaternion.setFromRotationMatrix(jn),r&&(jn.extractRotation(r.matrixWorld),$r.setFromRotationMatrix(jn),this.quaternion.premultiply($r.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ry),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(WC),Wd.child=e,this.dispatchEvent(Wd),Wd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ry),Kr.child=e,this.dispatchEvent(Kr),Kr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,n);if(s!==void 0)return s}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,e,GC),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oa,HC,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Jt.DEFAULT_UP=new W(0,1,0),Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;_n=new W,Xn=new W,jd=new W,qn=new W,Zr=new W,Jr=new W,Py=new W,Xd=new W,qd=new W,Yd=new W,$d=new ot,Kd=new ot,Zd=new ot,Yn=class t{constructor(e=new W,n=new W,i=new W){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),_n.subVectors(e,n),r.cross(_n);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){_n.subVectors(r,n),Xn.subVectors(i,n),jd.subVectors(e,n);let a=_n.dot(_n),o=_n.dot(Xn),l=_n.dot(jd),c=Xn.dot(Xn),u=Xn.dot(jd),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;let d=1/h,p=(c*l-o*u)*d,g=(a*u-o*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,qn)!==null&&qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return $d.setScalar(0),Kd.setScalar(0),Zd.setScalar(0),$d.fromBufferAttribute(e,n),Kd.fromBufferAttribute(e,i),Zd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector($d,s.x),a.addScaledVector(Kd,s.y),a.addScaledVector(Zd,s.z),a}static isFrontFacing(e,n,i,r){return _n.subVectors(i,n),Xn.subVectors(e,n),_n.cross(Xn).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),.5*_n.cross(Xn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,a,o;Zr.subVectors(r,i),Jr.subVectors(s,i),Xd.subVectors(e,i);let l=Zr.dot(Xd),c=Jr.dot(Xd);if(l<=0&&c<=0)return n.copy(i);qd.subVectors(e,r);let u=Zr.dot(qd),h=Jr.dot(qd);if(u>=0&&h<=u)return n.copy(r);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),n.copy(i).addScaledVector(Zr,a);Yd.subVectors(e,s);let p=Zr.dot(Yd),g=Jr.dot(Yd);if(g>=0&&p<=g)return n.copy(s);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(Jr,o);let f=u*g-p*h;if(f<=0&&h-u>=0&&p-g>=0)return Py.subVectors(s,r),o=(h-u)/(h-u+(p-g)),n.copy(r).addScaledVector(Py,o);let m=1/(f+y+d);return a=y*m,o=d*m,n.copy(i).addScaledVector(Zr,a).addScaledVector(Jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Il={h:0,s:0,l:0};tt=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,nt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=nt.workingColorSpace){return this.r=e,this.g=n,this.b=i,nt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=nt.workingColorSpace){if(e=hp(e,1),n=$e(n,0,1),i=$e(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Jd(a,s,e+1/3),this.g=Jd(a,s,e),this.b=Jd(a,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,n=Kt){function i(s){s!==void 0&&parseFloat(s)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Kt){let i=zx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$n(e.r),this.g=$n(e.g),this.b=$n(e.b),this}copyLinearToSRGB(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return nt.workingToColorSpace(Ft.copy(this),e),65536*Math.round($e(255*Ft.r,0,255))+256*Math.round($e(255*Ft.g,0,255))+Math.round($e(255*Ft.b,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=nt.workingColorSpace){nt.workingToColorSpace(Ft.copy(this),n);let i=Ft.r,r=Ft.g,s=Ft.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,n=nt.workingColorSpace){return nt.workingToColorSpace(Ft.copy(this),n),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Kt){nt.workingToColorSpace(Ft.copy(this),e);let n=Ft.r,i=Ft.g,r=Ft.b;return e!==Kt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(255*n)},${Math.round(255*i)},${Math.round(255*r)})`}offsetHSL(e,n,i){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+n,Mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Mi),e.getHSL(Il);let i=da(Mi.h,Il.h,n),r=da(Mi.s,Il.s,n),s=da(Mi.l,Il.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ft=new tt;tt.NAMES=zx;jC=0,Ai=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jC++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nr,this.stencilZFail=nr,this.stencilZPass=nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){ke(`Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];r!==void 0?r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i:ke(`Material: '${n}' is not a property of THREE.${this.type}.`)}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==nr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==nr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==nr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),n){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hn=class extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},FP=XC();Mt=new W,Dl=new Me,qC=0,Ot=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qC++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=up,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Dl.fromBufferAttribute(this,n),Dl.applyMatrix3(e),this.setXY(n,Dl.x,Dl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Mt.fromBufferAttribute(this,n),Mt.applyMatrix3(e),this.setXYZ(n,Mt.x,Mt.y,Mt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Mt.fromBufferAttribute(this,n),Mt.applyMatrix4(e),this.setXYZ(n,Mt.x,Mt.y,Mt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Mt.fromBufferAttribute(this,n),Mt.applyNormalMatrix(e),this.setXYZ(n,Mt.x,Mt.y,Mt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Mt.fromBufferAttribute(this,n),Mt.transformDirection(e),this.setXYZ(n,Mt.x,Mt.y,Mt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=ns(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Vt(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=ns(n,this.array)),n}setX(e,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=ns(n,this.array)),n}setY(e,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=ns(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=ns(n,this.array)),n}setW(e,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Vt(n,this.array),i=Vt(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Vt(n,this.array),i=Vt(i,this.array),r=Vt(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Vt(n,this.array),i=Vt(i,this.array),r=Vt(r,this.array),s=Vt(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==up&&(e.usage=this.usage),e}},_a=class extends Ot{constructor(e,n,i){super(new Uint16Array(e),n,i)}},Ma=class extends Ot{constructor(e,n,i){super(new Uint32Array(e),n,i)}},Ne=class extends Ot{constructor(e,n,i){super(new Float32Array(e),n,i)}},YC=0,sn=new Ue,Qd=new Jt,Qr=new W,$t=new ln,la=new ln,It=new W,at=class t extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:YC++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(af(e)?Ma:_a)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,n,i){return sn.makeTranslation(e,n,i),this.applyMatrix4(sn),this}scale(e,n,i){return sn.makeScale(e,n,i),this.applyMatrix4(sn),this}lookAt(e){return Qd.lookAt(e),Qd.updateMatrix(),this.applyMatrix4(Qd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];$t.setFromBufferAttribute(s),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new W,1/0);if(e){let i=this.boundingSphere.center;if($t.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){let o=n[s];la.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors($t.min,la.min),$t.expandByPoint(It),It.addVectors($t.max,la.max),$t.expandByPoint(It)):($t.expandByPoint(la.min),$t.expandByPoint(la.max))}$t.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)It.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(It));if(n)for(let s=0,a=n.length;s<a;s++){let o=n[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)It.fromBufferAttribute(o,c),l&&(Qr.fromBufferAttribute(e,c),It.add(Qr)),r=Math.max(r,i.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0)return void Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ot(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new W,l[P]=new W;let c=new W,u=new W,h=new W,d=new Me,p=new Me,g=new Me,y=new W,f=new W;function m(P,R,L){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,L),d.fromBufferAttribute(s,P),p.fromBufferAttribute(s,R),g.fromBufferAttribute(s,L),u.sub(c),h.sub(c),p.sub(d),g.sub(d);let q=1/(p.x*g.y-g.x*p.y);isFinite(q)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(q),f.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(q),o[P].add(y),o[R].add(y),o[L].add(y),l[P].add(f),l[R].add(f),l[L].add(f))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,R=v.length;P<R;++P){let L=v[P],q=L.start;for(let V=q,ie=q+L.count;V<ie;V+=3)m(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let x=new W,_=new W,S=new W,M=new W;function C(P){S.fromBufferAttribute(r,P),M.copy(S);let R=o[P];x.copy(R),x.sub(S.multiplyScalar(S.dot(R))).normalize(),_.crossVectors(M,R);let L=_.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,L)}for(let P=0,R=v.length;P<R;++P){let L=v[P],q=L.start;for(let V=q,ie=q+L.count;V<ie;V+=3)C(e.getX(V+0)),C(e.getX(V+1)),C(e.getX(V+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ot(new Float32Array(3*n.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new W,s=new W,a=new W,o=new W,l=new W,c=new W,u=new W,h=new W;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),y=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,y),a.fromBufferAttribute(n,f),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,f),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)It.fromBufferAttribute(e,n),It.normalize(),e.setXYZ(n,It.x,It.y,It.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u),p=0,g=0;for(let y=0,f=l.length;y<f;y++){p=o.isInterleavedBufferAttribute?l[y]*o.data.stride+o.offset:l[y]*u;for(let m=0;m<u;m++)d[g++]=c[p++]}return new Ot(d,u,h)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let l=e(r[o],i);n.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){let d=e(c[u],i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(n))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(n));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ly=new Ue,er=new rr,Nl=new cn,Iy=new W,Ul=new W,Fl=new W,kl=new W,ep=new W,Ol=new W,Dy=new W,Bl=new W,gt=class extends Jt{constructor(e=new at,n=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Ol.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=o[l],h=s[l];u!==0&&(ep.fromBufferAttribute(h,e),a?Ol.addScaledVector(ep,u):Ol.addScaledVector(ep.sub(n),u))}n.add(Ol)}return n}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;if(r!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),Nl.copy(i.boundingSphere),Nl.applyMatrix4(s),er.copy(e.ray).recast(e.near),Nl.containsPoint(er.origin)===!1&&(er.intersectSphere(Nl,Iy)===null||er.origin.distanceToSquared(Iy)>(e.far-e.near)**2))return;Ly.copy(s).invert(),er.copy(e.ray).applyMatrix4(Ly),i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,n,er)}}_computeIntersections(e,n,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let f=d[g],m=a[f.materialIndex];for(let v=Math.max(f.start,p.start),x=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));v<x;v+=3)r=zl(this,m,e,i,c,u,h,o.getX(v),o.getX(v+1),o.getX(v+2)),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,n.push(r))}else for(let g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);g<y;g+=3)r=zl(this,a,e,i,c,u,h,o.getX(g),o.getX(g+1),o.getX(g+2)),r&&(r.faceIndex=Math.floor(g/3),n.push(r));else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=d.length;g<y;g++){let f=d[g],m=a[f.materialIndex];for(let v=Math.max(f.start,p.start),x=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));v<x;v+=3)r=zl(this,m,e,i,c,u,h,v,v+1,v+2),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=f.materialIndex,n.push(r))}else for(let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);g<y;g+=3)r=zl(this,a,e,i,c,u,h,g,g+1,g+2),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}};Jn=class t extends at{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],u=[],h=[],d=0,p=0;function g(y,f,m,v,x,_,S,M,C,P,R){let L=_/C,q=S/P,V=_/2,ie=S/2,B=M/2,Y=C+1,ne=P+1,de=0,$=0,ce=new W;for(let ae=0;ae<ne;ae++){let re=ae*q-ie;for(let te=0;te<Y;te++){let j=te*L-V;ce[y]=j*v,ce[f]=re*x,ce[m]=B,c.push(ce.x,ce.y,ce.z),ce[y]=0,ce[f]=0,ce[m]=M>0?1:-1,u.push(ce.x,ce.y,ce.z),h.push(te/C),h.push(1-ae/P),de+=1}}for(let ae=0;ae<P;ae++)for(let re=0;re<C;re++){let te=d+re+Y*ae,j=d+re+Y*(ae+1),H=d+(re+1)+Y*(ae+1),ee=d+(re+1)+Y*ae;l.push(te,j,ee),l.push(j,H,ee),$+=6}o.addGroup(p,$,R),p+=$,d+=de}g("z","y","x",-1,-1,i,n,e,a,s,0),g("z","y","x",1,-1,i,n,-e,a,s,1),g("x","z","y",1,1,e,i,n,r,a,2),g("x","z","y",1,-1,e,i,-n,r,a,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(u,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Vx={clone:xr,merge:zt},At=class extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=(function(n){let i=[];for(let r=0;r<n.length;r++)i.push(n[r].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?n.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?n.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?n.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?n.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?n.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?n.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?n.uniforms[r]={type:"m4",value:s.toArray()}:n.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Ci=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new W,Ny=new Me,Uy=new Me,kt=class extends Ci{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=2*ls*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*is*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ls*Math.atan(Math.tan(.5*is*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,n){return this.getViewBounds(e,Ny,Uy),n.subVectors(Uy,Ny)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(.5*is*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},es=-90,rc=class extends Jt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kt(es,1,e,n);r.layers=this.layers,this.add(r);let s=new kt(es,1,e,n);s.layers=this.layers,this.add(s);let a=new kt(es,1,e,n);a.layers=this.layers,this.add(a);let o=new kt(es,1,e,n);o.layers=this.layers,this.add(o);let l=new kt(es,1,e,n);l.layers=this.layers,this.add(l);let c=new kt(es,1,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(let c of n)this.remove(c);if(e===Kn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==va)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,a),e.setRenderTarget(i,2,r),e.render(n,o),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(n,u),e.setRenderTarget(h,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Sa=class extends yt{constructor(e=[],n=301,i,r,s,a,o,l,c,u){super(e,n,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sc=class extends on{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Sa(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Jn(5,5,5),s=new At({name:"CubemapFromEquirect",uniforms:xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=n;let a=new gt(r,s),o=n.minFilter;return n.minFilter===Mn&&(n.minFilter=jt),new rc(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}},an=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},$C={type:"move"},us=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new an,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new an,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new an,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let f=n.getJointPose(y,i),m=this._getHandJoint(c,y);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($C)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new an;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},sr=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}},kP=new W,OP=new W,BP=new W,zP=new W,VP=new Me,GP=new Me,HP=new Ue,WP=new W,jP=new W,XP=new W,qP=new Me,YP=new Me,$P=new Me,KP=new W,ZP=new W,JP=new W,QP=new ot,e5=new ot,t5=new W,n5=new Ue,i5=new W,r5=new cn,s5=new Ue,a5=new rr,ar=class extends yt{constructor(e=null,n=1,i=1,r,s,a,o,l,c=1003,u=1003,h,d){super(null,a,o,l,c,u,r,s,h,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},o5=new Ue,l5=new Ue,Qn=class extends Ot{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ts=new Ue,Fy=new Ue,Vl=[],ky=new ln,KC=new Ue,ca=new gt,ua=new cn,wa=class extends gt{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,KC)}computeBoundingBox(){let e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ts),ky.copy(e.boundingBox).applyMatrix4(ts),this.boundingBox.union(ky)}computeBoundingSphere(){let e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ts),ua.copy(e.boundingSphere).applyMatrix4(ts),this.boundingSphere.union(ua)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,n){let i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,n){let i=this.matrixWorld,r=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(i),e.ray.intersectsSphere(ua)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ts),Fy.multiplyMatrices(i,ts),ca.matrixWorld=Fy,ca.raycast(e,Vl);for(let a=0,o=Vl.length;a<o;a++){let l=Vl[a];l.instanceId=s,l.object=this,n.push(l)}Vl.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),n.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,n){let i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ar(new Float32Array(r*this.count),r,this.count,tu,Sn));let s=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tp=new W,ZC=new W,JC=new Ge,Dn=class{constructor(e=new W(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=tp.subVectors(i,n).cross(ZC.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(tp),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||JC.getNormalMatrix(e),r=this.coplanarPoint(tp).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},tr=new cn,QC=new Me(.5,.5),Gl=new W,or=class{constructor(e=new Dn,n=new Dn,i=new Dn,r=new Dn,s=new Dn,a=new Dn){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=2e3,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],p=s[7],g=s[8],y=s[9],f=s[10],m=s[11],v=s[12],x=s[13],_=s[14],S=s[15];if(r[0].setComponents(c-a,p-u,m-g,S-v).normalize(),r[1].setComponents(c+a,p+u,m+g,S+v).normalize(),r[2].setComponents(c+o,p+h,m+y,S+x).normalize(),r[3].setComponents(c-o,p-h,m-y,S-x).normalize(),i)r[4].setComponents(l,d,f,_).normalize(),r[5].setComponents(c-l,p-d,m-f,S-_).normalize();else if(r[4].setComponents(c-l,p-d,m-f,S-_).normalize(),n===Kn)r[5].setComponents(c+l,p+d,m+f,S+_).normalize();else{if(n!==va)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);r[5].setComponents(l,d,f,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),tr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(e){tr.center.set(0,0,0);let n=QC.distanceTo(e.center);return tr.radius=.7071067811865476+n,tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(Gl.x=r.normal.x>0?e.max.x:e.min.x,Gl.y=r.normal.y>0?e.max.y:e.min.y,Gl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Gl)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ln=new Ue,In=new or,ac=class t{constructor(){this.coordinateSystem=Kn}intersectsObject(e,n){if(!n.isArrayCamera||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let r=n.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),In.intersectsObject(e))return!0}return!1}intersectsSprite(e,n){if(!n||!n.cameras||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let r=n.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),In.intersectsSprite(e))return!0}return!1}intersectsSphere(e,n){if(!n||!n.cameras||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let r=n.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),In.intersectsSphere(e))return!0}return!1}intersectsBox(e,n){if(!n||!n.cameras||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let r=n.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),In.intersectsBox(e))return!0}return!1}containsPoint(e,n){if(!n||!n.cameras||n.cameras.length===0)return!1;for(let i=0;i<n.cameras.length;i++){let r=n.cameras[i];if(Ln.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),In.setFromProjectionMatrix(Ln,r.coordinateSystem,r.reversedDepth),In.containsPoint(e))return!0}return!1}clone(){return new t}},dp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,n,i,r){let s=this.pool,a=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let o=s[this.index];a.push(o),this.index++,o.start=e,o.count=n,o.z=i,o.index=r}reset(){this.list.length=0,this.index=0}},c5=new Ue,u5=new tt(1,1,1),h5=new or,d5=new ac,p5=new ln,f5=new cn,m5=new W,g5=new W,v5=new W,y5=new dp,x5=new gt,b5=new W,_5=new W,M5=new Ue,S5=new rr,w5=new cn,T5=new W,E5=new W,A5=new W,C5=new W,oc=class extends Ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Oy=new Ue,pp=new rr,Hl=new cn,Wl=new W,Ta=class extends Jt{constructor(e=new at,n=new oc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(r),Hl.radius+=s,e.ray.intersectsSphere(Hl)===!1)return;Oy.copy(r).invert(),pp.copy(e.ray).applyMatrix4(Oy);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null)for(let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);h<d;h++){let p=c.getX(h);Wl.fromBufferAttribute(u,p),By(Wl,p,l,r,e,n,this)}else for(let h=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);h<d;h++)Wl.fromBufferAttribute(u,h),By(Wl,h,l,r,e,n,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};lr=class extends yt{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cr=class extends yt{constructor(e,n,i=1014,r,s,a,o=1003,l=1003,c,u=1026,h=1){if(u!==za&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:n,depth:h},r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},Ea=class extends yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},lc=class t extends at{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let a=[],o=[],l=[],c=[],u=n/2,h=Math.PI/2*e,d=n,p=2*h+d,g=2*i+s,y=r+1,f=new W,m=new W;for(let v=0;v<=g;v++){let x=0,_=0,S=0,M=0;if(v<=i){let R=v/i,L=R*Math.PI/2;_=-u-e*Math.cos(L),S=e*Math.sin(L),M=-e*Math.cos(L),x=R*h}else if(v<=i+s){let R=(v-i)/s;_=R*n-u,S=e,M=0,x=h+R*d}else{let R=(v-i-s)/i,L=R*Math.PI/2;_=u+e*Math.sin(L),S=e*Math.cos(L),M=e*Math.sin(L),x=h+d+R*h}let C=Math.max(0,Math.min(1,x/p)),P=0;v===0?P=.5/r:v===g&&(P=-.5/r);for(let R=0;R<=r;R++){let L=R/r,q=L*Math.PI*2,V=Math.sin(q),ie=Math.cos(q);m.x=-S*ie,m.y=_,m.z=S*V,o.push(m.x,m.y,m.z),f.set(-S*ie,M,S*V),f.normalize(),l.push(f.x,f.y,f.z),c.push(L+P,C)}if(v>0){let R=(v-1)*y;for(let L=0;L<r;L++){let q=R+L,V=R+L+1,ie=v*y+L,B=v*y+L+1;a.push(q,V,ie),a.push(V,B,ie)}}}this.setIndex(a),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},cc=class t extends at{constructor(e=1,n=32,i=0,r=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);let s=[],a=[],o=[],l=[],c=new W,u=new Me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=n;h++,d+=3){let p=i+h/n*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[d]/e+1)/2,u.y=(a[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=n;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(o,3)),this.setAttribute("uv",new Ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ei=class t extends at{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],d=[],p=[],g=0,y=[],f=i/2,m=0;function v(x){let _=g,S=new Me,M=new W,C=0,P=x===!0?e:n,R=x===!0?1:-1;for(let q=1;q<=r;q++)h.push(0,f*R,0),d.push(0,R,0),p.push(.5,.5),g++;let L=g;for(let q=0;q<=r;q++){let V=q/r*l+o,ie=Math.cos(V),B=Math.sin(V);M.x=P*B,M.y=f*R,M.z=P*ie,h.push(M.x,M.y,M.z),d.push(0,R,0),S.x=.5*ie+.5,S.y=.5*B*R+.5,p.push(S.x,S.y),g++}for(let q=0;q<r;q++){let V=_+q,ie=L+q;x===!0?u.push(ie,ie+1,V):u.push(ie+1,ie,V),C+=3}c.addGroup(m,C,x===!0?1:2),m+=C}(function(){let x=new W,_=new W,S=0,M=(n-e)/i;for(let C=0;C<=s;C++){let P=[],R=C/s,L=R*(n-e)+e;for(let q=0;q<=r;q++){let V=q/r,ie=V*l+o,B=Math.sin(ie),Y=Math.cos(ie);_.x=L*B,_.y=-R*i+f,_.z=L*Y,h.push(_.x,_.y,_.z),x.set(B,M,Y).normalize(),d.push(x.x,x.y,x.z),p.push(V,1-R),P.push(g++)}y.push(P)}for(let C=0;C<r;C++)for(let P=0;P<s;P++){let R=y[P][C],L=y[P+1][C],q=y[P+1][C+1],V=y[P][C+1];(e>0||P!==0)&&(u.push(R,L,V),S+=3),(n>0||P!==s-1)&&(u.push(L,q,V),S+=3)}c.addGroup(m,S,0),m+=S})(),a===!1&&(e>0&&v(!0),n>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},uc=class t extends ei{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=2*Math.PI){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new t(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ri=class t extends at{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};let s=[],a=[];function o(p,g,y,f){let m=f+1,v=[];for(let x=0;x<=m;x++){v[x]=[];let _=p.clone().lerp(y,x/m),S=g.clone().lerp(y,x/m),M=m-x;for(let C=0;C<=M;C++)v[x][C]=C===0&&x===m?_:_.clone().lerp(S,C/M)}for(let x=0;x<m;x++)for(let _=0;_<2*(m-x)-1;_++){let S=Math.floor(_/2);_%2==0?(l(v[x][S+1]),l(v[x+1][S]),l(v[x][S])):(l(v[x][S+1]),l(v[x+1][S+1]),l(v[x+1][S]))}}function l(p){s.push(p.x,p.y,p.z)}function c(p,g){let y=3*p;g.x=e[y+0],g.y=e[y+1],g.z=e[y+2]}function u(p,g,y,f){f<0&&p.x===1&&(a[g]=p.x-1),y.x===0&&y.z===0&&(a[g]=f/2/Math.PI+.5)}function h(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let g=new W,y=new W,f=new W;for(let m=0;m<n.length;m+=3)c(n[m+0],g),c(n[m+1],y),c(n[m+2],f),o(g,y,f,p)})(r),(function(p){let g=new W;for(let y=0;y<s.length;y+=3)g.x=s[y+0],g.y=s[y+1],g.z=s[y+2],g.normalize().multiplyScalar(p),s[y+0]=g.x,s[y+1]=g.y,s[y+2]=g.z})(i),(function(){let p=new W;for(let g=0;g<s.length;g+=3){p.x=s[g+0],p.y=s[g+1],p.z=s[g+2];let y=h(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;a.push(y,1-f)}(function(){let g=new W,y=new W,f=new W,m=new W,v=new Me,x=new Me,_=new Me;for(let S=0,M=0;S<s.length;S+=9,M+=6){g.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),f.set(s[S+6],s[S+7],s[S+8]),v.set(a[M+0],a[M+1]),x.set(a[M+2],a[M+3]),_.set(a[M+4],a[M+5]),m.copy(g).add(y).add(f).divideScalar(3);let C=h(m);u(v,M+0,g,C),u(x,M+2,y,C),u(_,M+4,f,C)}})(),(function(){for(let g=0;g<a.length;g+=6){let y=a[g+0],f=a[g+2],m=a[g+4],v=Math.max(y,f,m),x=Math.min(y,f,m);v>.9&&x<.1&&(y<.2&&(a[g+0]+=1),f<.2&&(a[g+2]+=1),m<.2&&(a[g+4]+=1))}})()})(),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(s.slice(),3)),this.setAttribute("uv",new Ne(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}},hc=class t extends Ri{constructor(e=1,n=0){let i=(1+Math.sqrt(5))/2,r=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},jl=new W,Xl=new W,np=new W,ql=new Yn,dc=class extends at{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){let r=Math.pow(10,4),s=Math.cos(is*n),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:y,b:f,c:m}=ql;if(y.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),m.fromBufferAttribute(o,c[2]),ql.getNormal(np),h[0]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,h[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,h[2]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[0]!==h[1]&&h[1]!==h[2]&&h[2]!==h[0])for(let v=0;v<3;v++){let x=(v+1)%3,_=h[v],S=h[x],M=ql[u[v]],C=ql[u[x]],P=`${_}_${S}`,R=`${S}_${_}`;R in d&&d[R]?(np.dot(d[R].normal)<=s&&(p.push(M.x,M.y,M.z),p.push(C.x,C.y,C.z)),d[R]=null):P in d||(d[P]={index0:c[v],index1:c[x],normal:np.clone()})}}for(let g in d)if(d[g]){let{index0:y,index1:f}=d[g];jl.fromBufferAttribute(o,y),Xl.fromBufferAttribute(o,f),p.push(jl.x,jl.y,jl.z),p.push(Xl.x,Xl.y,Xl.z)}this.setAttribute("position",new Ne(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},en=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),r=0,s=i.length,a;a=n||e*i[s-1];let o,l=0,c=s-1;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),o=i[r]-a,o<0)l=r+1;else{if(!(o>0)){c=r;break}c=r-1}if(r=c,i[r]===a)return r/(s-1);let u=i[r];return(r+(a-u)/(i[r+1]-u))/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new Me:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new W,r=[],s=[],a=[],o=new W,l=new Ue;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new W)}s[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(r[p-1],r[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos($e(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(r[p],s[p])}if(n===!0){let p=Math.acos($e(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},hs=class extends en{constructor(e=0,n=0,i=1,r=1,s=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new Me){let i=n,r=2*Math.PI,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(s=a?0:r),this.aClockwise!==!0||a||(s===r?s=-r:s-=r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pc=class extends hs{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};Yl=new W,ip=new cf,rp=new cf,sp=new cf,fc=class extends en{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new W){let i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o,l,c=Math.floor(a),u=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:u===0&&c===s-1&&(c=s-2,u=1),this.closed||c>0?o=r[(c-1)%s]:(Yl.subVectors(r[0],r[1]).add(r[0]),o=Yl);let h=r[c%s],d=r[(c+1)%s];if(this.closed||c+2<s?l=r[(c+2)%s]:(Yl.subVectors(r[s-1],r[s-2]).add(r[s-1]),l=Yl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(o.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);y<1e-4&&(y=1),g<1e-4&&(g=y),f<1e-4&&(f=y),ip.initNonuniformCatmullRom(o.x,h.x,d.x,l.x,g,y,f),rp.initNonuniformCatmullRom(o.y,h.y,d.y,l.y,g,y,f),sp.initNonuniformCatmullRom(o.z,h.z,d.z,l.z,g,y,f)}else this.curveType==="catmullrom"&&(ip.initCatmullRom(o.x,h.x,d.x,l.x,this.tension),rp.initCatmullRom(o.y,h.y,d.y,l.y,this.tension),sp.initCatmullRom(o.z,h.z,d.z,l.z,this.tension));return i.set(ip.calc(u),rp.calc(u),sp.calc(u)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new W().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Aa=class extends en{constructor(e=new Me,n=new Me,i=new Me,r=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new Me){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(fa(e,r.x,s.x,a.x,o.x),fa(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mc=class extends en{constructor(e=new W,n=new W,i=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new W){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(fa(e,r.x,s.x,a.x,o.x),fa(e,r.y,s.y,a.y,o.y),fa(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends en{constructor(e=new Me,n=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new Me){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new Me){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gc=class extends en{constructor(e=new W,n=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new W){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new W){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends en{constructor(e=new Me,n=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new Me){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(pa(e,r.x,s.x,a.x),pa(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends en{constructor(e=new W,n=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new W){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(pa(e,r.x,s.x,a.x),pa(e,r.y,s.y,a.y),pa(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends en{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new Me){let i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(zy(o,l.x,c.x,u.x,h.x),zy(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new Me().fromArray(r))}return this}},vc=Object.freeze({__proto__:null,ArcCurve:pc,CatmullRomCurve3:fc,CubicBezierCurve:Aa,CubicBezierCurve3:mc,EllipseCurve:hs,LineCurve:Ca,LineCurve3:gc,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Pa,SplineCurve:La}),yc=class extends en{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vc[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(n.push(u),i=u)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(new vc[r.type]().fromJSON(r))}return this}},Pi=class extends yc{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new Ca(this.currentPoint.clone(),new Me(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){let s=new Ra(this.currentPoint.clone(),new Me(e,n),new Me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,a){let o=new Aa(this.currentPoint.clone(),new Me(e,n),new Me(i,r),new Me(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new La(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,r,s,a),this}absarc(e,n,i,r,s,a){return this.absellipse(e,n,i,i,r,s,a),this}ellipse(e,n,i,r,s,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,n+u,i,r,s,a,o,l),this}absellipse(e,n,i,r,s,a,o,l){let c=new hs(e,n,i,r,s,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Li=class extends Pi{constructor(e){super(e),this.uuid=yr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(new Pi().fromJSON(r))}return this}};gp=class{static triangulate(e,n,i=2){return eR(e,n,i)}},Nn=class t{static area(e){let n=e.length,i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return .5*i}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],r=[],s=[];Hy(e),Wy(i,e);let a=e.length;n.forEach(Hy);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,Wy(i,n[l]);let o=gp.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};hr=class t extends at{constructor(e=new Li([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,u=n.steps!==void 0?n.steps:1,h=n.depth!==void 0?n.depth:1,d=n.bevelEnabled===void 0||n.bevelEnabled,p=n.bevelThickness!==void 0?n.bevelThickness:.2,g=n.bevelSize!==void 0?n.bevelSize:p-.1,y=n.bevelOffset!==void 0?n.bevelOffset:0,f=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,v=n.UVGenerator!==void 0?n.UVGenerator:uR,x,_,S,M,C,P=!1;m&&(x=m.getSpacedPoints(u),P=!0,d=!1,_=m.computeFrenetFrames(u,!1),S=new W,M=new W,C=new W),d||(f=0,p=0,g=0,y=0);let R=o.extractPoints(c),L=R.shape,q=R.holes;if(!Nn.isClockWise(L)){L=L.reverse();for(let F=0,b=q.length;F<b;F++){let A=q[F];Nn.isClockWise(A)&&(q[F]=A.reverse())}}function V(F){let b=10000000000000001e-36,A=F[0];for(let k=1;k<=F.length;k++){let I=k%F.length,E=F[I],N=E.x-A.x,K=E.y-A.y,D=N*N+K*K,X=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(A.x),Math.abs(A.y));D<=b*X*X?(F.splice(I,1),k--):A=E}}V(L),q.forEach(V);let ie=q.length,B=L;for(let F=0;F<ie;F++){let b=q[F];L=L.concat(b)}function Y(F,b,A){return b||Ke("ExtrudeGeometry: vec does not exist"),F.clone().addScaledVector(b,A)}let ne=L.length;function de(F,b,A){let k,I,E,N=F.x-b.x,K=F.y-b.y,D=A.x-F.x,X=A.y-F.y,Z=N*N+K*K,oe=N*X-K*D;if(Math.abs(oe)>Number.EPSILON){let fe=Math.sqrt(Z),be=Math.sqrt(D*D+X*X),Ee=b.x-K/fe,_e=b.y+N/fe,Ce=((A.x-X/be-Ee)*X-(A.y+D/be-_e)*D)/(N*X-K*D);k=Ee+N*Ce-F.x,I=_e+K*Ce-F.y;let ve=k*k+I*I;if(ve<=2)return new Me(k,I);E=Math.sqrt(ve/2)}else{let fe=!1;N>Number.EPSILON?D>Number.EPSILON&&(fe=!0):N<-Number.EPSILON?D<-Number.EPSILON&&(fe=!0):Math.sign(K)===Math.sign(X)&&(fe=!0),fe?(k=-K,I=N,E=Math.sqrt(Z)):(k=N,I=K,E=Math.sqrt(Z/2))}return new Me(k/E,I/E)}let $=[];for(let F=0,b=B.length,A=b-1,k=F+1;F<b;F++,A++,k++)A===b&&(A=0),k===b&&(k=0),$[F]=de(B[F],B[A],B[k]);let ce=[],ae,re,te=$.concat();for(let F=0,b=ie;F<b;F++){let A=q[F];ae=[];for(let k=0,I=A.length,E=I-1,N=k+1;k<I;k++,E++,N++)E===I&&(E=0),N===I&&(N=0),ae[k]=de(A[k],A[E],A[N]);ce.push(ae),te=te.concat(ae)}if(f===0)re=Nn.triangulateShape(B,q);else{let F=[],b=[];for(let A=0;A<f;A++){let k=A/f,I=p*Math.cos(k*Math.PI/2),E=g*Math.sin(k*Math.PI/2)+y;for(let N=0,K=B.length;N<K;N++){let D=Y(B[N],$[N],E);he(D.x,D.y,-I),k===0&&F.push(D)}for(let N=0,K=ie;N<K;N++){let D=q[N];ae=ce[N];let X=[];for(let Z=0,oe=D.length;Z<oe;Z++){let fe=Y(D[Z],ae[Z],E);he(fe.x,fe.y,-I),k===0&&X.push(fe)}k===0&&b.push(X)}}re=Nn.triangulateShape(F,b)}let j=re.length,H=g+y;for(let F=0;F<ne;F++){let b=d?Y(L[F],te[F],H):L[F];P?(M.copy(_.normals[0]).multiplyScalar(b.x),S.copy(_.binormals[0]).multiplyScalar(b.y),C.copy(x[0]).add(M).add(S),he(C.x,C.y,C.z)):he(b.x,b.y,0)}for(let F=1;F<=u;F++)for(let b=0;b<ne;b++){let A=d?Y(L[b],te[b],H):L[b];P?(M.copy(_.normals[F]).multiplyScalar(A.x),S.copy(_.binormals[F]).multiplyScalar(A.y),C.copy(x[F]).add(M).add(S),he(C.x,C.y,C.z)):he(A.x,A.y,h/u*F)}for(let F=f-1;F>=0;F--){let b=F/f,A=p*Math.cos(b*Math.PI/2),k=g*Math.sin(b*Math.PI/2)+y;for(let I=0,E=B.length;I<E;I++){let N=Y(B[I],$[I],k);he(N.x,N.y,h+A)}for(let I=0,E=q.length;I<E;I++){let N=q[I];ae=ce[I];for(let K=0,D=N.length;K<D;K++){let X=Y(N[K],ae[K],k);P?he(X.x,X.y+x[u-1].y,x[u-1].x+A):he(X.x,X.y,h+A)}}}function ee(F,b){let A=F.length;for(;--A>=0;){let k=A,I=A-1;I<0&&(I=F.length-1);for(let E=0,N=u+2*f;E<N;E++){let K=ne*E,D=ne*(E+1);w(b+k+K,b+I+K,b+I+D,b+k+D)}}}function he(F,b,A){l.push(F),l.push(b),l.push(A)}function J(F,b,A){T(F),T(b),T(A);let k=r.length/3,I=v.generateTopUV(i,r,k-3,k-2,k-1);z(I[0]),z(I[1]),z(I[2])}function w(F,b,A,k){T(F),T(b),T(k),T(b),T(A),T(k);let I=r.length/3,E=v.generateSideWallUV(i,r,I-6,I-3,I-2,I-1);z(E[0]),z(E[1]),z(E[3]),z(E[1]),z(E[2]),z(E[3])}function T(F){r.push(l[3*F+0]),r.push(l[3*F+1]),r.push(l[3*F+2])}function z(F){s.push(F.x),s.push(F.y)}(function(){let F=r.length/3;if(d){let b=0,A=ne*b;for(let k=0;k<j;k++){let I=re[k];J(I[2]+A,I[1]+A,I[0]+A)}b=u+2*f,A=ne*b;for(let k=0;k<j;k++){let I=re[k];J(I[0]+A,I[1]+A,I[2]+A)}}else{for(let b=0;b<j;b++){let A=re[b];J(A[2],A[1],A[0])}for(let b=0;b<j;b++){let A=re[b];J(A[0]+ne*u,A[1]+ne*u,A[2]+ne*u)}}i.addGroup(F,r.length/3-F,0)})(),(function(){let F=r.length/3,b=0;ee(B,b),b+=B.length;for(let A=0,k=q.length;A<k;A++){let I=q[A];ee(I,b),b+=I.length}i.addGroup(F,r.length/3-F,1)})()}this.setAttribute("position",new Ne(r,3)),this.setAttribute("uv",new Ne(s,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(n,i,r){if(r.shapes=[],Array.isArray(n))for(let s=0,a=n.length;s<a;s++){let o=n[s];r.shapes.push(o.uuid)}else r.shapes.push(n.uuid);return r.options=Object.assign({},i),i.extrudePath!==void 0&&(r.options.extrudePath=i.extrudePath.toJSON()),r})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,n){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=n[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new vc[r.type]().fromJSON(r)),new t(i,e.options)}},uR={generateTopUV:function(t,e,n,i,r){let s=e[3*n],a=e[3*n+1],o=e[3*i],l=e[3*i+1],c=e[3*r],u=e[3*r+1];return[new Me(s,a),new Me(o,l),new Me(c,u)]},generateSideWallUV:function(t,e,n,i,r,s){let a=e[3*n],o=e[3*n+1],l=e[3*n+2],c=e[3*i],u=e[3*i+1],h=e[3*i+2],d=e[3*r],p=e[3*r+1],g=e[3*r+2],y=e[3*s],f=e[3*s+1],m=e[3*s+2];return Math.abs(o-u)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-h),new Me(d,1-g),new Me(y,1-m)]:[new Me(o,1-l),new Me(u,1-h),new Me(p,1-g),new Me(f,1-m)]}},xc=class t extends Ri{constructor(e=1,n=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},ps=class t extends at{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],n=12,i=0,r=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=$e(r,0,2*Math.PI);let s=[],a=[],o=[],l=[],c=[],u=1/n,h=new W,d=new Me,p=new W,g=new W,y=new W,f=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:f=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=1*m,p.y=-f,p.z=0*m,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:f=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,p.x=1*m,p.y=-f,p.z=0*m,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let v=0;v<=n;v++){let x=i+v*u*r,_=Math.sin(x),S=Math.cos(x);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*_,h.y=e[M].y,h.z=e[M].x*S,a.push(h.x,h.y,h.z),d.x=v/n,d.y=M/(e.length-1),o.push(d.x,d.y);let C=l[3*M+0]*_,P=l[3*M+1],R=l[3*M+0]*S;c.push(C,P,R)}}for(let v=0;v<n;v++)for(let x=0;x<e.length-1;x++){let _=x+v*e.length,S=_,M=_+e.length,C=_+e.length+1,P=_+1;s.push(S,M,P),s.push(C,P,M)}this.setIndex(s),this.setAttribute("position",new Ne(a,3)),this.setAttribute("uv",new Ne(o,2)),this.setAttribute("normal",new Ne(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.points,e.segments,e.phiStart,e.phiLength)}},bc=class t extends Ri{constructor(e=1,n=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Bt=class t extends at{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,d=n/l,p=[],g=[],y=[],f=[];for(let m=0;m<u;m++){let v=m*d-a;for(let x=0;x<c;x++){let _=x*h-s;g.push(_,-v,0),y.push(0,0,1),f.push(x/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let x=v+c*m,_=v+c*(m+1),S=v+1+c*(m+1),M=v+1+c*m;p.push(x,_,M),p.push(_,S,M)}this.setIndex(p),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},_c=class t extends at{constructor(e=.5,n=1,i=32,r=1,s=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i);let o=[],l=[],c=[],u=[],h=e,d=(n-e)/(r=Math.max(1,r)),p=new W,g=new Me;for(let y=0;y<=r;y++){for(let f=0;f<=i;f++){let m=s+f/i*a;p.x=h*Math.cos(m),p.y=h*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/n+1)/2,g.y=(p.y/n+1)/2,u.push(g.x,g.y)}h+=d}for(let y=0;y<r;y++){let f=y*(i+1);for(let m=0;m<i;m++){let v=m+f,x=v,_=v+i+1,S=v+i+2,M=v+1;o.push(x,_,M),o.push(_,S,M)}}this.setIndex(o),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Mc=class t extends at{constructor(e=new Li([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),n=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:n};let i=[],r=[],s=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;function c(u){let h=r.length/3,d=u.extractPoints(n),p=d.shape,g=d.holes;Nn.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,m=g.length;f<m;f++){let v=g[f];Nn.isClockWise(v)===!0&&(g[f]=v.reverse())}let y=Nn.triangulateShape(p,g);for(let f=0,m=g.length;f<m;f++){let v=g[f];p=p.concat(v)}for(let f=0,m=p.length;f<m;f++){let v=p[f];r.push(v.x,v.y,0),s.push(0,0,1),a.push(v.x,v.y)}for(let f=0,m=y.length;f<m;f++){let v=y[f],x=v[0]+h,_=v[1]+h,S=v[2]+h;i.push(x,_,S),l+=3}}this.setIndex(i),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(s,3)),this.setAttribute("uv",new Ne(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(n,i){if(i.shapes=[],Array.isArray(n))for(let r=0,s=n.length;r<s;r++){let a=n[r];i.shapes.push(a.uuid)}else i.shapes.push(n.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,n){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let a=n[e.shapes[r]];i.push(a)}return new t(i,e.curveSegments)}},Sc=class t extends at{constructor(e=1,n=32,i=16,r=0,s=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new W,d=new W,p=[],g=[],y=[],f=[];for(let m=0;m<=i;m++){let v=[],x=m/i,_=0;m===0&&a===0?_=.5/n:m===i&&l===Math.PI&&(_=-.5/n);for(let S=0;S<=n;S++){let M=S/n;h.x=-e*Math.cos(r+M*s)*Math.sin(a+x*o),h.y=e*Math.cos(a+x*o),h.z=e*Math.sin(r+M*s)*Math.sin(a+x*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),y.push(d.x,d.y,d.z),f.push(M+_,1-x),v.push(c++)}u.push(v)}for(let m=0;m<i;m++)for(let v=0;v<n;v++){let x=u[m][v+1],_=u[m][v],S=u[m+1][v],M=u[m+1][v+1];(m!==0||a>0)&&p.push(x,_,M),(m!==i-1||l<Math.PI)&&p.push(_,S,M)}this.setIndex(p),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(y,3)),this.setAttribute("uv",new Ne(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},wc=class t extends Ri{constructor(e=1,n=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,n),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new t(e.radius,e.detail)}},Tc=class t extends at{constructor(e=1,n=.4,i=12,r=48,s=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let a=[],o=[],l=[],c=[],u=new W,h=new W,d=new W;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){let y=g/r*s,f=p/i*Math.PI*2;h.x=(e+n*Math.cos(f))*Math.cos(y),h.y=(e+n*Math.cos(f))*Math.sin(y),h.z=n*Math.sin(f),o.push(h.x,h.y,h.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){let y=(r+1)*p+g-1,f=(r+1)*(p-1)+g-1,m=(r+1)*(p-1)+g,v=(r+1)*p+g;a.push(y,f,v),a.push(f,m,v)}this.setIndex(a),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Ec=class t extends at{constructor(e=1,n=.4,i=64,r=8,s=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:n,tubularSegments:i,radialSegments:r,p:s,q:a},i=Math.floor(i),r=Math.floor(r);let o=[],l=[],c=[],u=[],h=new W,d=new W,p=new W,g=new W,y=new W,f=new W,m=new W;for(let x=0;x<=i;++x){let _=x/i*s*Math.PI*2;v(_,s,a,e,p),v(_+.01,s,a,e,g),f.subVectors(g,p),m.addVectors(g,p),y.crossVectors(f,m),m.crossVectors(y,f),y.normalize(),m.normalize();for(let S=0;S<=r;++S){let M=S/r*Math.PI*2,C=-n*Math.cos(M),P=n*Math.sin(M);h.x=p.x+(C*m.x+P*y.x),h.y=p.y+(C*m.y+P*y.y),h.z=p.z+(C*m.z+P*y.z),l.push(h.x,h.y,h.z),d.subVectors(h,p).normalize(),c.push(d.x,d.y,d.z),u.push(x/i),u.push(S/r)}}for(let x=1;x<=i;x++)for(let _=1;_<=r;_++){let S=(r+1)*(x-1)+(_-1),M=(r+1)*x+(_-1),C=(r+1)*x+_,P=(r+1)*(x-1)+_;o.push(S,M,P),o.push(M,C,P)}function v(x,_,S,M,C){let P=Math.cos(x),R=Math.sin(x),L=S/_*x,q=Math.cos(L);C.x=M*(2+q)*.5*P,C.y=M*(2+q)*R*.5,C.z=M*Math.sin(L)*.5}this.setIndex(o),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ac=class t extends at{constructor(e=new Pa(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};let a=e.computeFrenetFrames(n,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,l=new W,c=new Me,u=new W,h=[],d=[],p=[],g=[];function y(f){u=e.getPointAt(f/n,u);let m=a.normals[f],v=a.binormals[f];for(let x=0;x<=r;x++){let _=x/r*Math.PI*2,S=Math.sin(_),M=-Math.cos(_);l.x=M*m.x+S*v.x,l.y=M*m.y+S*v.y,l.z=M*m.z+S*v.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<n;f++)y(f);y(s===!1?n:0),(function(){for(let f=0;f<=n;f++)for(let m=0;m<=r;m++)c.x=f/n,c.y=m/r,p.push(c.x,c.y)})(),(function(){for(let f=1;f<=n;f++)for(let m=1;m<=r;m++){let v=(r+1)*(f-1)+(m-1),x=(r+1)*f+(m-1),_=(r+1)*f+m,S=(r+1)*(f-1)+m;g.push(v,x,S),g.push(x,_,S)}})()})(),this.setIndex(g),this.setAttribute("position",new Ne(h,3)),this.setAttribute("normal",new Ne(d,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new vc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Cc=class extends at{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let n=[],i=new Set,r=new W,s=new W;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],d=h.start;for(let p=d,g=d+h.count;p<g;p+=3)for(let y=0;y<3;y++){let f=o.getX(p+y),m=o.getX(p+(y+1)%3);r.fromBufferAttribute(a,f),s.fromBufferAttribute(a,m),jy(r,s,i)===!0&&(n.push(r.x,r.y,r.z),n.push(s.x,s.y,s.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let u=3*o+c,h=3*o+(c+1)%3;r.fromBufferAttribute(a,u),s.fromBufferAttribute(a,h),jy(r,s,i)===!0&&(n.push(r.x,r.y,r.z),n.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ne(n,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};R5=Object.freeze({__proto__:null,BoxGeometry:Jn,CapsuleGeometry:lc,CircleGeometry:cc,ConeGeometry:uc,CylinderGeometry:ei,DodecahedronGeometry:hc,EdgesGeometry:dc,ExtrudeGeometry:hr,IcosahedronGeometry:xc,LatheGeometry:ps,OctahedronGeometry:bc,PlaneGeometry:Bt,PolyhedronGeometry:Ri,RingGeometry:_c,ShapeGeometry:Mc,SphereGeometry:Sc,TetrahedronGeometry:wc,TorusGeometry:Tc,TorusKnotGeometry:Ec,TubeGeometry:Ac,WireframeGeometry:Cc}),Rc=class extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pc=class extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};dr=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],e<r)break e}a=n.length;break t}if(!(e>=s)){let o=n[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lc=class extends dr{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:op,endingEnd:op}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lp:s=e,o=2*n-i;break;case cp:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case lp:a=e,l=2*i-n;break;case cp:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=n}let c=.5*(i-n),u=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-n)/(r-n),y=g*g,f=y*g,m=-d*f+2*d*y-d*g,v=(1+d)*f+(-1.5-2*d)*y+(-.5+d)*g+1,x=(-1-p)*f+(1.5+p)*y+.5*g,_=p*f-p*y;for(let S=0;S!==o;++S)s[S]=m*a[u+S]+v*a[c+S]+x*a[l+S]+_*a[h+S];return s}},Ic=class extends dr{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-n)/(r-n),h=1-u;for(let d=0;d!==o;++d)s[d]=a[c+d]*h+a[l+d]*u;return s}},Dc=class extends dr{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Zt=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zl(n,this.TimeBufferType),this.values=Zl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Zl(e.times,Array),values:Zl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case ma:n=this.InterpolantFactoryMethodDiscrete;break;case ec:n=this.InterpolantFactoryMethodLinear;break;case Jl:n=this.InterpolantFactoryMethodSmooth}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return ke("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return ec;case this.InterpolantFactoryMethodSmooth:return Jl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&hR(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Jl,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,h=u-i,d=u+i;for(let p=0;p!==i;++p){let g=n[u+p];if(g!==n[h+p]||g!==n[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,h=a*i;for(let d=0;d!==i;++d)n[h+d]=n[u+d]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=new this.constructor(this.name,e,n);return i.createInterpolant=this.createInterpolant,i}};Zt.prototype.ValueTypeName="",Zt.prototype.TimeBufferType=Float32Array,Zt.prototype.ValueBufferType=Float32Array,Zt.prototype.DefaultInterpolation=ec;wi=class extends Zt{constructor(e,n,i){super(e,n,i)}};wi.prototype.ValueTypeName="bool",wi.prototype.ValueBufferType=Array,wi.prototype.DefaultInterpolation=ma,wi.prototype.InterpolantFactoryMethodLinear=void 0,wi.prototype.InterpolantFactoryMethodSmooth=void 0;Nc=class extends Zt{constructor(e,n,i,r){super(e,n,i,r)}};Nc.prototype.ValueTypeName="color";Uc=class extends Zt{constructor(e,n,i,r){super(e,n,i,r)}};Uc.prototype.ValueTypeName="number";Fc=class extends dr{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),c=e*o;for(let u=c+o;c!==u;c+=4)Qt.slerpFlat(s,0,a,c-o,a,c,l);return s}},Ua=class extends Zt{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new Fc(this.times,this.values,this.getValueSize(),e)}};Ua.prototype.ValueTypeName="quaternion",Ua.prototype.InterpolantFactoryMethodSmooth=void 0;Ti=class extends Zt{constructor(e,n,i){super(e,n,i)}};Ti.prototype.ValueTypeName="string",Ti.prototype.ValueBufferType=Array,Ti.prototype.DefaultInterpolation=ma,Ti.prototype.InterpolantFactoryMethodLinear=void 0,Ti.prototype.InterpolantFactoryMethodSmooth=void 0;kc=class extends Zt{constructor(e,n,i,r){super(e,n,i,r)}};kc.prototype.ValueTypeName="vector";Oc=class{constructor(e,n,i){let r=this,s,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(u){l++,a===!1&&r.onStart!==void 0&&r.onStart(u,o,l),a=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return s?s(u):u},this.setURLModifier=function(u){return s=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jx=new Oc,Bc=class{constructor(e){this.manager=e!==void 0?e:jx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Bc.DEFAULT_MATERIAL_NAME="__DEFAULT";P5=new Ue,L5=new W,I5=new W,D5=new Ue,N5=new W,U5=new W,zc=class extends Ci{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},F5=new Ue,k5=new Ue,O5=new Ue,Vc=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},B5=new W,z5=new Qt,V5=new W,G5=new W,H5=new W,W5=new W,j5=new Qt,X5=new W,q5=new W,uf="\\[\\]\\.:\\/",dR=new RegExp("["+uf+"]","g"),ap="[^"+uf+"]",pR="[^"+uf.replace("\\.","")+"]",fR=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",ap)+/(WCOD+)?/.source.replace("WCOD",pR)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ap)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ap)+"$"),mR=["material","materials","bones","map"],ct=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(dR,"")}static parseTrackName(e){let n=fR.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);mR.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void ke("PropertyBinding: No target node found for track: "+this.path+".");if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material)return void Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(c!==void 0){if(e[c]===void 0)return void Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[r];if(a===void 0)return void Ke("PropertyBinding: Trying to update property for track: "+n.nodeName+"."+r+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry)return void Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=class{constructor(t,e,n){let i=n||ct.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray],ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Y5=new Float32Array(1),$5=new Ue,K5=new Me,Z5=new W,J5=new W,Q5=new W,eL=new W,tL=new W,nL=new W,iL=new W,rL=new W,sL=new W,aL=new Ue,oL=new Ue,lL=new W,cL=new tt,uL=new tt,hL=new W,dL=new W,pL=new W,fL=new W,mL=new Ci,gL=new ln,vL=new W;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"181"}})),typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="181")});function fb(){let t=null,e=!1,n=null,i=null;function r(s,a){n(s,a),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function vR(t){let e=new WeakMap;return{get:function(n){return n.isInterleavedBufferAttribute&&(n=n.data),e.get(n)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let i=e.get(n);i&&(t.deleteBuffer(i.buffer),e.delete(n))},update:function(n,i){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let s=e.get(n);return void((!s||s.version<n.version)&&e.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version}))}let r=e.get(n);if(r===void 0)e.set(n,(function(s,a){let o=s.array,l=s.usage,c=o.byteLength,u=t.createBuffer(),h;if(t.bindBuffer(a,u),t.bufferData(a,o,l),s.onUploadCallback(),o instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)h=t.HALF_FLOAT;else if(o instanceof Uint16Array)h=s.isFloat16BufferAttribute?t.HALF_FLOAT:t.UNSIGNED_SHORT;else if(o instanceof Int16Array)h=t.SHORT;else if(o instanceof Uint32Array)h=t.UNSIGNED_INT;else if(o instanceof Int32Array)h=t.INT;else if(o instanceof Int8Array)h=t.BYTE;else if(o instanceof Uint8Array)h=t.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);h=t.UNSIGNED_BYTE}return{buffer:u,type:h,bytesPerElement:o.BYTES_PER_ELEMENT,version:s.version,size:c}})(n,i));else if(r.version<n.version){if(r.size!==n.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(s,a,o){let l=a.array,c=a.updateRanges;if(t.bindBuffer(o,s),c.length===0)t.bufferSubData(o,0,l);else{c.sort((h,d)=>h.start-d.start);let u=0;for(let h=1;h<c.length;h++){let d=c[u],p=c[h];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++u,c[u]=p)}c.length=u+1;for(let h=0,d=c.length;h<d;h++){let p=c[h];t.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(r.buffer,n,i),r.version=n.version}}}}function xR(t,e,n,i,r,s,a){let o=new tt(0),l,c,u=s===!0?0:1,h=null,d=0,p=null;function g(f){let m=f.isScene===!0?f.background:null;return m&&m.isTexture&&(m=(f.backgroundBlurriness>0?n:e).get(m)),m}function y(f,m){f.getRGB(ou,lf(t)),i.buffers.color.setClear(ou.r,ou.g,ou.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(f,m=1){o.set(f),u=m,y(o,u)},getClearAlpha:function(){return u},setClearAlpha:function(f){u=f,y(o,u)},render:function(f){let m=!1,v=g(f);v===null?y(o,u):v&&v.isColor&&(y(v,1),m=!0);let x=t.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||m)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))},addToRenderList:function(f,m){let v=g(m);v&&(v.isCubeTexture||v.mapping===Oa)?(c===void 0&&(c=new gt(new Jn(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:xr(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(x,_,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),br.copy(m.backgroundRotation),br.x*=-1,br.y*=-1,br.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(br.y*=-1,br.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yR.makeRotationFromEuler(br)),c.material.toneMapped=nt.getTransfer(v.colorSpace)!==rt,h===v&&d===v.version&&p===t.toneMapping||(c.material.needsUpdate=!0,h=v,d=v.version,p=t.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new gt(new Bt(2,2),new At({name:"BackgroundMaterial",uniforms:xr(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=nt.getTransfer(v.colorSpace)!==rt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),h===v&&d===v.version&&p===t.toneMapping||(l.material.needsUpdate=!0,h=v,d=v.version,p=t.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function bR(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=c(null),s=r,a=!1;function o(m){return t.bindVertexArray(m)}function l(m){return t.deleteVertexArray(m)}function c(m){let v=[],x=[],_=[];for(let S=0;S<n;S++)v[S]=0,x[S]=0,_[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:x,attributeDivisors:_,object:m,attributes:{},index:null}}function u(){let m=s.newAttributes;for(let v=0,x=m.length;v<x;v++)m[v]=0}function h(m){d(m,0)}function d(m,v){let x=s.newAttributes,_=s.enabledAttributes,S=s.attributeDivisors;x[m]=1,_[m]===0&&(t.enableVertexAttribArray(m),_[m]=1),S[m]!==v&&(t.vertexAttribDivisor(m,v),S[m]=v)}function p(){let m=s.newAttributes,v=s.enabledAttributes;for(let x=0,_=v.length;x<_;x++)v[x]!==m[x]&&(t.disableVertexAttribArray(x),v[x]=0)}function g(m,v,x,_,S,M,C){C===!0?t.vertexAttribIPointer(m,v,x,S,M):t.vertexAttribPointer(m,v,x,_,S,M)}function y(){f(),a=!0,s!==r&&(s=r,o(s.object))}function f(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:function(m,v,x,_,S){let M=!1,C=(function(P,R,L){let q=L.wireframe===!0,V=i[P.id];V===void 0&&(V={},i[P.id]=V);let ie=V[R.id];ie===void 0&&(ie={},V[R.id]=ie);let B=ie[q];return B===void 0&&(B=c(t.createVertexArray()),ie[q]=B),B})(_,x,v);s!==C&&(s=C,o(s.object)),M=(function(P,R,L,q){let V=s.attributes,ie=R.attributes,B=0,Y=L.getAttributes();for(let ne in Y)if(Y[ne].location>=0){let de=V[ne],$=ie[ne];if($===void 0&&(ne==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),ne==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),de===void 0||de.attribute!==$||$&&de.data!==$.data)return!0;B++}return s.attributesNum!==B||s.index!==q})(m,_,x,S),M&&(function(P,R,L,q){let V={},ie=R.attributes,B=0,Y=L.getAttributes();for(let ne in Y)if(Y[ne].location>=0){let de=ie[ne];de===void 0&&(ne==="instanceMatrix"&&P.instanceMatrix&&(de=P.instanceMatrix),ne==="instanceColor"&&P.instanceColor&&(de=P.instanceColor));let $={};$.attribute=de,de&&de.data&&($.data=de.data),V[ne]=$,B++}s.attributes=V,s.attributesNum=B,s.index=q})(m,_,x,S),S!==null&&e.update(S,t.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(P,R,L,q){u();let V=q.attributes,ie=L.getAttributes(),B=R.defaultAttributeValues;for(let Y in ie){let ne=ie[Y];if(ne.location>=0){let de=V[Y];if(de===void 0&&(Y==="instanceMatrix"&&P.instanceMatrix&&(de=P.instanceMatrix),Y==="instanceColor"&&P.instanceColor&&(de=P.instanceColor)),de!==void 0){let $=de.normalized,ce=de.itemSize,ae=e.get(de);if(ae===void 0)continue;let re=ae.buffer,te=ae.type,j=ae.bytesPerElement,H=te===t.INT||te===t.UNSIGNED_INT||de.gpuType===Jc;if(de.isInterleavedBufferAttribute){let ee=de.data,he=ee.stride,J=de.offset;if(ee.isInstancedInterleavedBuffer){for(let w=0;w<ne.locationSize;w++)d(ne.location+w,ee.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let w=0;w<ne.locationSize;w++)h(ne.location+w);t.bindBuffer(t.ARRAY_BUFFER,re);for(let w=0;w<ne.locationSize;w++)g(ne.location+w,ce/ne.locationSize,te,$,he*j,(J+ce/ne.locationSize*w)*j,H)}else{if(de.isInstancedBufferAttribute){for(let ee=0;ee<ne.locationSize;ee++)d(ne.location+ee,de.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let ee=0;ee<ne.locationSize;ee++)h(ne.location+ee);t.bindBuffer(t.ARRAY_BUFFER,re);for(let ee=0;ee<ne.locationSize;ee++)g(ne.location+ee,ce/ne.locationSize,te,$,ce*j,ce/ne.locationSize*ee*j,H)}}else if(B!==void 0){let $=B[Y];if($!==void 0)switch($.length){case 2:t.vertexAttrib2fv(ne.location,$);break;case 3:t.vertexAttrib3fv(ne.location,$);break;case 4:t.vertexAttrib4fv(ne.location,$);break;default:t.vertexAttrib1fv(ne.location,$)}}}}p()})(m,v,x,_),S!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(S).buffer))},reset:y,resetDefaultState:f,dispose:function(){y();for(let m in i){let v=i[m];for(let x in v){let _=v[x];for(let S in _)l(_[S].object),delete _[S];delete v[x]}delete i[m]}},releaseStatesOfGeometry:function(m){if(i[m.id]===void 0)return;let v=i[m.id];for(let x in v){let _=v[x];for(let S in _)l(_[S].object),delete _[S];delete v[x]}delete i[m.id]},releaseStatesOfProgram:function(m){for(let v in i){let x=i[v];if(x[m.id]===void 0)continue;let _=x[m.id];for(let S in _)l(_[S].object),delete _[S];delete x[m.id]}},initAttributes:u,enableAttribute:h,disableUnusedAttributes:p}}function _R(t,e,n){let i;function r(s,a,o){o!==0&&(t.drawArraysInstanced(i,s,a,o),n.update(a,i,o))}this.setMode=function(s){i=s},this.render=function(s,a){t.drawArrays(i,s,a),n.update(a,i,1)},this.renderInstances=r,this.renderMultiDraw=function(s,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,s,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];n.update(l,i,1)},this.renderMultiDrawInstances=function(s,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let u=0;u<s.length;u++)r(s[u],a[u],l[u]);else{c.multiDrawArraysInstancedWEBGL(i,s,0,a,0,l,0,o);let u=0;for(let h=0;h<o;h++)u+=a[h]*l[h];n.update(u,i,1)}}}function MR(t,e,n,i){let r;function s(d){if(d==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=n.precision!==void 0?n.precision:"highp",o=s(a);o!==a&&(ke("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=n.logarithmicDepthBuffer===!0,c=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),h=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:s,textureFormatReadable:function(d){return d===wn||i.convert(d)===t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===gr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==ii&&i.convert(d)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Sn&&!p)},precision:a,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:h,maxTextureSize:t.getParameter(t.MAX_TEXTURE_SIZE),maxCubemapSize:t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:t.getParameter(t.MAX_VERTEX_ATTRIBS),maxVertexUniforms:t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:t.getParameter(t.MAX_VARYING_VECTORS),maxFragmentUniforms:t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:h>0,maxSamples:t.getParameter(t.MAX_SAMPLES)}}function SR(t){let e=this,n=null,i=0,r=!1,s=!1,a=new Dn,o=new Ge,l={value:null,needsUpdate:!1};function c(u,h,d,p){let g=u!==null?u.length:0,y=null;if(g!==0){if(y=l.value,p!==!0||y===null){let f=d+4*g,m=h.matrixWorldInverse;o.getNormalMatrix(m),(y===null||y.length<f)&&(y=new Float32Array(f));for(let v=0,x=d;v!==g;++v,x+=4)a.copy(u[v]).applyMatrix4(m,o),a.normal.toArray(y,x),y[x+3]=a.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,y}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||i!==0||r;return r=h,i=u.length,d},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){n=c(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,g=u.clipIntersection,y=u.clipShadows,f=t.get(u);if(!r||p===null||p.length===0||s&&!y)s?c(null):(function(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let m=s?0:i,v=4*m,x=f.clippingState||null;l.value=x,x=c(p,h,v,d);for(let _=0;_!==v;++_)x[_]=n[_];f.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=m}}}function wR(t){let e=new WeakMap;function n(r,s){return s===$c?r.mapping=gs:s===Kc&&(r.mapping=fr),r}function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping;if(s===$c||s===Kc){if(e.has(r))return n(e.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new sc(a.height);return o.fromEquirectangularTexture(t,r),e.set(r,o),r.addEventListener("dispose",i),n(o.texture,r.mapping)}return null}}}return r},dispose:function(){e=new WeakMap}}}function Yx(t,e,n){let i=new on(t,e,n);return i.texture.mapping=Oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xs(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function $x(){return new At({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uu(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Kx(){return new At({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function uu(){return`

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
	`}function ER(t){let e=new WeakMap,n=null;function i(r){let s=r.target;s.removeEventListener("dispose",i);let a=e.get(s);a!==void 0&&(e.delete(s),a.dispose())}return{get:function(r){if(r&&r.isTexture){let s=r.mapping,a=s===$c||s===Kc,o=s===gs||s===fr;if(a||o){let l=e.get(r),c=l!==void 0?l.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==c)return n===null&&(n=new cu(t)),l=a?n.fromEquirectangular(r,l):n.fromCubemap(r,l),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),l.texture;if(l!==void 0)return l.texture;{let u=r.image;return a&&u&&u.height>0||o&&u&&(function(h){let d=0,p=6;for(let g=0;g<p;g++)h[g]!==void 0&&d++;return d===p})(u)?(n===null&&(n=new cu(t)),l=a?n.fromEquirectangular(r):n.fromCubemap(r),l.texture.pmremVersion=r.pmremVersion,e.set(r,l),r.addEventListener("dispose",i),l.texture):null}}}return r},dispose:function(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function AR(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&os("WebGLRenderer: "+i+" extension not supported."),r}}}function CR(t,e,n,i){let r={},s=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let h in c.attributes)e.remove(c.attributes[h]);c.removeEventListener("dispose",a),delete r[c.id];let u=s.get(c);u&&(e.remove(u),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,n.memory.geometries--}function o(l){let c=[],u=l.index,h=l.attributes.position,d=0;if(u!==null){let y=u.array;d=u.version;for(let f=0,m=y.length;f<m;f+=3){let v=y[f+0],x=y[f+1],_=y[f+2];c.push(v,x,x,_,_,v)}}else{if(h===void 0)return;{let y=h.array;d=h.version;for(let f=0,m=y.length/3-1;f<m;f+=3){let v=f+0,x=f+1,_=f+2;c.push(v,x,x,_,_,v)}}}let p=new(af(c)?Ma:_a)(c,1);p.version=d;let g=s.get(l);g&&e.remove(g),s.set(l,p)}return{get:function(l,c){return r[c.id]===!0||(c.addEventListener("dispose",a),r[c.id]=!0,n.memory.geometries++),c},update:function(l){let c=l.attributes;for(let u in c)e.update(c[u],t.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=s.get(l);if(c){let u=l.index;u!==null&&c.version<u.version&&o(l)}else o(l);return s.get(l)}}}function RR(t,e,n){let i,r,s;function a(o,l,c){c!==0&&(t.drawElementsInstanced(i,l,r,o*s,c),n.update(l,i,c))}this.setMode=function(o){i=o},this.setIndex=function(o){r=o.type,s=o.bytesPerElement},this.render=function(o,l){t.drawElements(i,l,r,o*s),n.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,r,o,0,c);let u=0;for(let h=0;h<c;h++)u+=l[h];n.update(u,i,1)},this.renderMultiDrawInstances=function(o,l,c,u){if(c===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<o.length;d++)a(o[d]/s,l[d],u[d]);else{h.multiDrawElementsInstancedWEBGL(i,l,0,r,o,0,u,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*u[p];n.update(d,i,1)}}}function PR(t){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(n,i,r){switch(e.calls++,i){case t.TRIANGLES:e.triangles+=r*(n/3);break;case t.LINES:e.lines+=r*(n/2);break;case t.LINE_STRIP:e.lines+=r*(n-1);break;case t.LINE_LOOP:e.lines+=r*n;break;case t.POINTS:e.points+=r*n;break;default:Ke("WebGLInfo: Unknown draw mode:",i)}}}}function LR(t,e,n){let i=new WeakMap,r=new ot;return{update:function(s,a,o){let l=s.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,h=i.get(a);if(h===void 0||h.count!==u){let P=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),g===!0&&(v=3);let x=a.attributes.position.count*v,_=1;x>e.maxTextureSize&&(_=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let S=new Float32Array(x*_*4*u),M=new xa(S,x,_,u);M.type=Sn,M.needsUpdate=!0;let C=4*v;for(let R=0;R<u;R++){let L=y[R],q=f[R],V=m[R],ie=x*_*4*R;for(let B=0;B<L.count;B++){let Y=B*C;d===!0&&(r.fromBufferAttribute(L,B),S[ie+Y+0]=r.x,S[ie+Y+1]=r.y,S[ie+Y+2]=r.z,S[ie+Y+3]=0),p===!0&&(r.fromBufferAttribute(q,B),S[ie+Y+4]=r.x,S[ie+Y+5]=r.y,S[ie+Y+6]=r.z,S[ie+Y+7]=0),g===!0&&(r.fromBufferAttribute(V,B),S[ie+Y+8]=r.x,S[ie+Y+9]=r.y,S[ie+Y+10]=r.z,S[ie+Y+11]=V.itemSize===4?r.w:1)}}h={count:u,texture:M,size:new Me(x,_)},i.set(a,h),a.addEventListener("dispose",P)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(t,"morphTexture",s.morphTexture,n);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(t,"morphTargetBaseInfluence",p),o.getUniforms().setValue(t,"morphTargetInfluences",l)}o.getUniforms().setValue(t,"morphTargetsTexture",h.texture,n),o.getUniforms().setValue(t,"morphTargetsTextureSize",h.size)}}}function IR(t,e,n,i){let r=new WeakMap;function s(a){let o=a.target;o.removeEventListener("dispose",s),n.remove(o.instanceMatrix),o.instanceColor!==null&&n.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,c=e.get(a,l);if(r.get(c)!==o&&(e.update(c),r.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",s)===!1&&a.addEventListener("dispose",s),r.get(a)!==o&&(n.update(a.instanceMatrix,t.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,t.ARRAY_BUFFER),r.set(a,o))),a.isSkinnedMesh){let u=a.skeleton;r.get(u)!==o&&(u.update(),r.set(u,o))}return c},dispose:function(){r=new WeakMap}}}function _s(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=Jx[r];if(s===void 0&&(s=new Float32Array(r),Jx[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Ct(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Rt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function du(t,e){let n=Qx[e];n===void 0&&(n=new Int32Array(e),Qx[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function DR(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function NR(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y||(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ct(n,e))return;t.uniform2fv(this.addr,e),Rt(n,e)}}function UR(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)n[0]===e.r&&n[1]===e.g&&n[2]===e.b||(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Ct(n,e))return;t.uniform3fv(this.addr,e),Rt(n,e)}}function FR(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ct(n,e))return;t.uniform4fv(this.addr,e),Rt(n,e)}}function kR(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ct(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Rt(n,e)}else{if(Ct(n,i))return;nb.set(i),t.uniformMatrix2fv(this.addr,!1,nb),Rt(n,i)}}function OR(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ct(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Rt(n,e)}else{if(Ct(n,i))return;tb.set(i),t.uniformMatrix3fv(this.addr,!1,tb),Rt(n,i)}}function BR(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ct(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Rt(n,e)}else{if(Ct(n,i))return;eb.set(i),t.uniformMatrix4fv(this.addr,!1,eb),Rt(n,i)}}function zR(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function VR(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y||(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ct(n,e))return;t.uniform2iv(this.addr,e),Rt(n,e)}}function GR(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ct(n,e))return;t.uniform3iv(this.addr,e),Rt(n,e)}}function HR(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ct(n,e))return;t.uniform4iv(this.addr,e),Rt(n,e)}}function WR(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function jR(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y||(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ct(n,e))return;t.uniform2uiv(this.addr,e),Rt(n,e)}}function XR(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z||(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ct(n,e))return;t.uniform3uiv(this.addr,e),Rt(n,e)}}function qR(t,e){let n=this.cache;if(e.x!==void 0)n[0]===e.x&&n[1]===e.y&&n[2]===e.z&&n[3]===e.w||(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ct(n,e))return;t.uniform4uiv(this.addr,e),Rt(n,e)}}function YR(t,e,n){let i=this.cache,r=n.allocateTextureUnit(),s;i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),this.type===t.SAMPLER_2D_SHADOW?(Zx.compareFunction=rf,s=Zx):s=mb,n.setTexture2D(e||s,r)}function $R(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||vb,r)}function KR(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||yb,r)}function ZR(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||gb,r)}function JR(t,e){t.uniform1fv(this.addr,e)}function QR(t,e){let n=_s(e,this.size,2);t.uniform2fv(this.addr,n)}function e4(t,e){let n=_s(e,this.size,3);t.uniform3fv(this.addr,n)}function t4(t,e){let n=_s(e,this.size,4);t.uniform4fv(this.addr,n)}function n4(t,e){let n=_s(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function i4(t,e){let n=_s(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function r4(t,e){let n=_s(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function s4(t,e){t.uniform1iv(this.addr,e)}function a4(t,e){t.uniform2iv(this.addr,e)}function o4(t,e){t.uniform3iv(this.addr,e)}function l4(t,e){t.uniform4iv(this.addr,e)}function c4(t,e){t.uniform1uiv(this.addr,e)}function u4(t,e){t.uniform2uiv(this.addr,e)}function h4(t,e){t.uniform3uiv(this.addr,e)}function d4(t,e){t.uniform4uiv(this.addr,e)}function p4(t,e,n){let i=this.cache,r=e.length,s=du(n,r);Ct(i,s)||(t.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)n.setTexture2D(e[a]||mb,s[a])}function f4(t,e,n){let i=this.cache,r=e.length,s=du(n,r);Ct(i,s)||(t.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||vb,s[a])}function m4(t,e,n){let i=this.cache,r=e.length,s=du(n,r);Ct(i,s)||(t.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)n.setTextureCube(e[a]||yb,s[a])}function g4(t,e,n){let i=this.cache,r=e.length,s=du(n,r);Ct(i,s)||(t.uniform1iv(this.addr,s),Rt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||gb,s[a])}function ib(t,e){t.seq.push(e),t.map[e.id]=e}function v4(t,e,n){let i=t.name,r=i.length;for(vf.lastIndex=0;;){let s=vf.exec(i),a=vf.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===r){ib(n,c===void 0?new yf(o,t,e):new xf(o,t,e));break}{let u=n.map[o];u===void 0&&(u=new bf(o),ib(n,u)),n=u}}}function rb(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}function ab(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+(function(o,l){let c=o.split(`
`),u=[],h=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=h;p<d;p++){let g=p+1;u.push(`${g===l?">":" "} ${g}: ${c[p]}`)}return u.join(`
`)})(t.getShaderSource(e),a)}return r}function x4(t,e){let n=(function(i){nt._getMatrix(sb,nt.workingColorSpace,i);let r=`mat3( ${sb.elements.map(s=>s.toFixed(4))} )`;switch(nt.getTransfer(i)){case ga:return[r,"LinearTransferOETF"];case rt:return[r,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[r,"LinearTransferOETF"]}})(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function b4(t,e){let n;switch(e){case yx:n="Linear";break;case xx:n="Reinhard";break;case bx:n="Cineon";break;case _x:n="ACESFilmic";break;case Sx:n="AgX";break;case wx:n="Neutral";break;case Mx:n="Custom";break;default:ke("WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function _4(){return nt.getLuminanceCoefficients(lu),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${lu.x.toFixed(4)}, ${lu.y.toFixed(4)}, ${lu.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wa(t){return t!==""}function ob(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lb(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function _f(t){return t.replace(M4,w4)}function w4(t,e){let n=je[e];if(n===void 0){let i=S4.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");n=je[i],ke('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return _f(n)}function cb(t){return t.replace(T4,E4)}function E4(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ub(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function A4(t,e,n,i){let r=t.getContext(),s=n.defines,a=n.vertexShader,o=n.fragmentShader,l=(function(q){let V="SHADOWMAP_TYPE_BASIC";return q.shadowMapType===yp?V="SHADOWMAP_TYPE_PCF":q.shadowMapType===Yy?V="SHADOWMAP_TYPE_PCF_SOFT":q.shadowMapType===Fn&&(V="SHADOWMAP_TYPE_VSM"),V})(n),c=(function(q){let V="ENVMAP_TYPE_CUBE";if(q.envMap)switch(q.envMapMode){case gs:case fr:V="ENVMAP_TYPE_CUBE";break;case Oa:V="ENVMAP_TYPE_CUBE_UV"}return V})(n),u=(function(q){let V="ENVMAP_MODE_REFLECTION";return q.envMap&&q.envMapMode===fr&&(V="ENVMAP_MODE_REFRACTION"),V})(n),h=(function(q){let V="ENVMAP_BLENDING_NONE";if(q.envMap)switch(q.combine){case mx:V="ENVMAP_BLENDING_MULTIPLY";break;case gx:V="ENVMAP_BLENDING_MIX";break;case vx:V="ENVMAP_BLENDING_ADD"}return V})(n),d=(function(q){let V=q.envMapCubeUVHeight;if(V===null)return null;let ie=Math.log2(V)-2,B=1/V;return{texelWidth:1/(3*Math.max(Math.pow(2,ie),112)),texelHeight:B,maxMip:ie}})(n),p=(function(q){return[q.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",q.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)})(n),g=(function(q){let V=[];for(let ie in q){let B=q[ie];B!==!1&&V.push("#define "+ie+" "+B)}return V.join(`
`)})(s),y=r.createProgram(),f,m,v=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Wa).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Wa).join(`
`),m.length>0&&(m+=`
`)):(f=[ub(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),m=[ub(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ni?"#define TONE_MAPPING":"",n.toneMapping!==ni?je.tonemapping_pars_fragment:"",n.toneMapping!==ni?b4("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,x4("linearToOutputTexel",n.outputColorSpace),_4(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Wa).join(`
`)),a=_f(a),a=ob(a,n),a=lb(a,n),o=_f(o),o=ob(o,n),o=lb(o,n),a=cb(a),o=cb(o),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",n.glslVersion===sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=v+f+a,_=v+m+o,S=rb(r,r.VERTEX_SHADER,x),M=rb(r,r.FRAGMENT_SHADER,_);function C(q){if(t.debug.checkShaderErrors){let V=r.getProgramInfoLog(y)||"",ie=r.getShaderInfoLog(S)||"",B=r.getShaderInfoLog(M)||"",Y=V.trim(),ne=ie.trim(),de=B.trim(),$=!0,ce=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if($=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,y,S,M);else{let ae=ab(r,S,"vertex"),re=ab(r,M,"fragment");Ke("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+q.name+`
Material Type: `+q.type+`

Program Info Log: `+Y+`
`+ae+`
`+re)}else Y!==""?ke("WebGLProgram: Program Info Log:",Y):ne!==""&&de!==""||(ce=!1);ce&&(q.diagnostics={runnable:$,programLog:Y,vertexShader:{log:ne,prefix:f},fragmentShader:{log:de,prefix:m}})}r.deleteShader(S),r.deleteShader(M),P=new bs(r,y),R=(function(V,ie){let B={},Y=V.getProgramParameter(ie,V.ACTIVE_ATTRIBUTES);for(let ne=0;ne<Y;ne++){let de=V.getActiveAttrib(ie,ne),$=de.name,ce=1;de.type===V.FLOAT_MAT2&&(ce=2),de.type===V.FLOAT_MAT3&&(ce=3),de.type===V.FLOAT_MAT4&&(ce=4),B[$]={type:de.type,location:V.getAttribLocation(ie,$),locationSize:ce}}return B})(r,y)}let P,R;r.attachShader(y,S),r.attachShader(y,M),n.index0AttributeName!==void 0?r.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y),this.getUniforms=function(){return P===void 0&&C(this),P},this.getAttributes=function(){return R===void 0&&C(this),R};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=r.getProgramParameter(y,37297)),L},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=y4++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=S,this.fragmentShader=M,this}function R4(t,e,n,i,r,s,a){let o=new ba,l=new Mf,c=new Set,u=[],h=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,m,v,x,_){let S=x.fog,M=_.geometry,C=f.isMeshStandardMaterial?x.environment:null,P=(f.isMeshStandardMaterial?n:e).get(f.envMap||C),R=P&&P.mapping===Oa?P.image.height:null,L=g[f.type];f.precision!==null&&(p=r.getMaxPrecision(f.precision),p!==f.precision&&ke("WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let q=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,V=q!==void 0?q.length:0,ie,B,Y,ne,de=0;if(M.morphAttributes.position!==void 0&&(de=1),M.morphAttributes.normal!==void 0&&(de=2),M.morphAttributes.color!==void 0&&(de=3),L){let U=On[L];ie=U.vertexShader,B=U.fragmentShader}else ie=f.vertexShader,B=f.fragmentShader,l.update(f),Y=l.getVertexShaderID(f),ne=l.getFragmentShaderID(f);let $=t.getRenderTarget(),ce=t.state.buffers.depth.getReversed(),ae=_.isInstancedMesh===!0,re=_.isBatchedMesh===!0,te=!!f.map,j=!!f.matcap,H=!!P,ee=!!f.aoMap,he=!!f.lightMap,J=!!f.bumpMap,w=!!f.normalMap,T=!!f.displacementMap,z=!!f.emissiveMap,F=!!f.metalnessMap,b=!!f.roughnessMap,A=f.anisotropy>0,k=f.clearcoat>0,I=f.dispersion>0,E=f.iridescence>0,N=f.sheen>0,K=f.transmission>0,D=A&&!!f.anisotropyMap,X=k&&!!f.clearcoatMap,Z=k&&!!f.clearcoatNormalMap,oe=k&&!!f.clearcoatRoughnessMap,fe=E&&!!f.iridescenceMap,be=E&&!!f.iridescenceThicknessMap,Ee=N&&!!f.sheenColorMap,_e=N&&!!f.sheenRoughnessMap,Ce=!!f.specularMap,ve=!!f.specularColorMap,ye=!!f.specularIntensityMap,G=K&&!!f.transmissionMap,se=K&&!!f.thicknessMap,Q=!!f.gradientMap,ge=!!f.alphaMap,Se=f.alphaTest>0,Pe=!!f.alphaHash,Re=!!f.extensions,Fe=ni;f.toneMapped&&($!==null&&$.isXRRenderTarget!==!0||(Fe=t.toneMapping));let We={shaderID:L,shaderType:f.type,shaderName:f.name,vertexShader:ie,fragmentShader:B,defines:f.defines,customVertexShaderID:Y,customFragmentShaderID:ne,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:re,batchingColor:re&&_._colorsTexture!==null,instancing:ae,instancingColor:ae&&_.instanceColor!==null,instancingMorph:ae&&_.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:$===null?t.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ir,alphaToCoverage:!!f.alphaToCoverage,map:te,matcap:j,envMap:H,envMapMode:H&&P.mapping,envMapCubeUVHeight:R,aoMap:ee,lightMap:he,bumpMap:J,normalMap:w,displacementMap:d&&T,emissiveMap:z,normalMapObjectSpace:w&&f.normalMapType===Px,normalMapTangentSpace:w&&f.normalMapType===Rx,metalnessMap:F,roughnessMap:b,anisotropy:A,anisotropyMap:D,clearcoat:k,clearcoatMap:X,clearcoatNormalMap:Z,clearcoatRoughnessMap:oe,dispersion:I,iridescence:E,iridescenceMap:fe,iridescenceThicknessMap:be,sheen:N,sheenColorMap:Ee,sheenRoughnessMap:_e,specularMap:Ce,specularColorMap:ve,specularIntensityMap:ye,transmission:K,transmissionMap:G,thicknessMap:se,gradientMap:Q,opaque:f.transparent===!1&&f.blending===Fa&&f.alphaToCoverage===!1,alphaMap:ge,alphaTest:Se,alphaHash:Pe,combine:f.combine,mapUv:te&&y(f.map.channel),aoMapUv:ee&&y(f.aoMap.channel),lightMapUv:he&&y(f.lightMap.channel),bumpMapUv:J&&y(f.bumpMap.channel),normalMapUv:w&&y(f.normalMap.channel),displacementMapUv:T&&y(f.displacementMap.channel),emissiveMapUv:z&&y(f.emissiveMap.channel),metalnessMapUv:F&&y(f.metalnessMap.channel),roughnessMapUv:b&&y(f.roughnessMap.channel),anisotropyMapUv:D&&y(f.anisotropyMap.channel),clearcoatMapUv:X&&y(f.clearcoatMap.channel),clearcoatNormalMapUv:Z&&y(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&y(f.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&y(f.iridescenceMap.channel),iridescenceThicknessMapUv:be&&y(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&y(f.sheenColorMap.channel),sheenRoughnessMapUv:_e&&y(f.sheenRoughnessMap.channel),specularMapUv:Ce&&y(f.specularMap.channel),specularColorMapUv:ve&&y(f.specularColorMap.channel),specularIntensityMapUv:ye&&y(f.specularIntensityMap.channel),transmissionMapUv:G&&y(f.transmissionMap.channel),thicknessMapUv:se&&y(f.thicknessMap.channel),alphaMapUv:ge&&y(f.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(w||A),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!M.attributes.uv&&(te||ge),fog:!!S,useFog:f.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ce,skinning:_.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:de,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:t.shadowMap.enabled&&v.length>0,shadowMapType:t.shadowMap.type,toneMapping:Fe,decodeVideoTexture:te&&f.map.isVideoTexture===!0&&nt.getTransfer(f.map.colorSpace)===rt,decodeVideoTextureEmissive:z&&f.emissiveMap.isVideoTexture===!0&&nt.getTransfer(f.emissiveMap.colorSpace)===rt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===kn,flipSided:f.side===tn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Re&&f.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&f.extensions.multiDraw===!0||re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We},getProgramCacheKey:function(f){let m=[];if(f.shaderID?m.push(f.shaderID):(m.push(f.customVertexShaderID),m.push(f.customFragmentShaderID)),f.defines!==void 0)for(let v in f.defines)m.push(v),m.push(f.defines[v]);return f.isRawShaderMaterial===!1&&((function(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)})(m,f),(function(v,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),v.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),v.push(o.mask)})(m,f),m.push(t.outputColorSpace)),m.push(f.customProgramCacheKey),m.join()},getUniforms:function(f){let m=g[f.type],v;if(m){let x=On[m];v=Vx.clone(x.uniforms)}else v=f.uniforms;return v},acquireProgram:function(f,m){let v;for(let x=0,_=u.length;x<_;x++){let S=u[x];if(S.cacheKey===m){v=S,++v.usedTimes;break}}return v===void 0&&(v=new A4(t,m,f,s),u.push(v)),v},releaseProgram:function(f){if(--f.usedTimes===0){let m=u.indexOf(f);u[m]=u[u.length-1],u.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:u,dispose:function(){l.dispose()}}}function P4(){let t=new WeakMap;return{has:function(e){return t.has(e)},get:function(e){let n=t.get(e);return n===void 0&&(n={},t.set(e,n)),n},remove:function(e){t.delete(e)},update:function(e,n,i){t.get(e)[n]=i},dispose:function(){t=new WeakMap}}}function L4(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function hb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function db(){let t=[],e=0,n=[],i=[],r=[];function s(a,o,l,c,u,h){let d=t[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:u,group:h},t[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=u,d.group=h),e++,d}return{opaque:n,transmissive:i,transparent:r,init:function(){e=0,n.length=0,i.length=0,r.length=0},push:function(a,o,l,c,u,h){let d=s(a,o,l,c,u,h);l.transmission>0?i.push(d):l.transparent===!0?r.push(d):n.push(d)},unshift:function(a,o,l,c,u,h){let d=s(a,o,l,c,u,h);l.transmission>0?i.unshift(d):l.transparent===!0?r.unshift(d):n.unshift(d)},finish:function(){for(let a=e,o=t.length;a<o;a++){let l=t[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){n.length>1&&n.sort(a||L4),i.length>1&&i.sort(o||hb),r.length>1&&r.sort(o||hb)}}}function I4(){let t=new WeakMap;return{get:function(e,n){let i=t.get(e),r;return i===void 0?(r=new db,t.set(e,[r])):n>=i.length?(r=new db,i.push(r)):r=i[n],r},dispose:function(){t=new WeakMap}}}function D4(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new W,color:new tt};break;case"SpotLight":n={position:new W,direction:new W,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new W,color:new tt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new W,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":n={color:new tt,position:new W,halfWidth:new W,halfHeight:new W}}return t[e.id]=n,n}}}function U4(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function F4(t){let e=new D4,n=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new W);let r=new W,s=new Ue,a=new Ue;return{setup:function(o){let l=0,c=0,u=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let h=0,d=0,p=0,g=0,y=0,f=0,m=0,v=0,x=0,_=0,S=0;o.sort(U4);for(let C=0,P=o.length;C<P;C++){let R=o[C],L=R.color,q=R.intensity,V=R.distance,ie=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)l+=L.r*q,c+=L.g*q,u+=L.b*q;else if(R.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(R.sh.coefficients[B],q);S++}else if(R.isDirectionalLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,ne=n.get(R);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,i.directionalShadow[h]=ne,i.directionalShadowMap[h]=ie,i.directionalShadowMatrix[h]=R.shadow.matrix,f++}i.directional[h]=B,h++}else if(R.isSpotLight){let B=e.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(L).multiplyScalar(q),B.distance=V,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,i.spot[p]=B;let Y=R.shadow;if(R.map&&(i.spotLightMap[x]=R.map,x++,Y.updateMatrices(R),R.castShadow&&_++),i.spotLightMatrix[p]=Y.matrix,R.castShadow){let ne=n.get(R);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,i.spotShadow[p]=ne,i.spotShadowMap[p]=ie,v++}p++}else if(R.isRectAreaLight){let B=e.get(R);B.color.copy(L).multiplyScalar(q),B.halfWidth.set(.5*R.width,0,0),B.halfHeight.set(0,.5*R.height,0),i.rectArea[g]=B,g++}else if(R.isPointLight){let B=e.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){let Y=R.shadow,ne=n.get(R);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,ne.shadowCameraNear=Y.camera.near,ne.shadowCameraFar=Y.camera.far,i.pointShadow[d]=ne,i.pointShadowMap[d]=ie,i.pointShadowMatrix[d]=R.shadow.matrix,m++}i.point[d]=B,d++}else if(R.isHemisphereLight){let B=e.get(R);B.skyColor.copy(R.color).multiplyScalar(q),B.groundColor.copy(R.groundColor).multiplyScalar(q),i.hemi[y]=B,y++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=c,i.ambient[2]=u;let M=i.hash;M.directionalLength===h&&M.pointLength===d&&M.spotLength===p&&M.rectAreaLength===g&&M.hemiLength===y&&M.numDirectionalShadows===f&&M.numPointShadows===m&&M.numSpotShadows===v&&M.numSpotMaps===x&&M.numLightProbes===S||(i.directional.length=h,i.spot.length=p,i.rectArea.length=g,i.point.length=d,i.hemi.length=y,i.directionalShadow.length=f,i.directionalShadowMap.length=f,i.pointShadow.length=m,i.pointShadowMap.length=m,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=f,i.pointShadowMatrix.length=m,i.spotLightMatrix.length=v+x-_,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=S,M.directionalLength=h,M.pointLength=d,M.spotLength=p,M.rectAreaLength=g,M.hemiLength=y,M.numDirectionalShadows=f,M.numPointShadows=m,M.numSpotShadows=v,M.numSpotMaps=x,M.numLightProbes=S,i.version=N4++)},setupView:function(o,l){let c=0,u=0,h=0,d=0,p=0,g=l.matrixWorldInverse;for(let y=0,f=o.length;y<f;y++){let m=o[y];if(m.isDirectionalLight){let v=i.directional[c];v.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),c++}else if(m.isSpotLight){let v=i.spot[h];v.position.setFromMatrixPosition(m.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(m.matrixWorld),r.setFromMatrixPosition(m.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),h++}else if(m.isRectAreaLight){let v=i.rectArea[d];v.position.setFromMatrixPosition(m.matrixWorld),v.position.applyMatrix4(g),a.identity(),s.copy(m.matrixWorld),s.premultiply(g),a.extractRotation(s),v.halfWidth.set(.5*m.width,0,0),v.halfHeight.set(0,.5*m.height,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),d++}else if(m.isPointLight){let v=i.point[u];v.position.setFromMatrixPosition(m.matrixWorld),v.position.applyMatrix4(g),u++}else if(m.isHemisphereLight){let v=i.hemi[p];v.direction.setFromMatrixPosition(m.matrixWorld),v.direction.transformDirection(g),p++}}},state:i}}function pb(t){let e=new F4(t),n=[],i=[],r={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(s){r.camera=s,n.length=0,i.length=0},state:r,setupLights:function(){e.setup(n)},setupLightsView:function(s){e.setupView(n,s)},pushLight:function(s){n.push(s)},pushShadow:function(s){i.push(s)}}}function k4(t){let e=new WeakMap;return{get:function(n,i=0){let r=e.get(n),s;return r===void 0?(s=new pb(t),e.set(n,[s])):i>=r.length?(s=new pb(t),r.push(s)):s=r[i],s},dispose:function(){e=new WeakMap}}}function O4(t,e,n){let i=new or,r=new Me,s=new Me,a=new ot,o=new Rc({depthPacking:Cx}),l=new Pc,c={},u=n.maxTextureSize,h={[fs]:tn,[tn]:fs,[kn]:kn},d=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:`void main() {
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new gt(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yp;let m=this.type;function v(M,C){let P=e.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new on(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(C,null,P,d,y,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(C,null,P,p,y,null)}function x(M,C,P,R){let L=null,q=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(q!==void 0)L=q;else if(L=P.isPointLight===!0?l:o,t.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let V=L.uuid,ie=C.uuid,B=c[V];B===void 0&&(B={},c[V]=B);let Y=B[ie];Y===void 0&&(Y=L.clone(),B[ie]=Y,C.addEventListener("dispose",S)),L=Y}return L.visible=C.visible,L.wireframe=C.wireframe,L.side=R===Fn?C.shadowSide!==null?C.shadowSide:C.side:C.shadowSide!==null?C.shadowSide:h[C.side],L.alphaMap=C.alphaMap,L.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,L.map=C.map,L.clipShadows=C.clipShadows,L.clippingPlanes=C.clippingPlanes,L.clipIntersection=C.clipIntersection,L.displacementMap=C.displacementMap,L.displacementScale=C.displacementScale,L.displacementBias=C.displacementBias,L.wireframeLinewidth=C.wireframeLinewidth,L.linewidth=C.linewidth,P.isPointLight===!0&&L.isMeshDistanceMaterial===!0&&(t.properties.get(L).light=P),L}function _(M,C,P,R,L){if(M.visible===!1)return;if(M.layers.test(C.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Fn)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);let V=e.update(M),ie=M.material;if(Array.isArray(ie)){let B=V.groups;for(let Y=0,ne=B.length;Y<ne;Y++){let de=B[Y],$=ie[de.materialIndex];if($&&$.visible){let ce=x(M,$,R,L);M.onBeforeShadow(t,M,C,P,V,ce,de),t.renderBufferDirect(P,null,V,ce,M,de),M.onAfterShadow(t,M,C,P,V,ce,de)}}}else if(ie.visible){let B=x(M,ie,R,L);M.onBeforeShadow(t,M,C,P,V,B,null),t.renderBufferDirect(P,null,V,B,M,null),M.onAfterShadow(t,M,C,P,V,B,null)}}let q=M.children;for(let V=0,ie=q.length;V<ie;V++)_(q[V],C,P,R,L)}function S(M){M.target.removeEventListener("dispose",S);for(let C in c){let P=c[C],R=M.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}this.render=function(M,C,P){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||M.length===0)return;let R=t.getRenderTarget(),L=t.getActiveCubeFace(),q=t.getActiveMipmapLevel(),V=t.state;V.setBlending(ti),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let ie=m!==Fn&&this.type===Fn,B=m===Fn&&this.type!==Fn;for(let Y=0,ne=M.length;Y<ne;Y++){let de=M[Y],$=de.shadow;if($===void 0){ke("WebGLShadowMap:",de,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let ce=$.getFrameExtents();if(r.multiply(ce),s.copy($.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ce.x),r.x=s.x*ce.x,$.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ce.y),r.y=s.y*ce.y,$.mapSize.y=s.y)),$.map===null||ie===!0||B===!0){let re=this.type!==Fn?{minFilter:Un,magFilter:Un}:{};$.map!==null&&$.map.dispose(),$.map=new on(r.x,r.y,re),$.map.texture.name=de.name+".shadowMap",$.camera.updateProjectionMatrix()}t.setRenderTarget($.map),t.clear();let ae=$.getViewportCount();for(let re=0;re<ae;re++){let te=$.getViewport(re);a.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),V.viewport(a),$.updateMatrices(de,re),i=$.getFrustum(),_(C,P,$.camera,de,this.type)}$.isPointLightShadow!==!0&&this.type===Fn&&v($,P),$.needsUpdate=!1}m=this.type,f.needsUpdate=!1,t.setRenderTarget(R,L,q)}}function z4(t,e){let n=new function(){let b=!1,A=new ot,k=null,I=new ot(0,0,0,0);return{setMask:function(E){k===E||b||(t.colorMask(E,E,E,E),k=E)},setLocked:function(E){b=E},setClear:function(E,N,K,D,X){X===!0&&(E*=D,N*=D,K*=D),A.set(E,N,K,D),I.equals(A)===!1&&(t.clearColor(E,N,K,D),I.copy(A))},reset:function(){b=!1,k=null,I.set(-1,0,0,0)}}},i=new function(){let b=!1,A=!1,k=null,I=null,E=null;return{setReversed:function(N){if(A!==N){let K=e.get("EXT_clip_control");N?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT),A=N;let D=E;E=null,this.setClear(D)}},getReversed:function(){return A},setTest:function(N){N?H(t.DEPTH_TEST):ee(t.DEPTH_TEST)},setMask:function(N){k===N||b||(t.depthMask(N),k=N)},setFunc:function(N){if(A&&(N=B4[N]),I!==N){switch(N){case Gc:t.depthFunc(t.NEVER);break;case Hc:t.depthFunc(t.ALWAYS);break;case Wc:t.depthFunc(t.LESS);break;case ka:t.depthFunc(t.LEQUAL);break;case jc:t.depthFunc(t.EQUAL);break;case Xc:t.depthFunc(t.GEQUAL);break;case qc:t.depthFunc(t.GREATER);break;case Yc:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}I=N}},setLocked:function(N){b=N},setClear:function(N){E!==N&&(A&&(N=1-N),t.clearDepth(N),E=N)},reset:function(){b=!1,k=null,I=null,E=null,A=!1}}},r=new function(){let b=!1,A=null,k=null,I=null,E=null,N=null,K=null,D=null,X=null;return{setTest:function(Z){b||(Z?H(t.STENCIL_TEST):ee(t.STENCIL_TEST))},setMask:function(Z){A===Z||b||(t.stencilMask(Z),A=Z)},setFunc:function(Z,oe,fe){k===Z&&I===oe&&E===fe||(t.stencilFunc(Z,oe,fe),k=Z,I=oe,E=fe)},setOp:function(Z,oe,fe){N===Z&&K===oe&&D===fe||(t.stencilOp(Z,oe,fe),N=Z,K=oe,D=fe)},setLocked:function(Z){b=Z},setClear:function(Z){X!==Z&&(t.clearStencil(Z),X=Z)},reset:function(){b=!1,A=null,k=null,I=null,E=null,N=null,K=null,D=null,X=null}}},s=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,u=[],h=null,d=!1,p=null,g=null,y=null,f=null,m=null,v=null,x=null,_=new tt(0,0,0),S=0,M=!1,C=null,P=null,R=null,L=null,q=null,V=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,B=0,Y=t.getParameter(t.VERSION);Y.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(Y)[1]),ie=B>=1):Y.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),ie=B>=2);let ne=null,de={},$=t.getParameter(t.SCISSOR_BOX),ce=t.getParameter(t.VIEWPORT),ae=new ot().fromArray($),re=new ot().fromArray(ce);function te(b,A,k,I){let E=new Uint8Array(4),N=t.createTexture();t.bindTexture(b,N),t.texParameteri(b,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(b,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let K=0;K<k;K++)b===t.TEXTURE_3D||b===t.TEXTURE_2D_ARRAY?t.texImage3D(A,0,t.RGBA,1,1,I,0,t.RGBA,t.UNSIGNED_BYTE,E):t.texImage2D(A+K,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,E);return N}let j={};function H(b){o[b]!==!0&&(t.enable(b),o[b]=!0)}function ee(b){o[b]!==!1&&(t.disable(b),o[b]=!1)}j[t.TEXTURE_2D]=te(t.TEXTURE_2D,t.TEXTURE_2D,1),j[t.TEXTURE_CUBE_MAP]=te(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[t.TEXTURE_2D_ARRAY]=te(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),j[t.TEXTURE_3D]=te(t.TEXTURE_3D,t.TEXTURE_3D,1,1),n.setClear(0,0,0,1),i.setClear(1),r.setClear(0),H(t.DEPTH_TEST),i.setFunc(ka),T(!1),z(vp),H(t.CULL_FACE),w(ti);let he={[ms]:t.FUNC_ADD,[Ky]:t.FUNC_SUBTRACT,[Zy]:t.FUNC_REVERSE_SUBTRACT};he[Jy]=t.MIN,he[Qy]=t.MAX;let J={[ex]:t.ZERO,[tx]:t.ONE,[nx]:t.SRC_COLOR,[rx]:t.SRC_ALPHA,[ux]:t.SRC_ALPHA_SATURATE,[lx]:t.DST_COLOR,[ax]:t.DST_ALPHA,[ix]:t.ONE_MINUS_SRC_COLOR,[sx]:t.ONE_MINUS_SRC_ALPHA,[cx]:t.ONE_MINUS_DST_COLOR,[ox]:t.ONE_MINUS_DST_ALPHA,[hx]:t.CONSTANT_COLOR,[dx]:t.ONE_MINUS_CONSTANT_COLOR,[px]:t.CONSTANT_ALPHA,[fx]:t.ONE_MINUS_CONSTANT_ALPHA};function w(b,A,k,I,E,N,K,D,X,Z){if(b!==ti){if(d===!1&&(H(t.BLEND),d=!0),b===$y)E=E||A,N=N||k,K=K||I,A===g&&E===m||(t.blendEquationSeparate(he[A],he[E]),g=A,m=E),k===y&&I===f&&N===v&&K===x||(t.blendFuncSeparate(J[k],J[I],J[N],J[K]),y=k,f=I,v=N,x=K),D.equals(_)!==!1&&X===S||(t.blendColor(D.r,D.g,D.b,X),_.copy(D),S=X),p=b,M=!1;else if(b!==p||Z!==M){if(g===ms&&m===ms||(t.blendEquation(t.FUNC_ADD),g=ms,m=ms),Z)switch(b){case Fa:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case pr:t.blendFunc(t.ONE,t.ONE);break;case xp:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case bp:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Ke("WebGLState: Invalid blending: ",b)}else switch(b){case Fa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case pr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case xp:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bp:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",b)}y=null,f=null,v=null,x=null,_.set(0,0,0),S=0,p=b,M=Z}}else d===!0&&(ee(t.BLEND),d=!1)}function T(b){C!==b&&(b?t.frontFace(t.CW):t.frontFace(t.CCW),C=b)}function z(b){b!==Xy?(H(t.CULL_FACE),b!==P&&(b===vp?t.cullFace(t.BACK):b===qy?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ee(t.CULL_FACE),P=b}function F(b,A,k){b?(H(t.POLYGON_OFFSET_FILL),L===A&&q===k||(t.polygonOffset(A,k),L=A,q=k)):ee(t.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:i,stencil:r},enable:H,disable:ee,bindFramebuffer:function(b,A){return l[b]!==A&&(t.bindFramebuffer(b,A),l[b]=A,b===t.DRAW_FRAMEBUFFER&&(l[t.FRAMEBUFFER]=A),b===t.FRAMEBUFFER&&(l[t.DRAW_FRAMEBUFFER]=A),!0)},drawBuffers:function(b,A){let k=u,I=!1;if(b){k=c.get(A),k===void 0&&(k=[],c.set(A,k));let E=b.textures;if(k.length!==E.length||k[0]!==t.COLOR_ATTACHMENT0){for(let N=0,K=E.length;N<K;N++)k[N]=t.COLOR_ATTACHMENT0+N;k.length=E.length,I=!0}}else k[0]!==t.BACK&&(k[0]=t.BACK,I=!0);I&&t.drawBuffers(k)},useProgram:function(b){return h!==b&&(t.useProgram(b),h=b,!0)},setBlending:w,setMaterial:function(b,A){b.side===kn?ee(t.CULL_FACE):H(t.CULL_FACE);let k=b.side===tn;A&&(k=!k),T(k),b.blending===Fa&&b.transparent===!1?w(ti):w(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),i.setFunc(b.depthFunc),i.setTest(b.depthTest),i.setMask(b.depthWrite),n.setMask(b.colorWrite);let I=b.stencilWrite;r.setTest(I),I&&(r.setMask(b.stencilWriteMask),r.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),r.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),F(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?H(t.SAMPLE_ALPHA_TO_COVERAGE):ee(t.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:T,setCullFace:z,setLineWidth:function(b){b!==R&&(ie&&t.lineWidth(b),R=b)},setPolygonOffset:F,setScissorTest:function(b){b?H(t.SCISSOR_TEST):ee(t.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=t.TEXTURE0+V-1),ne!==b&&(t.activeTexture(b),ne=b)},bindTexture:function(b,A,k){k===void 0&&(k=ne===null?t.TEXTURE0+V-1:ne);let I=de[k];I===void 0&&(I={type:void 0,texture:void 0},de[k]=I),I.type===b&&I.texture===A||(ne!==k&&(t.activeTexture(k),ne=k),t.bindTexture(b,A||j[b]),I.type=b,I.texture=A)},unbindTexture:function(){let b=de[ne];b!==void 0&&b.type!==void 0&&(t.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{t.compressedTexImage2D(...arguments)}catch(b){b("WebGLState:",b)}},compressedTexImage3D:function(){try{t.compressedTexImage3D(...arguments)}catch(b){b("WebGLState:",b)}},texImage2D:function(){try{t.texImage2D(...arguments)}catch(b){b("WebGLState:",b)}},texImage3D:function(){try{t.texImage3D(...arguments)}catch(b){b("WebGLState:",b)}},updateUBOMapping:function(b,A){let k=a.get(A);k===void 0&&(k=new WeakMap,a.set(A,k));let I=k.get(b);I===void 0&&(I=t.getUniformBlockIndex(A,b.name),k.set(b,I))},uniformBlockBinding:function(b,A){let k=a.get(A).get(b);s.get(A)!==k&&(t.uniformBlockBinding(A,k,b.__bindingPointIndex),s.set(A,k))},texStorage2D:function(){try{t.texStorage2D(...arguments)}catch(b){b("WebGLState:",b)}},texStorage3D:function(){try{t.texStorage3D(...arguments)}catch(b){b("WebGLState:",b)}},texSubImage2D:function(){try{t.texSubImage2D(...arguments)}catch(b){b("WebGLState:",b)}},texSubImage3D:function(){try{t.texSubImage3D(...arguments)}catch(b){b("WebGLState:",b)}},compressedTexSubImage2D:function(){try{t.compressedTexSubImage2D(...arguments)}catch(b){b("WebGLState:",b)}},compressedTexSubImage3D:function(){try{t.compressedTexSubImage3D(...arguments)}catch(b){b("WebGLState:",b)}},scissor:function(b){ae.equals(b)===!1&&(t.scissor(b.x,b.y,b.z,b.w),ae.copy(b))},viewport:function(b){re.equals(b)===!1&&(t.viewport(b.x,b.y,b.z,b.w),re.copy(b))},reset:function(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),i.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),o={},ne=null,de={},l={},c=new WeakMap,u=[],h=null,d=!1,p=null,g=null,y=null,f=null,m=null,v=null,x=null,_=new tt(0,0,0),S=0,M=!1,C=null,P=null,R=null,L=null,q=null,ae.set(0,0,t.canvas.width,t.canvas.height),re.set(0,0,t.canvas.width,t.canvas.height),n.reset(),i.reset(),r.reset()}}}function V4(t,e,n,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new Me,u=new WeakMap,h,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,T){return p?new OffscreenCanvas(w,T):ya("canvas")}function y(w,T,z){let F=1,b=J(w);if((b.width>z||b.height>z)&&(F=z/Math.max(b.width,b.height)),F<1){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let A=Math.floor(F*b.width),k=Math.floor(F*b.height);h===void 0&&(h=g(A,k));let I=T?g(A,k):h;return I.width=A,I.height=k,I.getContext("2d").drawImage(w,0,0,A,k),ke("WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+A+"x"+k+")."),I}return"data"in w&&ke("WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),w}return w}function f(w){return w.generateMipmaps}function m(w){t.generateMipmap(w)}function v(w){return w.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?t.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function x(w,T,z,F,b=!1){if(w!==null){if(t[w]!==void 0)return t[w];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let A=T;if(T===t.RED&&(z===t.FLOAT&&(A=t.R32F),z===t.HALF_FLOAT&&(A=t.R16F),z===t.UNSIGNED_BYTE&&(A=t.R8)),T===t.RED_INTEGER&&(z===t.UNSIGNED_BYTE&&(A=t.R8UI),z===t.UNSIGNED_SHORT&&(A=t.R16UI),z===t.UNSIGNED_INT&&(A=t.R32UI),z===t.BYTE&&(A=t.R8I),z===t.SHORT&&(A=t.R16I),z===t.INT&&(A=t.R32I)),T===t.RG&&(z===t.FLOAT&&(A=t.RG32F),z===t.HALF_FLOAT&&(A=t.RG16F),z===t.UNSIGNED_BYTE&&(A=t.RG8)),T===t.RG_INTEGER&&(z===t.UNSIGNED_BYTE&&(A=t.RG8UI),z===t.UNSIGNED_SHORT&&(A=t.RG16UI),z===t.UNSIGNED_INT&&(A=t.RG32UI),z===t.BYTE&&(A=t.RG8I),z===t.SHORT&&(A=t.RG16I),z===t.INT&&(A=t.RG32I)),T===t.RGB_INTEGER&&(z===t.UNSIGNED_BYTE&&(A=t.RGB8UI),z===t.UNSIGNED_SHORT&&(A=t.RGB16UI),z===t.UNSIGNED_INT&&(A=t.RGB32UI),z===t.BYTE&&(A=t.RGB8I),z===t.SHORT&&(A=t.RGB16I),z===t.INT&&(A=t.RGB32I)),T===t.RGBA_INTEGER&&(z===t.UNSIGNED_BYTE&&(A=t.RGBA8UI),z===t.UNSIGNED_SHORT&&(A=t.RGBA16UI),z===t.UNSIGNED_INT&&(A=t.RGBA32UI),z===t.BYTE&&(A=t.RGBA8I),z===t.SHORT&&(A=t.RGBA16I),z===t.INT&&(A=t.RGBA32I)),T===t.RGB&&(z===t.UNSIGNED_INT_5_9_9_9_REV&&(A=t.RGB9_E5),z===t.UNSIGNED_INT_10F_11F_11F_REV&&(A=t.R11F_G11F_B10F)),T===t.RGBA){let k=b?ga:nt.getTransfer(F);z===t.FLOAT&&(A=t.RGBA32F),z===t.HALF_FLOAT&&(A=t.RGBA16F),z===t.UNSIGNED_BYTE&&(A=k===rt?t.SRGB8_ALPHA8:t.RGBA8),z===t.UNSIGNED_SHORT_4_4_4_4&&(A=t.RGBA4),z===t.UNSIGNED_SHORT_5_5_5_1&&(A=t.RGB5_A1)}return A!==t.R16F&&A!==t.R32F&&A!==t.RG16F&&A!==t.RG32F&&A!==t.RGBA16F&&A!==t.RGBA32F||e.get("EXT_color_buffer_float"),A}function _(w,T){let z;return w?T===null||T===mr||T===ys?z=t.DEPTH24_STENCIL8:T===Sn?z=t.DEPTH32F_STENCIL8:T===vs&&(z=t.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===mr||T===ys?z=t.DEPTH_COMPONENT24:T===Sn?z=t.DEPTH_COMPONENT32F:T===vs&&(z=t.DEPTH_COMPONENT16),z}function S(w,T){return f(w)===!0||w.isFramebufferTexture&&w.minFilter!==Un&&w.minFilter!==jt?Math.log2(Math.max(T.width,T.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?T.mipmaps.length:1}function M(w){let T=w.target;T.removeEventListener("dispose",M),(function(z){let F=i.get(z);if(F.__webglInit===void 0)return;let b=z.source,A=d.get(b);if(A){let k=A[F.__cacheKey];k.usedTimes--,k.usedTimes===0&&P(z),Object.keys(A).length===0&&d.delete(b)}i.remove(z)})(T),T.isVideoTexture&&u.delete(T)}function C(w){let T=w.target;T.removeEventListener("dispose",C),(function(z){let F=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let A=0;A<6;A++){if(Array.isArray(F.__webglFramebuffer[A]))for(let k=0;k<F.__webglFramebuffer[A].length;k++)t.deleteFramebuffer(F.__webglFramebuffer[A][k]);else t.deleteFramebuffer(F.__webglFramebuffer[A]);F.__webglDepthbuffer&&t.deleteRenderbuffer(F.__webglDepthbuffer[A])}else{if(Array.isArray(F.__webglFramebuffer))for(let A=0;A<F.__webglFramebuffer.length;A++)t.deleteFramebuffer(F.__webglFramebuffer[A]);else t.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&t.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&t.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let A=0;A<F.__webglColorRenderbuffer.length;A++)F.__webglColorRenderbuffer[A]&&t.deleteRenderbuffer(F.__webglColorRenderbuffer[A]);F.__webglDepthRenderbuffer&&t.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let b=z.textures;for(let A=0,k=b.length;A<k;A++){let I=i.get(b[A]);I.__webglTexture&&(t.deleteTexture(I.__webglTexture),a.memory.textures--),i.remove(b[A])}i.remove(z)})(T)}function P(w){let T=i.get(w);t.deleteTexture(T.__webglTexture);let z=w.source;delete d.get(z)[T.__cacheKey],a.memory.textures--}let R=0;function L(w,T){let z=i.get(w);if(w.isVideoTexture&&(function(F){let b=a.render.frame;u.get(F)!==b&&(u.set(F,b),F.update())})(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){let F=w.image;if(F===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else{if(F.complete!==!1)return void de(z,w,T);ke("WebGLRenderer: Texture marked for update but image is incomplete")}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,z.__webglTexture,t.TEXTURE0+T)}let q={[ss]:t.REPEAT,[Ei]:t.CLAMP_TO_EDGE,[Ql]:t.MIRRORED_REPEAT},V={[Un]:t.NEAREST,[Tx]:t.NEAREST_MIPMAP_NEAREST,[Ba]:t.NEAREST_MIPMAP_LINEAR,[jt]:t.LINEAR,[Zc]:t.LINEAR_MIPMAP_NEAREST,[Mn]:t.LINEAR_MIPMAP_LINEAR},ie={[Lx]:t.NEVER,[kx]:t.ALWAYS,[Ix]:t.LESS,[rf]:t.LEQUAL,[Dx]:t.EQUAL,[Fx]:t.GEQUAL,[Nx]:t.GREATER,[Ux]:t.NOTEQUAL};function B(w,T){if(T.type!==Sn||e.has("OES_texture_float_linear")!==!1||T.magFilter!==jt&&T.magFilter!==Zc&&T.magFilter!==Ba&&T.magFilter!==Mn&&T.minFilter!==jt&&T.minFilter!==Zc&&T.minFilter!==Ba&&T.minFilter!==Mn||ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(w,t.TEXTURE_WRAP_S,q[T.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,q[T.wrapT]),w!==t.TEXTURE_3D&&w!==t.TEXTURE_2D_ARRAY||t.texParameteri(w,t.TEXTURE_WRAP_R,q[T.wrapR]),t.texParameteri(w,t.TEXTURE_MAG_FILTER,V[T.magFilter]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,V[T.minFilter]),T.compareFunction&&(t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,ie[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Un||T.minFilter!==Ba&&T.minFilter!==Mn||T.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Y(w,T){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,T.addEventListener("dispose",M));let F=T.source,b=d.get(F);b===void 0&&(b={},d.set(F,b));let A=(function(k){let I=[];return I.push(k.wrapS),I.push(k.wrapT),I.push(k.wrapR||0),I.push(k.magFilter),I.push(k.minFilter),I.push(k.anisotropy),I.push(k.internalFormat),I.push(k.format),I.push(k.type),I.push(k.generateMipmaps),I.push(k.premultiplyAlpha),I.push(k.flipY),I.push(k.unpackAlignment),I.push(k.colorSpace),I.join()})(T);if(A!==w.__cacheKey){b[A]===void 0&&(b[A]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,z=!0),b[A].usedTimes++;let k=b[w.__cacheKey];k!==void 0&&(b[w.__cacheKey].usedTimes--,k.usedTimes===0&&P(T)),w.__cacheKey=A,w.__webglTexture=b[A].texture}return z}function ne(w,T,z){return Math.floor(Math.floor(w/z)/T)}function de(w,T,z){let F=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(F=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(F=t.TEXTURE_3D);let b=Y(w,T),A=T.source;n.bindTexture(F,w.__webglTexture,t.TEXTURE0+z);let k=i.get(A);if(A.version!==k.__version||b===!0){n.activeTexture(t.TEXTURE0+z);let I=nt.getPrimaries(nt.workingColorSpace),E=T.colorSpace===vr?null:nt.getPrimaries(T.colorSpace),N=T.colorSpace===vr||I===E?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let K=y(T.image,!1,r.maxTextureSize);K=he(T,K);let D=s.convert(T.format,T.colorSpace),X=s.convert(T.type),Z,oe=x(T.internalFormat,D,X,T.colorSpace,T.isVideoTexture);B(F,T);let fe=T.mipmaps,be=T.isVideoTexture!==!0,Ee=k.__version===void 0||b===!0,_e=A.dataReady,Ce=S(T,K);if(T.isDepthTexture)oe=_(T.format===Va,T.type),Ee&&(be?n.texStorage2D(t.TEXTURE_2D,1,oe,K.width,K.height):n.texImage2D(t.TEXTURE_2D,0,oe,K.width,K.height,0,D,X,null));else if(T.isDataTexture)if(fe.length>0){be&&Ee&&n.texStorage2D(t.TEXTURE_2D,Ce,oe,fe[0].width,fe[0].height);for(let ve=0,ye=fe.length;ve<ye;ve++)Z=fe[ve],be?_e&&n.texSubImage2D(t.TEXTURE_2D,ve,0,0,Z.width,Z.height,D,X,Z.data):n.texImage2D(t.TEXTURE_2D,ve,oe,Z.width,Z.height,0,D,X,Z.data);T.generateMipmaps=!1}else be?(Ee&&n.texStorage2D(t.TEXTURE_2D,Ce,oe,K.width,K.height),_e&&(function(ve,ye,G,se){let Q=ve.updateRanges;if(Q.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,ye.width,ye.height,G,se,ye.data);else{Q.sort((Fe,We)=>Fe.start-We.start);let ge=0;for(let Fe=1;Fe<Q.length;Fe++){let We=Q[ge],U=Q[Fe],it=We.start+We.count,lt=ne(U.start,ye.width,4),le=ne(We.start,ye.width,4);U.start<=it+1&&lt===le&&ne(U.start+U.count-1,ye.width,4)===lt?We.count=Math.max(We.count,U.start+U.count-We.start):(++ge,Q[ge]=U)}Q.length=ge+1;let Se=t.getParameter(t.UNPACK_ROW_LENGTH),Pe=t.getParameter(t.UNPACK_SKIP_PIXELS),Re=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,ye.width);for(let Fe=0,We=Q.length;Fe<We;Fe++){let U=Q[Fe],it=Math.floor(U.start/4),lt=Math.ceil(U.count/4),le=it%ye.width,we=Math.floor(it/ye.width),Ze=lt;t.pixelStorei(t.UNPACK_SKIP_PIXELS,le),t.pixelStorei(t.UNPACK_SKIP_ROWS,we),n.texSubImage2D(t.TEXTURE_2D,0,le,we,Ze,1,G,se,ye.data)}ve.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,Se),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(t.UNPACK_SKIP_ROWS,Re)}})(T,K,D,X)):n.texImage2D(t.TEXTURE_2D,0,oe,K.width,K.height,0,D,X,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){be&&Ee&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ce,oe,fe[0].width,fe[0].height,K.depth);for(let ve=0,ye=fe.length;ve<ye;ve++)if(Z=fe[ve],T.format!==wn)if(D!==null)if(be){if(_e)if(T.layerUpdates.size>0){let G=hf(Z.width,Z.height,T.format,T.type);for(let se of T.layerUpdates){let Q=Z.data.subarray(se*G/Z.data.BYTES_PER_ELEMENT,(se+1)*G/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,se,Z.width,Z.height,1,D,Q)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,0,Z.width,Z.height,K.depth,D,Z.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ve,oe,Z.width,Z.height,K.depth,0,Z.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?_e&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ve,0,0,0,Z.width,Z.height,K.depth,D,X,Z.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ve,oe,Z.width,Z.height,K.depth,0,D,X,Z.data)}else{be&&Ee&&n.texStorage2D(t.TEXTURE_2D,Ce,oe,fe[0].width,fe[0].height);for(let ve=0,ye=fe.length;ve<ye;ve++)Z=fe[ve],T.format!==wn?D!==null?be?_e&&n.compressedTexSubImage2D(t.TEXTURE_2D,ve,0,0,Z.width,Z.height,D,Z.data):n.compressedTexImage2D(t.TEXTURE_2D,ve,oe,Z.width,Z.height,0,Z.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?_e&&n.texSubImage2D(t.TEXTURE_2D,ve,0,0,Z.width,Z.height,D,X,Z.data):n.texImage2D(t.TEXTURE_2D,ve,oe,Z.width,Z.height,0,D,X,Z.data)}else if(T.isDataArrayTexture)if(be){if(Ee&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ce,oe,K.width,K.height,K.depth),_e)if(T.layerUpdates.size>0){let ve=hf(K.width,K.height,T.format,T.type);for(let ye of T.layerUpdates){let G=K.data.subarray(ye*ve/K.data.BYTES_PER_ELEMENT,(ye+1)*ve/K.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ye,K.width,K.height,1,D,X,G)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,D,X,K.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,oe,K.width,K.height,K.depth,0,D,X,K.data);else if(T.isData3DTexture)be?(Ee&&n.texStorage3D(t.TEXTURE_3D,Ce,oe,K.width,K.height,K.depth),_e&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,D,X,K.data)):n.texImage3D(t.TEXTURE_3D,0,oe,K.width,K.height,K.depth,0,D,X,K.data);else if(T.isFramebufferTexture){if(Ee)if(be)n.texStorage2D(t.TEXTURE_2D,Ce,oe,K.width,K.height);else{let ve=K.width,ye=K.height;for(let G=0;G<Ce;G++)n.texImage2D(t.TEXTURE_2D,G,oe,ve,ye,0,D,X,null),ve>>=1,ye>>=1}}else if(fe.length>0){if(be&&Ee){let ve=J(fe[0]);n.texStorage2D(t.TEXTURE_2D,Ce,oe,ve.width,ve.height)}for(let ve=0,ye=fe.length;ve<ye;ve++)Z=fe[ve],be?_e&&n.texSubImage2D(t.TEXTURE_2D,ve,0,0,D,X,Z):n.texImage2D(t.TEXTURE_2D,ve,oe,D,X,Z);T.generateMipmaps=!1}else if(be){if(Ee){let ve=J(K);n.texStorage2D(t.TEXTURE_2D,Ce,oe,ve.width,ve.height)}_e&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,D,X,K)}else n.texImage2D(t.TEXTURE_2D,0,oe,D,X,K);f(T)&&m(F),k.__version=A.version,T.onUpdate&&T.onUpdate(T)}w.__version=T.version}function $(w,T,z,F,b,A){let k=s.convert(z.format,z.colorSpace),I=s.convert(z.type),E=x(z.internalFormat,k,I,z.colorSpace),N=i.get(T),K=i.get(z);if(K.__renderTarget=T,!N.__hasExternalTextures){let D=Math.max(1,T.width>>A),X=Math.max(1,T.height>>A);b===t.TEXTURE_3D||b===t.TEXTURE_2D_ARRAY?n.texImage3D(b,A,E,D,X,T.depth,0,k,I,null):n.texImage2D(b,A,E,D,X,0,k,I,null)}n.bindFramebuffer(t.FRAMEBUFFER,w),ee(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,F,b,K.__webglTexture,0,H(T)):(b===t.TEXTURE_2D||b>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,F,b,K.__webglTexture,A),n.bindFramebuffer(t.FRAMEBUFFER,null)}function ce(w,T,z){if(t.bindRenderbuffer(t.RENDERBUFFER,w),T.depthBuffer){let F=T.depthTexture,b=F&&F.isDepthTexture?F.type:null,A=_(T.stencilBuffer,b),k=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,I=H(T);ee(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,I,A,T.width,T.height):z?t.renderbufferStorageMultisample(t.RENDERBUFFER,I,A,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,A,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,k,t.RENDERBUFFER,w)}else{let F=T.textures;for(let b=0;b<F.length;b++){let A=F[b],k=s.convert(A.format,A.colorSpace),I=s.convert(A.type),E=x(A.internalFormat,k,I,A.colorSpace),N=H(T);z&&ee(T)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,N,E,T.width,T.height):ee(T)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,N,E,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,E,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ae(w,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,w),!T.depthTexture||!T.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=i.get(T.depthTexture);z.__renderTarget=T,z.__webglTexture&&T.depthTexture.image.width===T.width&&T.depthTexture.image.height===T.height||(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),L(T.depthTexture,0);let F=z.__webglTexture,b=H(T);if(T.depthTexture.format===za)ee(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,F,0,b):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,F,0);else{if(T.depthTexture.format!==Va)throw new Error("Unknown depthTexture format");ee(T)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,F,0,b):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,F,0)}}function re(w){let T=i.get(w),z=w.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==w.depthTexture){let F=w.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),F){let b=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,F.removeEventListener("dispose",b)};F.addEventListener("dispose",b),T.__depthDisposeCallback=b}T.__boundDepthTexture=F}if(w.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let F=w.texture.mipmaps;F&&F.length>0?ae(T.__webglFramebuffer[0],w):ae(T.__webglFramebuffer,w)}else if(z){T.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[F]),T.__webglDepthbuffer[F]===void 0)T.__webglDepthbuffer[F]=t.createRenderbuffer(),ce(T.__webglDepthbuffer[F],w,!1);else{let b=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,A=T.__webglDepthbuffer[F];t.bindRenderbuffer(t.RENDERBUFFER,A),t.framebufferRenderbuffer(t.FRAMEBUFFER,b,t.RENDERBUFFER,A)}}else{let F=w.texture.mipmaps;if(F&&F.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),ce(T.__webglDepthbuffer,w,!1);else{let b=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,A=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,A),t.framebufferRenderbuffer(t.FRAMEBUFFER,b,t.RENDERBUFFER,A)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}let te=[],j=[];function H(w){return Math.min(r.maxSamples,w.samples)}function ee(w){let T=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function he(w,T){let z=w.colorSpace,F=w.format,b=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==ir&&z!==vr&&(nt.getTransfer(z)===rt?F===wn&&b===ii||ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",z)),T}function J(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=function(){let w=R;return w>=r.maxTextures&&ke("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),R+=1,w},this.resetTextureUnits=function(){R=0},this.setTexture2D=L,this.setTexture2DArray=function(w,T){let z=i.get(w);w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version?de(z,w,T):(w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null),n.bindTexture(t.TEXTURE_2D_ARRAY,z.__webglTexture,t.TEXTURE0+T))},this.setTexture3D=function(w,T){let z=i.get(w);w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version?de(z,w,T):n.bindTexture(t.TEXTURE_3D,z.__webglTexture,t.TEXTURE0+T)},this.setTextureCube=function(w,T){let z=i.get(w);w.version>0&&z.__version!==w.version?(function(F,b,A){if(b.image.length!==6)return;let k=Y(F,b),I=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture,t.TEXTURE0+A);let E=i.get(I);if(I.version!==E.__version||k===!0){n.activeTexture(t.TEXTURE0+A);let N=nt.getPrimaries(nt.workingColorSpace),K=b.colorSpace===vr?null:nt.getPrimaries(b.colorSpace),D=b.colorSpace===vr||N===K?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,D);let X=b.isCompressedTexture||b.image[0].isCompressedTexture,Z=b.image[0]&&b.image[0].isDataTexture,oe=[];for(let Q=0;Q<6;Q++)oe[Q]=X||Z?Z?b.image[Q].image:b.image[Q]:y(b.image[Q],!0,r.maxCubemapSize),oe[Q]=he(b,oe[Q]);let fe=oe[0],be=s.convert(b.format,b.colorSpace),Ee=s.convert(b.type),_e=x(b.internalFormat,be,Ee,b.colorSpace),Ce=b.isVideoTexture!==!0,ve=E.__version===void 0||k===!0,ye=I.dataReady,G,se=S(b,fe);if(B(t.TEXTURE_CUBE_MAP,b),X){Ce&&ve&&n.texStorage2D(t.TEXTURE_CUBE_MAP,se,_e,fe.width,fe.height);for(let Q=0;Q<6;Q++){G=oe[Q].mipmaps;for(let ge=0;ge<G.length;ge++){let Se=G[ge];b.format!==wn?be!==null?Ce?ye&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,0,0,Se.width,Se.height,be,Se.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,_e,Se.width,Se.height,0,Se.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,0,0,Se.width,Se.height,be,Ee,Se.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge,_e,Se.width,Se.height,0,be,Ee,Se.data)}}}else{if(G=b.mipmaps,Ce&&ve){G.length>0&&se++;let Q=J(oe[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,se,_e,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(Z){Ce?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,oe[Q].width,oe[Q].height,be,Ee,oe[Q].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,_e,oe[Q].width,oe[Q].height,0,be,Ee,oe[Q].data);for(let ge=0;ge<G.length;ge++){let Se=G[ge].image[Q].image;Ce?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,0,0,Se.width,Se.height,be,Ee,Se.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,_e,Se.width,Se.height,0,be,Ee,Se.data)}}else{Ce?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,be,Ee,oe[Q]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,_e,be,Ee,oe[Q]);for(let ge=0;ge<G.length;ge++){let Se=G[ge];Ce?ye&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,0,0,be,Ee,Se.image[Q]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ge+1,_e,be,Ee,Se.image[Q])}}}f(b)&&m(t.TEXTURE_CUBE_MAP),E.__version=I.version,b.onUpdate&&b.onUpdate(b)}F.__version=b.version})(z,w,T):n.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+T)},this.rebindTextures=function(w,T,z){let F=i.get(w);T!==void 0&&$(F.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),z!==void 0&&re(w)},this.setupRenderTarget=function(w){let T=w.texture,z=i.get(w),F=i.get(T);w.addEventListener("dispose",C);let b=w.textures,A=w.isWebGLCubeRenderTarget===!0,k=b.length>1;if(k||(F.__webglTexture===void 0&&(F.__webglTexture=t.createTexture()),F.__version=T.version,a.memory.textures++),A){z.__webglFramebuffer=[];for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[I]=[];for(let E=0;E<T.mipmaps.length;E++)z.__webglFramebuffer[I][E]=t.createFramebuffer()}else z.__webglFramebuffer[I]=t.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let I=0;I<T.mipmaps.length;I++)z.__webglFramebuffer[I]=t.createFramebuffer()}else z.__webglFramebuffer=t.createFramebuffer();if(k)for(let I=0,E=b.length;I<E;I++){let N=i.get(b[I]);N.__webglTexture===void 0&&(N.__webglTexture=t.createTexture(),a.memory.textures++)}if(w.samples>0&&ee(w)===!1){z.__webglMultisampledFramebuffer=t.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let I=0;I<b.length;I++){let E=b[I];z.__webglColorRenderbuffer[I]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,z.__webglColorRenderbuffer[I]);let N=s.convert(E.format,E.colorSpace),K=s.convert(E.type),D=x(E.internalFormat,N,K,E.colorSpace,w.isXRRenderTarget===!0),X=H(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,X,D,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+I,t.RENDERBUFFER,z.__webglColorRenderbuffer[I])}t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=t.createRenderbuffer(),ce(z.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(A){n.bindTexture(t.TEXTURE_CUBE_MAP,F.__webglTexture),B(t.TEXTURE_CUBE_MAP,T);for(let I=0;I<6;I++)if(T.mipmaps&&T.mipmaps.length>0)for(let E=0;E<T.mipmaps.length;E++)$(z.__webglFramebuffer[I][E],w,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+I,E);else $(z.__webglFramebuffer[I],w,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);f(T)&&m(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(k){for(let I=0,E=b.length;I<E;I++){let N=b[I],K=i.get(N),D=t.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(D=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(D,K.__webglTexture),B(D,N),$(z.__webglFramebuffer,w,N,t.COLOR_ATTACHMENT0+I,D,0),f(N)&&m(D)}n.unbindTexture()}else{let I=t.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(I=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(I,F.__webglTexture),B(I,T),T.mipmaps&&T.mipmaps.length>0)for(let E=0;E<T.mipmaps.length;E++)$(z.__webglFramebuffer[E],w,T,t.COLOR_ATTACHMENT0,I,E);else $(z.__webglFramebuffer,w,T,t.COLOR_ATTACHMENT0,I,0);f(T)&&m(I),n.unbindTexture()}w.depthBuffer&&re(w)},this.updateRenderTargetMipmap=function(w){let T=w.textures;for(let z=0,F=T.length;z<F;z++){let b=T[z];if(f(b)){let A=v(w),k=i.get(b).__webglTexture;n.bindTexture(A,k),m(A),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(w){if(w.samples>0){if(ee(w)===!1){let T=w.textures,z=w.width,F=w.height,b=t.COLOR_BUFFER_BIT,A=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,k=i.get(w),I=T.length>1;if(I)for(let N=0;N<T.length;N++)n.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,k.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer);let E=w.texture.mipmaps;E&&E.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,k.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let N=0;N<T.length;N++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(b|=t.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(b|=t.STENCIL_BUFFER_BIT)),I){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,k.__webglColorRenderbuffer[N]);let K=i.get(T[N]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,K,0)}t.blitFramebuffer(0,0,z,F,0,0,z,F,b,t.NEAREST),l===!0&&(te.length=0,j.length=0,te.push(t.COLOR_ATTACHMENT0+N),w.depthBuffer&&w.resolveDepthBuffer===!1&&(te.push(A),j.push(A),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,j)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,te))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),I)for(let N=0;N<T.length;N++){n.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.RENDERBUFFER,k.__webglColorRenderbuffer[N]);let K=i.get(T[N]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,k.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+N,t.TEXTURE_2D,K,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let T=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}},this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=$,this.useMultisampledRTT=ee}function G4(t,e){return{convert:function(n,i=vr){let r,s=nt.getTransfer(i);if(n===ii)return t.UNSIGNED_BYTE;if(n===Qc)return t.UNSIGNED_SHORT_4_4_4_4;if(n===eu)return t.UNSIGNED_SHORT_5_5_5_1;if(n===wp)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===Tp)return t.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mp)return t.BYTE;if(n===Sp)return t.SHORT;if(n===vs)return t.UNSIGNED_SHORT;if(n===Jc)return t.INT;if(n===mr)return t.UNSIGNED_INT;if(n===Sn)return t.FLOAT;if(n===gr)return t.HALF_FLOAT;if(n===Ex)return t.ALPHA;if(n===Ax)return t.RGB;if(n===wn)return t.RGBA;if(n===za)return t.DEPTH_COMPONENT;if(n===Va)return t.DEPTH_STENCIL;if(n===tu)return t.RED;if(n===nu)return t.RED_INTEGER;if(n===Ep)return t.RG;if(n===Ap)return t.RG_INTEGER;if(n===Cp)return t.RGBA_INTEGER;if(n===iu||n===ru||n===su||n===au)if(s===rt){if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r===null)return null;if(n===iu)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ru)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===su)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===au)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(r=e.get("WEBGL_compressed_texture_s3tc"),r===null)return null;if(n===iu)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ru)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===su)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===au)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(n===Rp||n===Pp||n===Lp||n===Ip){if(r=e.get("WEBGL_compressed_texture_pvrtc"),r===null)return null;if(n===Rp)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pp)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lp)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ip)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(n===Dp||n===Np||n===Up){if(r=e.get("WEBGL_compressed_texture_etc"),r===null)return null;if(n===Dp||n===Np)return s===rt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Up)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}if(n===Fp||n===kp||n===Op||n===Bp||n===zp||n===Vp||n===Gp||n===Hp||n===Wp||n===jp||n===Xp||n===qp||n===Yp||n===$p){if(r=e.get("WEBGL_compressed_texture_astc"),r===null)return null;if(n===Fp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Op)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===jp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yp)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$p)return s===rt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}if(n===Kp||n===Zp||n===Jp){if(r=e.get("EXT_texture_compression_bptc"),r===null)return null;if(n===Kp)return s===rt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zp)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jp)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(n===Qp||n===ef||n===tf||n===nf){if(r=e.get("EXT_texture_compression_rgtc"),r===null)return null;if(n===Qp)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ef)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return n===ys?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}}}function W4(t,e){function n(r,s){r.matrixAutoUpdate===!0&&r.updateMatrix(),s.value.copy(r.matrix)}function i(r,s){r.opacity.value=s.opacity,s.color&&r.diffuse.value.copy(s.color),s.emissive&&r.emissive.value.copy(s.emissive).multiplyScalar(s.emissiveIntensity),s.map&&(r.map.value=s.map,n(s.map,r.mapTransform)),s.alphaMap&&(r.alphaMap.value=s.alphaMap,n(s.alphaMap,r.alphaMapTransform)),s.bumpMap&&(r.bumpMap.value=s.bumpMap,n(s.bumpMap,r.bumpMapTransform),r.bumpScale.value=s.bumpScale,s.side===tn&&(r.bumpScale.value*=-1)),s.normalMap&&(r.normalMap.value=s.normalMap,n(s.normalMap,r.normalMapTransform),r.normalScale.value.copy(s.normalScale),s.side===tn&&r.normalScale.value.negate()),s.displacementMap&&(r.displacementMap.value=s.displacementMap,n(s.displacementMap,r.displacementMapTransform),r.displacementScale.value=s.displacementScale,r.displacementBias.value=s.displacementBias),s.emissiveMap&&(r.emissiveMap.value=s.emissiveMap,n(s.emissiveMap,r.emissiveMapTransform)),s.specularMap&&(r.specularMap.value=s.specularMap,n(s.specularMap,r.specularMapTransform)),s.alphaTest>0&&(r.alphaTest.value=s.alphaTest);let a=e.get(s),o=a.envMap,l=a.envMapRotation;o&&(r.envMap.value=o,_r.copy(l),_r.x*=-1,_r.y*=-1,_r.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(_r.y*=-1,_r.z*=-1),r.envMapRotation.value.setFromMatrix4(H4.makeRotationFromEuler(_r)),r.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=s.reflectivity,r.ior.value=s.ior,r.refractionRatio.value=s.refractionRatio),s.lightMap&&(r.lightMap.value=s.lightMap,r.lightMapIntensity.value=s.lightMapIntensity,n(s.lightMap,r.lightMapTransform)),s.aoMap&&(r.aoMap.value=s.aoMap,r.aoMapIntensity.value=s.aoMapIntensity,n(s.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(r,s){s.color.getRGB(r.fogColor.value,lf(t)),s.isFog?(r.fogNear.value=s.near,r.fogFar.value=s.far):s.isFogExp2&&(r.fogDensity.value=s.density)},refreshMaterialUniforms:function(r,s,a,o,l){s.isMeshBasicMaterial||s.isMeshLambertMaterial?i(r,s):s.isMeshToonMaterial?(i(r,s),(function(c,u){u.gradientMap&&(c.gradientMap.value=u.gradientMap)})(r,s)):s.isMeshPhongMaterial?(i(r,s),(function(c,u){c.specular.value.copy(u.specular),c.shininess.value=Math.max(u.shininess,1e-4)})(r,s)):s.isMeshStandardMaterial?(i(r,s),(function(c,u){c.metalness.value=u.metalness,u.metalnessMap&&(c.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,c.metalnessMapTransform)),c.roughness.value=u.roughness,u.roughnessMap&&(c.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,c.roughnessMapTransform)),u.envMap&&(c.envMapIntensity.value=u.envMapIntensity)})(r,s),s.isMeshPhysicalMaterial&&(function(c,u,h){c.ior.value=u.ior,u.sheen>0&&(c.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),c.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(c.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,c.sheenColorMapTransform)),u.sheenRoughnessMap&&(c.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,c.sheenRoughnessMapTransform))),u.clearcoat>0&&(c.clearcoat.value=u.clearcoat,c.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(c.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,c.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(c.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===tn&&c.clearcoatNormalScale.value.negate())),u.dispersion>0&&(c.dispersion.value=u.dispersion),u.iridescence>0&&(c.iridescence.value=u.iridescence,c.iridescenceIOR.value=u.iridescenceIOR,c.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(c.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,c.iridescenceMapTransform)),u.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),u.transmission>0&&(c.transmission.value=u.transmission,c.transmissionSamplerMap.value=h.texture,c.transmissionSamplerSize.value.set(h.width,h.height),u.transmissionMap&&(c.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,c.transmissionMapTransform)),c.thickness.value=u.thickness,u.thicknessMap&&(c.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=u.attenuationDistance,c.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(c.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(c.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=u.specularIntensity,c.specularColor.value.copy(u.specularColor),u.specularColorMap&&(c.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,c.specularColorMapTransform)),u.specularIntensityMap&&(c.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,c.specularIntensityMapTransform))})(r,s,l)):s.isMeshMatcapMaterial?(i(r,s),(function(c,u){u.matcap&&(c.matcap.value=u.matcap)})(r,s)):s.isMeshDepthMaterial?i(r,s):s.isMeshDistanceMaterial?(i(r,s),(function(c,u){let h=e.get(u).light;c.referencePosition.value.setFromMatrixPosition(h.matrixWorld),c.nearDistance.value=h.shadow.camera.near,c.farDistance.value=h.shadow.camera.far})(r,s)):s.isMeshNormalMaterial?i(r,s):s.isLineBasicMaterial?((function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,u.map&&(c.map.value=u.map,n(u.map,c.mapTransform))})(r,s),s.isLineDashedMaterial&&(function(c,u){c.dashSize.value=u.dashSize,c.totalSize.value=u.dashSize+u.gapSize,c.scale.value=u.scale})(r,s)):s.isPointsMaterial?(function(c,u,h,d){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.size.value=u.size*h,c.scale.value=.5*d,u.map&&(c.map.value=u.map,n(u.map,c.uvTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,n(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,s,a,o):s.isSpriteMaterial?(function(c,u){c.diffuse.value.copy(u.color),c.opacity.value=u.opacity,c.rotation.value=u.rotation,u.map&&(c.map.value=u.map,n(u.map,c.mapTransform)),u.alphaMap&&(c.alphaMap.value=u.alphaMap,n(u.alphaMap,c.alphaMapTransform)),u.alphaTest>0&&(c.alphaTest.value=u.alphaTest)})(r,s):s.isShadowMaterial?(r.color.value.copy(s.color),r.opacity.value=s.opacity):s.isShaderMaterial&&(s.uniformsNeedUpdate=!1)}}}function j4(t,e,n,i){let r={},s={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(h,d,p,g){let y=h.value,f=d+"_"+p;if(g[f]===void 0)return g[f]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let m=g[f];if(typeof y=="number"||typeof y=="boolean"){if(m!==y)return g[f]=y,!0}else if(m.equals(y)===!1)return m.copy(y),!0}return!1}function c(h){let d={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(d.boundary=4,d.storage=4):h.isVector2?(d.boundary=8,d.storage=8):h.isVector3||h.isColor?(d.boundary=16,d.storage=12):h.isVector4?(d.boundary=16,d.storage=16):h.isMatrix3?(d.boundary=48,d.storage=48):h.isMatrix4?(d.boundary=64,d.storage=64):h.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ke("WebGLRenderer: Unsupported uniform value type.",h),d}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),t.deleteBuffer(r[d.id]),delete r[d.id],delete s[d.id]}return{bind:function(h,d){let p=d.program;i.uniformBlockBinding(h,p)},update:function(h,d){let p=r[h.id];p===void 0&&((function(f){let m=f.uniforms,v=0,x=16;for(let S=0,M=m.length;S<M;S++){let C=Array.isArray(m[S])?m[S]:[m[S]];for(let P=0,R=C.length;P<R;P++){let L=C[P],q=Array.isArray(L.value)?L.value:[L.value];for(let V=0,ie=q.length;V<ie;V++){let B=c(q[V]),Y=v%x,ne=Y%B.boundary,de=Y+ne;v+=ne,de!==0&&x-de<B.storage&&(v+=x-de),L.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=B.storage}}}let _=v%x;_>0&&(v+=x-_),f.__size=v,f.__cache={}})(h),p=(function(f){let m=(function(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return Ke("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();f.__bindingPointIndex=m;let v=t.createBuffer(),x=f.__size,_=f.usage;return t.bindBuffer(t.UNIFORM_BUFFER,v),t.bufferData(t.UNIFORM_BUFFER,x,_),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,m,v),v})(h),r[h.id]=p,h.addEventListener("dispose",u));let g=d.program;i.updateUBOMapping(h,g);let y=e.render.frame;s[h.id]!==y&&((function(f){let m=r[f.id],v=f.uniforms,x=f.__cache;t.bindBuffer(t.UNIFORM_BUFFER,m);for(let _=0,S=v.length;_<S;_++){let M=Array.isArray(v[_])?v[_]:[v[_]];for(let C=0,P=M.length;C<P;C++){let R=M[C];if(l(R,_,C,x)===!0){let L=R.__offset,q=Array.isArray(R.value)?R.value:[R.value],V=0;for(let ie=0;ie<q.length;ie++){let B=q[ie],Y=c(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,t.bufferSubData(t.UNIFORM_BUFFER,L+V,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,V),V+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,L,R.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)})(h),s[h.id]=y)},dispose:function(){for(let h in r)t.deleteBuffer(r[h]);a=[],r={},s={}}}}var je,Ae,On,ou,br,yR,Xx,Ga,Ha,qx,pf,ff,mf,gf,TR,cu,mb,Zx,gb,vb,yb,Jx,Qx,eb,tb,nb,yf,xf,bf,vf,bs,y4,sb,lu,M4,S4,T4,C4,Mf,Sf,N4,B4,wf,Tf,_r,H4,X4,ri,hu,Mr=Nt(()=>{df();df();/**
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
}`},Ae={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},On={basic:{uniforms:zt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:zt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:zt([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:zt([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:zt([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new tt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:zt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:zt([Ae.points,Ae.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:zt([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:zt([Ae.common,Ae.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:zt([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:zt([Ae.sprite,Ae.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:zt([Ae.common,Ae.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:zt([Ae.lights,Ae.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};On.physical={uniforms:zt([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};ou={r:0,b:0,g:0},br=new un,yR=new Ue;Xx=[.125,.215,.35,.446,.526,.582],Ga=20,Ha=new zc,qx=new tt,pf=null,ff=0,mf=0,gf=!1,TR=new W,cu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){let{size:a=256,position:o=TR}=s;pf=this._renderer.getRenderTarget(),ff=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$x(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(pf,ff,mf),this._renderer.xr.enabled=gf,e.scissorTest=!1,xs(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===gs||e.mapping===fr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pf=this._renderer.getRenderTarget(),ff=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),gf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:gr,format:wn,colorSpace:ir,depthBuffer:!1},r=Yx(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yx(e,n,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=(function(a){let o=[],l=[],c=[],u=a,h=a-4+1+Xx.length;for(let d=0;d<h;d++){let p=Math.pow(2,u);o.push(p);let g=1/p;d>a-4?g=Xx[d-a+4-1]:d===0&&(g=0),l.push(g);let y=1/(p-2),f=-y,m=1+y,v=[f,f,m,f,m,m,f,f,m,m,f,m],x=6,_=6,S=3,M=2,C=1,P=new Float32Array(S*_*x),R=new Float32Array(M*_*x),L=new Float32Array(C*_*x);for(let V=0;V<x;V++){let ie=V%3*2/3-1,B=V>2?0:-1,Y=[ie,B,0,ie+2/3,B,0,ie+2/3,B+1,0,ie,B,0,ie+2/3,B+1,0,ie,B+1,0];P.set(Y,S*_*V),R.set(v,M*_*V);let ne=[V,V,V,V,V,V];L.set(ne,C*_*V)}let q=new at;q.setAttribute("position",new Ot(P,S)),q.setAttribute("uv",new Ot(R,M)),q.setAttribute("faceIndex",new Ot(L,C)),c.push(new gt(q,null)),u>4&&u--}return{lodMeshes:c,sizeLods:o,sigmas:l}})(s)),this._blurMaterial=(function(a,o,l){let c=new Float32Array(Ga),u=new W(0,1,0);return new At({name:"SphericalGaussianBlur",defines:{n:Ga,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:uu(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})})(s,e,n),this._ggxMaterial=(function(a,o,l){return new At({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:256,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:uu(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})})(s,e,n)}return r}_compileMaterial(e){let n=new gt(new at,e);this._renderer.compile(n,Ha)}_sceneToCubeUV(e,n,i,r,s){let a=new kt(90,1,n,i),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,h=c.toneMapping;c.getClearColor(qx),c.toneMapping=ni,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new gt(new Jn,new hn({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,p=d.material,g=!1,y=e.background;y?y.isColor&&(p.color.copy(y),e.background=null,g=!0):(p.color.copy(qx),g=!0);for(let f=0;f<6;f++){let m=f%3;m===0?(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[f],s.y,s.z)):m===1?(a.up.set(0,0,o[f]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[f],s.z)):(a.up.set(0,o[f],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[f]));let v=this._cubeSize;xs(r,m*v,f>2?v:0,v,v),c.setRenderTarget(r),g&&c.render(d,a),c.render(e,a)}c.toneMapping=h,c.autoClear=u,e.background=y}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===gs||e.mapping===fr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$x());let s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s,s.uniforms.envMap.value=e;let o=this._cubeSize;xs(n,0,0,3*o,2*o),i.setRenderTarget(n),i.render(a,Ha)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);n.autoClear=i}_applyGGXFilter(e,n,i){let r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),u=n/(this._lodMeshes.length-1),h=Math.sqrt(c*c-u*u)*(.05+.95*c),{_lodMax:d}=this,p=this._sizeLods[i],g=3*p*(i>d-4?i-d+4:0),y=4*(this._cubeSize-p);l.envMap.value=e.texture,l.roughness.value=h,l.mipInt.value=d-n,xs(s,g,y,3*p,2*p),r.setRenderTarget(s),r.render(o,Ha),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=d-i,xs(e,g,y,3*p,2*p),r.setRenderTarget(e),r.render(o,Ha)}_blur(e,n,i,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Ke("blur direction must be either latitudinal or longitudinal!");let u=this._lodMeshes[r];u.material=c;let h=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*d):2*Math.PI/39,g=s/p,y=isFinite(s)?1+Math.floor(3*g):Ga;y>Ga&&ke(`sigmaRadians, ${s}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let f=[],m=0;for(let _=0;_<Ga;++_){let S=_/g,M=Math.exp(-S*S/2);f.push(M),_===0?m+=M:_<y&&(m+=2*M)}for(let _=0;_<f.length;_++)f[_]=f[_]/m;h.envMap.value=e.texture,h.samples.value=y,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=p,h.mipInt.value=v-i;let x=this._sizeLods[r];xs(n,3*x*(r>v-4?r-v+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(n),l.render(u,Ha)}};mb=new yt,Zx=new cr(1,1),gb=new xa,vb=new ic,yb=new Sa,Jx=[],Qx=[],eb=new Float32Array(16),tb=new Float32Array(9),nb=new Float32Array(4);yf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=(function(r){switch(r){case 5126:return DR;case 35664:return NR;case 35665:return UR;case 35666:return FR;case 35674:return kR;case 35675:return OR;case 35676:return BR;case 5124:case 35670:return zR;case 35667:case 35671:return VR;case 35668:case 35672:return GR;case 35669:case 35673:return HR;case 5125:return WR;case 36294:return jR;case 36295:return XR;case 36296:return qR;case 35678:case 36198:case 36298:case 36306:case 35682:return YR;case 35679:case 36299:case 36307:return $R;case 35680:case 36300:case 36308:case 36293:return KR;case 36289:case 36303:case 36311:case 36292:return ZR}})(n.type)}},xf=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=(function(r){switch(r){case 5126:return JR;case 35664:return QR;case 35665:return e4;case 35666:return t4;case 35674:return n4;case 35675:return i4;case 35676:return r4;case 5124:case 35670:return s4;case 35667:case 35671:return a4;case 35668:case 35672:return o4;case 35669:case 35673:return l4;case 5125:return c4;case 36294:return u4;case 36295:return h4;case 36296:return d4;case 35678:case 36198:case 36298:case 36306:case 35682:return p4;case 35679:case 36299:case 36307:return f4;case 35680:case 36300:case 36308:case 36293:return m4;case 36289:case 36303:case 36311:case 36292:return g4}})(n.type)}},bf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,n[o.id],i)}}},vf=/(\w+)(\])?(\[|\.)?/g;bs=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(n,r);v4(s,e.getUniformLocation(n,s.name),this)}}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){let o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in n&&i.push(a)}return i}};y4=0,sb=new Ge;lu=new W;M4=/^[ \t]*#include +<([\w\d./]+)>/gm;S4=new Map;T4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;C4=0,Mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new Sf(e),n.set(e,i)),i}},Sf=class{constructor(e){this.id=C4++,this.code=e,this.usedTimes=0}};N4=0;B4={[Gc]:Hc,[Wc]:qc,[jc]:Yc,[ka]:Xc,[Hc]:Gc,[qc]:Wc,[Yc]:jc,[Xc]:ka};wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new Ea(e.texture);e.depthNear===n.depthNear&&e.depthFar===n.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new At({vertexShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new gt(new Bt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tf=class extends Zn{constructor(e,n){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,g=null,y=typeof XRWebGLBinding<"u",f=new wf,m={},v=n.getContextAttributes(),x=null,_=null,S=[],M=[],C=new Me,P=null,R=new kt;R.viewport=new ot;let L=new kt;L.viewport=new ot;let q=[R,L],V=new Vc,ie=null,B=null;function Y(j){let H=M.indexOf(j.inputSource);if(H===-1)return;let ee=S[H];ee!==void 0&&(ee.update(j.inputSource,j.frame,c||a),ee.dispatchEvent({type:j.type,data:j.inputSource}))}function ne(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",ne),r.removeEventListener("inputsourceschange",de);for(let j=0;j<S.length;j++){let H=M[j];H!==null&&(M[j]=null,S[j].disconnect(H))}ie=null,B=null,f.reset();for(let j in m)delete m[j];e.setRenderTarget(x),p=null,d=null,h=null,r=null,_=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}function de(j){for(let H=0;H<j.removed.length;H++){let ee=j.removed[H],he=M.indexOf(ee);he>=0&&(M[he]=null,S[he].disconnect(ee))}for(let H=0;H<j.added.length;H++){let ee=j.added[H],he=M.indexOf(ee);if(he===-1){for(let w=0;w<S.length;w++){if(w>=M.length){M.push(ee),he=w;break}if(M[w]===null){M[w]=ee,he=w;break}}if(he===-1)break}let J=S[he];J&&J.connect(ee)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let H=S[j];return H===void 0&&(H=new us,S[j]=H),H.getTargetRaySpace()},this.getControllerGrip=function(j){let H=S[j];return H===void 0&&(H=new us,S[j]=H),H.getGripSpace()},this.getHand=function(j){let H=S[j];return H===void 0&&(H=new us,S[j]=H),H.getHandSpace()},this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",ne),r.addEventListener("inputsourceschange",de),v.xrCompatible!==!0&&await n.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(C),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,ee=null,he=null;v.depth&&(he=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,H=v.stencil?Va:za,ee=v.stencil?ys:mr);let J={colorFormat:n.RGBA8,depthFormat:he,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(J),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new on(d.textureWidth,d.textureHeight,{format:wn,type:ii,depthTexture:new cr(d.textureWidth,d.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let H={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,H),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new on(p.framebufferWidth,p.framebufferHeight,{format:wn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let $=new W,ce=new W;function ae(j,H){H===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(H.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let H=j.near,ee=j.far;f.texture!==null&&(f.depthNear>0&&(H=f.depthNear),f.depthFar>0&&(ee=f.depthFar)),V.near=L.near=R.near=H,V.far=L.far=R.far=ee,ie===V.near&&B===V.far||(r.updateRenderState({depthNear:V.near,depthFar:V.far}),ie=V.near,B=V.far),V.layers.mask=6|j.layers.mask,R.layers.mask=3&V.layers.mask,L.layers.mask=5&V.layers.mask;let he=j.parent,J=V.cameras;ae(V,he);for(let w=0;w<J.length;w++)ae(J[w],he);J.length===2?(function(w,T,z){$.setFromMatrixPosition(T.matrixWorld),ce.setFromMatrixPosition(z.matrixWorld);let F=$.distanceTo(ce),b=T.projectionMatrix.elements,A=z.projectionMatrix.elements,k=b[14]/(b[10]-1),I=b[14]/(b[10]+1),E=(b[9]+1)/b[5],N=(b[9]-1)/b[5],K=(b[8]-1)/b[0],D=(A[8]+1)/A[0],X=k*K,Z=k*D,oe=F/(-K+D),fe=oe*-K;if(T.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(fe),w.translateZ(oe),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),b[10]===-1)w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let be=k+oe,Ee=I+oe,_e=X-fe,Ce=Z+(F-fe),ve=E*I/Ee*be,ye=N*I/Ee*be;w.projectionMatrix.makePerspective(_e,Ce,ve,ye,be,Ee),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}})(V,R,L):V.projectionMatrix.copy(R.projectionMatrix),(function(w,T,z){z===null?w.matrix.copy(T.matrixWorld):(w.matrix.copy(z.matrixWorld),w.matrix.invert(),w.matrix.multiply(T.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(T.projectionMatrix),w.projectionMatrixInverse.copy(T.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=2*ls*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)})(j,V,he)},this.getCamera=function(){return V},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(V)},this.getCameraTexture=function(j){return m[j]};let re=null,te=new fb;te.setAnimationLoop(function(j,H){if(u=H.getViewerPose(c||a),g=H,u!==null){let ee=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let he=!1;ee.length!==V.cameras.length&&(V.cameras.length=0,he=!0);for(let w=0;w<ee.length;w++){let T=ee[w],z=null;if(p!==null)z=p.getViewport(T);else{let b=h.getViewSubImage(d,T);z=b.viewport,w===0&&(e.setRenderTargetTextures(_,b.colorTexture,b.depthStencilTexture),e.setRenderTarget(_))}let F=q[w];F===void 0&&(F=new kt,F.layers.enable(w),F.viewport=new ot,q[w]=F),F.matrix.fromArray(T.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.projectionMatrix.fromArray(T.projectionMatrix),F.projectionMatrixInverse.copy(F.projectionMatrix).invert(),F.viewport.set(z.x,z.y,z.width,z.height),w===0&&(V.matrix.copy(F.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),he===!0&&V.cameras.push(F)}let J=r.enabledFeatures;if(J&&J.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let w=h.getDepthInformation(ee[0]);w&&w.isValid&&w.texture&&f.init(w,r.renderState)}if(J&&J.includes("camera-access")&&y){e.state.unbindTexture(),h=i.getBinding();for(let w=0;w<ee.length;w++){let T=ee[w].camera;if(T){let z=m[T];z||(z=new Ea,m[T]=z);let F=h.getCameraImage(T);z.sourceTexture=F}}}}for(let ee=0;ee<S.length;ee++){let he=M[ee],J=S[ee];he!==null&&J!==void 0&&J.update(he,H,c||a)}re&&re(j,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),g=null}),this.setAnimationLoop=function(j){re=j},this.dispose=function(){}}},_r=new un,H4=new Ue;X4=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),ri=null,hu=class{constructor(e={}){let{canvas:n=Ox(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Set([Cp,Ap,nu]),y=new Set([ii,mr,vs,ys,Qc,eu]),f=new Uint32Array(4),m=new Int32Array(4),v=null,x=null,_=[],S=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,C=!1;this._outputColorSpace=Kt;let P=0,R=0,L=null,q=-1,V=null,ie=new ot,B=new ot,Y=null,ne=new tt(0),de=0,$=n.width,ce=n.height,ae=1,re=null,te=null,j=new ot(0,0,$,ce),H=new ot(0,0,$,ce),ee=!1,he=new or,J=!1,w=!1,T=new Ue,z=new W,F=new ot,b={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},A=!1;function k(){return L===null?ae:1}let I,E,N,K,D,X,Z,oe,fe,be,Ee,_e,Ce,ve,ye,G,se,Q,ge,Se,Pe,Re,Fe,We,U=i;function it(O,ue){return n.getContext(O,ue)}try{let O={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"181"}`),n.addEventListener("webglcontextlost",we,!1),n.addEventListener("webglcontextrestored",Ze,!1),n.addEventListener("webglcontextcreationerror",ut,!1),U===null){let ue="webgl2";if(U=it(ue,O),U===null)throw it(ue)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw O("WebGLRenderer: "+O.message),O}function lt(){I=new AR(U),I.init(),Re=new G4(U,I),E=new MR(U,I,e,Re),N=new z4(U,I),E.reversedDepthBuffer&&d&&N.buffers.depth.setReversed(!0),K=new PR(U),D=new P4,X=new V4(U,I,N,D,E,Re,K),Z=new wR(M),oe=new ER(M),fe=new vR(U),Fe=new bR(U,fe),be=new CR(U,fe,K,Fe),Ee=new IR(U,be,fe,K),ge=new LR(U,E,X),G=new SR(D),_e=new R4(M,Z,oe,I,E,Fe,G),Ce=new W4(M,D),ve=new I4,ye=new k4(I),Q=new xR(M,Z,oe,N,Ee,p,l),se=new O4(M,Ee,E),We=new j4(U,K,E,N),Se=new _R(U,I,K),Pe=new RR(U,I,K),K.programs=_e.programs,M.capabilities=E,M.extensions=I,M.properties=D,M.renderLists=ve,M.shadowMap=se,M.state=N,M.info=K}lt();let le=new Tf(M,U);function we(O){O.preventDefault(),of("WebGLRenderer: Context Lost."),C=!0}function Ze(){of("WebGLRenderer: Context Restored."),C=!1;let O=K.autoReset,ue=se.enabled,me=se.autoUpdate,xe=se.needsUpdate,pe=se.type;lt(),K.autoReset=O,se.enabled=ue,se.autoUpdate=me,se.needsUpdate=xe,se.type=pe}function ut(O){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function zn(O){let ue=O.target;ue.removeEventListener("dispose",zn),(function(me){(function(xe){let pe=D.get(xe).programs;pe!==void 0&&(pe.forEach(function(Te){_e.releaseProgram(Te)}),xe.isShaderMaterial&&_e.releaseShaderCache(xe))})(me),D.remove(me)})(ue)}function Tn(O,ue,me){O.transparent===!0&&O.side===kn&&O.forceSinglePass===!1?(O.side=tn,O.needsUpdate=!0,qa(O,ue,me),O.side=fs,O.needsUpdate=!0,qa(O,ue,me),O.side=kn):qa(O,ue,me)}this.xr=le,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let O=I.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=I.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(O){O!==void 0&&(ae=O,this.setSize($,ce,!1))},this.getSize=function(O){return O.set($,ce)},this.setSize=function(O,ue,me=!0){le.isPresenting?ke("WebGLRenderer: Can't change size while VR device is presenting."):($=O,ce=ue,n.width=Math.floor(O*ae),n.height=Math.floor(ue*ae),me===!0&&(n.style.width=O+"px",n.style.height=ue+"px"),this.setViewport(0,0,O,ue))},this.getDrawingBufferSize=function(O){return O.set($*ae,ce*ae).floor()},this.setDrawingBufferSize=function(O,ue,me){$=O,ce=ue,ae=me,n.width=Math.floor(O*me),n.height=Math.floor(ue*me),this.setViewport(0,0,O,ue)},this.getCurrentViewport=function(O){return O.copy(ie)},this.getViewport=function(O){return O.copy(j)},this.setViewport=function(O,ue,me,xe){O.isVector4?j.set(O.x,O.y,O.z,O.w):j.set(O,ue,me,xe),N.viewport(ie.copy(j).multiplyScalar(ae).round())},this.getScissor=function(O){return O.copy(H)},this.setScissor=function(O,ue,me,xe){O.isVector4?H.set(O.x,O.y,O.z,O.w):H.set(O,ue,me,xe),N.scissor(B.copy(H).multiplyScalar(ae).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(O){N.setScissorTest(ee=O)},this.setOpaqueSort=function(O){re=O},this.setTransparentSort=function(O){te=O},this.getClearColor=function(O){return O.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor(...arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha(...arguments)},this.clear=function(O=!0,ue=!0,me=!0){let xe=0;if(O){let pe=!1;if(L!==null){let Te=L.texture.format;pe=g.has(Te)}if(pe){let Te=L.texture.type,Le=y.has(Te),Ie=Q.getClearColor(),De=Q.getClearAlpha(),Oe=Ie.r,ze=Ie.g,Be=Ie.b;Le?(f[0]=Oe,f[1]=ze,f[2]=Be,f[3]=De,U.clearBufferuiv(U.COLOR,0,f)):(m[0]=Oe,m[1]=ze,m[2]=Be,m[3]=De,U.clearBufferiv(U.COLOR,0,m))}else xe|=U.COLOR_BUFFER_BIT}ue&&(xe|=U.DEPTH_BUFFER_BIT),me&&(xe|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(xe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",we,!1),n.removeEventListener("webglcontextrestored",Ze,!1),n.removeEventListener("webglcontextcreationerror",ut,!1),Q.dispose(),ve.dispose(),ye.dispose(),D.dispose(),Z.dispose(),oe.dispose(),Ee.dispose(),Fe.dispose(),We.dispose(),_e.dispose(),le.dispose(),le.removeEventListener("sessionstart",Es),le.removeEventListener("sessionend",wt),Pt.stop()},this.renderBufferDirect=function(O,ue,me,xe,pe,Te){ue===null&&(ue=b);let Le=pe.isMesh&&pe.matrixWorld.determinant()<0,Ie=(function(Qe,pt,Dt,qe,Ve){pt.isScene!==!0&&(pt=b),X.resetTextureUnits();let dn=pt.fog,vu=qe.isMeshStandardMaterial?pt.environment:null,Ya=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ir,si=(qe.isMeshStandardMaterial?oe:Z).get(qe.envMap||vu),En=qe.vertexColors===!0&&!!Dt.attributes.color&&Dt.attributes.color.itemSize===4,wr=!!Dt.attributes.tangent&&(!!qe.normalMap||qe.anisotropy>0),Vn=!!Dt.morphAttributes.position,yu=!!Dt.morphAttributes.normal,Tr=!!Dt.morphAttributes.color,Uf=ni;qe.toneMapped&&(L!==null&&L.isXRRenderTarget!==!0||(Uf=M.toneMapping));let Ff=Dt.morphAttributes.position||Dt.morphAttributes.normal||Dt.morphAttributes.color,$b=Ff!==void 0?Ff.length:0,et=D.get(qe),Kb=x.state.lights;if(J===!0&&(w===!0||Qe!==V)){let nn=Qe===V&&qe.id===q;G.setState(qe,Qe,nn)}let pn=!1;qe.version===et.__version?et.needsLights&&et.lightsStateVersion!==Kb.state.version||et.outputColorSpace!==Ya||Ve.isBatchedMesh&&et.batching===!1?pn=!0:Ve.isBatchedMesh||et.batching!==!0?Ve.isBatchedMesh&&et.batchingColor===!0&&Ve.colorTexture===null||Ve.isBatchedMesh&&et.batchingColor===!1&&Ve.colorTexture!==null||Ve.isInstancedMesh&&et.instancing===!1?pn=!0:Ve.isInstancedMesh||et.instancing!==!0?Ve.isSkinnedMesh&&et.skinning===!1?pn=!0:Ve.isSkinnedMesh||et.skinning!==!0?Ve.isInstancedMesh&&et.instancingColor===!0&&Ve.instanceColor===null||Ve.isInstancedMesh&&et.instancingColor===!1&&Ve.instanceColor!==null||Ve.isInstancedMesh&&et.instancingMorph===!0&&Ve.morphTexture===null||Ve.isInstancedMesh&&et.instancingMorph===!1&&Ve.morphTexture!==null||et.envMap!==si||qe.fog===!0&&et.fog!==dn?pn=!0:et.numClippingPlanes===void 0||et.numClippingPlanes===G.numPlanes&&et.numIntersection===G.numIntersection?(et.vertexAlphas!==En||et.vertexTangents!==wr||et.morphTargets!==Vn||et.morphNormals!==yu||et.morphColors!==Tr||et.toneMapping!==Uf||et.morphTargetsCount!==$b)&&(pn=!0):pn=!0:pn=!0:pn=!0:pn=!0:(pn=!0,et.__version=qe.version);let ki=et.currentProgram;pn===!0&&(ki=qa(qe,pt,Ve));let kf=!1,Cs=!1,xu=!1,bt=ki.getUniforms(),An=et.uniforms;if(N.useProgram(ki.program)&&(kf=!0,Cs=!0,xu=!0),qe.id!==q&&(q=qe.id,Cs=!0),kf||V!==Qe){N.buffers.depth.getReversed()&&Qe.reversedDepth!==!0&&(Qe._reversedDepth=!0,Qe.updateProjectionMatrix()),bt.setValue(U,"projectionMatrix",Qe.projectionMatrix),bt.setValue(U,"viewMatrix",Qe.matrixWorldInverse);let nn=bt.map.cameraPosition;nn!==void 0&&nn.setValue(U,z.setFromMatrixPosition(Qe.matrixWorld)),E.logarithmicDepthBuffer&&bt.setValue(U,"logDepthBufFC",2/(Math.log(Qe.far+1)/Math.LN2)),(qe.isMeshPhongMaterial||qe.isMeshToonMaterial||qe.isMeshLambertMaterial||qe.isMeshBasicMaterial||qe.isMeshStandardMaterial||qe.isShaderMaterial)&&bt.setValue(U,"isOrthographic",Qe.isOrthographicCamera===!0),V!==Qe&&(V=Qe,Cs=!0,xu=!0)}if(Ve.isSkinnedMesh){bt.setOptional(U,Ve,"bindMatrix"),bt.setOptional(U,Ve,"bindMatrixInverse");let nn=Ve.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),bt.setValue(U,"boneTexture",nn.boneTexture,X))}Ve.isBatchedMesh&&(bt.setOptional(U,Ve,"batchingTexture"),bt.setValue(U,"batchingTexture",Ve._matricesTexture,X),bt.setOptional(U,Ve,"batchingIdTexture"),bt.setValue(U,"batchingIdTexture",Ve._indirectTexture,X),bt.setOptional(U,Ve,"batchingColorTexture"),Ve._colorsTexture!==null&&bt.setValue(U,"batchingColorTexture",Ve._colorsTexture,X));let bu=Dt.morphAttributes;bu.position===void 0&&bu.normal===void 0&&bu.color===void 0||ge.update(Ve,Dt,ki),(Cs||et.receiveShadow!==Ve.receiveShadow)&&(et.receiveShadow=Ve.receiveShadow,bt.setValue(U,"receiveShadow",Ve.receiveShadow)),qe.isMeshGouraudMaterial&&qe.envMap!==null&&(An.envMap.value=si,An.flipEnvMap.value=si.isCubeTexture&&si.isRenderTargetTexture===!1?-1:1),qe.isMeshStandardMaterial&&qe.envMap===null&&pt.environment!==null&&(An.envMapIntensity.value=pt.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=(ri===null&&(ri=new ar(X4,32,32,Ep,gr),ri.minFilter=jt,ri.magFilter=jt,ri.wrapS=Ei,ri.wrapT=Ei,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri)),Cs&&(bt.setValue(U,"toneMappingExposure",M.toneMappingExposure),et.needsLights&&(fn=xu,(Cn=An).ambientLightColor.needsUpdate=fn,Cn.lightProbe.needsUpdate=fn,Cn.directionalLights.needsUpdate=fn,Cn.directionalLightShadows.needsUpdate=fn,Cn.pointLights.needsUpdate=fn,Cn.pointLightShadows.needsUpdate=fn,Cn.spotLights.needsUpdate=fn,Cn.spotLightShadows.needsUpdate=fn,Cn.rectAreaLights.needsUpdate=fn,Cn.hemisphereLights.needsUpdate=fn),dn&&qe.fog===!0&&Ce.refreshFogUniforms(An,dn),Ce.refreshMaterialUniforms(An,qe,ae,ce,x.state.transmissionRenderTarget[Qe.id]),bs.upload(U,Df(et),An,X));var Cn,fn;if(qe.isShaderMaterial&&qe.uniformsNeedUpdate===!0&&(bs.upload(U,Df(et),An,X),qe.uniformsNeedUpdate=!1),qe.isSpriteMaterial&&bt.setValue(U,"center",Ve.center),bt.setValue(U,"modelViewMatrix",Ve.modelViewMatrix),bt.setValue(U,"normalMatrix",Ve.normalMatrix),bt.setValue(U,"modelMatrix",Ve.matrixWorld),qe.isShaderMaterial||qe.isRawShaderMaterial){let nn=qe.uniformsGroups;for(let _u=0,Zb=nn.length;_u<Zb;_u++){let Of=nn[_u];We.update(Of,ki),We.bind(Of,ki)}}return ki})(O,ue,me,xe,pe);N.setMaterial(xe,Le);let De=me.index,Oe=1;if(xe.wireframe===!0){if(De=be.getWireframeAttribute(me),De===void 0)return;Oe=2}let ze=me.drawRange,Be=me.attributes.position,Xe=ze.start*Oe,ht=(ze.start+ze.count)*Oe;Te!==null&&(Xe=Math.max(Xe,Te.start*Oe),ht=Math.min(ht,(Te.start+Te.count)*Oe)),De!==null?(Xe=Math.max(Xe,0),ht=Math.min(ht,De.count)):Be!=null&&(Xe=Math.max(Xe,0),ht=Math.min(ht,Be.count));let Tt=ht-Xe;if(Tt<0||Tt===1/0)return;let xt;Fe.setup(pe,xe,Ie,me,De);let dt=Se;if(De!==null&&(xt=fe.get(De),dt=Pe,dt.setIndex(xt)),pe.isMesh)xe.wireframe===!0?(N.setLineWidth(xe.wireframeLinewidth*k()),dt.setMode(U.LINES)):dt.setMode(U.TRIANGLES);else if(pe.isLine){let Qe=xe.linewidth;Qe===void 0&&(Qe=1),N.setLineWidth(Qe*k()),pe.isLineSegments?dt.setMode(U.LINES):pe.isLineLoop?dt.setMode(U.LINE_LOOP):dt.setMode(U.LINE_STRIP)}else pe.isPoints?dt.setMode(U.POINTS):pe.isSprite&&dt.setMode(U.TRIANGLES);if(pe.isBatchedMesh)if(pe._multiDrawInstances!==null)os("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount,pe._multiDrawInstances);else if(I.get("WEBGL_multi_draw"))dt.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let Qe=pe._multiDrawStarts,pt=pe._multiDrawCounts,Dt=pe._multiDrawCount,qe=De?fe.get(De).bytesPerElement:1,Ve=D.get(xe).currentProgram.getUniforms();for(let dn=0;dn<Dt;dn++)Ve.setValue(U,"_gl_DrawID",dn),dt.render(Qe[dn]/qe,pt[dn])}else if(pe.isInstancedMesh)dt.renderInstances(Xe,Tt,pe.count);else if(me.isInstancedBufferGeometry){let Qe=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,pt=Math.min(me.instanceCount,Qe);dt.renderInstances(Xe,Tt,pt)}else dt.render(Xe,Tt)},this.compile=function(O,ue,me=null){me===null&&(me=O),x=ye.get(me),x.init(ue),S.push(x),me.traverseVisible(function(pe){pe.isLight&&pe.layers.test(ue.layers)&&(x.pushLight(pe),pe.castShadow&&x.pushShadow(pe))}),O!==me&&O.traverseVisible(function(pe){pe.isLight&&pe.layers.test(ue.layers)&&(x.pushLight(pe),pe.castShadow&&x.pushShadow(pe))}),x.setupLights();let xe=new Set;return O.traverse(function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let Te=pe.material;if(Te)if(Array.isArray(Te))for(let Le=0;Le<Te.length;Le++){let Ie=Te[Le];Tn(Ie,me,pe),xe.add(Ie)}else Tn(Te,me,pe),xe.add(Te)}),x=S.pop(),xe},this.compileAsync=function(O,ue,me=null){let xe=this.compile(O,ue,me);return new Promise(pe=>{function Te(){xe.forEach(function(Le){D.get(Le).currentProgram.isReady()&&xe.delete(Le)}),xe.size!==0?setTimeout(Te,10):pe(O)}I.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Fi=null;function Es(){Pt.stop()}function wt(){Pt.start()}let Pt=new fb;function As(O,ue,me,xe){if(O.visible===!1)return;if(O.layers.test(ue.layers)){if(O.isGroup)me=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(ue);else if(O.isLight)x.pushLight(O),O.castShadow&&x.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||he.intersectsSprite(O)){xe&&F.setFromMatrixPosition(O.matrixWorld).applyMatrix4(T);let Te=Ee.update(O),Le=O.material;Le.visible&&v.push(O,Te,Le,me,F.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||he.intersectsObject(O))){let Te=Ee.update(O),Le=O.material;if(xe&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),F.copy(O.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),F.copy(Te.boundingSphere.center)),F.applyMatrix4(O.matrixWorld).applyMatrix4(T)),Array.isArray(Le)){let Ie=Te.groups;for(let De=0,Oe=Ie.length;De<Oe;De++){let ze=Ie[De],Be=Le[ze.materialIndex];Be&&Be.visible&&v.push(O,Te,Be,me,F.z,ze)}}else Le.visible&&v.push(O,Te,Le,me,F.z,null)}}let pe=O.children;for(let Te=0,Le=pe.length;Te<Le;Te++)As(pe[Te],ue,me,xe)}function Sr(O,ue,me,xe){let{opaque:pe,transmissive:Te,transparent:Le}=O;x.setupLightsView(me),J===!0&&G.setGlobalState(M.clippingPlanes,me),xe&&N.viewport(ie.copy(xe)),pe.length>0&&Xa(pe,ue,me),Te.length>0&&Xa(Te,ue,me),Le.length>0&&Xa(Le,ue,me),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Lf(O,ue,me,xe){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[xe.id]===void 0&&(x.state.transmissionRenderTarget[xe.id]=new on(1,1,{generateMipmaps:!0,type:I.has("EXT_color_buffer_half_float")||I.has("EXT_color_buffer_float")?gr:ii,minFilter:Mn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let pe=x.state.transmissionRenderTarget[xe.id],Te=xe.viewport||ie;pe.setSize(Te.z*M.transmissionResolutionScale,Te.w*M.transmissionResolutionScale);let Le=M.getRenderTarget(),Ie=M.getActiveCubeFace(),De=M.getActiveMipmapLevel();M.setRenderTarget(pe),M.getClearColor(ne),de=M.getClearAlpha(),de<1&&M.setClearColor(16777215,.5),M.clear(),A&&Q.render(me);let Oe=M.toneMapping;M.toneMapping=ni;let ze=xe.viewport;if(xe.viewport!==void 0&&(xe.viewport=void 0),x.setupLightsView(xe),J===!0&&G.setGlobalState(M.clippingPlanes,xe),Xa(O,me,xe),X.updateMultisampleRenderTarget(pe),X.updateRenderTargetMipmap(pe),I.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Xe=0,ht=ue.length;Xe<ht;Xe++){let Tt=ue[Xe],{object:xt,geometry:dt,material:Qe,group:pt}=Tt;if(Qe.side===kn&&xt.layers.test(xe.layers)){let Dt=Qe.side;Qe.side=tn,Qe.needsUpdate=!0,If(xt,me,xe,dt,Qe,pt),Qe.side=Dt,Qe.needsUpdate=!0,Be=!0}}Be===!0&&(X.updateMultisampleRenderTarget(pe),X.updateRenderTargetMipmap(pe))}M.setRenderTarget(Le,Ie,De),M.setClearColor(ne,de),ze!==void 0&&(xe.viewport=ze),M.toneMapping=Oe}function Xa(O,ue,me){let xe=ue.isScene===!0?ue.overrideMaterial:null;for(let pe=0,Te=O.length;pe<Te;pe++){let Le=O[pe],{object:Ie,geometry:De,group:Oe}=Le,ze=Le.material;ze.allowOverride===!0&&xe!==null&&(ze=xe),Ie.layers.test(me.layers)&&If(Ie,ue,me,De,ze,Oe)}}function If(O,ue,me,xe,pe,Te){O.onBeforeRender(M,ue,me,xe,pe,Te),O.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),pe.onBeforeRender(M,ue,me,xe,O,Te),pe.transparent===!0&&pe.side===kn&&pe.forceSinglePass===!1?(pe.side=tn,pe.needsUpdate=!0,M.renderBufferDirect(me,ue,xe,pe,O,Te),pe.side=fs,pe.needsUpdate=!0,M.renderBufferDirect(me,ue,xe,pe,O,Te),pe.side=kn):M.renderBufferDirect(me,ue,xe,pe,O,Te),O.onAfterRender(M,ue,me,xe,pe,Te)}function qa(O,ue,me){ue.isScene!==!0&&(ue=b);let xe=D.get(O),pe=x.state.lights,Te=x.state.shadowsArray,Le=pe.state.version,Ie=_e.getParameters(O,pe.state,Te,ue,me),De=_e.getProgramCacheKey(Ie),Oe=xe.programs;xe.environment=O.isMeshStandardMaterial?ue.environment:null,xe.fog=ue.fog,xe.envMap=(O.isMeshStandardMaterial?oe:Z).get(O.envMap||xe.environment),xe.envMapRotation=xe.environment!==null&&O.envMap===null?ue.environmentRotation:O.envMapRotation,Oe===void 0&&(O.addEventListener("dispose",zn),Oe=new Map,xe.programs=Oe);let ze=Oe.get(De);if(ze!==void 0){if(xe.currentProgram===ze&&xe.lightsStateVersion===Le)return Nf(O,Ie),ze}else Ie.uniforms=_e.getUniforms(O),O.onBeforeCompile(Ie,M),ze=_e.acquireProgram(Ie,De),Oe.set(De,ze),xe.uniforms=Ie.uniforms;let Be=xe.uniforms;return(O.isShaderMaterial||O.isRawShaderMaterial)&&O.clipping!==!0||(Be.clippingPlanes=G.uniform),Nf(O,Ie),xe.needsLights=(function(Xe){return Xe.isMeshLambertMaterial||Xe.isMeshToonMaterial||Xe.isMeshPhongMaterial||Xe.isMeshStandardMaterial||Xe.isShadowMaterial||Xe.isShaderMaterial&&Xe.lights===!0})(O),xe.lightsStateVersion=Le,xe.needsLights&&(Be.ambientLightColor.value=pe.state.ambient,Be.lightProbe.value=pe.state.probe,Be.directionalLights.value=pe.state.directional,Be.directionalLightShadows.value=pe.state.directionalShadow,Be.spotLights.value=pe.state.spot,Be.spotLightShadows.value=pe.state.spotShadow,Be.rectAreaLights.value=pe.state.rectArea,Be.ltc_1.value=pe.state.rectAreaLTC1,Be.ltc_2.value=pe.state.rectAreaLTC2,Be.pointLights.value=pe.state.point,Be.pointLightShadows.value=pe.state.pointShadow,Be.hemisphereLights.value=pe.state.hemi,Be.directionalShadowMap.value=pe.state.directionalShadowMap,Be.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,Be.spotShadowMap.value=pe.state.spotShadowMap,Be.spotLightMatrix.value=pe.state.spotLightMatrix,Be.spotLightMap.value=pe.state.spotLightMap,Be.pointShadowMap.value=pe.state.pointShadowMap,Be.pointShadowMatrix.value=pe.state.pointShadowMatrix),xe.currentProgram=ze,xe.uniformsList=null,ze}function Df(O){if(O.uniformsList===null){let ue=O.currentProgram.getUniforms();O.uniformsList=bs.seqWithValue(ue.seq,O.uniforms)}return O.uniformsList}function Nf(O,ue){let me=D.get(O);me.outputColorSpace=ue.outputColorSpace,me.batching=ue.batching,me.batchingColor=ue.batchingColor,me.instancing=ue.instancing,me.instancingColor=ue.instancingColor,me.instancingMorph=ue.instancingMorph,me.skinning=ue.skinning,me.morphTargets=ue.morphTargets,me.morphNormals=ue.morphNormals,me.morphColors=ue.morphColors,me.morphTargetsCount=ue.morphTargetsCount,me.numClippingPlanes=ue.numClippingPlanes,me.numIntersection=ue.numClipIntersection,me.vertexAlphas=ue.vertexAlphas,me.vertexTangents=ue.vertexTangents,me.toneMapping=ue.toneMapping}Pt.setAnimationLoop(function(O){Fi&&Fi(O)}),typeof self<"u"&&Pt.setContext(self),this.setAnimationLoop=function(O){Fi=O,le.setAnimationLoop(O),O===null?Pt.stop():Pt.start()},le.addEventListener("sessionstart",Es),le.addEventListener("sessionend",wt),this.render=function(O,ue){if(ue!==void 0&&ue.isCamera!==!0)return void Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(C===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ue.parent===null&&ue.matrixWorldAutoUpdate===!0&&ue.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(ue),ue=le.getCamera()),O.isScene===!0&&O.onBeforeRender(M,O,ue,L),x=ye.get(O,S.length),x.init(ue),S.push(x),T.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),he.setFromProjectionMatrix(T,Kn,ue.reversedDepth),w=this.localClippingEnabled,J=G.init(this.clippingPlanes,w),v=ve.get(O,_.length),v.init(),_.push(v),le.enabled===!0&&le.isPresenting===!0){let Te=M.xr.getDepthSensingMesh();Te!==null&&As(Te,ue,-1/0,M.sortObjects)}As(O,ue,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(re,te),A=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,A&&Q.addToRenderList(v,O),this.info.render.frame++,J===!0&&G.beginShadows();let me=x.state.shadowsArray;se.render(me,O,ue),J===!0&&G.endShadows(),this.info.autoReset===!0&&this.info.reset();let xe=v.opaque,pe=v.transmissive;if(x.setupLights(),ue.isArrayCamera){let Te=ue.cameras;if(pe.length>0)for(let Le=0,Ie=Te.length;Le<Ie;Le++)Lf(xe,pe,O,Te[Le]);A&&Q.render(O);for(let Le=0,Ie=Te.length;Le<Ie;Le++){let De=Te[Le];Sr(v,O,De,De.viewport)}}else pe.length>0&&Lf(xe,pe,O,ue),A&&Q.render(O),Sr(v,O,ue);L!==null&&R===0&&(X.updateMultisampleRenderTarget(L),X.updateRenderTargetMipmap(L)),O.isScene===!0&&O.onAfterRender(M,O,ue),Fe.resetDefaultState(),q=-1,V=null,S.pop(),S.length>0?(x=S[S.length-1],J===!0&&G.setGlobalState(M.clippingPlanes,x.state.camera)):x=null,_.pop(),v=_.length>0?_[_.length-1]:null},this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(O,ue,me){let xe=D.get(O);xe.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,xe.__autoAllocateDepthBuffer===!1&&(xe.__useRenderToTexture=!1),D.get(O.texture).__webglTexture=ue,D.get(O.depthTexture).__webglTexture=xe.__autoAllocateDepthBuffer?void 0:me,xe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,ue){let me=D.get(O);me.__webglFramebuffer=ue,me.__useDefaultFramebuffer=ue===void 0};let Xb=U.createFramebuffer();this.setRenderTarget=function(O,ue=0,me=0){L=O,P=ue,R=me;let xe=!0,pe=null,Te=!1,Le=!1;if(O){let Ie=D.get(O);if(Ie.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(U.FRAMEBUFFER,null),xe=!1;else if(Ie.__webglFramebuffer===void 0)X.setupRenderTarget(O);else if(Ie.__hasExternalTextures)X.rebindTextures(O,D.get(O.texture).__webglTexture,D.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let ze=O.depthTexture;if(Ie.__boundDepthTexture!==ze){if(ze!==null&&D.has(ze)&&(O.width!==ze.image.width||O.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");X.setupDepthRenderbuffer(O)}}let De=O.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Le=!0);let Oe=D.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(pe=Array.isArray(Oe[ue])?Oe[ue][me]:Oe[ue],Te=!0):pe=O.samples>0&&X.useMultisampledRTT(O)===!1?D.get(O).__webglMultisampledFramebuffer:Array.isArray(Oe)?Oe[me]:Oe,ie.copy(O.viewport),B.copy(O.scissor),Y=O.scissorTest}else ie.copy(j).multiplyScalar(ae).floor(),B.copy(H).multiplyScalar(ae).floor(),Y=ee;if(me!==0&&(pe=Xb),N.bindFramebuffer(U.FRAMEBUFFER,pe)&&xe&&N.drawBuffers(O,pe),N.viewport(ie),N.scissor(B),N.setScissorTest(Y),Te){let Ie=D.get(O.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ie.__webglTexture,me)}else if(Le){let Ie=ue;for(let De=0;De<O.textures.length;De++){let Oe=D.get(O.textures[De]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+De,Oe.__webglTexture,me,Ie)}}else if(O!==null&&me!==0){let Ie=D.get(O.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ie.__webglTexture,me)}q=-1},this.readRenderTargetPixels=function(O,ue,me,xe,pe,Te,Le,Ie=0){if(!O||!O.isWebGLRenderTarget)return void Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=D.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Le!==void 0&&(De=De[Le]),De){N.bindFramebuffer(U.FRAMEBUFFER,De);try{let Oe=O.textures[Ie],ze=Oe.format,Be=Oe.type;if(!E.textureFormatReadable(ze))return void Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!E.textureTypeReadable(Be))return void Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");ue>=0&&ue<=O.width-xe&&me>=0&&me<=O.height-pe&&(O.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ie),U.readPixels(ue,me,xe,pe,Re.convert(ze),Re.convert(Be),Te))}finally{let Oe=L!==null?D.get(L).__webglFramebuffer:null;N.bindFramebuffer(U.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(O,ue,me,xe,pe,Te,Le,Ie=0){if(!O||!O.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=D.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Le!==void 0&&(De=De[Le]),De){if(ue>=0&&ue<=O.width-xe&&me>=0&&me<=O.height-pe){N.bindFramebuffer(U.FRAMEBUFFER,De);let Oe=O.textures[Ie],ze=Oe.format,Be=Oe.type;if(!E.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!E.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Xe),U.bufferData(U.PIXEL_PACK_BUFFER,Te.byteLength,U.STREAM_READ),O.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ie),U.readPixels(ue,me,xe,pe,Re.convert(ze),Re.convert(Be),0);let ht=L!==null?D.get(L).__webglFramebuffer:null;N.bindFramebuffer(U.FRAMEBUFFER,ht);let Tt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Bx(U,Tt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Xe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Te),U.deleteBuffer(Xe),U.deleteSync(Tt),Te}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,ue=null,me=0){let xe=Math.pow(2,-me),pe=Math.floor(O.image.width*xe),Te=Math.floor(O.image.height*xe),Le=ue!==null?ue.x:0,Ie=ue!==null?ue.y:0;X.setTexture2D(O,0),U.copyTexSubImage2D(U.TEXTURE_2D,me,0,0,Le,Ie,pe,Te),N.unbindTexture()};let qb=U.createFramebuffer(),Yb=U.createFramebuffer();this.copyTextureToTexture=function(O,ue,me=null,xe=null,pe=0,Te=null){let Le,Ie,De,Oe,ze,Be,Xe,ht,Tt;Te===null&&(pe!==0?(os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=pe,pe=0):Te=0);let xt=O.isCompressedTexture?O.mipmaps[Te]:O.image;if(me!==null)Le=me.max.x-me.min.x,Ie=me.max.y-me.min.y,De=me.isBox3?me.max.z-me.min.z:1,Oe=me.min.x,ze=me.min.y,Be=me.isBox3?me.min.z:0;else{let En=Math.pow(2,-pe);Le=Math.floor(xt.width*En),Ie=Math.floor(xt.height*En),De=O.isDataArrayTexture?xt.depth:O.isData3DTexture?Math.floor(xt.depth*En):1,Oe=0,ze=0,Be=0}xe!==null?(Xe=xe.x,ht=xe.y,Tt=xe.z):(Xe=0,ht=0,Tt=0);let dt=Re.convert(ue.format),Qe=Re.convert(ue.type),pt;ue.isData3DTexture?(X.setTexture3D(ue,0),pt=U.TEXTURE_3D):ue.isDataArrayTexture||ue.isCompressedArrayTexture?(X.setTexture2DArray(ue,0),pt=U.TEXTURE_2D_ARRAY):(X.setTexture2D(ue,0),pt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,ue.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,ue.unpackAlignment);let Dt=U.getParameter(U.UNPACK_ROW_LENGTH),qe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ve=U.getParameter(U.UNPACK_SKIP_PIXELS),dn=U.getParameter(U.UNPACK_SKIP_ROWS),vu=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,xt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Oe),U.pixelStorei(U.UNPACK_SKIP_ROWS,ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Be);let Ya=O.isDataArrayTexture||O.isData3DTexture,si=ue.isDataArrayTexture||ue.isData3DTexture;if(O.isDepthTexture){let En=D.get(O),wr=D.get(ue),Vn=D.get(En.__renderTarget),yu=D.get(wr.__renderTarget);N.bindFramebuffer(U.READ_FRAMEBUFFER,Vn.__webglFramebuffer),N.bindFramebuffer(U.DRAW_FRAMEBUFFER,yu.__webglFramebuffer);for(let Tr=0;Tr<De;Tr++)Ya&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,D.get(O).__webglTexture,pe,Be+Tr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,D.get(ue).__webglTexture,Te,Tt+Tr)),U.blitFramebuffer(Oe,ze,Le,Ie,Xe,ht,Le,Ie,U.DEPTH_BUFFER_BIT,U.NEAREST);N.bindFramebuffer(U.READ_FRAMEBUFFER,null),N.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(pe!==0||O.isRenderTargetTexture||D.has(O)){let En=D.get(O),wr=D.get(ue);N.bindFramebuffer(U.READ_FRAMEBUFFER,qb),N.bindFramebuffer(U.DRAW_FRAMEBUFFER,Yb);for(let Vn=0;Vn<De;Vn++)Ya?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,En.__webglTexture,pe,Be+Vn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,En.__webglTexture,pe),si?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wr.__webglTexture,Te,Tt+Vn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wr.__webglTexture,Te),pe!==0?U.blitFramebuffer(Oe,ze,Le,Ie,Xe,ht,Le,Ie,U.COLOR_BUFFER_BIT,U.NEAREST):si?U.copyTexSubImage3D(pt,Te,Xe,ht,Tt+Vn,Oe,ze,Le,Ie):U.copyTexSubImage2D(pt,Te,Xe,ht,Oe,ze,Le,Ie);N.bindFramebuffer(U.READ_FRAMEBUFFER,null),N.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else si?O.isDataTexture||O.isData3DTexture?U.texSubImage3D(pt,Te,Xe,ht,Tt,Le,Ie,De,dt,Qe,xt.data):ue.isCompressedArrayTexture?U.compressedTexSubImage3D(pt,Te,Xe,ht,Tt,Le,Ie,De,dt,xt.data):U.texSubImage3D(pt,Te,Xe,ht,Tt,Le,Ie,De,dt,Qe,xt):O.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Te,Xe,ht,Le,Ie,dt,Qe,xt.data):O.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Te,Xe,ht,xt.width,xt.height,dt,xt.data):U.texSubImage2D(U.TEXTURE_2D,Te,Xe,ht,Le,Ie,dt,Qe,xt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Dt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,qe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ve),U.pixelStorei(U.UNPACK_SKIP_ROWS,dn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,vu),Te===0&&ue.generateMipmaps&&U.generateMipmap(pt),N.unbindTexture()},this.initRenderTarget=function(O){D.get(O).__webglFramebuffer===void 0&&X.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?X.setTextureCube(O,0):O.isData3DTexture?X.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?X.setTexture2DArray(O,0):X.setTexture2D(O,0),N.unbindTexture()},this.resetState=function(){P=0,R=0,L=null,N.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),n.unpackColorSpace=nt._getUnpackColorSpace()}}});function xb(t){let e=Math.max(0,(Math.min(1,Math.abs(t))-.6)/.4);return Math.sign(t)*e*e}function bb(t,{x:e,y:n,edgeX:i=0,edgeY:r=0},s){t.position.set(16*e,355-8*n,1476+1.25*n),t.rotation.set(Math.atan2(8*n,1850),Math.atan2(16*e,1800),-.0018*e,"YXZ");let a=i*s.side,o=-r*(r<0?s.up:84),l=t.position.z-s.plateZ;t.translateX(a),t.translateY(o);let c=t.projectionMatrix.copy(s.projection);return c.elements[8]-=a*c.elements[0]/l,c.elements[9]-=o*c.elements[5]/l,t.projectionMatrixInverse.copy(c).invert(),t.updateMatrixWorld(!0),new Ue().multiplyMatrices(c,t.matrixWorldInverse)}function q4(t,e,n,i,r){let s=globalThis.DeviceOrientationEvent;if(!t||!s||!globalThis.isSecureContext||!navigator.maxTouchPoints)return;let a=new un,o=new Qt,l=new W,c=Math.PI/180,u,h;function d(){u=void 0,i()}function p(){clearTimeout(h),globalThis.removeEventListener("deviceorientation",y),t.setAttribute("aria-pressed","false"),d()}function g(v){return Math.sign(v)*Math.min(1,Math.max(0,(Math.abs(v)-.017)/.24))}function y({alpha:v,beta:x,gamma:_}){if(document.hidden||!Number.isFinite(x)||!Number.isFinite(_))return;h&&(clearTimeout(h),h=void 0),a.set(x*c,_*c,(v??0)*c,"ZXY"),o.setFromEuler(a),u??=o.clone().invert(),l.set(0,0,1).applyQuaternion(o).applyQuaternion(u);let S=(screen.orientation?.angle??globalThis.orientation??0)*c,M=Math.cos(S),C=Math.sin(S);n(g(M*l.x+C*l.y),g(C*l.x-M*l.y))}function f(){t.hidden=e.matches,t.hidden&&p()}f(),e.addEventListener("change",f),document.addEventListener("visibilitychange",d),screen.orientation?screen.orientation.addEventListener("change",d):globalThis.addEventListener("orientationchange",d);async function m(){if(s.requestPermission&&await s.requestPermission()!=="granted"){r("Motion access is off. Allow it to use Tilt.");return}e.matches||(d(),t.setAttribute("aria-pressed","true"),globalThis.addEventListener("deviceorientation",y),h=setTimeout(()=>{p(),r("No motion data. Check your browser\u2019s motion settings.")},3500))}t.parentElement.addEventListener("action",async()=>{if(t.getAttribute("aria-pressed")==="true")return p();if(!(t.disabled||e.matches)){t.disabled=!0;try{await m()}catch{p(),r("Tilt is unavailable in this browser.")}finally{t.disabled=!1}}})}function _b(t,e,n,i){let r=matchMedia("(prefers-reduced-motion: reduce)"),s=new Me,a=new Me,o=new Me,l=new Me,c=0;function u(){s.set(0,0),o.set(0,0),r.matches&&(a.copy(s),l.copy(o)),e()}return q4(n,r,(h,d)=>{s.set(h,d).multiplyScalar(.7),o.copy(s),e()},u,i),t.addEventListener("pointermove",h=>{r.matches||h.pointerType!=="mouse"||(s.set(2*h.clientX/innerWidth-1,2*h.clientY/innerHeight-1).clampScalar(-1,1),o.set(xb(s.x),xb(s.y)),e())}),t.addEventListener("pointerleave",h=>{h.pointerType!=="touch"&&u()}),window.addEventListener("blur",u),r.addEventListener("change",u),h=>{let d=Math.min(.05,(h-c)/1e3);c=h;let p=1-Math.exp(-d*7);return a.lerp(s,p),l.lerp(o,p),a.distanceToSquared(s)+l.distanceToSquared(o)<1e-6?(a.copy(s),l.copy(o)):e(),{x:a.x,y:a.y,edgeX:l.x,edgeY:l.y}}}var Ef=Nt(()=>{Mr()});function wb(){let t=[];function e(n,i,r="",s=Mb,a=-1){t.push({x:n*St,y:i*St,width:(a<0?15.3:10)*St,label:r,tint:s,pad:a})}for(let n=0;n<8;n++)e(21.25+n*19.25,123.55);for(let n=0;n<25;n++){let i=Math.floor(n/5),r=n===20?[1,.41,.35]:Y4[n-10]||Mb;e(185.35+n%5*19.25,[26.75,46,65.25,104.3,123.55][i],$4[n],r)}for(let n=0;n<48;n++)e(17.2+n%12*13,150.65+Math.floor(n/12)*13,"",[.88,.885,.89],n);return{size:[282*St,ja],display:[11.8,20.1,154,85.75].map(n=>n*St),dial:[223.95,170.15,22.25].map(n=>n*St),keys:t}}var St,Bn,Di,Sb,ja,Mb,Y4,$4,pu=Nt(()=>{St=2.6382978723404253,Bn={lid:2.4,case:16.8,foot:1.8,wheel:12,key:3.1},Di=(Bn.lid+Bn.case)*St,Sb=Di+Bn.foot*St,ja=207*St,Mb=[.154,.158,.17],Y4=[[.25,.93,.83],[1,.93,.53],[.88,.57,.92],[.42,.84,.93]],$4=["Instrument|Parameters","Perform","File","Config","Master","Sample|Loader","Sample|Playback","Sample|Editor","Sample|Recorder","Song","Note","Instrument","FX1","FX2","Pattern","Play","Paste/Copy","Home/Insert","\u2191","Backspace/Delete","Rec","Shift","\u2190","\u2193","\u2192"]});function fu(t,e,n,i,r,s){let a=e+i,o=n+r;return t.moveTo(e+s,n),t.lineTo(a-s,n),t.quadraticCurveTo(a,n,a,n+s),t.lineTo(a,o-s),t.quadraticCurveTo(a,o,a-s,o),t.lineTo(e+s,o),t.quadraticCurveTo(e,o,e,o-s),t.lineTo(e,n+s),t.quadraticCurveTo(e,n,e+s,n),t}function Af({size:[t,e],display:[n,i,r,s],keys:a},o){let l=o?.38:1.2,c=l+(o?0:.52),u=fu(new Li,c,-e+c,t-2*c,e-2*c,10.3-c),h=Bn.lid*St,d=o?h:Di-h;if(o){u.holes.push(fu(new Pi,n-1.08,-i-s-1.08,r+2.16,s+2.16,2.2));for(let g of a){let y=g.width+(g.pad<0?2.35:1.1);u.holes.push(fu(new Pi,g.x-y/2,-g.y-y/2,y,y,g.pad<0?6:1.7))}}let p=new hr(u,{depth:d-2*l,bevelSize:l,bevelThickness:l,bevelSegments:3,curveSegments:5});return p.translate(0,0,l-(o?h:Di)),p}function Cf(t){let e=[],n=[],i=[],r=Bn.key/(t?10:15.3),s=t?.044:.125,a=[[.5,-.16,s],[.5,0,s],[.492,r-.042,s],[.489,r-.023,s-.003],[.481,r-.01,s-.011],[.468,r-.002,s-.021],[.461,r,s-.028],[.387,r,s-.031]],o=32;for(let[u,[h,d,p]]of a.entries())for(let g=0;g<o;g++){let y=Math.floor(g/8),f=Math.PI/2*(y+g%8/7),m=(y===0||y===3?1:-1)*(h-p)+p*Math.cos(f),v=(y<2?1:-1)*(h-p)+p*Math.sin(f);if(e.push(m,v,d),i.push(m+.5,v+.5),u){let x=(u-1)*o+g,_=(u-1)*o+(g+1)%o;n.push(x,_,_+o,x,_+o,x+o)}}let l=e.length/3;for(let u=0;u<o;u++)n.push(l-o+u,l-o+(u+1)%o,l);e.push(0,0,r),i.push(.5,.5);let c=new at;return c.setIndex(n),c.setAttribute("position",new Ne(e,3)),c.setAttribute("uv",new Ne(i,2)),c.computeVertexNormals(),c}function Tb(){let t=Bn.wheel/22.25,e=[[.28,-.04],[.28,.029],[.95,.029],[.985,.034],[.999,.047],[1,.057],[1,t-.025],[.998,t-.019],[.98,t-.002],[.974,t],[.01,t],[0,t]].map(([i,r])=>new Me(i,r)),n=new ps(e,384);return n.rotateX(Math.PI/2),n.computeVertexNormals(),n}function Eb(t){let[e,n]=t.size,i=document.createElement("canvas"),r=5;i.width=Math.ceil(e*r),i.height=Math.ceil(n*r);let s=i.getContext("2d");s.scale(r*St,r*St),s.fillStyle="white",s.beginPath(),s.arc(14.15,9.65,3.38,0,2*Math.PI),s.fill(),s.globalCompositeOperation="destination-out",s.beginPath(),s.moveTo(12.86,12.15),s.lineTo(12.86,8.06),s.lineTo(14.52,8.06),s.bezierCurveTo(16.6,8.06,16.6,11.09,14.5,11.09),s.lineTo(13.81,11.09),s.closePath(),s.fill(),s.globalCompositeOperation="source-over",s.font='500 6.6px "Helvetica Neue", Arial, sans-serif',s.translate(20.25,0),s.scale(52.55/s.measureText("Polyend Tracker +").width,1),s.fillText("Polyend Tracker +",0,11.95);let a=document.createElement("canvas");a.width=a.height=2048;let o=a.getContext("2d");return o.fillStyle=o.strokeStyle="white",t.keys.slice(0,33).forEach(({label:l},c)=>{if(!l)return;o.save(),o.translate(c%8*256+3,Math.floor(c/8)*256+4);let u="\u2191\u2192\u2193\u2190";if(u.includes(l))o.translate(128,128),o.rotate(u.indexOf(l)*Math.PI/2),o.lineWidth=4.4,o.beginPath(),o.moveTo(0,25),o.lineTo(0,-24),o.moveTo(-20,-4),o.lineTo(0,-24),o.lineTo(20,-4),o.stroke();else{let p=function(g,y,f,m,v=208){o.font=m+'px "Helvetica Neue",Arial,sans-serif',o.fillText(g,y,f,v)},[h,d]=l.split("/");if(d)o.textAlign="right",p(h,233,65,40),o.textAlign="left",p(d,24,214,40);else{let g=h.split("|");g.length>1&&p(g[0],24,167,36),p(g.at(-1),24,214,g[0]==="Instrument"&&g.length===2?36:40)}}o.restore()}),[new lr(i),new lr(a),K4()]}function Ab(t){let e=new an;t.add(e),e.rotation.x=Math.PI/2,e.rotation.y=Math.PI,e.position.set(744,0,0);let n=744/980,i=p=>(p-8.5)*n,r=p=>(51.35-p)*n,s=new hn({color:4211016}),a=new hn({color:1645084}),o=new hn({color:197637});function l(p,g,y,f,m){let v=new gt(new ei(y*n,y*n,f+1.2,64),m);v.rotation.x=Math.PI/2,v.position.set(i(p),r(g),f/2-.6),e.add(v)}function c(p,g,y,f,m,v,x){let _=fu(new Li,-y*n/2,-f*n/2,y*n,f*n,v*n),S=new gt(new hr(_,{depth:m+1.2,bevelEnabled:!1}),x);S.position.set(i(p),r(g),-1.2),e.add(S)}for(let p of[107,159.5,211.5,263.5,316])l(p,82.5,11.7,.21,o),l(p,82.5,10.8,1.06,s),l(p,82.5,9.2,1.39,a),l(p,82.5,6,1.41,o);l(924.5,79,12.6,.05,o),l(924.5,79,10.5,1.86,s),l(820.4,79,3,.01,o),c(387.5,88.6,42.5,7.6,.03,1.7,o),c(387.5,88.6,38.7,3.2,1.06,.8,s),c(872.1,87.8,32.5,13.2,.26,6,s),c(872.1,87.8,29.3,10.9,.33,5,o),c(872.1,87.8,21.7,2.5,.38,1,s);let u=document.createElement("canvas");u.width=2940,u.height=60;let h=u.getContext("2d");h.scale(3,3),h.fillStyle="#0b0b0c",h.font="14px Arial",h.textAlign="center";for(let[p,g]of[[107,"Out"],[159.5,"Line In"],[211.5,"Mic"],[263.5,"MIDI Out"],[316,"MIDI In"],[387.5,"Micro SD"],[872.1,"USB"],[924.5,"Power"]])h.fillText(g,p-8.5,15,g==="Micro SD"?74:48);let d=new gt(new Bt(744,20*n),new hn({map:new lr(u),transparent:!0,depthWrite:!1}));d.position.set(372,r(105),-.47),e.add(d)}function K4(){let e=new Uint8Array(1048576),n=808;function i(){return n=Math.imul(n,1664525)+1013904223>>>0,n>>>24}for(let s=0;s<512;s++){let a=i(),o=a;for(let l=0;l<512;l++){let c=4*(l+s*512);e[c]=i(),e[c+1]=i(),i()<10&&(o=i());let u=Math.min(1,(512-l)/12);e[c+2]=.82*(a+(o-a)*u)+.18*i(),e[c+3]=255}}let r=new ar(e,512,512);return r.wrapS=r.wrapT=ss,r.generateMipmaps=!0,r.minFilter=Mn,r.magFilter=jt,r.needsUpdate=!0,r}var Cb=Nt(()=>{Mr();pu()});var Ss,mu=Nt(()=>{Ss=`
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
`});function Rb(t,e,[n,i,r]){let[s,a,o,l]=t.display,c={lcd:{value:e},printing:{value:n},markings:{value:i},aperture:{value:new ot(s+o/2,-a-l/2,o,l)},size:{value:new Me(...t.size)},eye:{value:new W},toPlate:{value:new Ue},finishMap:{value:r},wheelFocus:{value:0},wheelCenter:{value:new Me(t.dial[0],-t.dial[1])}};function u(h,d={}){return new At({uniforms:c,vertexShader:Z4,fragmentShader:J4+h,...d})}return{uniforms:c,metal:u(Q4),enclosure:u(eP),caps:u(tP),encoder:u(nP),screen:u(rP),glass:u(sP,{transparent:!0,depthWrite:!1,blending:pr}),contact:u(iP,{transparent:!0,depthWrite:!1})}}var Z4,J4,Q4,eP,tP,nP,iP,rP,sP,Pb=Nt(()=>{Mr();mu();Z4=`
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
`,J4=Ss+`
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
`,Q4=`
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
`,eP=`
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
`,tP=`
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
`,nP=`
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
`,iP=`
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
`,rP=`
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
`,sP=`
  void main() {
    vec3 view=normalize(eye-p);
    float grazing=pow(max(0.,1.-abs(view.z)),2.);
    vec3 reflected = textureLod(lcd,tex,6.).rgb;
    float rim=boxDistance((tex-.5)*aperture.zw,aperture.zw*.5,1.);
    vec3 tint=textureLod(lcd,tex,3.).rgb;
    vec3 highlight=reflected*(.024+grazing*.4+.3*smoothstep(-1.,0.,rim));
    gl_FragColor=vec4(highlight+tint*.082,1.);
  }
`});function Lb(t,e,n,i,r){let[s,a,o,l]=t.display,[c,u,h]=t.dial,d=new sr,p=new an,g=new an;d.add(p),p.add(g),g.position.set(-372,ja/2,0);function y(C,P,R=0,L=0,q=0){let V=new gt(C,P);return V.position.set(R,-L,q),g.add(V),V}let f=Rb(t,e,Eb(t)),m=f.uniforms;m.studio={value:r},m.projectionTex={value:n};let v=new hn({color:"#050608"});y(Af(t,!0),f.metal),y(Af(t,!1),f.enclosure);for(let C of[20.5,261.5])for(let P of[18,189]){let R=y(new ei(3.15*St,2.4*St,Bn.foot*St,48),v,C*St,P*St,-Di-Bn.foot*St/2);R.rotation.x=Math.PI/2}Ab(g),y(new Jn(o+5,l+5,.4),v,s+o/2,a+l/2,-2.25),y(new Bt(o,l),f.screen,s+o/2,a+l/2,-1.82),y(new Bt(o+1,l+1),f.glass,s+o/2,a+l/2,-.28).renderOrder=2,y(Tb(),f.encoder,c,u).scale.setScalar(h);let _=[];function S(C,P,R,L=!1){let q=new wa(C,P,R.length),V=[],ie=[],B=[];return R.forEach(({x:Y,y:ne,width:de,pad:$,tint:ce,slot:ae},re)=>{let te=$>=0&&i.has($),j=L?de*1.45:de,H=new Ue().makeScale(j,j,j);H.setPosition(Y,-ne,L?.04:0),q.setMatrixAt(re,H),V.push(ae,0,0,0),ie.push(...ce),B.push(te?1:0)}),C.setAttribute("status",new Qn(new Float32Array(V),4)),C.setAttribute("resin",new Qn(new Float32Array(ie),3)),C.setAttribute("guide",new Qn(new Float32Array(B),1)),g.add(q),q}t.keys.forEach((C,P)=>_.push({...C,slot:C.pad>=0?-1:P})),S(Cf(!1),f.caps,_.slice(0,33));let M=S(Cf(!0),f.caps,_.slice(33));return _.push({x:c,y:u,width:2*h,pad:-1,tint:[0,0,0],slot:-2}),S(new Bt(1,1),f.contact,_,!0),{scene:d,pivot:p,root:g,uniforms:m,lights:M.geometry.getAttribute("guide")}}var Ib=Nt(()=>{Mr();Cb();Pb();pu()});var Rf,Db,Nb,Ub,Fb=Nt(()=>{mu();Rf=Ss+`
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
`,Db=Rf+`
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
  vec3 black=vec3(4.,6.,5.)/255.;
  vec3 col;
  {
    vec3 beam=max(spot(uv)-black,vec3(0.));
    vec3 bloom=textureLod(signalTex,uv,2.1).rgb*.16+
               textureLod(signalTex,uv,3.6).rgb*.12+
               textureLod(signalTex,uv,5.25).rgb*.076;
    // The final viewport supplies the raster. A second grid here would
    // produce interference as the camera moves relative to the projection.
    vec3 emit=beam*1.16+bloom*.63;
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
}`,Nb=Rf+`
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
}`,Ub=Rf+`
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
  // Short-range phosphor spill retains the source hue, even on the deck.
  vec3 core=textureLod(sceneTex,uv,1.45+blur).rgb;
  col+=max(vec3(0.),core-.08)*.12+max(vec3(0.),g1-.045)*.17+g2*.122+g3*.097;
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
}`});function kb(t,e){let n=new yt;n.anisotropy=4;let i,r=-1/0,s=0,a=1,o=l=>Ii.smoothstep(l,0,1);return function(c,u,h,d){if(i!==void 0&&c.name!==i&&h>=r+s&&(r=h,a=e.value,s=a>.04?360*Math.sqrt(a):0,s)){let v=d;d=n,n=v}i=c.name;let p=h-r,g=(c.samples-u*1470)/44100,y=c.samples/44100-c.fill[0].frame/30,f=Ii.clamp(y*.62,.24,.52),m=p<s;return t.value=m?n:d,e.value=m?a*(1-o(p/s)):o((p-s)/560)*(c.looping?1:o(g/f)),{signal:d,fading:p<s+560}}}function Ob(t){let n=new Float32Array(3750),i=7601;function r(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}for(let l=0;l<1250;l++)n.set([(r()-.5)*2360,r()*1600,r()*1180-416],l*3);let s=new at;s.setAttribute("position",new Ot(n,3));let a=new At({uniforms:{...t,seconds:{value:0},pixels:{value:1}},depthWrite:!1,transparent:!0,blending:pr,vertexShader:Ss+`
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
      }`}),o=new Ta(s,a);return o.frustumCulled=!1,o.renderOrder=3,o}var Bb=Nt(()=>{Mr();mu()});var zb={};Qb(zb,{stage:()=>aP});function aP(t,e){let n=new hu({canvas:t,antialias:!1,alpha:!1});t.dataset.engine="webgl";let i=dy(),r=new yt,s=new yt,a=new yt;r.anisotropy=4,a.anisotropy=8;let{scene:o,pivot:l,root:c,uniforms:u,lights:h}=Lb(wb(),a,r,new Set,!1),d=new kt;l.rotation.x=-Math.PI/2,d.position.set(0,355,1476),l.updateMatrixWorld(!0),u.toPlate.value.copy(c.matrixWorld).invert(),u.eye.value.copy(d.position).applyMatrix4(u.toPlate.value);let p=1870;d.near=100,d.far=4e3;let g={value:1};u.kitExposure={value:1},u.displayPower={value:new Me(1,1)},u.lcdFlow={value:new W(1,0,0)};let y={lcdFlow:u.lcdFlow,sourceLCD:{value:a},signalTex:u.projectionTex,kitExposure:u.kitExposure,displayPower:u.displayPower},f=kb(y.signalTex,g),m=Ob(y);o.add(m);let v=matchMedia("(prefers-reduced-motion: reduce)"),x,_=`varying vec2 uv0; varying vec3 worldP;
void main(){
  uv0=uv;
  worldP=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(worldP,1.);
}`;function S(ae,re,te){let j=new gt(ae,new At({vertexShader:_,fragmentShader:re,uniforms:te}));return o.add(j),j}let M=new Me(2060,1100),C=-448,P=(d.position.z-C)/p,R={projection:new Ue,plateZ:C},L=S(new Bt(M.x*P,M.y*P),Db,{signalTex:{value:r},previousTex:{value:s},extent:{value:M},displayPower:u.displayPower}),q=S(new Bt(24e3,2e3),Nb,y);q.rotation.x=-Math.PI/2,q.position.set(0,-Sb,560);let V=new on(1,1,{minFilter:Mn,generateMipmaps:!0,depthTexture:new cr(1,1)}),ie={value:0},B=new sr,Y=new gt(new Bt(2,2),new At({uniforms:{...y,blur:ie,worldFromClip:{value:new Ue},sceneTex:{value:V.texture},zBuffer:{value:V.depthTexture}},vertexShader:"varying vec2 uv0; void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Ub}));Y.frustumCulled=!1,B.add(Y);let ne=new Ci;function de(ae,re,te){let j=t.clientWidth,H=t.clientHeight,ee=ae?2150:1050,he=ae?8:Math.min(156,j*.12),J=Math.max(.1,Math.min((j-he)/(ae?1200:1530),(te-re)/ee)),w=j/J,T=H/J,z=Math.min(devicePixelRatio,Math.sqrt(235e4/(j*H)),3840/Math.max(j,H)),F=Math.max(1,Math.round(j*z)),b=Math.max(1,Math.round(H*z));n.setSize(F,b,!1);let A=Math.min(1.65,Math.sqrt(41e5/(F*b)),4096/Math.max(F,b));V.setSize(Math.ceil(F*A),Math.ceil(b*A)),m.material.uniforms.pixels.value=F*A/w,ie.value=Math.log2(F*A/w),d.aspect=w/T,d.fov=Ii.radToDeg(2*Math.atan(T/2/p)),d.updateProjectionMatrix();let k=(re+te)/2/J-ee/2+(ae?1525:415);d.projectionMatrix.elements[9]=(k-T/2)/(T/2),R.projection.copy(d.projectionMatrix);let I=p/(1476-ja/2),E=I-1/P,N=((H+te)/2-12)/J,K=k+(355+Di)*I;R.side=Ii.clamp((w/2-372*I-12)/E,0,132),R.up=Ii.clamp((N-K-7)/E,0,84);let D=ae?539:12,X=ae?1200:1562,Z=ae?2048:808;L.position.set(0,355+D*P,C),L.scale.set(X/1562,Z/808,1);let oe=(k-D)*J;e.place(ae,(j-X*J)/2,oe-Z*J/2,X*J,Z*J),ae&&Sl(t.closest("main"),oe,X*J,Z*J)}let $=-1,ce;return{resize:de,draw(ae,re,te,j,H,ee,he,J,w){let T=f(re,te,ee,r);u.displayPower.value.set(J.tube,J.fill),u.kitExposure.value=g.value*J.tube,r=T.signal,L.material.uniforms.signalTex.value=r;let z=m.material.uniforms.seconds;(he||w)&&!v.matches&&x!==void 0&&(z.value+=Math.min(.15,(ee-x)/1e3));let F=z.value,b=v.matches?0:w?1:.38;u.lcdFlow.value.set(1+b*(.36+.38*Math.sin(1.34*F)+.15*Math.sin(2.21*F)),b*(.28*Math.sin(.85*F)+.1*Math.sin(1.7*F)),b),x=ee,r.image&&r.image.width!==ae.width&&r.dispose(),s.image&&s.image.width!==ae.width&&(s.dispose(),$=-1),(ae!==r.image||ce!==re)&&(s.image=te>0&&$===te-1&&ce===re?r.image:ae,s.needsUpdate=!0,r.image=ae,r.needsUpdate=!0);let A=i(re,te,j);A&&(a.image=A,a.needsUpdate=!0),$=te,ce=re;let k=te*1470+735;h.array.fill(0);for(let[E,N,K]of re.notes){let D=k-E;if(D<-734||D>=7350||N<36||N>=84)continue;let X=N-36;if(re.mix.mask&1<<Math.floor(X/6))continue;let Z=(3-Math.floor(X/12))*12+X%12,oe=Math.min(1,1.38-D/5370)*Math.sqrt(K/127);h.setX(Z,Math.max(w?0:oe*J.fill,h.getX(Z)))}h.needsUpdate=!0;let I=bb(d,H,R);return u.eye.value.copy(d.position).applyMatrix4(u.toPlate.value),Y.material.uniforms.worldFromClip.value.copy(I).invert(),n.setRenderTarget(V),n.render(o,d),n.setRenderTarget(null),n.render(B,ne),T.fading}}}var Vb=Nt(()=>{Mr();Ib();pu();Fb();Ef();Bb();Nd();Dd()});var e_=Object.defineProperty,st=(t,e,n)=>()=>{if(n)throw n[0];try{return t&&(e=t(t=0)),e}catch(i){throw n=[i],i}},zg=(t,e)=>{for(var n in e)e_(t,n,{get:e[n],enumerable:!0})};function ji(t,e,n){let i=t.style.getPropertyValue(e),r=t.style.getPropertyPriority(e);t.style.setProperty(e,n);let s=t.style.getPropertyValue(e);return()=>{t.style.getPropertyValue(e)===s&&(i?t.style.setProperty(e,i,r):t.style.removeProperty(e))}}function Vg(t){if(!(typeof CSS>"u"||!CSS.registerProperty)){for(let e of t)if(!Zu.has(e)){Zu.add(e);try{CSS.registerProperty({name:e,syntax:"*",inherits:!1})}catch{}}}}function t_(t){if(lo.has(t))return lo.get(t);let e;for(let i=t;i&&!e;i=i.defaultView?.frameElement?.ownerDocument)e=i.head?.querySelector('meta[property="csp-nonce"]');if(!e)return null;let n=e.nonce||e.getAttribute("nonce")||"";return lo.set(t,n),n}function Ki(t,e,n){if(!t.head)return;let i=t.defaultView,r=t_(t);r===""&&i&&"adoptedStyleSheets"in t?(t.getElementById(e)?.remove(),i_(t,i,e,n)):n_(t,e,n,r)}function n_(t,e,n,i){let r=t.getElementById(e);if(r&&(!i||r.nonce===i)){if(co.get(r)===n)return;r.textContent!==n&&(r.textContent=n),co.set(r,n);return}let s=t.createElement("style");if(s.id=e,i&&(s.nonce=i),s.textContent=n,co.set(s,n),r){r.replaceWith(s);return}let a=t.head.querySelectorAll(':scope > style[id^="ui-sdk-"]');a.length?a[a.length-1].after(s):t.head.prepend(s)}function i_(t,e,n,i){let r=Ju().get(t);r||Ju().set(t,r=new Map);let s=r.get(n);s||r.set(n,s={sheet:new e.CSSStyleSheet,css:""}),s.css!==i&&(s.sheet.replaceSync(i),s.css=i),t.adoptedStyleSheets.includes(s.sheet)||(t.adoptedStyleSheets=[...t.adoptedStyleSheets,s.sheet])}function Gg(t){Ki(t,"ui-sdk-hidden",Hg)}function Bh(t){typeof window>"u"||(performance.getEntriesByType("paint").length?Rs?Rs.push(t):(Rs=[t],(window.requestIdleCallback??setTimeout)(()=>{let e=Rs;Rs=void 0,e.forEach(n=>n())})):t())}function r_(t){let e,n=requestAnimationFrame(()=>{e=setTimeout(t)});return()=>{cancelAnimationFrame(n),clearTimeout(e)}}var Zu,Ju,lo,co,Hg,Rs,ea,zh,qt=st(()=>{Zu=new Set,Ju=()=>globalThis[Symbol.for("ui-sdk.styles@1")]??=new WeakMap,lo=new WeakMap,co=new WeakMap,Hg='@layer ui-sdk { :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important } }',ea=new WeakSet,zh="position:absolute;inset:0;width:1px;height:1px;margin:0;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap"});function He(t,e,n,i){return t.addEventListener(e,n,i),()=>t.removeEventListener(e,n,i)}function s_(t,e,n,i=!1){let r=Qu.get(t);r||Qu.set(t,r=new Map);let s=i?`${e} capture`:e,a=r.get(s);if(!a){let u=new Set;a={listeners:u,dispatch:h=>{for(let d of[...u])if(u.has(d))try{d(h)}catch(p){typeof reportError=="function"?reportError(p):setTimeout(()=>{throw p})}}},r.set(s,a),t.addEventListener(e,a.dispatch,i)}let{listeners:o,dispatch:l}=a,c=n;return o.add(c),()=>{o.delete(c),!o.size&&r.get(s)===a&&(r.delete(s),t.removeEventListener(e,l,i))}}function Vr(t){let e="nativeEvent"in t?t.nativeEvent:t;return e.isComposing===!0||e.keyCode===229}var Qu,Ht=st(()=>{Qu=new WeakMap}),Wg={};zg(Wg,{announce:()=>jg,prepareAnnouncements:()=>o_,setAnnouncer:()=>a_});function a_(t){Lo=t}function eh(t,e){let n=th.get(t);n||th.set(t,n={});let i=n[e];if(i?.isConnected)return i;let r=t.createElement("div");return r.setAttribute("role",e==="assertive"?"alert":"status"),r.setAttribute("aria-live",e),r.setAttribute("aria-atomic","true"),r.setAttribute("data-ui-sdk-announcer",e==="assertive"?"assertive":""),r.style.cssText=`${zh};position:fixed`,t.body.append(r),n[e]=r,r}function o_(t){Lo||!t.body||(eh(t,"polite"),eh(t,"assertive"))}function jg(t,{priority:e="polite",doc:n=typeof document>"u"?void 0:document}={}){if(!t)return;if(Lo)return Lo(t,e);if(!n?.body)return;let i=eh(n,e);i.textContent="";let r=nh.get(i)??{};nh.set(i,r),clearTimeout(r.pending),clearTimeout(r.clearing),r.pending=setTimeout(()=>{i.textContent=t,r.clearing=setTimeout(()=>{i.textContent=""},7e3)},100)}var th,Lo,nh,Xg=st(()=>{qt(),th=new WeakMap,nh=new WeakMap});function Io(){return vt&&(/iP(hone|ad|od)/.test(navigator.platform)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)}function l_(){return vt&&/Android/i.test(navigator.userAgent)}function Vh(t){return!!t&&vt&&getComputedStyle(t).direction==="rtl"}function qg(t,e){return typeof CSS<"u"&&typeof CSS.supports=="function"&&CSS.supports(t,e)}var vt,Wt=st(()=>{vt=typeof window<"u"&&typeof document<"u"});function Gh(t,e=!1){return t==="start"||t==="inline-start"?e?"right":"left":t==="end"||t==="inline-end"?e?"left":"right":t}var Yg,Hh,Wh=st(()=>{Yg=t=>t==="start"||t==="end"||t==="inline-start"||t==="inline-end",Hh={top:"bottom",bottom:"top",left:"right",right:"left"}});function $g(t){return t.towardMore?!t.atLargest&&t.expandOnScroll?"sheet":"scroll":t.scrollAtStart?"sheet":"scroll"}var Kg=st(()=>{});function c_(t,e){return t*e/(1-e)}function Bf(t){let{extent:e,velocity:n,candidates:i}=t;if(Math.abs(n)<t.minFlingVelocity)return Ur(i,e);let r=e+c_(n,t.rate),s=u_(i,e,Math.sign(n)),a=Ur(i,r);return(n>0?i[a]<=e+.5:i[a]>=e-.5)&&s!==-1&&(a=s),!t.skipSnapPoints&&s!==-1&&(a=n>0?Math.min(a,s):Math.max(a,s)),a}function Ur(t,e){let n=0;for(let i=1;i<t.length;i++)Math.abs(t[i]-e)<Math.abs(t[n]-e)&&(n=i);return n}function u_(t,e,n){if(n>0)return t.findIndex(i=>i>e+.5);for(let i=t.length-1;i>=0;i--)if(t[i]<e-.5)return i;return-1}var jh=st(()=>{});function zf(t,e,n=sl){return t<=0?0:(1-1/(t*n/e+1))*e}function ih(t,e,n=sl){return t<=0?0:(1/(1-Math.min(t/e,.999999))-1)*e/n}function h_(t,e,n=sl){if(t<=0)return 1;let i=t*n/e+1;return n/(i*i)}var sl,d_=st(()=>{sl=.55});function Xh(t,e,n,i){let r=2*Math.PI/(t*1e3),s=e;return Math.abs(s-1)<1e-6?f_(r,n,i):s<1?p_(r,s,n,i):m_(r,s,n,i)}function p_(t,e,n,i){let r=e*t,s=t*Math.sqrt(1-e*e),a=(i+r*n)/s;return{position:o=>Math.exp(-r*o)*(n*Math.cos(s*o)+a*Math.sin(s*o)),velocity:o=>{let l=Math.cos(s*o),c=Math.sin(s*o);return Math.exp(-r*o)*((a*s-r*n)*l-(n*s+r*a)*c)}}}function f_(t,e,n){let i=n+t*e;return{position:r=>Math.exp(-t*r)*(e+i*r),velocity:r=>Math.exp(-t*r)*(i-t*(e+i*r))}}function m_(t,e,n,i){let r=Math.sqrt(e*e-1),s=-t*(e+r),a=-t*(e-r),o=(i-s*n)/(a-s),l=n-o;return{position:c=>o*Math.exp(a*c)+l*Math.exp(s*c),velocity:c=>o*a*Math.exp(a*c)+l*s*Math.exp(s*c)}}function Zg(t,{positionTolerance:e=.5,velocityTolerance:n=.02,step:i=1,limit:r=1e4}={}){for(let s=0;s<=r;s+=i)if(Math.abs(t.position(s))<=e&&Math.abs(t.velocity(s))<=n)return s;return r}function Jg(t,e,n,i,r=1e3/120){let s=n-e;if(Math.abs(s)<1e-6)return"linear";let a=[];for(let o=0;o<i;o+=r)a.push(g_(1+t.position(o)/s));return a.push("1"),`linear(${a.join(", ")})`}function g_(t){return String(Math.round(t*1e4)/1e4)}var qh=st(()=>{});function Gt(t,e){return{phase:"idle",extent:t,restingIndex:e}}function Qg(t,e,n){switch(e.type){case"down":return v_(t,e,n);case"move":return y_(t,e,n);case"up":return __(t,e,n);case"settled":return M_(t);case"rest":return S_(t,e,n);case"snap-to":return w_(t,e,n);case"nudge":return T_(t,e,n);case"close":return li(t,n,{targetIndex:-1,motion:Yh(t,e.time),time:e.time,reason:"imperative",outcome:{type:"dismiss",reason:"imperative"}})}}function Yh(t,e){if(t.phase!=="settling")return{extent:t.extent,velocity:0};let n=Xh(t.response,t.dampingRatio,t.from-t.to,t.velocity),i=Math.max(0,e-t.startTime);return{extent:t.to+n.position(i),velocity:n.velocity(i)}}function v_(t,e,n){let i=e.pointer==="mouse"?n.physics.mouseSlop:n.physics.touchSlop;if(t.phase==="idle"&&t.restingIndex>=0)return{state:{...t,phase:"pending",originX:e.x,originY:e.y,slop:i},effects:Xt};if(t.phase!=="settling")return{state:t,effects:Xt};let{extent:r}=Yh(t,e.time);return{state:{phase:"dragging",extent:r,restingIndex:t.restingIndex,anchorY:e.y,anchorExtent:E_(r,n),lastY:e.y,isScrollingContent:!1,resume:t.targetIndex>=0?{index:t.targetIndex,x:e.x,y:e.y,slop:i}:void 0},effects:[{type:"move",extent:r}]}}function y_(t,e,n){return t.phase==="pending"?x_(t,e,n):t.phase==="scrolling"&&n.contentScroll?n.contentScroll.move(t,e):t.phase==="dragging"?b_(t,e,n):{state:t,effects:Xt}}function x_(t,e,n){let i=e.x-t.originX,r=e.y-t.originY;if(Math.max(Math.abs(i),Math.abs(r))<t.slop)return{state:t,effects:Xt};if(Math.abs(i)>Math.abs(r))return{state:Gt(t.extent,t.restingIndex),effects:Xt};let s=n.contentScroll?.claim(t,e,r<0,n);if(s)return{state:s,effects:Xt};let a={...e0(t,t.originY+Math.sign(r)*t.slop),lastY:e.y},o=t0(a.anchorExtent+(a.anchorY-e.y),n);return{state:{...a,extent:o},effects:[{type:"move",extent:o}]}}function e0(t,e){return{phase:"dragging",extent:t.extent,restingIndex:t.restingIndex,anchorY:e,anchorExtent:t.extent,lastY:e,isScrollingContent:!1}}function b_(t,e,n){let{resume:i}=t,r=i&&Math.max(Math.abs(e.x-i.x),Math.abs(e.y-i.y))>=i.slop?{...t,resume:void 0}:t,s=r.lastY-e.y,a=r.isScrollingContent?{anchorY:r.lastY,anchorExtent:r.extent}:r,o=a.anchorExtent+(a.anchorY-e.y),l=n.contentScroll?.drag(r,e,s,o,n);if(l)return l;let c=t0(o,n);return{state:{...r,anchorY:a.anchorY,anchorExtent:a.anchorExtent,extent:c,lastY:e.y,isScrollingContent:!1},effects:[{type:"move",extent:c}]}}function __(t,e,n){if(t.phase==="pending"||t.phase==="scrolling")return{state:Gt(t.extent,t.restingIndex),effects:Xt};if(t.phase!=="dragging")return{state:t,effects:Xt};if(t.resume)return li({...t,restingIndex:t.resume.index},n,{targetIndex:t.resume.index,motion:{extent:t.extent,velocity:0},time:e.time,reason:"imperative"});let i=n.contentScroll?.release(t,e,n);if(i)return i;let r=-e.velocity*A_(t.extent,n),s=[0,...n0(n)],a=n.physics,o={candidates:s,rate:a.projectionRate,minFlingVelocity:a.minFlingVelocity,skipSnapPoints:a.skipSnapPoints},l=Bf({...o,extent:t.extent,velocity:r}),c={motion:{extent:t.extent,velocity:r},time:e.time,reason:"swipe"};if(n.dismissible)return l>0?li(t,n,{...c,targetIndex:l-1}):li(t,n,{...c,targetIndex:-1,outcome:{type:"dismiss",reason:"swipe"}});let u=t.anchorExtent+(t.anchorY-t.lastY),h=Bf({...o,extent:u,velocity:-e.velocity})===0,d=Math.max(0,l-1);return h?li(t,n,{...c,targetIndex:0,outcome:{type:"attempt-dismiss",reason:"swipe"}}):li(t,n,{...c,targetIndex:d})}function M_(t){return t.phase!=="settling"?{state:t,effects:Xt}:{state:Gt(t.to,t.targetIndex),effects:Xt}}function S_(t,e,n){if(e.extent<1&&n.dismissible)return{state:Gt(0,-1),effects:[{type:"dismiss",reason:"swipe"}]};let i=Ur(n0(n),e.extent),r=i===t.restingIndex?[]:[{type:"snap",id:n.snapPoints[i].id,reason:"swipe"}];return{state:Gt(e.extent,i),effects:r}}function w_(t,e,n){let i=n.snapPoints.findIndex(r=>r.id===e.id);return i===-1||t.phase==="dragging"?{state:t,effects:Xt}:li(t,n,{targetIndex:i,motion:Yh(t,e.time),time:e.time,reason:e.reason})}function T_(t,e,n){return t.phase!=="idle"||t.restingIndex<0?{state:t,effects:Xt}:li(t,n,{targetIndex:t.restingIndex,motion:{extent:t.extent,velocity:-i0},time:e.time,reason:"imperative"})}function li(t,e,n){let{targetIndex:i,motion:r,time:s,reason:a}=n,o=e.physics,l=i<0?0:e.snapPoints[i].extent,c=Math.abs(r.velocity)>=o.minFlingVelocity?o.momentumDampingRatio:o.dampingRatio,u={phase:"settling",extent:r.extent,restingIndex:t.restingIndex,targetIndex:i,from:r.extent,to:l,velocity:r.velocity,response:o.response,dampingRatio:c,startTime:s},h=[{type:"settle",from:r.extent,to:l,velocity:r.velocity,response:o.response,dampingRatio:c}];return i>=0&&i!==t.restingIndex&&h.push({type:"snap",id:e.snapPoints[i].id,reason:a}),n.outcome&&h.push(n.outcome),{state:u,effects:h}}function t0(t,e){let n=Vs(e),{coefficient:i,dimension:r}=$h(e);if(t>n)return n+zf(t-n,r,i);if(e.dismissible)return Math.max(0,t);let s=e.snapPoints[0].extent;return t<s?s-zf(s-t,r,i):t}function E_(t,e){let n=Vs(e),{coefficient:i,dimension:r}=$h(e);if(t>n)return n+ih(t-n,r,i);let s=e.snapPoints[0].extent;return!e.dismissible&&t<s?s-ih(s-t,r,i):t}function $h(t){return{coefficient:t.physics.rubberBand,dimension:t.physics.rubberBandDimension??t.dimension}}function A_(t,e){let{coefficient:n,dimension:i}=$h(e),r=Vs(e),s=e.snapPoints[0].extent,a=t>r?t-r:!e.dismissible&&t<s?s-t:0;return a<=0?1:h_(ih(a,i,n),i,n)}function Vs(t){return t.snapPoints[t.snapPoints.length-1].extent}function n0(t){return t.snapPoints.map(e=>e.extent)}var Xt,i0,Kh=st(()=>{jh(),d_(),qh(),Xt=[],i0=1}),Mu,r0,C_=st(()=>{Kg(),Kh(),Mu=[],r0={claim(t,e,n,i){if(!(!e.scroll||$g({towardMore:n,scrollAtStart:e.scroll.atStart,atLargest:t.extent>=Vs(i)-.5,expandOnScroll:i.expandOnScroll})!=="scroll"))return{phase:"scrolling",extent:t.extent,restingIndex:t.restingIndex,lastY:e.y}},move(t,e){return e.y>t.lastY&&e.scroll?.atStart?{state:e0(t,e.y),effects:Mu}:{state:{...t,lastY:e.y},effects:Mu}},drag(t,e,n,i,r){let s=e.scroll;if(!s)return;if(t.isScrollingContent&&(n>0?!s.atEnd:!s.atStart)){let l=[{type:"scroll",delta:n}];return{state:{...t,lastY:e.y},effects:l}}let a=Vs(r);if(!(n>0&&i>a&&t.extent<=a&&!s.atEnd))return;let o=[{type:"scroll",delta:i-a}];return t.extent!==a&&o.unshift({type:"move",extent:a}),{state:{...t,extent:a,anchorY:e.y,anchorExtent:a,lastY:e.y,isScrollingContent:!0},effects:o}},release(t,e,n){if(!t.isScrollingContent)return;let i=n.snapPoints.length-1,r=[{type:"fling-scroll",velocity:-e.velocity}];return t.restingIndex!==i&&r.push({type:"snap",id:n.snapPoints[i].id,reason:"swipe"}),{state:Gt(t.extent,i),effects:r}}}}),uo,R_=st(()=>{uo={ios:{response:.34,dampingRatio:1,momentumDampingRatio:.88,projectionRate:.99,minFlingVelocity:.5,skipSnapPoints:!0,rubberBand:1.9,rubberBandDimension:24,touchSlop:8,mouseSlop:4,dim:.2,velocityHorizon:70}}});function P_(t){return String(t)}function L_(t,e){if(typeof t=="number")return t<=1?t*e.container:t;if(t==="content")return e.content;let n=parseFloat(t);return t.endsWith("rem")?n*e.rootFontSize:t.endsWith("%")?n/100*e.container:t.endsWith("px")?n:NaN}function I_(t,e){let n=t.map((r,s)=>({value:r,index:s,extent:Math.min(L_(r,e),e.content)})).filter(r=>r.extent>0).sort((r,s)=>r.extent-s.extent||r.index-s.index),i=[];for(let r of n){let s=P_(r.value),a=i[i.length-1];if(a&&r.extent-a.extent<1){a.ids.push(s),r.index>a.index&&Object.assign(a,{id:s,value:r.value,index:r.index}),a.extent=Math.max(a.extent,r.extent);continue}i.push({id:s,value:r.value,extent:Math.round(r.extent*100)/100,ids:[s],index:r.index})}return i.map(({index:r,...s})=>s)}function Lr(t,e){if(e==null)return-1;let n=String(e);return t.findIndex(i=>i.ids.includes(n))}function D_(t,e,n){let i=Lr(t,n),r=Lr(t,e);return i>=0&&r>=0&&r<=i}var N_=st(()=>{});function Vf(t){let e=t;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e?.tagName?e.isContentEditable||e.tagName==="TEXTAREA"||e.tagName==="IFRAME"?!0:e.tagName==="INPUT"&&!s0.has(e.type):!1}var s0,U_=st(()=>{s0=new Set(["button","checkbox","color","file","hidden","image","radio","range","reset","submit"])});function F_(t){let e={width:0,height:0},n=t.matchMedia?.("(any-pointer: coarse)"),i=t.matchMedia?.("(pointer: fine)"),r=t.outerHeight;return(s,a)=>{let o={width:s.width*s.scale,height:s.height*s.scale};t.outerHeight!==r&&(r=t.outerHeight,i?.matches&&Math.abs(o.width-e.width)<=1&&(e=o));let l=a?.type==="focusout"&&Vf(a.relatedTarget);return n&&!n.matches?0:!Vf(t.document.activeElement)&&!l?(a?.type.startsWith("focus")||(e=o),0):(Math.abs(o.width-e.width)>1&&(e={width:o.width,height:s.layoutHeight*s.scale}),Math.max(0,Math.round((e.height-o.height)/s.scale)))}}function k_(t,e,n){return n>0||a0(t,e,0)>0}function a0(t,e,n){let i=Math.max(0,e.layoutHeight-e.offsetTop-e.height);return Math.abs(e.height-e.layoutHeight)<=1&&rh.set(t,e.scale),n>0?Math.round(Math.min(n,i)):e.scale>(rh.get(t)??1)+.01?0:Math.round(i)}function o0(t,e){let n=t.ownerDocument.defaultView,i=n?.visualViewport;if(!n||!i)return()=>{};let r=null,s=(c,u)=>{let h=`${u}px`;t.style.getPropertyValue(c)!==h&&t.style.setProperty(c,h)},a=(c,u)=>{let h=a0(n,c,0),d=r!==null&&h!==r;r=h,d&&e?.before(),s("--keyboard-inset",h),s("--visual-viewport-width",Math.round(c.width)),s("--visual-viewport-height",Math.round(c.height)),s("--visual-viewport-top",Math.round(c.offsetTop)),t.toggleAttribute("data-keyboard",k_(n,c,u)),d&&e?.after()},o=Us.get(n),l=B_(n,a,o&&o.layoutHeight-o.offsetTop-o.height<=1?o:al(n,i));return()=>{l();for(let c of["--keyboard-inset","--visual-viewport-width","--visual-viewport-height","--visual-viewport-top"])t.style.removeProperty(c);t.removeAttribute("data-keyboard")}}function al(t,e){return{width:e.width,layoutHeight:t.innerHeight,height:e.height,offsetTop:e.offsetTop,scale:e.scale}}function l0(t){let e=t.visualViewport;return e?al(t,e):{width:t.innerWidth,layoutHeight:t.innerHeight,height:t.innerHeight,offsetTop:0,scale:1}}function O_(t,e){let n=new Set,i=F_(t),r={followers:n,height:0,stop:()=>{}},s=(c,u)=>{let h=i(c,u);r.height=h;for(let d of n)d(c,h,u)},a=c=>s(l0(t),c),o=t.visualViewport,l=o?V_(t,o,s):()=>{};return t.addEventListener("resize",a),t.document.addEventListener("focusin",a),t.document.addEventListener("focusout",a),r.stop=()=>{l(),t.removeEventListener("resize",a),t.document.removeEventListener("focusin",a),t.document.removeEventListener("focusout",a),Do.delete(t)},r.height=i(e),Do.set(t,r),r}function B_(t,e,n=l0(t)){let i=Do.get(t)??O_(t,n),{followers:r,stop:s}=i;return r.add(e),e(n,i.height),()=>{r.delete(e)&&!r.size&&s()}}function z_(t,e){let n=new Set,i=s=>{let a=al(t,e);for(let o of n)o(a,s)};e.addEventListener("resize",i),e.addEventListener("scroll",i);let r={followers:n,stop:()=>{e.removeEventListener("resize",i),e.removeEventListener("scroll",i),No.delete(e)}};return No.set(e,r),r}function V_(t,e,n){let{followers:i,stop:r}=No.get(e)??z_(t,e);return i.add(n),()=>{i.delete(n)&&!i.size&&r()}}function G_(t){let e=t?.visualViewport;!t||!e||Us.has(t)||(Us.set(t,al(t,e)),setTimeout(()=>Us.delete(t)))}var rh,Do,No,Us,Zh=st(()=>{U_(),rh=new WeakMap,Do=new WeakMap,No=new WeakMap,Us=new WeakMap});function Gf(t,e){return Gh(t,Yg(t)?Vh(e):!1)}function Er(t,e,n,i){let r=vn(t);return i.y=(r?n:e)*Jh(t),i.x=r?e:n,i}function $a(t,e){let n=`${Math.round(e*Jh(t)*100)/100}px`;return vn(t)?`0 ${n}`:`${n} 0`}function H_(t,e){return vn(e)?t.offsetHeight:t.offsetWidth}function W_(t,e,n){let i=c0(t,e,n);if(!i)return null;let{start:r,end:s}=X_(i,n);return{atStart:r,atEnd:s,area:i}}function c0(t,e,n){let i=e.ownerDocument.defaultView;if(!i||!(t instanceof Element)||!e.contains(t))return null;let r=vn(n);for(let s=t;s&&s!==e.parentElement;s=s.parentElement){if(!(r?s.scrollHeight>s.clientHeight+1:s.scrollWidth>s.clientWidth+1)||!(s instanceof HTMLElement))continue;let a=r?i.getComputedStyle(s).overflowY:i.getComputedStyle(s).overflowX;if(/auto|scroll/.test(a))return s}return null}function j_(t,e){if(vn(e)){let s=t.scrollHeight-t.clientHeight;return{position:e==="bottom"?t.scrollTop:s-t.scrollTop,max:s}}let n=t.scrollWidth-t.clientWidth,i=Math.abs(t.scrollLeft),r=Vh(t)?n-i:i;return{position:e==="right"?r:n-r,max:n}}function X_(t,e){let{position:n,max:i}=j_(t,e);return{start:n<=.5,end:n>=i-1}}function Hf(t,e,n){if(vn(e))t.scrollTop+=e==="bottom"?n:-n;else{let i=e==="right"?n:-n;t.scrollLeft+=Vh(t)?-i:i}}var vn,Jh,u0=st(()=>{Wt(),Wh(),vn=t=>t==="bottom"||t==="top",Jh=t=>t==="bottom"||t==="right"?1:-1});function Qh(t,e){e>performance.now()?t.pause():t.startTime=e}function h0(t,e){t.requestAnimationFrame(()=>t.requestAnimationFrame(e))}function Su(t){return t==="bottom"?-rn:-32}function d0(t,e){let n=[];for(let i=0;i<t.duration;i+=1e3/60)n.push(e(t.extentAt(i)));return n.push(e(t.extentAt(t.duration))),n}function p0(t,e,n){let i=n?m0:f0,r=o=>1-(1-o)**3,s=o=>Math.min(1,Math.max(0,o/i)),a=Math.max(t,e);return{duration:i,easing:"cubic-bezier(0.33, 1, 0.68, 1)",extentAt:n?o=>{let l=s(o);return l===1?e:a*(t<e?l:1-l)}:o=>t+(e-t)*r(s(o))}}function Gs(t,e){let n=Object.entries(e).map(([i,r])=>ji(t,i,r));return()=>n.forEach(i=>i())}var ed,rn,f0,m0,ol=st(()=>{qt(),ed=1e3,rn=120,f0=200,m0=150});function q_(t,e,n=-1){let i=n<0?0:e[n],r=n<0?e[0]:e[n+1];return r===void 0||r<=i?t>i?1:0:ll((t-i)/(r-i))}function Y_(t,e){let n=e[e.length-1],i=e.length>1?e[e.length-2]:0;return n<=i?t>=n?1:0:ll((t-i)/(n-i))}function $_(t,e){let n=e[e.length-1];return n>0?ll(t/n):0}var ll,K_=st(()=>{ll=t=>Math.max(0,Math.min(1,t))});function g0(t){let e=t.defaultView?.CSS;if(!(Fo.has(t)||!e?.registerProperty)){Fo.add(t);for(let n of Uo)try{e.registerProperty({name:n,syntax:"<number>",inherits:!1,initialValue:"0"})}catch{}}}function Z_(){typeof document<"u"&&!Fo.has(document)&&Bh(()=>g0(document))}function J_(t){g0(t.sheet.ownerDocument);let e=[1],n=-1,i=[],r=new Map,s={dim:0,progress:0,expand:0},a;function o(P){e=P.snapExtents.length?P.snapExtents:[1],n=P.undimmedIndex}function l(P,R=s){return R.dim=Fs(q_(P,e,n)),R.progress=Fs($_(P,e)),R.expand=Fs(Y_(P,e)),R}let c=!1;function u(P,{rest:R=!1}={}){if(!c){S(),l(P),h(s.dim),g(t.sheet,s),p(s.progress);for(let L of t.outlets())g(L.el,s),L.keyframes&&y(L,s.expand,R);R&&t.themeColor?.(s.dim)}}function h(P){let R=t.backdrop();R&&(R.style.opacity=String(P));let L=d();L&&(L.currentTime=P*1e3)}function d(){return!t.dimmed||a||(a=t.dimmed.animate({opacity:[0,1]},{...ah,duration:1e3,fill:"both"}),a.pause(),a.currentTime=0),a}function p(P){let R=t.ancestors();for(let L=0;L<R.length;L++)R[L].style.setProperty("--drawer-stack",String(L+P))}function g(P,{dim:R,progress:L,expand:q}){P.style.setProperty("--drawer-progress",String(L)),P.style.setProperty("--drawer-dim",String(R)),P.style.setProperty("--drawer-expand",String(q))}function y(P,R,L){let q=r.get(P.el);q||(q=P.el.animate(oh(P.keyframes),{duration:1e3,fill:"both"}),q.pause(),r.set(P.el,q)),q.currentTime=R*1e3,L&&(q.commitStyles?.(),q.cancel(),r.delete(P.el))}function f(P){if(c)return;if(S(),M(),!cl())return u(P.type==="settle"?P.extentAt(P.duration):0,{rest:!0});let R=x(P);d();let L=P.type==="settle"?{duration:Math.max(1,P.duration),fill:"both"}:{timeline:P.timeline,fill:"both"},q=(Y,ne,de,$)=>{let ce=Y.animate(ne,{...L,...$,easing:Q_(de)});P.type==="settle"&&Qh(ce,P.startTime),i.push(ce)},V=t.backdrop();V&&q(V,{opacity:[0,1]},R.dim),t.dimmed&&q(t.dimmed,{opacity:[0,1]},R.dim,ah),m(t.sheet,R,q),t.ancestors().forEach((Y,ne)=>q(Y,{"--drawer-stack":[ne,ne+1]},R.progress));for(let Y of t.outlets())m(Y.el,R,q),Y.keyframes&&q(Y.el,oh(Y.keyframes),R.expand);if(P.type!=="settle")return;let ie=P.extentAt(P.duration);v(ie);let B=i;B[0]&&(B[0].onfinish=()=>i===B&&S())}function m(P,R,L){L(P,{"--drawer-progress":[0,1]},R.progress),L(P,{"--drawer-dim":[0,1]},R.dim),L(P,{"--drawer-expand":[0,1]},R.expand)}function v(P){let R=l(P,{dim:0,progress:0,expand:0});h(R.dim),g(t.sheet,R),p(R.progress);for(let L of t.outlets())if(g(L.el,R),!!L.keyframes)for(let[q,V]of Object.entries(L.keyframes)){let ie=V[R.expand>=.5?V.length-1:0];L.el.style.setProperty(Wf(q),String(ie))}t.themeColor?.(R.dim)}function x(P){let R={dim:[],progress:[],expand:[]},L={dim:0,progress:0,expand:0},q=P.type==="settle"?Math.max(2,Math.ceil(P.duration/sh)+1):61;for(let V=0;V<q;V++){let ie=V/(q-1),B=P.type==="settle"?P.extentAt(Math.min(P.duration,V*sh)):P.extentAt(ie);l(B,L),R.dim.push(L.dim),R.progress.push(L.progress),R.expand.push(L.expand)}return R}function _(P){for(let R of i)R.startTime=P}function S(){if(i.length){for(let P of i)P.cancel();i=[]}}function M(){for(let P of r.values())P.cancel();r.clear()}function C(){c=!0,S(),M(),t.backdrop()?.style.removeProperty("opacity"),a?.cancel();for(let P of Uo.slice(0,3))t.sheet.style.removeProperty(P);for(let P of t.outlets()){for(let R of Uo.slice(0,3))P.el.style.removeProperty(R);for(let R of Object.keys(P.keyframes??{}))P.el.style.removeProperty(Wf(R))}}return{configure:o,compute:l,apply:u,play:f,sync:_,follow:f,stop:S,destroy:C}}function Q_(t){return`linear(${t.map(Fs).join(", ")})`}function Wf(t){return t.startsWith("--")?t:t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}var sh,Uo,Fo,cl,Fs,ah,oh,ul=st(()=>{K_(),Wt(),qt(),ol(),sh=1e3/60,Uo=["--drawer-progress","--drawer-dim","--drawer-expand","--drawer-stack"],Fo=new WeakSet,cl=()=>qg("animation-timing-function","linear(0, 1)"),Fs=t=>Math.round(t*1e4)/1e4,ah={pseudoElement:"::backdrop"},oh=t=>t});function eM(t,e,n=0,i=t.length){let r=i-n;if(r<2)return 0;let s=t[i-1];if(r<4)return jf(t,e,n,i);let a=0,o=0,l=0,c=0,u=0,h=0,d=0,p=0;for(let y=n;y<i;y++){let f=t[y]-s,m=e[y],v=f*f;a+=1,o+=f,l+=v,c+=v*f,u+=v*v,h+=m,d+=m*f,p+=m*v}let g=a*(l*u-c*c)-o*(o*u-c*l)+l*(o*c-l*l);return Math.abs(g)<1e-9?jf(t,e,n,i):(a*(d*u-c*p)-h*(o*u-c*l)+l*(o*p-d*l))/g}function jf(t,e,n,i){let r=0,s=0,a=i-n;for(let c=n;c<i;c++)r+=t[c]/a,s+=e[c]/a;let o=0,l=0;for(let c=n;c<i;c++){let u=t[c]-r;o+=u*(e[c]-s),l+=u*u}return l>0?o/l:0}function tM(t={}){let{horizon:e,staleAfter:n,maxSpeed:i,capacity:r}={...v0,...t},s=new Float64Array(r),a=new Float64Array(r),o=new Float64Array(r),l=new Float64Array(r),c=0,u=-1;function h(g,y){c>0&&g<=s[u]||(u=(u+1)%r,s[u]=g,a[u]=y,c=Math.min(c+1,r))}function d(g){if(c<2)return 0;let y=s[u];if(g-y>n)return 0;let f=0;for(let v=c-1;v>=0;v--){let x=(u-v+r)%r;y-s[x]>e||(o[f]=s[x],l[f]=a[x],f++)}let m=eM(o,l,0,f);return Math.max(-i,Math.min(i,m))}function p(){c=0,u=-1}return{add:h,velocity:d,reset:p}}var v0,nM=st(()=>{v0={horizon:70,staleAfter:40,maxSpeed:8,capacity:20}});function iM(t,e=!1,n,i=[]){let r=t.defaultView??window,s=u=>n===void 0||!("pointerId"in u)||u.pointerId===n,a=u=>{s(u)&&(i.some(h=>h.contains(u.target))||(u.preventDefault(),u.stopPropagation()),t.removeEventListener("click",a,!0),t.removeEventListener("auxclick",a,!0))},o=()=>{t.removeEventListener("click",a,!0),t.removeEventListener("auxclick",a,!0),t.removeEventListener("pointerdown",l,!0),t.removeEventListener("pointerup",c,!0),t.removeEventListener("pointercancel",c,!0)},l=u=>s(u)&&o(),c=u=>s(u)&&r.setTimeout(o);if(t.addEventListener("click",a,!0),t.addEventListener("auxclick",a,!0),t.addEventListener("pointerdown",l,!0),!e)return r.setTimeout(o);t.addEventListener("pointerup",c,!0),t.addEventListener("pointercancel",c,!0)}var Xf,ho,rM=st(()=>{Xf=new WeakSet,ho=t=>Xf.has(t)});function sM(t){let{sheet:e}=t,n=e.ownerDocument,i=n.defaultView??window,r=Gt(0,-1),s=0,a=null,o=0,l=0,c=null,u=null,h=null,d=null,p=null,g=null,y=null,f=!1,m=!1,v=null,x=null,_=null,S={x:0,y:0},M=tM({horizon:t.config().physics.velocityHorizon}),C=[He(n,"touchstart",re,{capture:!0,passive:!0}),He(n,"touchmove",te,{capture:!0,passive:!1}),He(n,"touchend",H,{capture:!0,passive:!0}),He(n,"touchcancel",H,{capture:!0,passive:!0}),He(e,"pointerdown",he)],P=!1;function R(b){P||(e.style.translate=$a(t.side(),t.size()-b),s=b)}function L(b,A){if(P)return;let k=Qg(r,b,t.config());r=k.state;let I="time"in b?b.time:performance.now();for(let N of k.effects)q(N,I,A);let E=r.phase==="dragging";E!==f&&(f=E,t.onDragChange(f))}function q(b,A,k){switch(b.type){case"move":c?(B(),R(b.extent),t.onFrame(b.extent)):(a=b.extent,ne());return;case"settle":return V(b,A);case"scroll":return o+=b.delta,ne();case"fling-scroll":return p&&(d={velocity:b.velocity,startTime:A,startScroll:0,area:p}),ne();case"snap":return x=b.id,t.onSnap(b.id,b.reason,k);case"dismiss":return b.reason!=="swipe"?void 0:(h="swipe",t.onDismiss(k));case"attempt-dismiss":return t.onDismissAttempt(k)}}function V(b,A){B(),a=null;let k=t.closedExtent(),I=b.from<=0?k:b.from,E=b.to<=0?k:b.to,N=t.reducedMotion()&&(I===k||E===k),K=t.reducedMotion()?p0(I,E,N):ie(I,E,b);if(R(N?Math.max(I,E):E),Math.abs(E-I)<.5&&b.velocity===0||K.duration===0)return Y();let D=t.size(),X=t.side();c=N?e.animate({opacity:I===k?[0,1]:[1,0]},{duration:K.duration,fill:"both"}):Math.abs(E-I)<1||!cl()?e.animate({translate:d0(K,oe=>$a(X,D-oe))},{duration:K.duration,fill:"backwards"}):e.animate({translate:[$a(X,D-I),$a(X,D-E)]},{duration:K.duration,easing:K.easing,fill:"backwards"}),N&&(u=c);let Z=c;c.onfinish=()=>{c===Z&&Y()},Qh(c,A),t.onMotion({type:"settle",extentAt:K.extentAt,startTime:A,duration:K.duration})}function ie(b,A,k){let I=Xh(k.response,k.dampingRatio,b-A,k.velocity),E=Zg(I);return{duration:E,easing:Jg(I,b,A,E),extentAt:N=>A+I.position(N)}}function B(){c?.cancel(),c=null,u&&(u.cancel(),u=null)}function Y(){if(B(),L({type:"settled"}),r.phase==="idle"){if(r.restingIndex<0)return h=null,x=null,R(t.closedExtent()),t.onRest(null);x=t.config().snapPoints[r.restingIndex].id,t.onRest(x)}}function ne(){l||=i.requestAnimationFrame(de)}function de(b){l=0,o&&p&&(Hf(p,t.side(),o),o=0),d&&$(b),a!==null&&(R(a),a=null,t.onFrame(s))}function $(b){if(!d)return;let A=Math.max(0,b-d.startTime),k=d.velocity*(po**A-1)/Math.log(po);Hf(d.area,t.side(),k-d.startScroll),d.startScroll=k,Math.abs(d.velocity*po**A)<.01?d=null:ne()}function ce(b){return b instanceof Element&&b.closest(y0)!==null}function ae(b){let A=W_(b,e,t.side());return p=A?.area??null,A&&{atStart:A.atStart,atEnd:A.atEnd}}function re(b){let A=v!==null&&ho(v);if(v=null,g||b.touches.length>1||h||u||A||!t.owns(b.target)||ce(b.target))return;let k=b.changedTouches[0];g={id:k.identifier,originX:k.clientX,originY:k.clientY},d=null,M.reset(),Er(t.side(),k.clientX,k.clientY,S),M.add(b.timeStamp,S.y),L({type:"down",time:b.timeStamp,x:S.x,y:S.y,pointer:"touch"},b)}function te(b){let A=ee(b.changedTouches);if(!A)return;Er(t.side(),A.clientX,A.clientY,S),M.add(b.timeStamp,S.y);let k=r.phase==="dragging",I=ae(b.target);if(L({type:"move",time:b.timeStamp,x:S.x,y:S.y,scroll:I},b),r.phase==="pending")return j(b,A,I);r.phase==="dragging"&&(b.cancelable?b.preventDefault():!k&&p&&(p.style.overscrollBehavior="none"))}function j(b,A,k){if(!b.cancelable||!g)return;let I=Er(t.side(),g.originX,g.originY,{x:0,y:0});if(Math.abs(S.y-I.y)<Math.abs(S.x-I.x))return;let E=t.config().snapPoints.at(-1)?.extent??0;(k?$g({towardMore:S.y<I.y,scrollAtStart:k.atStart,atLargest:s>=E-.5,expandOnScroll:t.config().expandOnScroll}):"sheet")==="sheet"&&b.preventDefault()}function H(b){if(!ee(b.changedTouches))return;g=null,p&&p.style.removeProperty("overscroll-behavior");let A=b.type==="touchcancel"?0:M.velocity(b.timeStamp);L({type:"up",time:b.timeStamp,velocity:A},b)}function ee(b){if(!g)return null;for(let A=0;A<b.length;A++)if(b[A].identifier===g.id)return b[A];return null}function he(b){if(v=b,b.pointerType==="touch"||b.button!==0||y!==null||h||u)return;let A=b.target;if(!t.owns(A)||ce(A)||!(A instanceof Element)||!t.canMouseDrag(A))return;y=b.pointerId,m=!1,_=r.phase==="settling"&&r.targetIndex>=0?x:null,d=null,M.reset(),Er(t.side(),b.clientX,b.clientY,S),M.add(b.timeStamp,S.y),J=[He(n,"pointermove",w,{capture:!0}),He(n,"pointerup",T,{capture:!0}),He(n,"pointercancel",T,{capture:!0})];let k=b.pointerType==="pen"?"pen":"mouse";L({type:"down",time:b.timeStamp,x:S.x,y:S.y,pointer:k},b)}let J=[];function w(b){if(b.pointerId!==y)return;if(v&&ho(v))return z(b,0,_);let A=b.getCoalescedEvents?.();for(let k of A?.length?A:[b])M.add(k.timeStamp,Er(t.side(),k.clientX,k.clientY,S).y);if(Er(t.side(),b.clientX,b.clientY,S),L({type:"move",time:b.timeStamp,x:S.x,y:S.y,scroll:ae(b.target)},b),!(r.phase!=="dragging"||m)){m=!0,n.getSelection()?.removeAllRanges(),e.style.userSelect="none";try{e.setPointerCapture(b.pointerId)}catch{}}}function T(b){if(b.pointerId===y){if(v&&ho(v))return z(b,0,_);z(b,b.type==="pointercancel"?0:M.velocity(b.timeStamp))}}function z(b,A,k=null){y=null,v=null,J.forEach(N=>N()),J=[],e.style.removeProperty("user-select");let I=b.timeStamp,E=t.config().snapPoints.findIndex(N=>N.id===k);k!==null&&E>=0?(r=Gt(r.extent,E),L({type:"snap-to",time:I,id:k,reason:"imperative"})):L({type:"up",time:I,velocity:A},b),m&&iM(n)}let F=()=>{let b=vn(t.side())?/height|block-size/:/width|inline-size/;return!!e.getAnimations?.().some(A=>"transitionProperty"in A&&b.test(A.transitionProperty))};return{open(b,A){h=null,x=b,B();let k=t.config().snapPoints.findIndex(E=>E.id===b);if(!A&&k>=0)return r=Gt(t.config().snapPoints[k].extent,k),R(r.extent),t.onRest(b);r=Gt(0,-1),R(t.closedExtent()),L({type:"snap-to",time:performance.now()+ed,id:b,reason:"imperative"});let I=c;I&&h0(i,E=>{c!==I||r.phase!=="settling"||(I.startTime=E,r={...r,startTime:E},t.onMotionStart(E))})},close(){let b=h;h="close",b||L({type:"close",time:performance.now()})},snapTo(b,A){h!=="close"&&(h=null,L({type:"snap-to",time:performance.now(),id:b,reason:A}),r.phase==="settling"&&(x=t.config().snapPoints[r.targetIndex]?.id??x))},nudge(){!h&&!t.reducedMotion()&&L({type:"nudge",time:performance.now()})},relayout(b,A){let k=t.config().snapPoints;if(h||x===null||r.phase==="dragging"||r.phase==="pending")return R(s);let I=k.findIndex(X=>X.id===x),E=k.findIndex(X=>X.id===A),N=I>=0?I:E>=0?E:Ur(k.map(X=>X.extent),s),{id:K,extent:D}=k[N];if(r.phase==="idle"){let X=Math.min(s,t.size());if(r=Gt(X,I),b||F()||Math.abs(D-X)<.5){if(r=Gt(D,N),R(D),!b&&K===x){t.onFrame(D);return}return K!==x&&q({type:"snap",id:K,reason:"content-resize"},performance.now()),t.onRest(K)}}L({type:"snap-to",time:performance.now(),id:K,reason:"content-resize"})},target:()=>h?null:x,isMoving:()=>r.phase!=="idle",destroy(){P=!0,B(),l&&i.cancelAnimationFrame(l),C.forEach(b=>b()),J.forEach(b=>b()),f&&t.onDragChange(!1);for(let b of["translate","user-select","opacity"])e.style.removeProperty(b)}}}var po,y0,aM=st(()=>{Kg(),Kh(),jh(),qh(),nM(),Ht(),rM(),u0(),ol(),ul(),po=.998,y0='input, textarea, select, [contenteditable]:not([contenteditable="false"]), [data-drawer-no-drag]'});function oM(t){let e=-1/0,n=!1;return{wheel(i,r){let s=i.shiftKey&&!i.deltaX,a=s?i.deltaY:i.deltaX,o=s?0:i.deltaY;return(r?o:a)?(e=performance.now(),!0):!1},holds(){return n=performance.now()-e<t,n},held:()=>n}}var lM=st(()=>{});function cM(t){let{sheet:e,host:n}=t,i=e.ownerDocument,r=i.defaultView??window,s=Gt(0,-1),a=0,o=[],l=null,c=null,u=!1,h=!1,d=!1,p=0,g=oM(Ar),y=!1,f=!1,m=null,v,x=0,_=0,S=null,M=new Map,C=new Map,P=null,R=Gs(n,{inset:`0 0 calc(var(--keyboard-inset, 0px) - ${rn}px) 0`,display:"block","overflow-y":"scroll","overflow-x":"hidden","scroll-snap-type":"y mandatory","scrollbar-width":"none","overscroll-behavior":"contain","pointer-events":"auto"}),L=Gs(e,{position:"absolute",left:"0",right:"0"}),q="onscrollend"in n,V=r.ScrollTimeline,ie=[He(n,"scroll",te,{passive:!0}),...q?[He(n,"scrollend",w)]:[],He(n,"touchstart",()=>{u=!0,y=!1,l&&!m&&F()},{passive:!0}),He(n,"touchend",he,{passive:!0}),He(n,"touchcancel",he,{passive:!0}),He(n,"touchmove",H,{passive:!0}),He(n,"wheel",j,{passive:!0})],B=Io()?1:rn+1,Y=new IntersectionObserver(T,{root:n,rootMargin:`0px 0px -${B}px 0px`,threshold:0});Y.observe(e);let ne=()=>t.config().dimension,de=()=>t.config().snapPoints.at(-1)?.extent??0,$=()=>de()+x0-a,ce=()=>Math.min(n.scrollTop+a,de());function ae(){let D=t.config();a=D.dismissible?-rn:D.snapPoints[0].extent,e.style.top=`${ne()-a}px`;for(let Z of o)Z.remove();let X=D.snapPoints.map(Z=>Z.extent);o=(D.dismissible?[a,...X]:X).map(Z=>re(Z-a,"start")),o.push(re($()+n.clientHeight-1,"none")),n.append(...o);for(let Z of M.keys())e.contains(Z)||(M.delete(Z),C.delete(Z));for(let Z of hM(e))M.has(Z)||M.set(Z,[Z.style.getPropertyValue("overflow-y"),Z.style.getPropertyPriority("overflow-y")]),!C.has(Z)&&!uM(Z,e)&&C.set(Z,ji(Z,"overscroll-behavior","auto"))}function re(D,X){let Z=i.createElement("div");return Z.setAttribute("aria-hidden","true"),Z.style.cssText=`position:absolute;left:0;width:1px;height:1px;top:${D}px;scroll-snap-align:${X};pointer-events:none`,Z}function te(){l||m||((u||d)&&(h=!0),P&&u&&Math.abs(n.scrollTop-P.offsetTop)>1&&b(),u&&!f&&J(!0),V||(_||=r.requestAnimationFrame(ee)),r.clearTimeout(x),(!q||g.held())&&!u&&(x=r.setTimeout(w,Ar)))}function j(D){g.wheel(D,!0)&&H()}function H(){d=!0,r.clearTimeout(p),u||(p=r.setTimeout(()=>d=!1,Ar))}function ee(){_=0,t.onFrame(ce())}function he(){if(u=!1,d&&H(),J(!1),P){b();let D=t.config().snapPoints,X=Ur(D.map(Z=>Z.extent),ce());return K(D[X].id,"swipe")}!t.config().dismissible&&n.scrollTop<-2&&t.onDismissAttempt(),(y||!q)&&(x=r.setTimeout(w,Ar)),y=!1}function J(D){f!==D&&(f=D,t.onDragChange(D))}function w(){if(u){y=!0;return}if(l||m)return;if(g.holds()){r.clearTimeout(x),x=r.setTimeout(w,Ar);return}let D=t.config(),X=D.snapPoints.find(oe=>oe.id===S);if(!h&&X&&ce()<D.snapPoints[0].extent-1)return A(X.extent,ce(),performance.now(),()=>E(X.id));if(D.dismissible&&S!==null&&n.scrollTop+a<=b0-rn)return z();let Z=Qg(s,{type:"rest",extent:ce()},D);s=Z.state;for(let oe of Z.effects)oe.type==="snap"&&(S=oe.id,t.onSnap(oe.id,oe.reason));s.restingIndex>=0&&E(D.snapPoints[s.restingIndex].id)}function T(D){D[D.length-1].isIntersecting||!h||l||m||S===null||!t.config().dismissible||z()}function z(){m="swipe",S=null,t.onDismiss()}function F(){if(!l)return;let D=Math.max(0,l.extentAt(performance.now()-l.startTime)-a);I(),P=re(D,"start"),n.append(P),n.scrollTop=D,ee(),N()}function b(){P?.remove(),P=null}function A(D,X,Z,oe){I();let fe=t.reducedMotion(),be=fe&&Math.min(X,D)<=-rn,Ee=be?Math.max(X,D):D,_e=Math.max(a,Ee);n.scrollTop=_e-a;let Ce=fe?p0(X,D,be):k(X,D),ve=Ce.easing===null,ye=e.animate(be?{opacity:X<D?[0,1]:[1,0]}:{translate:ve?d0(Ce,G=>`0 ${_e-G}px`):[`0 ${_e-X}px`,`0 ${_e-D}px`]},{duration:Ce.duration,easing:be?"linear":Ce.easing??"linear",fill:"both"});Qh(ye,Z),l={animation:ye,to:D,extentAt:be?()=>Ee:Ce.extentAt,startTime:Z,isFade:be},t.onMotion({type:"settle",extentAt:Ce.extentAt,startTime:Z,duration:Ce.duration}),ye.onfinish=()=>{if(l?.animation===ye){if(l=null,oe(),D<=-rn){c=ye;return}if(ye.cancel(),Io()){let{minHeight:G}=e.style;e.style.minHeight=`${e.offsetHeight+1}px`,n.scrollHeight,e.style.minHeight=G}}}}function k(D,X){let Z=t.config().physics,oe=Xh(Z.response,Z.dampingRatio,D-X,0),fe=Math.max(1,Zg(oe)),be=Math.abs(X-D)<.5;return{duration:fe,easing:be?"linear":cl()?Jg(oe,D,X,fe):null,extentAt:Ee=>X+oe.position(Math.max(0,Ee))}}function I(){l?.animation.cancel(),l=null,c?.cancel(),c=null}function E(D){let X=t.config(),Z=X.snapPoints.findIndex(fe=>fe.id===D);s=Gt(X.snapPoints[Z].extent,Z),S=D,h=!1,n.style.pointerEvents=t.isInteractive(D)?"none":"auto";let oe=Z===X.snapPoints.length-1;for(let[fe,[be,Ee]]of M)oe?fe.style.setProperty("overflow-y",be,Ee):fe.style.overflowY="hidden";t.onRest(D),N()}function N(){if(!V)return;let D=$(),X=new V({source:n,axis:"block"});t.onMotion({type:"timeline",timeline:X,extentAt:Z=>Math.min(de(),Z*D+a)})}function K(D,X){let Z=t.config().snapPoints.find(fe=>fe.id===D);if(!Z||m==="close")return;m=null,D!==S&&(S=D,t.onSnap(D,X));let oe=l?l.extentAt(performance.now()-l.startTime):ce();A(Z.extent,oe,performance.now(),()=>E(D))}return{open(D,X){m=null,I(),v?.(),S=D,ae();let Z=t.config().snapPoints.find(fe=>fe.id===D);if(!Z)return;if(!X)return n.scrollTop=Z.extent-a,E(D);A(Z.extent,-rn,performance.now()+ed,()=>E(D));let oe=l;h0(r,fe=>{!oe||l!==oe||(oe.animation.startTime=fe,oe.startTime=fe,t.onMotionStart(fe))})},close(){let D=m;if(m="close",D)return;S=null,v=ji(n,"overflow-y","hidden");let X=l?l.extentAt(performance.now()-l.startTime):ce();A(-rn,X,performance.now(),()=>t.onRest(null))},snapTo:K,nudge(){if(m||t.reducedMotion()||S===null)return;let D=t.config().snapPoints.find(X=>X.id===S);D&&A(D.extent,D.extent-20,performance.now(),()=>E(D.id))},relayout(D,X){if(m||u)return;let Z=t.config().snapPoints,oe=Z.findIndex(Ce=>Ce.id===S),fe=Z.findIndex(Ce=>Ce.id===X),be=oe>=0?oe:fe>=0?fe:Ur(Z.map(Ce=>Ce.extent),ce()),Ee=a;ae();let _e=Z[be];if(_e.id!==S&&(S=_e.id,t.onSnap(_e.id,"content-resize")),l){let Ce=l,ve=performance.now();(Ce.to!==_e.extent||a!==Ee)&&(A(_e.extent,Ce.isFade?-rn:Ce.extentAt(ve-Ce.startTime),Ce.isFade?Ce.startTime:Math.max(ve,Ce.startTime),()=>E(_e.id)),l=Object.assign(Ce,l));return}n.scrollTop=_e.extent-a,E(_e.id)},target:()=>m?null:S,isMoving:()=>!!l||f,destroy(){I(),b(),r.clearTimeout(x),r.clearTimeout(p),_&&r.cancelAnimationFrame(_),Y.disconnect(),ie.forEach(D=>D());for(let D of o)D.remove();for(let[D,[X,Z]]of M)D.style.setProperty("overflow-y",X,Z);C.forEach(D=>D()),f&&t.onDragChange(!1),e.style.removeProperty("top"),v?.(),L(),R()}}}function uM(t,e){let n=t.closest("[popover]");return!!n&&n!==e&&e.contains(n)}function hM(t){let e=t.ownerDocument.defaultView??window;return Array.from(t.querySelectorAll("*")).filter(n=>/auto|scroll/.test(e.getComputedStyle(n).overflowY))}var Ar,x0,b0,dM=st(()=>{Kh(),jh(),lM(),qh(),Ht(),Wt(),qt(),ol(),ul(),Ar=120,x0=24,b0=2});function pM(t){for(let e=t.parent;e;e=e.parent){let n=ko.get(e);if(n)return n}}var ko,fM=st(()=>{ko=new WeakMap});function mM(t){let e=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/.exec(t);return e?[e[1],e[2],e[3]].map(Number):null}function gM(t,e){let n=Array.from(t.querySelectorAll('meta[name="theme-color"]')),i=n.map(l=>l.content),r=i.map(l=>mM(vM(t,l))),s=-1;function a(l){let c=Math.round(l*e*100)/100;c!==s&&(s=c,n.forEach((u,h)=>{let d=r[h];d&&(u.content=c?`rgb(${d.map(p=>Math.round(p*(1-c))).join(" ")})`:i[h])}))}function o(){n.forEach((l,c)=>l.content=i[c]),s=-1}return{write:a,restore:o}}function vM(t,e){let n=t.createElement("span");n.style.color=e,n.style.display="none",t.body.append(n);let i=t.defaultView?.getComputedStyle(n).color??e;return n.remove(),i}var yM=st(()=>{});function xM(t){return{side:()=>"bottom",snapPoints:()=>["content"],snapPoint:()=>null,dismissible:()=>!0,modalAbove:()=>{},driver:()=>"auto",expandOnScroll:()=>!0,physics:()=>{},backdrop:()=>{},hostBackdrop:!1,outlets:()=>[],parent:()=>{},themeColor:()=>!1,preventEdgeSwipe:()=>!1,canMouseDrag:_0,onSnap:Cr,onRest:Cr,onDismissAttempt:Cr,onDragChange:Cr,onLayout:Cr,...bM(t)}}function bM(t){return Object.fromEntries(Object.entries(t).filter(([,e])=>e!==void 0))}function _M(t){for(let e=t instanceof Element?t:null;e;){if(Oo.has(e))return e;let n=e.getRootNode();e=e.parentElement??(n instanceof ShadowRoot?n.host:null)}return null}function MM(t,e){let n=t.closest("[popover]");return!!n&&n!==e&&e.contains(n)}function SM(t,e){let n=e.driver();return n!=="auto"?n==="scroll-snap":e.modalAbove()===void 0&&e.expandOnScroll()&&!!t.matchMedia?.("(hover: none) and (pointer: coarse)").matches}function wM(t,e){let n=xM(e),{host:i}=n,r=t.ownerDocument,s=r.defaultView??window,a=s.matchMedia?.("(prefers-reduced-motion: reduce)"),o=Gf(n.side(),t),l=[],c=0,u,h=uo.ios,d,p,g={snapPoints:[],dimension:0,dismissible:!0,expandOnScroll:!0,physics:h,contentScroll:r0},y=o==="bottom"&&SM(s,n);Oo.add(t);let f=ch(i,o,t),m=[qf(i,o,f),TM(t,y)],v=[],x=J_({sheet:t,backdrop:n.backdrop,dimmed:n.hostBackdrop?i:void 0,outlets:n.outlets,ancestors:()=>v,themeColor:J=>d?.write(J)});function _(){let J=n.physics();return J!==u&&(u=J,h=J?{...uo.ios,...J}:uo.ios),g.physics=h,g.dismissible=n.dismissible(),g.expandOnScroll=n.expandOnScroll(),g}let S=!1;function M(){S=!0;let J=Gf(n.side(),t),w=ch(i,J,t);(J!==o||w!==f)&&(o=J,f=w,m[0](),m[0]=qf(i,o,f));let T=i.clientHeight-(y?rn:0),z=i.clientWidth,F=vn(o)?T:z;t.style.setProperty("--available-height",`${T}px`),t.style.setProperty("--available-width",`${z}px`),Y??=s.visualViewport?.height,c=H_(t,o);let b=parseFloat(s.getComputedStyle(r.documentElement).fontSize)||16,A=I_(n.snapPoints(),{container:F,content:c,rootFontSize:b});A.length||A.push({id:"content",value:"content",extent:c,ids:["content"]});let k=F!==g.dimension||A.length!==l.length||A.some((I,E)=>I.id!==l[E].id||Math.abs(I.extent-l[E].extent)>=.5);return l=A,g.dimension=F,g.snapPoints=l.map(({id:I,extent:E})=>({id:I,extent:E})),x.configure({snapExtents:g.snapPoints.map(I=>I.extent),undimmedIndex:Lr(l,n.modalAbove())}),k&&q(),k}let C=!1,P=J=>J===null?null:l.find(w=>w.id===J)?.value??null,R={sheet:t,host:i,side:()=>o,config:_,size:()=>c,closedExtent:()=>Su(o),reducedMotion:()=>!!a?.matches,owns:J=>_M(J)===t,canMouseDrag:n.canMouseDrag,onSnap:(J,w,T)=>{let z=P(J);z!==null&&n.onSnap(z,w,T)},onRest(J){if(C)return;let w=l.find(T=>T.id===J);x.apply(w?.extent??Su(o),{rest:!0}),n.onRest(P(J)),re&&J!==null&&j(),re=!1},onDismiss:n.onDismiss,onDismissAttempt:n.onDismissAttempt,onDragChange:n.onDragChange,isInteractive:J=>he.isInteractiveAt(P(J)),onFrame:J=>C||x.apply(J),onMotion:J=>C||x.play(J),onMotionStart:J=>C||x.sync(J)},L=!0;function q(){if(!L)return n.onLayout({side:o,snapPoints:l});queueMicrotask(()=>C||n.onLayout({side:o,snapPoints:l}))}_();let V=y?cM(R):sM(R);t.setAttribute("data-driver",y?"scroll-snap":"pointer"),L=!1;let ie=new ResizeObserver(()=>{H(!1)});ie.observe(t),ie.observe(i);let B=0,Y,ne=null,de=[o0(i,{before:()=>B=t.getBoundingClientRect().top,after:$}),...n.preventEdgeSwipe()?[He(r,"touchstart",ce,{capture:!0,passive:!1})]:[],...Io()?[He(r,"touchend",ae,{capture:!0,passive:!1})]:[],He(t,"focusin",te)];function $(){H(!0),j();let J=s.visualViewport?.height;if(J===Y)return;Y=J,ne?.cancel(),ne=null;let w=B-t.getBoundingClientRect().top;Math.abs(w)<1||a?.matches||(ne=i.animate({translate:[`0 ${w}px`,"0 0"]},M0))}function ce(J){if(!J.cancelable)return;let w=J.touches[0];if(!w||w.clientX>lh&&w.clientX<s.innerWidth-lh)return;let T=J.target;T&&(i.contains(T)||n.backdrop()?.contains(T))&&J.preventDefault()}function ae(J){let w=J.target;(w instanceof HTMLInputElement||w instanceof HTMLTextAreaElement)&&(!t.contains(w)||w===r.activeElement||V.isMoving()||!J.cancelable||(J.preventDefault(),w.focus({preventScroll:!0})))}let re=!1;function te(){V.isMoving()?re=!0:j()}function j(){let J=r.activeElement;if(!(J instanceof HTMLElement)||!t.contains(J)||J===t||MM(J,t))return;let w=c0(J,t,"bottom");if(!w)return;let T=s.visualViewport,z=Math.min(w.getBoundingClientRect().bottom,T?T.offsetTop+T.height:s.innerHeight),{top:F,bottom:b}=J.getBoundingClientRect(),A=16,k=w.getBoundingClientRect().top,I=b+A>z?b+A-z:F-A<k?F-A-k:0;I&&w.scrollBy({top:I,behavior:a?.matches?"instant":"smooth"})}function H(J){let w=!S;M()&&!w&&V.relayout(J,l[Lr(l,n.snapPoint())]?.id)}function ee(J){let w=Lr(l,J);return l[w>=0?w:0]?.id}let he={element:t,parent:n.parent,open(J){if(C)return;v=[];for(let T=n.parent();T;T=T.parent())v.push(T.element);M(),_(),n.themeColor()&&(d??=gM(r,h.dim)),J&&x.apply(Su(o)),p?.();let w=n.backdrop();p=w&&Gs(w,{"will-change":"opacity"}),V.open(ee(n.snapPoint()),J)},close:()=>C||V.close(),snapTo(J,w){let T=Lr(l,J);T>=0&&l[T].id!==V.target()&&V.snapTo(l[T].id,w)},nudge:()=>V.nudge(),snapPoints:()=>l,target:()=>P(V.target()),isInteractiveAt:J=>D_(l,J,n.modalAbove()),refresh(){H(!1)},destroy(){C=!0,ie.disconnect(),ne?.cancel(),de.forEach(J=>J()),V.destroy(),x.destroy(),p?.(),d?.restore(),m.forEach(J=>J()),t.style.removeProperty("--available-height"),t.style.removeProperty("--available-width"),t.removeAttribute("data-driver"),Oo.delete(t)}};return he}function qf(t,e,n){let i=vn(e);return Gs(t,{position:"fixed",inset:"0 0 var(--keyboard-inset, 0px) 0",width:"auto",height:"auto","max-width":"none","max-height":"none",margin:"0",padding:"0",border:"0",background:"transparent",color:"inherit",overflow:"visible",display:"flex","flex-direction":i?"column":"row","justify-content":n?"flex-end":"flex-start","pointer-events":"none"})}function TM(t,e){return Gs(t,{"pointer-events":"auto","overscroll-behavior":e?"auto":"contain","will-change":"translate"})}var Yf,_0,Cr,Oo,lh,M0,ch,EM=st(()=>{C_(),R_(),N_(),Ht(),Zh(),Wt(),u0(),ol(),ul(),aM(),dM(),yM(),Yf='a[href], button, label, summary, [tabindex]:not([tabindex="-1"]), [role="button"], [role="checkbox"], [role="link"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"], [role="radio"], [role="slider"], [role="switch"], [role="tab"], [role="treeitem"]',_0=t=>!t.closest(Yf),Cr=()=>{},Oo=new WeakSet,lh=24,M0={duration:250,easing:"cubic-bezier(0.38, 0.7, 0.125, 1)"},ch=(t,e,n)=>vn(e)?e==="bottom":e==="right"!=(n.ownerDocument.defaultView?.getComputedStyle(t).direction==="rtl")}),S0={};zg(S0,{prepareVariables:()=>Z_,presentSheet:()=>PM});function AM(t){let e=t.getAttribute("data-slot");e&&Ki(t.ownerDocument,`ui-sdk-sheet-${e}`,`@layer ui-sdk { :where([data-slot="${e}"])::backdrop { background: var(--sheet-backdrop, rgb(0 0 0 / 0.2)); pointer-events: auto } }`)}function CM(t,e){let n=[],i=r=>{for(let s of Array.from(r.children))e.includes(s)||(e.some(a=>a&&s.contains(a))?i(s):s instanceof HTMLElement&&n.push(ji(s,"display","none")))};return i(t),()=>n.forEach(r=>r())}function RM(t,e,n){let i,r=e.bind(t,{...n,position:void 0,inline:!0,onShow(){let[s,a]=n.drillIn();return s&&(i=CM(s,[t,a])),()=>i?.()},onClose(){i?.(),i=ji(t,"display","none")}});return()=>{r(),i?.()}}function PM(t,e,n){if(n.drillIn)return RM(t,e,n);let i=n.host?.()??t.parentElement;if(!i)return;AM(i);let r;return e.bind(t,{...n,position:void 0,host:()=>i,onShow(s){let a=LM(t,i,e,n,s);return r=a.sheet,()=>{a.hide(),r=void 0}},onClose:()=>r?.close()})}function LM(t,e,n,i,r){let s=null,a=pM(r),o=!i.backdrop?.(),l=wM(t,{host:e,snapPoints:()=>i.snapPoints??["content"],snapPoint:()=>s,backdrop:i.backdrop,hostBackdrop:o,dismissible:i.dismissible,onDismissAttempt:i.onDismissAttempt,parent:()=>a?.(),onSnap:h=>s=h,onDismiss(h){n.requestClose("swipe",h),requestAnimationFrame(()=>{let d=s??l.snapPoints()[0]?.value;r.active()&&d!==void 0&&l.snapTo(d,"imperative")})}});ko.set(r,()=>l),i.onSheet?.(l);let c=He(t,"focusin",h=>{let d=l.snapPoints().at(-1);d&&l.snapPoints().length>1&&h.target.matches("input, textarea")&&l.snapTo(d.value,"imperative")}),u=o?getComputedStyle(t).getPropertyValue("--sheet-backdrop"):"transparent";return u&&e.style.setProperty("--sheet-backdrop",u),r.active()&&l.open(n.opener()!=="initial"),{sheet:l,hide(){c(),ko.delete(r),l.destroy(),i.onSheet?.(void 0),e.style.removeProperty("--sheet-backdrop")}}}var IM=st(()=>{Ht(),qt(),EM(),fM(),ul()}),DM=4,ui=(t,e)=>!!(t.compareDocumentPosition(e)&DM),w0=(t,e)=>ui(t,e)?-1:1,NM=16,$f=32;function Bo(t){let e=t.length;if(e<=1)return t;let n=t[0].el.parentNode;if(n){let r=!0,s=!0;for(let a=1;a<e;a++){let o=t[a].el;if(o.parentNode!==n){r=!1;break}s&&t[a-1].el.nextElementSibling!==o&&(s=!1)}if(r){if(s)return t;if("firstElementChild"in n){let a=new Map;for(let c=0;c<e;c++)a.set(t[c].el,t[c]);let o=[],l=e*$f;for(let c=n.firstElementChild;c&&l--;c=c.nextElementSibling){let u=a.get(c);if(u&&o.push(u)===e)return o}}}}let i=e<NM?null:n;for(;i;){let r=!0;for(let s=0;s<e;s++)if(!i.contains(t[s].el)){r=!1;break}if(r)break;i=i.parentNode}if(i){let r=new Map;for(let l=0;l<e;l++)r.set(t[l].el,t[l]);let s=[],a=t[0].el.ownerDocument.createTreeWalker(i,1),o=e*$f;for(let l=i;l&&o--;l=a.nextNode()){let c=r.get(l);if(c&&s.push(c)===e)return s}}return t.sort((r,s)=>w0(r.el,s.el))}function UM(){let t=new Map,e,n=[],i=!1,r,s=new Set,a=u=>t.get(u.key)===u;function o(u,h){r??=new MutationObserver(()=>e=void 0);let d=h[h.length-1]?.el;for(let{el:p}of u)for(let g=p.parentNode;g&&!s.has(g)&&(s.add(g),r.observe(g,{childList:!0}),!g.contains(d));g=g.parentNode);}function l(){let u=[];for(let d of t.values())d.el.isConnected&&u.push(d);let h=Bo(u);return h.length<t.size?h:(typeof MutationObserver<"u"&&(r?.disconnect(),s.clear(),o(h,h)),e=h)}function c(u){let h=n.filter(a);if(h.some(p=>!p.el.isConnected))return;let d=u.filter(a);if(!(h.length*Math.log2(d.length+2)>d.length)){for(let p of h){let g=0,y=d.length;for(;g<y;){let f=g+y>>1;ui(d[f].el,p.el)?g=f+1:y=f}d.splice(g,0,p)}return r&&o(h,d),d}}return{list(){return r?.takeRecords().length&&(e=void 0),e&&(n.length||i)&&(e=c(e)),n=[],i=!1,e??l()},add(u){return e&&t.has(u.key)&&(i=!0),t.set(u.key,u),e&&n.push(u),()=>{a(u)&&(t.delete(u.key),i=!0,t.size||(r?.disconnect(),s.clear(),e=void 0))}},get:u=>t.get(u),size:()=>t.size}}var hl=t=>t.isTrusted;qt();Ht();function FM(t){return Object.getOwnPropertyDescriptor(Object.getPrototypeOf(t),"value")}function kM(t){let e=t.ownerDocument;return e.defaultView?e:globalThis.document??e}function OM(t,e){setTimeout(()=>{t.defaultPrevented||e()})}function BM(t,e){return s_(kM(t),"reset",n=>{n.target===t.form&&OM(n,e)},!0)}var fo=new Set;function zM(t,e){if(fo.has(t))return e();fo.add(t);try{e()}finally{fo.delete(t)}}function T0(t){for(let e=t;e;e=e.parentElement)if(fo.has(e))return!0;return!1}function VM(t,e,n){n?.asUser&&!T0(t)?(FM(t).set.call(t,e),t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))):t.value!==e&&(t.value=e)}function GM(t,e){return t!==void 0&&e===void 0}var td=new WeakMap,mo=new WeakMap;function HM(t,e){return mo.set(t,e),()=>{mo.get(t)===e&&mo.delete(t)}}function WM(t){let e=mo.get(t);e?e():t.focus()}var wu=new WeakSet;function jM(t,e){let n=e??t.ownerDocument;wu.has(n)||(wu.add(n),setTimeout(()=>wu.delete(n)),WM(t))}function XM(t,e,n){td.set(t,{internals:e,bind:n})}function E0(t){return t?td.get(t)?.internals:void 0}var Tu=new Map;function qM(t){if(typeof document>"u")return"";if(!Tu.has(t)){let e=t==="select"?document.createElement("select"):Object.assign(document.createElement("input"),{type:t});e.name="message",e.required=!0,Tu.set(t,e.validationMessage)}return Tu.get(t)}var YM=new Set;function A0(t){YM.forEach(e=>e(t))}function $M(t,e=["input","change"]){!t||T0(t)||queueMicrotask(()=>{t.isConnected&&(e.includes("input")&&t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),e.includes("change")&&t.dispatchEvent(new Event("change",{bubbles:!0})))})}function KM(t){for(let e=t.parentElement;e;e=e.parentElement)if(!(!(e instanceof HTMLFieldSetElement)||!e.disabled)&&!e.querySelector(":scope > legend")?.contains(t))return!0;return!1}var C0=`${zh};opacity:0;pointer-events:none`,mP=`@layer ui-sdk{:where(:is(input,textarea)[data-slot][aria-hidden="true"][tabindex="-1"]){${C0}}}`;function ZM(t,e){let n=BM(t,()=>{e.reset(),e.write()}),i=()=>e.focus();t.addEventListener("focus",i);let r=()=>`${t.checked} ${t.value}`,s,a=()=>{if(s)return;let l=r();t.style.inset="auto",s=e.subscribe(()=>{(r()!==l||t.validity.valid)&&(s?.(),s=void 0,t.style.inset="0")})};t.addEventListener("invalid",a);let o=R0(t,e.disabled);return()=>{n(),s?.(),t.removeEventListener("focus",i),t.removeEventListener("invalid",a),o()}}var uh=new WeakMap;function R0(t,e){let n,i,r=!0,s=()=>{let o=null,l=!1;for(let c=t.parentElement;c;c=c.parentElement)c instanceof HTMLFieldSetElement&&(o=c,!l&&c.disabled&&(c.querySelector(":scope > legend")?.contains(t)||(l=!0)));if(o&&typeof MutationObserver<"u"){i??=new MutationObserver(s),i.disconnect();for(let c=t.parentElement;c&&(i.observe(c,{childList:!0,attributeFilter:["disabled"]}),c!==o);c=c.parentElement);}else i?.disconnect();l!==n&&e(n=l)},a=()=>{r&&(s(),uh.set(t,s))};return t.isConnected?a():queueMicrotask(a),()=>{r=!1,i?.disconnect(),uh.delete(t)}}var JM=t=>uh.get(t)?.(),Lt=t=>t.disabled||t.formDisabled,QM=(t,e)=>R0(t,n=>e.set({formDisabled:n}));function eS(t,e){let n=()=>VM(t,e.value());n();let i=s=>{!hl(s)||t.value===e.value()||(e.autofill?.(t.value),n())};t.addEventListener("change",i);let r=[e.subscribe(n),ZM(t,{...e,write:n}),()=>t.removeEventListener("change",i)];return()=>r.forEach(s=>s())}function tS(t,e){let n=td.get(t);return n?n.bind(t,n.internals,e):()=>{}}var nS=globalThis[Symbol.for("ui-sdk.label-ids@1")]??={count:0};function iS(t,e=t){return E0(t)?P0(e,()=>nd(t),t):()=>{}}function nd(t){let e=[],n=t.closest("label");return n?.control===t&&e.push(n),t.id&&t.getRootNode().querySelectorAll(`label[for="${CSS.escape(t.id)}"]`).forEach(i=>{i!==n&&i.control===t&&e.push(i)}),e.sort(w0)}function P0(t,e,n=t){let i,r=()=>{let s=t.getAttribute("aria-labelledby");if(s!==null&&s!==i)return;if(t.hasAttribute("aria-label")){i!==void 0&&t.removeAttribute("aria-labelledby"),i=void 0;return}let a=e();for(let l of a)l.id||(l.id=`ui-sdk-native-label-${++nS.count}`);let o=a.map(l=>l.id).join(" ");if(!o){i!==void 0&&t.removeAttribute("aria-labelledby"),i=void 0;return}i=o,s!==o&&t.setAttribute("aria-labelledby",o)};return queueMicrotask(r),n.addEventListener("focusin",r),()=>n.removeEventListener("focusin",r)}var Ye=!1;function rS(t,e){return t}function sS(t){t()}var aS=()=>!1,oS=["escape-key","outside-press","focus-out","window-blur","back","swipe"];function L0(t){return oS.includes(t)}var lS=new Set(["image-load","image-error","imperative","item-removed","unmount","reset","restore","timeout","resize","page-hide"]),ci,cS,ks;function I0(t,e){if(ci==="agent")return cS??ci;if(lS.has(t))return t==="imperative"&&ks?ks:"programmatic";if(e){let n=e();return n==="programmatic"&&ci?ci:n}return ci??"programmatic"}function dl(t,e){let n=ci,i=ks;ci=t,ks=void 0;try{return e()}finally{ci=n,ks=i}}function D0(t,e,n=!0){if(!n)return{...t,source:e};let i=!1;return{...t,source:e,cancel:()=>{i=!0},get canceled(){return i}}}var uS="Loading",hS=1e3,N0=new WeakSet,U0=t=>(N0.add(t),t),dS=t=>!!t&&typeof t.then=="function"&&!N0.has(t),F0=Symbol("canceled action");function k0(t,e,n){let i=a=>{n.failed(a)},r=()=>dl(e,n.done),s;try{s=t({source:e})}catch(a){return i(a)}if(s!==F0){if(!dS(s))return r();n.pending(!0),s.then(()=>{n.pending(!1),r()},a=>{n.pending(!1),i(a)})}}function O0(t,e){let n=()=>{let a=t.options().pendingAnnouncement??uS;Promise.resolve().then(()=>(Xg(),Wg)).then(({announce:o})=>r&&o(a),()=>{})},i,r=!1,s=t.store.subscribe(()=>{let a=e();a!==r&&(r=a,clearTimeout(i),a&&(i=setTimeout(n,hS)))});t.onDestroy(()=>{r=!1,clearTimeout(i),s()})}var B0=t=>["INPUT","TEXTAREA","SELECT"].includes(t.tagName)||!!t.isContentEditable,z0=(t,e)=>t.tagName==="BUTTON"||B0(t)||t.matches("a[href]")&&(e==="Enter"||t.getAttribute("role")!=="button");function V0(t,e){let n=()=>typeof e.click=="function"?e.click():e.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0}));hl(t)?dl("keyboard",n):n()}function pS(t,e){t.target!==e||z0(e,t.key)||(t.key==="Enter"?(t.preventDefault(),t.repeat||V0(t,e)):t.key===" "&&t.preventDefault())}function fS(t,e){t.target===e&&t.key===" "&&!z0(e," ")&&V0(t,e)}function G0(t){return t.tagName==="BUTTON"?"button":t.matches("a[href], [role=link]")?"link":"other"}function mS(t){return{role:(e,n)=>t(e,n)==="other"?"button":void 0,roles:["button"]}}function H0(t,{links:e=!1}={}){let n=G0(t);n==="button"||B0(t)||n==="link"&&!e||(t.hasAttribute("role")||t.setAttribute("role","button"),n==="other"&&!t.hasAttribute("tabindex")&&(t.tabIndex<0||t.localName==="a")&&t.setAttribute("tabindex","0"))}function gS(t,e){let n=t==="button",i=t==="unknown",r=n||i,s=e.disabled&&!e.focusable,a=s&&!r?"-1":t==="other"?"0":void 0;return{type:e.type,disabled:r&&s?"":void 0,"aria-disabled":e.disabled&&(i||!(n&&s))?"true":void 0,tabindex:e.tabindex??a}}function id(t,e){if(t==null)return"";if(e)return e(t);if(typeof t=="string")return t;if(typeof t=="object"){let n=t.value??t.id;if(n!=null&&typeof n!="object")return String(n)}return String(t)}var ta=new WeakMap,hi,vS=!1,Kf=0;function yS(t){Kf++;try{t()}finally{Kf--}}function xS(t){let e=hi,n={starts:[]};hi=n;let i;try{i=t()}finally{hi=e}return ta.set(i,n),e?e.starts.push(()=>(Zf(i),()=>W0(i))):!vS&&typeof document<"u"&&Zf(i),i}function pl(t){hi&&hi.starts.push(t)}function bS(t,e){let n=hi,i={starts:[]};hi=i;try{e()}finally{hi=n}let r=ta.get(t);if(r){r.starts.push(...i.starts);for(let s of r.stops?i.starts:[]){let a=s();a&&r.stops.push(a)}}}function Zf(t){let e=ta.get(t);if(!e||e.stops)return;let n=e.stops=[];for(let i of e.starts){let r=i();r&&n.push(r)}}function W0(t){let e=ta.get(t),n=e?.stops;n&&(e.stops=void 0,n.forEach(i=>i()))}function _S(t){W0(t),ta.delete(t)}var MS=Symbol.for("ui-sdk.controller.attach"),SS=Symbol.for("ui-sdk.controller.detach");function Jf(t,e){t?.[MS]?.(e)}function Qf(t,e){t?.[SS]?.(e)}function wS(t,e){let n=t.options().controller,i=!1;pl(()=>(i=!0,Jf(n,e),()=>{i=!1,Qf(n,e)})),t.onOptions(({controller:r})=>{r!==n&&(Qf(n,e),n=r,i&&Jf(r,e))})}var zo=new WeakMap;function j0(t,e){let n=zo.get(t);n||zo.set(t,n=[]),n.push(e)}function rd(t,e,n){j0(t.store,{from:"options",keys:e,derive:n})}function TS(t,e,n,{live:i=!0}={}){let{store:r}=t;j0(r,{from:"state",keys:e,derive:n}),r.subscribe(s=>{if(s&&!i)return;let a=n(r.get());a&&r.set(a)})}function ES(t,e,n,i){let r=zo.get(t);if(!r)return n;let s=n??{},a=!n,o=!!n;for(let l=0;l<r.length;l++){let c=r[l];if(!n&&c.from==="state")continue;let u=o?{...i,...s}:i,h=c.from==="state"?t.view(u,()=>c.derive(u)):c.derive(s,i,e);if(!(!h&&c.from==="options")){a||(s={...s},a=!0);for(let d=0;d<c.keys.length;d++){let p=c.keys[d];h&&p in h?(s[p]=h[p],o=!0):c.from==="state"&&(s[p]=u[p],o=!0)}}}return o?s:void 0}var AS=t=>zo.has(t),go=new Set,Os=!1;function fl(t){go.add(t),Os||(Os=!0,queueMicrotask(X0))}function X0(){Os=!1;try{for(let t of go)go.delete(t),t()}finally{go.size&&!Os&&(Os=!0,queueMicrotask(X0))}}function Hs(t){return t==="button"||t==="submit"||t==="reset"}function q0(t){return t==="button"||t==="input"||t.includes("-")}qt();Ht();var Vo=new WeakSet;function gn(t,e){return Object.is(t,e)?!0:!Array.isArray(t)||!Array.isArray(e)||t.length!==e.length||Vo.has(t)||Vo.has(e)?!1:t.every((n,i)=>Object.is(n,e[i]))}var em=t=>{if(typeof t!="object"||t===null)return!1;let e=Object.getPrototypeOf(t);return e===Object.prototype||e===null};function CS(t,e){return hh(t,e,void 0)}function hh(t,e,n){if(Object.is(t,e))return!0;let i=Array.isArray(t)&&Array.isArray(e);if(!i&&!(em(t)&&em(e)))return!1;if(n){for(let s=0;s<n.length;s+=2)if(n[s]===t&&n[s+1]===e)return!0}let r=n??[];r.push(t,e);try{if(i){let l=t,c=e;if(l.length!==c.length||Vo.has(l)||Vo.has(c))return!1;for(let u=0;u<l.length;u++)if(!hh(l[u],c[u],r))return!1;return!0}let s=t,a=e,o=Object.keys(s);if(o.length!==Object.keys(a).length)return!1;for(let l of o)if(!(l in a)||!hh(s[l],a[l],r))return!1;return!0}finally{r.length-=2}}function RS(t,e){let n=t,i,r,s=!1,a,o=new Set,l=new Map,c,u={state:t,renders:0,writes:0,touch:()=>p([],n,!1,!1),skipping:l},h={get(){return a??d()},set(g,y=!1){if(i&&!y&&!s){let x=d();if(x!==n){let _={...x};for(let S in g)delete _[S];h.set(_,!0)}}let f;for(let x in g)gn(n[x],g[x])||(f??=[]).push(x);if(!f)return;let m=n;n={...n,...g},u.state=n;let v=e.length>0;if(v){for(let x=0;x<f.length;x++)if(!e.includes(f[x])){v=!1;break}}p(f,m,v,y)},subscribe(g){return o.add(g),()=>{o.delete(g)}},setFanout(g){c=g},follow(g){i=g},view(g,y){let f=a;a=g;try{return y()}finally{a=f}}};function d(){if(!i||s)return n;s=!0;let g;try{g=i(n)}finally{s=!1}if(!g)return n;if(r?.state===n&&r.over===g)return r.result;let y=n;for(let f in g)if(!gn(n[f],g[f])){y={...n,...g};break}return r={state:n,over:g,result:y},y}function p(g,y,f,m){f||u.renders++,m||u.writes++;for(let v of o)v(f,m,g);for(let[v,x]of l){let _=!g.length;if(!_){for(let S=0;S<g.length;S++)if(!Object.hasOwn(v,g[S])){_=!0;break}}if(_)for(let S of x)S(f,m,g)}c?.(g,y,f,m)}return Xi.set(h,u),h}var Xi=new WeakMap;function Y0(t,e,n){return PS(Xi.get(t).skipping,e,n)}function PS(t,e,n){let i=t.get(e);return i||t.set(e,i=new Set),i.add(n),()=>{i.delete(n),!i.size&&t.get(e)===i&&t.delete(e)}}var Ka=t=>Xi.get(t).state,$0=t=>Xi.get(t).renders,LS=(t,e)=>{Xi.set(t,Xi.get(e))},IS=t=>Xi.get(t).touch(),Za=t=>typeof t=="object"&&t!==null&&!Array.isArray(t),tm=new WeakMap;function DS(t){let e=tm.get(t);if(e)return e;let n={selectors:new Map,selecting:new Map};return tm.set(t,n),t.setFanout((i,r,s,a)=>{let o=t.get(),l=i,c,u=h=>{let d=c?.get(String(h));if(typeof d=="function")d(s,a,l);else if(d)for(let p of d)p(s,a,l)};for(let h=0;h<i.length;h++){let d=i[h],p=n.selecting.get(d);if(!p)continue;c=n.selectors.get(d);let g=r[d];for(let[y,{naming:f}]of p)if(y(g,o[d],u)===!0)for(let m of f)m(s,a,l)}}),n}function NS(t){return typeof t=="string"?`s${t.length}:${t}`:typeof t=="number"?`n:${t}`:typeof t=="boolean"?t?"t":"f":t===null?"0":t===void 0?"u":`o:${String(t)}`}function US(t){let e=Object.entries(t).filter(([,a])=>Za(a)||typeof a=="function"||a.length>0),n=(a,o)=>Za(a)?a.values(o):typeof a=="function"?a(o):a,i=a=>{let o=t[a];return Za(o)?o.moved:Eu},r=a=>{let o=`${a.length}:`;for(let l=0;l<a.length;l++)l&&(o+=","),o+=NS(a[l]);return o},s=e.length?e.every(([,a])=>Array.isArray(a))?e.map(([a,o])=>`${String(a)}=${r(o)}`).join("|"):void 0:"";return{reading(a,o,l){let c=Object.hasOwn(t,l)?t[l]:void 0;return c===void 0||Za(c)?void 0:typeof c=="function"?c(Rn(a,o)):c},selection(a,o){if(s!==void 0)return s;let l=Rn(a,o),c="";for(let u=0;u<e.length;u++){let[h,d]=e[u];u&&(c+="|"),c+=`${String(h)}=${r(n(d,l))}`}return c},subscribe(a,o,l){let{store:c}=a,u=Y0(c,t,o);if(!e.length)return u;let h=DS(c),d=Rn(a,l),p=[];for(let y=0;y<e.length;y++){let[f,m]=e[y],v=n(m,d),x=i(f);p.push([f,v,x]);for(let _=0;_<v.length;_++)FS(h,f,v[_],o,x);x!==Eu&&K0(h,f,x,o)}let g=!0;return()=>{if(g){g=!1,u();for(let y=0;y<p.length;y++){let[f,m,v]=p[y];for(let x=0;x<m.length;x++)kS(h,f,m[x],o,v);v!==Eu&&Z0(h,f,v,o)}}}}}}function FS(t,e,n,i,r){K0(t,e,r);let s=t.selectors.get(e);s||t.selectors.set(e,s=new Map);let a=String(n),o=s.get(a);o?typeof o=="function"?o!==i&&s.set(a,new Set([o,i])):o.add(i):s.set(a,i)}function kS(t,e,n,i,r){let s=t.selectors.get(e),a=String(n),o=s?.get(a);o===i?s.delete(a):typeof o=="object"&&(o.delete(i),o.size||s.delete(a)),s&&!s.size&&t.selectors.delete(e),Z0(t,e,r)}function K0({selecting:t},e,n,i){let r=t.get(e);r||t.set(e,r=new Map);let s=r.get(n);s||r.set(n,s={held:0,naming:new Set}),s.held++,i&&s.naming.add(i)}function Z0({selecting:t},e,n,i){let r=t.get(e),s=r?.get(n);!r||!s||(i&&s.naming.delete(i),!--s.held&&(r.delete(n),r.size||t.delete(e)))}function Eu(t,e,n){if(t==null?t=nm(e,t):e==null&&(e=nm(t,e)),dh(t)&&dh(e)){for(let s in t)(!Object.hasOwn(e,s)||!Object.is(t[s],e[s]))&&n(s);for(let s in e)Object.hasOwn(t,s)||n(s);return}if(!Array.isArray(t)||!Array.isArray(e)){n(t),n(e);return}let i=0,r=0;for(;i<t.length&&t[i]===e[i];)i++;for(;r<t.length-i&&r<e.length-i&&t[t.length-1-r]===e[e.length-1-r];)r++;for(let s=i;s<t.length-r;s++)n(t[s]);for(let s=i;s<e.length-r;s++)n(e[s])}var dh=t=>!!t&&Object.getPrototypeOf(t)===Object.prototype,OS=[],BS={},nm=(t,e)=>Array.isArray(t)?OS:dh(t)?BS:e,gP=Object.freeze({}),zS=Object.freeze({}),VS=Object.freeze({}),Bs=Symbol(),Zi=t=>t.owner,yn=t=>Zi(t).slots[t.slot],GS=class{slot;key;mapKey;id;store;props;el=void 0;owner;leases=0;constructor(t,e,n,i,r,s,a){this.slot=t,this.key=e,this.mapKey=n,this.id=i,this.store=r,this.props=s,this.owner=a}get api(){return this.owner.api}},HS=class{id;key;props;[Bs];constructor(t,e){this.id=t.id,this.key=t.key,this.props=e,this[Bs]=t}get api(){return od(this[Bs])}},WS=class{el;id;key;props;store;#e;constructor(t,e){this.el=t.el,this.id=t.id,this.key=t.key,this.props=e,this.store=t.store,this.#e=t}get api(){return od(this.#e)}};function Rn(t,e){let n=t;if(n.owner.sleeping)return new HS(n,e);let i=n.view;if(i&&i.props===e&&i.api===t.api)return i;let r={id:t.id,key:t.key,props:e,api:t.api};return e===t.props&&(n.view=r),r}var im=(t,e=t.props)=>Zi(t).sleeping?new WS(t,e):{el:t.el,id:t.id,key:t.key,props:e,store:t.store,api:t.api};function J0(t){t.dropped&&!t.owner.parts.has(t.mapKey)&&(sd(t),t.dropped=!1),t.leases++;let e=!0;return()=>{if(!e||(e=!1,--t.leases))return;let{owner:n}=t;n.released?n.released.push(t):(n.released=[t],queueMicrotask(()=>Q0(n)))}}function jS(t){let{owner:e}=t;e.released?e.released.push(t):(e.released=[t],queueMicrotask(()=>Q0(e)))}function Q0(t){let e=t.released;if(e){t.released=void 0;for(let n=0;n<e.length;n++){let i=e[n];if(!i.leases&&t.parts.get(i.mapKey)===i){t.parts.delete(i.mapKey);let r=t.keyed.get(i.slot);r===i?t.keyed.delete(i.slot):r instanceof Map&&r.get(i.key)===i&&r.delete(i.key),i.dropped=!0}}}}function Fr(t){let{parts:e}=t;if(t.unordered){t.unordered=!1;let n=0,i=!0;for(let r of e.values()){if(r.rank<n){i=!1;break}n=r.rank}if(!i){let r=[...e.values()].sort((s,a)=>s.rank-a.rank);e.clear();for(let s of r)e.set(s.mapKey,s)}}return e}function sd(t){let{owner:e}=t,{parts:n,keyed:i}=e;t.rank=++e.rank,n.set(t.mapKey,t);let r=i.get(t.slot);if(!r)i.set(t.slot,t);else if(r instanceof Map)r.set(t.key,t);else if(r.key===t.key)i.set(t.slot,t);else{let s=new Map;s.set(r.key,r),s.set(t.key,t),i.set(t.slot,s)}}function qi(t,e=t.props,n=t.store.get()){let i=Zi(t),r=i.slots[t.slot],s=r.role,a=r.attrs||typeof s=="function"||Ye&&r.live?Rn(t,e):void 0,o=r.attrs?.(n,a),l=typeof s=="function"?s(n,a):s;if(Ye&&(t.slot,i.label,t.id,r.live?.read(n,a)),o){let d=zs.get(r);if(d===void 0)zs.set(r,fh(o));else{let p=d|fh(o);p!==d&&zs.set(r,p)}}let c=e.id;t.made=c===void 0||o?.id!==c?o?.id??null:void 0;let u=i.slotNames[t.slot]??(i.slotNames[t.slot]=t.slot==="root"?i.name:`${i.name}-${t.slot}`),h=s===void 0?{"data-slot":u,...o}:{"data-slot":u,role:l,...o};return s!==void 0&&(h.role=l),t.el?.localName&&Hs(h.type)&&!q0(t.el.localName)&&(h.type=void 0),a1(t,h)}var Dr=new Set(["for","aria-label","aria-labelledby","aria-description","aria-roledescription","aria-valuetext","title","autocomplete","autocapitalize","autocorrect","spellcheck","inputmode","enterkeyhint"]);function XS(t,e,n){let i;for(let r in t)t[r]!==void 0&&Dr.has(r)&&e(r)&&((i??={...t})[r]=void 0);return kr(t["aria-labelledby"])&&e("aria-label")&&(!n||qS(n("aria-label")))&&((i??={...t})["aria-labelledby"]=void 0),i??t}var qS=t=>typeof t!="string"||t.trim()!=="",kr=t=>typeof t=="string"&&t.split(/\s+/).every(e=>e.startsWith("ui-sdk-"));function rm(t,e=t.props,n=t.store.get()){let i=yn(t).present;return i?i(n,Rn(t,e)):!0}function YS(t){return yn(t).present!==void 0}function $S(t,e=t.props){let n=yn(t).live;return n?a1(t,n.read(t.store.get(),Rn(t,e))):zS}var sm=(t,e=t.props)=>yn(t).selects?.selection(t,e)??"",KS={};function ad(t,e,n=t.props){let i=yn(t).selects,r=J0(t),s=i?i.subscribe(t,e,n):Y0(t.store,KS,e);return()=>{r(),s()}}function ZS(t){let e=t,n=yn(t);if(e.handlersFor===n&&e.handlers)return e.handlers;let{on:i,press:r}=n,s=ph(n);if(!i&&typeof r!="function"&&!s)return e.handlersFor=n,e.handlers=VS;let a={};for(let o in i){let l=i[o];a[o]=c=>{c.defaultPrevented||l1(c)||l(c,im(t))}}return typeof r=="function"&&(a.click??=o=>{o.defaultPrevented||(e.owner.sleeping?.wake(),r(im(t),o))}),s&&JS(e,a),e.handlersFor=n,e.handlers=a}var ph=t=>t.role==="button"||!!t.roles?.includes("button")||t.role===void 0&&typeof t.press=="function";function JS(t,e){let{keydown:n,keyup:i}=e,r=()=>{let o=yn(t).role;return typeof o=="function"?o(t.store.get(),Rn(t,t.props)):o??t.el?.getAttribute("role")},s=o=>o.target===t.el&&!l1(o)&&r()==="button",a=!1;e.keydown=o=>{n?.(o);let l=o.defaultPrevented||!s(o);o.key===" "&&(a=!l),l||pS(o,t.el)},e.keyup=o=>{i?.(o),!(o.key!==" "||!a)&&(a=!1,!o.defaultPrevented&&s(o)&&fS(o,t.el))}}function QS(t,e){let n=t[Bs];if(!n)return;let i;for(let r of Fr(n.owner).values())if(r.slot===e){if(r.el?.isConnected)return r.key;i??=r.key}return i}var e1=t=>Fr(Zi(t)).values();function ew(t,e,n){for(let i of Fr(Zi(t)).values())if(i.slot===e&&i.key!==n&&i.el?.isConnected)return i.key}function t1(t,e){let n=t[Bs];if(!n)return;let i;for(let r of Fr(n.owner).values())if(r.slot===e){if(r.el?.isConnected)return r.props;i??=r.props}return i??{}}function tw(t){t.propsListeners?.forEach(e=>e())}function od(t){return Zi(t).sleeping?.wake(),t.api}function ld(t,e){let n=t.propsListeners??=new Set;return n.add(e),()=>{n.delete(e)}}var n1=1,i1=2,r1=4,fh=t=>("hidden"in t?n1:0)|("id"in t?i1:0)|(Hs(t.type)?r1:0);function nw(t,e,n){if(q0(e.localName)){if(n.by==="framework"&&!e.hasAttribute("type")){let i=qi(t).type;i&&e.setAttribute("type",String(i))}}else{let i=e.type;(i===void 0||Hs(i))&&e.removeAttribute("type")}}var zs=new WeakMap,am=new WeakMap;function iw(t){let e=am.get(t);return e||(e=new Set(t),am.set(t,e)),e}function rw(t){let e=yn(t),n=zs.get(e);if(n===void 0){let i=e.attrs?.(t.store.get(),Rn(t,t.props));n=i?fh(i):0,zs.set(e,n)}return n}function sw(t,e,n={by:"core"}){let i=t,{owner:r}=i,s=t.el?i:r.parts.get(i.mapKey);s?!t.el&&s===i&&i.rank!==r.rank&&(i.rank=++r.rank,r.unordered=!0):sd(i);let a=yn(t);if(Ye){aw(t,t.el,e);let{focus:d}=a;typeof d=="function"&&d(t.store.get(),Rn(t,t.props)),t.slot,r.label,t.id}let o={};t.el=e,i.binding=o;let l=[J0(i)],c=rw(t);if(c&r1&&e.localName&&nw(t,e,n),c&n1&&Gg(e.ownerDocument),(n.by==="core"||n.attaches!=="all")&&(a.on||typeof a.press=="function"||ph(a))){let d=n.by==="framework"&&n.attaches!=="all"?iw(n.attaches):void 0,p=n.by==="core";if(d){for(let g in a.on)if(!d.has(g)){p=!0;break}!p&&(typeof a.press=="function"&&!d.has("click")||ph(a)&&!(d.has("keydown")&&d.has("keyup")))&&(p=!0)}if(p){let g=ZS(t);for(let y in g)(!d||!d.has(y))&&l.push(He(e,y,g[y]))}}a.live&&l.push(a.live.attach(t,e)),n.by==="framework"&&a.direct&&l.push(a.direct.attach(t,e));let u=a.asleep?.(e,t);u&&l.push(u);let{sleeping:h}=r;if(h&&a.bind){let d=()=>{let p=a.bind?.(e,t);p&&l.push(p)};h.binds.add(d),l.push(()=>h.binds.delete(d))}else if(a.bind){let d=a.bind(e,t);d&&l.push(d)}return c&i1&&typeof MutationObserver<"u"&&l.push(cw(i,e)),()=>{for(let d=0;d<l.length;d++)l[d]();i.binding===o&&(t.el=i.binding=void 0,i.own!==void 0&&Go(i))}}function aw(t,e,n){!t.key||!e||e===n||queueMicrotask(()=>{if(t.el!==n||!e.isConnected||!n.isConnected)return;let{parts:i,label:r}=Zi(t);for(let s of i.values())if(s.el===e)return;`${t.slot}${t.key}`,t.id})}var ow=(t,e)=>yn(t).connect?.(e)??(()=>{}),mh=["aria-activedescendant","aria-controls","aria-describedby","aria-details","aria-errormessage","aria-flowto","aria-labelledby","aria-owns","for","headers"],s1=t=>yn(t).attrs?.(t.store.get(),Rn(t,{...t.props,id:void 0})).id;function a1(t,e){let{owner:n}=t;if(!n.named?.size||!mh.some(s=>e[s]))return e;let i=lw(n,t.store);if(!i.size)return e;let r={...e};for(let s of mh){let a=r[s];a&&(r[s]=a.split(" ").map(o=>i.get(o)??o).join(" "))}return r}function lw(t,e){let n=$0(e);if(t.aliases?.version===n)return t.aliases.map;let i=new Map;for(let r of t.named){let s=s1(r);s!==void 0&&s!==r.own&&i.set(s,r.own)}return t.aliases={version:n,map:i},i}function cw(t,e){let n=o1(e);(t.own!==void 0||n&&n!==t.made)&&Go(t);let i=Oi.get(e);i?i instanceof Set?i.add(t):i!==t&&Oi.set(e,new Set([i,t])):(Oi.set(e,t),hw().observe(e,uw)),om++;let r=!0;return()=>{if(!r)return;r=!1;let s=Oi.get(e);s===t?Oi.delete(e):s instanceof Set&&(s.delete(t),s.size||Oi.delete(e)),!--om&&Nr&&(Nr.disconnect(),Nr=void 0)}}var uw={attributeFilter:["id"]},Oi=new WeakMap,Nr,om=0;function hw(){return Nr||(Nr=new MutationObserver(t=>{for(let{target:e}of t){let n=Oi.get(e);if(n instanceof Set)for(let i of n)Go(i);else n&&Go(n)}})),Nr}function Go(t){let{owner:e}=t;e.unread||(e.unread=new Set,fl(()=>dw(e,t.store))),e.unread.add(t)}function dw(t,e){let n=t.unread;t.unread=void 0;let i=t.renamed===!0;t.renamed=void 0;for(let r of n)i=pw(r,r.el&&o1(r.el))||i;i&&IS(e)}function o1(t){let e=t.id;return e&&typeof e=="object"?t.getAttribute("id"):e}function pw(t,e){let n=s1(t),i=e&&e!==n?e:void 0;if(i===t.own)return!1;let{owner:r}=t;return t.own=i,r.named??=new Set,i===void 0?r.named.delete(t):r.named.add(t),r.aliases=void 0,n!==void 0}function l1(t){return(t.type==="keydown"||t.type==="keyup")&&(typeof t.key!="string"||Vr(t))}var Ws={},Ps=new Set,fw=new WeakMap;function mw(t,e,n,i){pl(()=>{let r,s,a;if(Ws.add)r=Ws.add(t,e,n,i);else if(typeof document<"u"&&(Ps.add(s=new WeakRef(t)),a={parts:e,definition:n,options:i},fw.set(t,a),Ps.size%1e3===0))for(let o of Ps)o.deref()||Ps.delete(o);return()=>{(r??a?.unwatch)?.(),r=void 0,a&&(a.unwatch=void 0),s&&(Ps.delete(s),s=void 0)}})}function cd(t){let e=t.slots(l=>l),n=Object.values(e).some(l=>Object.values(l.props??{}).some(c=>(typeof c=="object"?c.kind:c)==="key")),i=t.name,r=t.label??i,s={};for(let l in e)s[l]=l==="root"?i:`${i}-${l}`;let a=l=>{let c=l,u=l.id,h=t.state(c),d=t.sync?.(c),p=d?{...h,...d}:h,g=t.live??vw,y=RS(p,g),f,m,v=Ye?{component:r,id:u}:void 0,x=Ye?(t.controlled??["open","value","checked"]).filter(H=>H in y.get()):lm,_=Ye&&(t.formField||t.options&&"form"in t.options)?x.filter(H=>H==="value"||H==="checked"):lm,S=Ye?rS(e,v):e,M;function C(H){M?.has(H)||(M||(M=new Set,P.slots=Object.create(S)),M.add(H),Object.assign(P.slots,H.slots),(H.extend||Object.values(H.slots).some(ee=>!ee.asleep))&&($(),H.extend?.(Y)))}let P={name:i,label:r,slots:S,slotNames:s,parts:new Map,keyed:new Map,rank:0},{parts:R}=P;function L(H={}){return H.id??(H.value==null?"":String(H.value))}let q;function V(H,ee={},he=!1){let J=L(ee),w=P.keyed.get(H),T=w instanceof Map?w.get(J):w?.key===J?w:void 0;if(T){if(he)return T}else{let z=`${H}:${J}`;T=P.sleeping?new GS(H,J,z,u,y,ee,P):{slot:H,key:J,mapKey:z,id:u,api:Y,store:y,props:ee,el:void 0,owner:P,leases:0},sd(T),he&&jS(T)}return T.props=ee,tw(T),T}function ie(H,ee){if(ee===void 0){for(let J of Fr(P).values())if(J.slot===H&&J.el?.isConnected)return J.el;return}let he=R.get(`${H}:${ee}`)?.el;return he?.isConnected?he:void 0}let B={id:u,label:r,store:y,options:()=>c,onOptions:H=>{(m??=[]).push(H)},onDestroy:H=>{(f??=[]).push(H)},parts:()=>Fr(P).values(),element:ie,props:(H,ee="")=>{let he=q?.[H];return he&&L(he)===ee?he:R.get(`${H}:${ee}`)?.props}},Y;function ne(){if(Y=t.api(B),n){let H=Y.internal??={};H.keyOf??=ee=>id(ee)}if(P.api=Y,wS(B,Y),Ye)for(let H of t.agent?.actions??[])typeof Y[H]!="function"&&`${H}`}let de=!1;function $(){let{sleeping:H}=P;if(!(!H||de)){de=!0,bS(j,ne),P.sleeping=void 0;for(let ee of[...H.binds])ee()}}t.asleep?.(c)?P.sleeping={wake:$,binds:new Set}:ne();let ce=!1,ae=!1,re=!1,te=(H,ee)=>ES(y,H,t.sync?.(H),ee),j={types:void 0,name:i,id:u,get:y.get,subscribe:y.subscribe,get api(){return $(),Y},part:V,use:C,preview(H,ee=!1){let he=te({...H,id:u},y.get()),J=y.get();for(let w in he)if(!(ee&&g.includes(w))&&!gn(J[w],he[w]))return{...J,...he}},get derives(){return AS(y)},view(H,ee,he){let J=q;q=he;try{return y.view(H,ee)}finally{q=J}},setOptions(H){let ee=Ka(y),he=H.id===u?H:{...H,id:u},J=Ye&&ae?te(he,ee):void 0;c=he,P.sleeping&&!t.asleep(c)&&$();let w=te(c,ee);Ye&&J&&gw(J,w,ee).length&&{...v};let T;ce=!0,gh++;try{if(m)for(let F of m)T=F(c,w)??T;let z=Ka(y)===ee?w:te(c,Ka(y));z&&dl(T,()=>y.set(z,!0))}finally{ce=!1,gh--}},startState:H=>t.state({...H,id:u}),follow(H){ae=!0;let ee,he,J=(w=Ka(y),T)=>{if(T)return te({...T,id:u},w);if(re)return he;let z=H();if(ee?.options!==z||ee.state!==w){let F=te({...z,id:u},w);he=ee?.options===z?bw(w,he,F):F,ee={options:z,state:w}}return he};return y.follow(J),Ye&&y.subscribe((w,T,z)=>{ce&&!T&&!aS()&&{...v,keys:[...z]}}),J},destroy(){re||(re=!0,_S(j),f&&yS(()=>{for(let H=0;H<f.length;H++)f[H]()}),Ye&&{...v})}};return LS(j,y),mw(j,R,t,B.options),Ye&&{...v},j},o=l=>xS(()=>a(l));return Object.defineProperty(o,"name",{value:i}),Object.assign(o,{options:t.options,slots:e})}function gw(t,e,n){let i=t,r=e??{},s=n;return[...new Set([...Object.keys(i),...Object.keys(r)])].filter(a=>!gn(a in i?i[a]:s[a],a in r?r[a]:s[a]))}var vw=[],lm=[],cm=new WeakMap;function yw(t){let e=cm.get(t);if(!e){let{options:n,slots:i={}}=t;e={options:{debug:"boolean",...n},slots:Object.fromEntries(Object.entries(i).map(([r,s])=>[r,s.props??{}]))},cm.set(t,e)}return e}var gh=0,xw=()=>gh>0,Au=t=>$0(t);function bw(t,e,n){if(!e||!n)return n;let i=n;for(let r in n)t[r]!==n[r]&&t[r]===e[r]&&CS(t[r],n[r])&&(i===n&&(i={...n}),i[r]=t[r]);return i}var _w=t=>`${t[0].toUpperCase()}${t.slice(1)}`,c1=(t,e)=>`on${_w(t)}${e}`;function u1(t,e,n,i,r){Ye&&t.options().debug&&console.debug(`[ui-sdk] ${t.label}#${t.id} ${e}: ${String(n)} (${i}, ${r})`)}function Mw(t,e){let{store:n,options:i}=t,r=new Map,s=new Map,a=new Map;return t.onOptions((o,l)=>{if(!l)return;let c;for(let[u,h]of r)u in l&&(gn(l[u],h.value)&&(c=h.source),r.delete(u));return c}),Ye&&t.onDestroy(()=>{}),(o,l,c)=>{if(a.has(o)&&gn(a.get(o),l))return!1;let u=(s.get(o)??0)+1;s.set(o,u);let h=n.get()[o];if(gn(h,l))return!1;let{reason:d,event:p}=c,g=D0(c,c.source??e(d,p));Ye&&(t.label,t.id),u1(t,o,l,d,g.source);let y=i(),f=y[o]!==void 0,m=a.has(o),v=a.get(o);a.set(o,l);try{dl(g.source,()=>{let x=c1(o,"Change"),_=y[x];if(typeof _=="function"){let M=Ye&&!!p?.defaultPrevented;_(l,g),Ye&&(t.label,t.id)}let S=s.get(o)!==u;!g.canceled&&!f&&!S&&n.set({[o]:l})})}finally{m?a.set(o,v):a.delete(o)}return Ye&&(t.label,t.id,g.source,g.canceled),g.canceled?(Ws.cancel?.(t.id,o,g.source),!1):(Ws.change?.(t.id,o,l,g,h),f&&(r.set(o,{value:l,source:g.source}),Ye&&(t.label,t.id,g.source)),!0)}}function Ho(t,e,n,i){let r=i.source??I0(i.reason);Ye&&(t.label,t.id,i.reason),u1(t,e,n,i.reason,r)}var ud="pointer",um=new WeakSet,hm=!1,dm=!1,pm=!1,hd=!1,js="mouse",vh=!1,Sw=()=>vh=!1,h1=new WeakMap,Wo=null,ww=()=>Wo=null;function d1(t){t.key!=="Enter"&&t.key!==" "||(Wo=t.target,setTimeout(ww))}function Tw(t){d1(t),hd=!1;let e=t.metaKey||t.ctrlKey||t.altKey||/^(Meta|Control|Alt|Shift)$/.test(t.key);(t.key==="Tab"||!e)&&(ud="keyboard")}function fm(t){if(ud="pointer",hd=!1,!("pointerType"in t)){vh||(js="touch");return}vh=!0,setTimeout(Sw);let e=t.pointerType;js=p1(t)?"virtual":e==="touch"||e==="pen"?e:"mouse"}function Ew(t){let e=t.relatedTarget;e&&h1.set(t.composedPath()[0],new WeakRef(e))}function Aw(t,e){let n=new Set,i=t;for(;i&&e(i)&&!n.has(i);)n.add(i),i=h1.get(i)?.deref();return i&&!e(i)?i:void 0}function Xs(t=typeof document>"u"?void 0:document){if(!t||um.has(t))return;um.add(t),t.addEventListener("keydown",Tw,!0),t.addEventListener("keyup",d1,!0),t.addEventListener("pointerdown",fm,!0),t.addEventListener("focusin",Ew,!0),t.addEventListener("touchstart",fm,{capture:!0,passive:!0});let e=t.defaultView;e?.addEventListener("blur",n=>{n.target===e&&(hd=!0)})}function dd(t){if(t){Xs(t.ownerDocument);return}hm||(hm=!0,queueMicrotask(()=>Xs()))}function p1(t){return t.type==="pointermove"?!1:t.width===0&&t.height===0&&t.pressure===0?!0:t.pointerType==="mouse"&&typeof navigator<"u"&&navigator.maxTouchPoints>0&&t.width===1&&t.height===1&&t.pressure===0&&t.detail===0}function Cw(t){return t.detail>0?js:Wo&&Wo.contains(t.target)?"keyboard":"virtual"}function Rw(t){let{pointerType:e}=t;return t.type==="contextmenu"&&t.button!==2&&!t.ctrlKey&&e!=="touch"&&e!=="pen"}var mm=()=>ud==="keyboard"?"keyboard":js;function ml(t){if(Xs(),!t)return mm();if(!hl(t))return"programmatic";if(t.type.startsWith("key")||Rw(t))return"keyboard";if(t.type.startsWith("touch"))return"touch";if(t.type==="click")return Cw(t);let e=t.pointerType;return e==="mouse"||e==="touch"||e==="pen"?p1(t)?"virtual":e:"button"in t?js:mm()}function Pw(t){Xs(t.ownerDocument),dm=!0;try{t.focus({preventScroll:!0})}finally{dm=!1}}function Cu(t){Xs(t.ownerDocument),pm=!0;try{t.focus({preventScroll:!0})}finally{pm=!1}}var Lw=t=>/^(pointer|touch|hover|mouse|pen)$/.test(t)?"pointer":"keyboard";function Iw(t,e,n){let i=e,r,s=u=>{i=u,t.getAttribute("data-modality")!==u&&t.setAttribute("data-modality",u)};s(e);let a=u=>{let{metaKey:h,ctrlKey:d,key:p}=u;if(h||d||/^(Meta|Control|Alt|Shift)$/.test(p))return;let g=u.composedPath();(g.includes(t)||n?.().some(y=>y&&g.includes(y)))&&s("keyboard")},o=u=>{ml(u)!=="virtual"&&s("pointer")},l=u=>{let h={x:u.clientX,y:u.clientY},d=r&&Math.hypot(h.x-r.x,h.y-r.y)>2;r=h,d&&i!=="pointer"&&s("pointer")},c=n?new Set([t.getRootNode(),t.ownerDocument]):[t];return c.forEach(u=>u.addEventListener("keydown",a,!0)),t.addEventListener("pointerdown",o,!0),t.addEventListener("pointermove",l,!0),()=>{c.forEach(u=>u.removeEventListener("keydown",a,!0)),t.removeEventListener("pointerdown",o,!0),t.removeEventListener("pointermove",l,!0),t.removeAttribute("data-modality")}}var na=(t,e)=>I0(t,e&&(()=>ml(e)));function f1(){return dd(),na}function m1(t,e=f1()){return Mw(t,e)}function Dw(t){let{store:e,options:n}=t,i=f1(),r=(s,a,o)=>{gn(e.get()[s],a)||(e.set({[s]:a}),Ho(t,s,a,{reason:"action",source:o}))};return O0(t,()=>e.get().pending),{internal:{press(s,a=o=>n().action?.(s,o)){let o=e.get();if(Lt(o)||o.pending)return s?.preventDefault();let l=i("action",s);r("error",void 0,l),k0(a,l,{pending:c=>r("pending",c,l),done:()=>{},failed:c=>r("error",c,l)})}}}}var Nw=Dw,Uw=cd({name:"button",options:{disabled:"boolean",focusableWhenDisabled:"boolean",type:"string",pendingAnnouncement:"string",action:"action"},state:t=>({disabled:!!t.disabled,formDisabled:!1,focusableWhenDisabled:!!t.focusableWhenDisabled,type:t.type??"button",element:"unknown",pending:!1,error:void 0}),sync:t=>({disabled:!!t.disabled,focusableWhenDisabled:!!t.focusableWhenDisabled,type:t.type??"button"}),api:t=>Nw(t),slots:t=>({root:t({...mS(e=>e.element),focus:"tab-stop",state:e=>({disabled:Lt(e),pending:e.pending,error:e.error}),attrs:e=>({...gS(e.element,{type:e.type,disabled:Lt(e),focusable:e.focusableWhenDisabled}),...e.pending&&!Lt(e)&&{"aria-disabled":"true"},"aria-busy":e.pending?"true":void 0,"data-disabled":Lt(e)?"":void 0,"data-pending":e.pending?"":void 0}),press:({api:e},n)=>e.internal.press(n),bind(e,{store:n}){return n.set({element:G0(e)}),QM(e,n)}})})}),Fw=Uw;function di(t,e){let n=[...t.parts()].filter(i=>i.slot===e&&!!i.el?.isConnected);return Bo(n).map(({el:i,key:r,props:s})=>({el:i,key:r,props:s}))}Wt();function yh(){return vt&&typeof HTMLElement.prototype.showPopover=="function"}var jo=new Set;function kw(t){let e=new WeakRef(t);return jo.add(e),()=>{jo.delete(e)}}function g1(t){if(t){for(let e of jo){let n=e.deref();n?n(t):jo.delete(e)}return t}return vt&&!yh()?document.body:null}var v1=new WeakMap;function Ow(t,e){v1.set(t,e)}function gm(t,e){let n=e;for(;n&&!t.contains(n);){let i=v1.get(n)?.();n=i?.isConnected?i:n.parentNode??n.host}return!!n}function ft(t=document){let e=t.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function gl(t){let e=[t],n=t;for(;n;){let i=n.assignedSlot??n.parentNode??n.host;i&&i!==n.parentNode&&e.push(i),n=i}return e}function Et(t,e){return gl(e).some(n=>t.contains(n))}function pd(t,e){for(let n of gl(t)){let i=n.closest?.(e);if(i)return i}return null}var xh,Bw;function fi(){return xh?xh==="apple":Bw??=vt&&/Mac|iPhone|iPad|iPod/.test(navigator.platform||navigator.userAgent)}function zw(){return xh==="apple"}var vm={alt:"Alt",option:"Alt",opt:"Alt",shift:"Shift",ctrl:"Control",control:"Control",cmd:"Meta",command:"Meta",meta:"Meta",backspace:"Backspace",delete:"Delete",del:"Delete",enter:"Enter",return:"Enter",escape:"Escape",esc:"Escape",tab:"Tab",space:"Space",up:"ArrowUp",down:"ArrowDown",left:"ArrowLeft",right:"ArrowRight",arrowup:"ArrowUp",arrowdown:"ArrowDown",arrowleft:"ArrowLeft",arrowright:"ArrowRight",home:"Home",end:"End",pageup:"PageUp",pagedown:"PageDown"};function vl(t,e){return t.split("+").map(n=>{let i=n.toLowerCase();return i==="mod"?e?"Meta":"Control":vm[i]?vm[i]:n.length>1?n[0].toUpperCase()+n.slice(1):n.toUpperCase()}).join("+")}function fd(t,e=fi()){return md(t).map(n=>vl(n,e)).join(" ")}var Vw={Meta:"\u2318",Control:"\u2303",Alt:"\u2325",Shift:"\u21E7",Backspace:"\u232B",Delete:"\u2326",Enter:"\u21A9",Escape:"\u238B",Tab:"\u21E5",Space:"\u2423",ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",PageUp:"\u21DE",PageDown:"\u21DF",Home:"\u2196",End:"\u2198"},ym=["Control","Alt","Shift","Meta"],xm=t=>{let e=ym.indexOf(t);return e===-1?ym.length:e},Gw={Control:"Ctrl",Delete:"Del",Escape:"Esc",ArrowUp:"Up",ArrowDown:"Down",ArrowLeft:"Left",ArrowRight:"Right"};function y1(t,e=fi()){let n=vl(md(t)[0]??"",e);if(!n)return"";let i=n.split("+");return`\u2066${e?i.sort((r,s)=>xm(r)-xm(s)).map(r=>Vw[r]??r).join(""):i.map(r=>Gw[r]??r).join("+")}\u2069`}function Hw(t,e){let n=t.key.length===1?t.key.toLowerCase():t.key;return e==="Space"?n===" ":/^[A-Z0-9]$/.test(e)?n===e.toLowerCase()?!0:/^[a-z0-9]$/.test(n)?!1:t.code===(/\d/.test(e)?`Digit${e}`:`Key${e}`):n.toLowerCase()===e.toLowerCase()}var Ww={",":["Comma","<"],".":["Period",">"],"/":["Slash","?"],";":["Semicolon",":"],"'":["Quote",'"'],"[":["BracketLeft","{"],"]":["BracketRight","}"],"-":["Minus","_"],"=":["Equal","+"],"`":["Backquote","~"],"\\":["Backslash","|"]};function jw(t,e){let n=Ww[e];return!n||t.code!==n[0]?!1:t.key===n[1]||!/^[!-~]$/.test(t.key)}var Xw=[new Map,new Map],bm=new Map;function md(t){return t.split(/\s+/).filter(Boolean)}function qw(t,e,n){let i=Xw[+n],r=i.get(e);r||i.set(e,r=vl(e,n).split("+"));let s=r.at(-1),a=r.includes("Shift"),o=r.includes("Alt"),l=!a&&s.length===1&&!/\d/.test(s)&&s.toLowerCase()===s.toUpperCase(),c=Hw(t,s);return(c||(a||o)&&jw(t,s))&&t.metaKey===r.includes("Meta")&&t.ctrlKey===r.includes("Control")&&t.altKey===o&&(c&&l||t.shiftKey===a)}function Yw(t,e,n=fi()){if(typeof t.key!="string")return;let i=bm.get(e);return i||bm.set(e,i=md(e)),i.find(r=>qw(t,r,n))}function _m(t){return/(^|\+)(Meta|Control|Alt)(\+|$)/.test(vl(t,!0))}function Ru(t,e,n,i){if(e==="first")return 0;if(e==="last")return n-1;let r=t+e;return i?(r%n+n)%n:Math.max(0,Math.min(n-1,r))}function $w(t,e,n,i,r=0,s=0){return n-r<t?Math.max(0,n-r):n+i+s>t+e?Math.max(0,n+i+s-e):t}Wt();function Kw(t,e){if(!vt)return()=>{};let n=t?.ownerDocument??document,i=!0,r=!1,s=setTimeout(()=>{r=!0}),a=()=>{i=!1,clearTimeout(s),n.removeEventListener("focusin",l,!0),n.removeEventListener("focusout",u,!0),n.removeEventListener("pointerdown",c,!0),n.removeEventListener("keydown",c,!0)},o=(h,d)=>{i&&(a(),e(h,d))},l=h=>o(h.target,h),c=h=>o(null,h),u=h=>{r&&t&&h.target===t&&!h.relatedTarget&&queueMicrotask(()=>{t.isConnected&&n.activeElement!==t&&o(null)})};return n.addEventListener("focusin",l,!0),n.addEventListener("focusout",u,!0),n.addEventListener("pointerdown",c,!0),n.addEventListener("keydown",c,!0),a}function x1(t){try{return Intl.getCanonicalLocales(t?t.split(/[.@]/)[0].replaceAll("_","-"):[])[0]}catch{}}function b1(){if(!(typeof navigator>"u"))return x1(navigator.languages?.[0]??navigator.language)}function Zw(t){if(typeof document>"u")return;let e=(t??document.documentElement).closest("[lang]")?.getAttribute("lang");return x1(e)??b1()}function Jw(t,e){let n=()=>e(Zw(t)??null);t.isConnected?n():queueMicrotask(n)}var Mm=t=>t.locale??t.pageLocale??"en-US",Qw="abcdefghijklmnopqrstuvwxyz",eT=/\p{Diacritic}/gu,tT=/\p{Script=Latin}/u,nT=/^[\u0000-\u007f]*$/,iT=/^(tr|az|lt)\b/i;function rT(t){let e=new Intl.Collator(t,{sensitivity:"base",usage:"search"}),n=iT.test(t??"")?o=>o.toLocaleLowerCase(t):o=>o.toLowerCase(),i=new Map,r=new Map;function s(o){let l=i.get(o);if(l!==void 0)return l;let c=n(o);if(o<"\x80")return i.set(o,c),c;let u=n(o.normalize("NFD").replace(eT,""));return u.length===o.length&&u!==c&&e.compare(o,u)===0?l=u:tT.test(o)&&(l=[...Qw].find(h=>e.compare(o,h)===0)),l??=c.length===o.length?c:o,i.set(o,l),l}function a(o){let l=r.get(o);if(l!==void 0)return l;if(nT.test(o))l=n(o);else{l="";for(let c of o)l+=s(c)}return r.size>5e4&&r.clear(),r.set(o,l),l}return{locale:t,fold:a}}var vo,Sm=0,wm=!1;function sT(){return vo||(!wm&&typeof window<"u"&&typeof window.addEventListener=="function"&&(wm=!0,window.addEventListener("languagechange",()=>{Sm++,vo=void 0})),Sm++,vo=rT(b1()))}var Yi=t=>(vo??sT()).fold(t);function _1(t){let e=0;for(;e<t.length&&t.charCodeAt(e)<=32;)e++;return e}var aT=(()=>{let t=new Uint8Array(128);for(let e of" -_/.:,()[]@#")t[e.charCodeAt(0)]=1;return t})(),oT=(t,e)=>e===0||aT[t.charCodeAt(e-1)]===1;function lT(t,e,n){let i=Yi(e.trim());if(!i)return[];let r=Yi(t),s=r.indexOf(i);if(n==="startsWith"){let a=_1(r);return r.startsWith(i,a)?[{start:a,end:a+i.length}]:[]}if(s!==-1){let a=n==="fuzzy"?cT(r,i,s):s;return[{start:a,end:a+i.length}]}return n==="fuzzy"?uT(r,i):[]}function cT(t,e,n){for(let i=n;i!==-1;i=t.indexOf(e,i+1))if(oT(t,i))return i;return n}function uT(t,e){let n=[],i=0;for(let r of e){if(r===" ")continue;let s=t.indexOf(r,i);if(s===-1)return[];let a=s+r.length,o=n.at(-1);o&&o.end===s?o.end=a:n.push({start:s,end:a}),i=a}return n}function hT(t,e){if(!e.length)return[{text:t,match:!1}];let n=[],i=0;for(let{start:r,end:s}of e)r>i&&n.push({text:t.slice(i,r),match:!1}),n.push({text:t.slice(r,s),match:!0}),i=s;return i<t.length&&n.push({text:t.slice(i),match:!1}),n}function Tm(t){let e=Yi(t),n=e.length;if(!n)return e;let i=e.charCodeAt(0),r=e.charCodeAt(n-1);return i>32&&i<127&&r>32&&r<127?e:e.trim()}function Em(t){return t.key.length===1&&!t.ctrlKey&&!t.metaKey&&!t.altKey}function M1(t){let e="";for(let n=t.firstChild;n;n=n.nextSibling)if(n.nodeType===3)e+=n.nodeValue;else if(n.nodeType===1){let i=n;if(i.hasAttribute("hidden")||i.hasAttribute("aria-hidden")&&i.getAttribute("aria-hidden")==="true")continue;e+=i.firstElementChild?M1(i):i.textContent??""}return e}function S1(t){return t.hasAttribute("aria-hidden")&&t.getAttribute("aria-hidden")==="true"?"":t.firstElementChild?M1(t):t.textContent??""}function dT(t){return S1(t).replace(/\s+/g," ").trim()||(t.getAttribute("aria-label")??"")}function Am(t,e){return e.length===1?t+1:Math.max(t,0)}function pT(t=500){let e="",n="",i=!1,r;function s(){e="",n="",i=!1,clearTimeout(r)}function a(l,c,u){let h=l.length;for(let d=0;d<h;d++){let p=((u+d)%h+h)%h;if(Tm(l[p]).startsWith(c))return p}return-1}function o(l,c,u){if(l.length!==1||l===" "&&!e)return-1;clearTimeout(r),r=setTimeout(s,t);let h=Tm(l)||l;if(i=h===n&&(i||e.length===1),n=h,e+=h,i){let d=a(c,e,Math.max(u,0));return d!==-1?d:a(c,h,Am(u,h))}return a(c,e,Am(u,e))}return Object.assign(o,{reset:s,active:()=>e.length>0})}function Or(t){return typeof t=="string"?{value:t,label:t}:t}var ia=t=>typeof t=="object"&&"type"in t&&t.type==="group",Br=t=>typeof t=="object"&&"type"in t&&t.type==="separator";function fT(t,e){let n=[],i=e,r=!1;for(let s of t){if(i<=0){r=!0;break}if(ia(s)){let a=s.items.slice(0,i);i-=a.length,r||=a.length<s.items.length,n.push(r?{...s,items:a}:s)}else n.push(s),i-=Br(s)?0:1}if(!r)return t;for(;n.length&&Br(n[n.length-1]);)n.pop();return n}function mT(t,e){let n=[];for(let i=0;i<t.length;i++){let r=t[i];if(!Br(r)){if(ia(r)){let s=`group-${i}`;for(let a=0;a<r.items.length;a++)n.push(Cm(Or(r.items[a]),e,s));continue}n.push(Cm(Or(r),e))}}return n}function Cm(t,e,n){return{key:e(t.value),value:t.value,label:t.label,keywords:t.keywords,disabled:!!t.disabled,group:n}}function w1(t,e){for(let n=t.parentElement;n;n=n.parentElement){let i=getComputedStyle(n);if(/(auto|scroll)/.test(i.overflowY)&&n.scrollHeight>n.clientHeight){let r=n.getBoundingClientRect(),s=n.offsetHeight,a=s>0&&r.height>0&&Math.abs(s-r.height)>.5?s/r.height:1,o=(t.getBoundingClientRect().top-r.top)*a-n.clientTop+n.scrollTop,l=parseFloat(i.scrollPaddingTop)||0,c=parseFloat(i.scrollPaddingBottom)||0,u=$w(n.scrollTop,n.clientHeight,o,t.offsetHeight,l,c),h=Math.min(u,n.scrollHeight-n.clientHeight);h!==n.scrollTop&&(n.scrollTop=h);return}if(n===e)return}}function gT(t,e){let n=t.ownerDocument,i=n.activeElement,r=i?.getAttribute("aria-controls")?.split(/\s+/),s=!!e&&!!i&&(e.contains(i)||!!e.id&&!!r?.includes(e.id)),a=n.defaultView;if(!s||!a)return;let{top:o,bottom:l}=t.getBoundingClientRect();(o<0||l>a.innerHeight)&&t.scrollIntoView?.({block:"nearest",inline:"nearest"})}function vT(t,e){let{store:n}=t,i=typeof t.focus=="function"?t.focus:()=>t.focus,r=UM(),s=new Map,a=pT(),o=new Set,l,c,u,h,d=0,p=0,g=(G,se)=>{let Q=t.toKey(G.value),ge=!!G.disabled;return{key:Q,value:G.value,label:G.label,keywords:G.keywords,get disabled(){return ge||!!r.get(Q)?.meta().disabled},group:se}};function y(G){let se=[];for(let Q=0;Q<G.length;Q++){let ge=G[Q];if(!Br(ge)){if(ia(ge)){let Se=`group-${Q}`;for(let Pe=0;Pe<ge.items.length;Pe++)se.push(g(Or(ge.items[Pe]),Se));continue}se.push(g(Or(ge)))}}return se}let f=(G,se)=>{if(se?.data===G)return se;let Q=y(G),ge=new Map;for(let Se=0;Se<Q.length;Se++)ge.set(Q[Se].key,Q[Se]);return{data:G,flat:Q,byKey:ge}},m,v;function x(G,se){if(m!==G){m=G,v=new Map;for(let Q=0;Q<G.length;Q++){let ge=G[Q].key;v.has(ge)||v.set(ge,Q)}}return v.get(se)??-1}function _(){let G=t.items();if(G)return l=f(G,l)}function S(){let G=t.emptyItems?.();return G&&(c=f(G,c))}function M(){if(!(!t.items()||!(t.showEmpty?.()??!t.query().trim())))return S()}function C(G){return _()?.byKey.get(G)??S()?.byKey.get(G)}function P(){let G=M()??_();if(!G)return;let se=t.query(),Q=t.filter(),ge=t.rank?.()??!1,Se=t.maxVisible?.();if(u?.data!==G.data||u.query!==se||u.filter!==Q||u.rank!==ge||u.maxVisible!==Se){let Pe=e.data(G.data,se,Q,{rank:ge}),Re=Se===void 0?Pe:fT(Pe,Math.max(0,Se));u={data:G.data,query:se,filter:Q,rank:ge,maxVisible:Se,list:Re,flat:Re===G.data?G.flat:y(Re)}}return u}function R(){let G=t.query().trim()||t.maxVisible?.()!==void 0?P():void 0;return G&&(G.keys??=new Set(G.flat.map(({key:se})=>se)))}let L=(G,se=R())=>!se||se.has(G)||!C(G);function q(G,se){let Q=r.get(G)?.el;if(!Q||Q===se||!Q.isConnected)return;let ge=se.getAttribute("data-slot")??"";`${G}`,ge.replace(/-item$/,"")}function V(G,se){let Q=se.meta(),ge=Q.label??dT(se.el);if(Q.pinned)return ge;let Se=s.get(G);return Se?.label!==ge&&(s.set(G,{...Se,label:ge,value:Q.value}),d++),ge}function ie(G,se){let Q=se.meta();return{key:G,value:Q.value,label:V(G,se),keywords:Q.keywords,get disabled(){return!!se.meta().disabled},group:Q.group,pinned:Q.pinned}}let B=new Map,Y=new Set,ne=new Set,de=(G,se)=>_()?L(G):ce(G,se);function $(G,se){B.set(G,se),se.index!==void 0?Y.add(G):Y.size&&Y.delete(G);let Q=de(G,se);return Q?ne.size&&ne.delete(G):ne.add(G),Q}function ce(G,se){let Q=r.get(G),ge=se.label??(Q?V(G,Q):s.get(G)?.label||(typeof se.value=="string"?se.value:""));return e.matches({value:se.value,label:ge,keywords:se.keywords},t.query(),t.filter())}function ae(G){if(!o.size)return G;let se=G.length?r.get(G[0].key)?.el:void 0,Q=[],ge=[];for(let Se of o){let Pe=r.get(Se);Pe?.el.isConnected&&(se?.isConnected&&ui(Pe.el,se)?Q:ge).push(ie(Se,Pe))}return Q.length||ge.length?[...Q,...G,...ge]:G}function re(G,se){if(se===-1||!o.size||!P())return se;if(G[se].pinned)return-1;let Q=0;for(;G[Q].pinned;)Q++;return se-Q}function te(){let G=r.list(),se=t.query(),Q=t.filter();if(h?.order===G&&h.query===se&&h.filter===Q&&h.version===d)return h.list;let ge=Q!==!1&&Q!==void 0&&!!se.trim(),Se=[];for(let Pe=0;Pe<G.length;Pe++){let Re=G[Pe],Fe=ie(Re.key,Re);(!ge||Fe.pinned||e.matches({value:Fe.value,label:Fe.label,keywords:Fe.keywords},se,Q))&&Se.push(Fe)}return h={order:G,query:se,filter:Q,version:d,list:Se},Se}function j(){let G=P();return G?ae(G.flat):te()}let H=G=>G.disabled||!!t.blocked?.(G);function ee(G){if(G===null)return;let se=C(G);if(se)return se;let Q=r.get(G);if(Q)return ie(G,Q);let ge=s.get(G);if(ge)return{key:G,value:ge.value,label:ge.label,disabled:!1}}let he=0;function J(G,se,Q=!1){if(i()==="real"&&se&&t.active()&&G.focus({preventScroll:!0}),t.keepInView?.()!==!1){if(Q&&typeof requestAnimationFrame=="function"){he||=requestAnimationFrame(()=>{he=0;let ge=n.get().highlighted,Se=ge===null?void 0:r.get(ge)?.el;Se?.isConnected&&J(Se,!1)});return}w1(G,(t.scrollRoot??t.container)?.()),gT(G,t.container?.())}}let w=null,T,z;function F(G,{focus:se=!0,event:Q}={}){if(n.set({highlighted:G}),t.onHighlight||t.onLastReached){let Se=j(),Pe=G===null?-1:x(Se,G);if(t.onHighlight?.(G,re(Se,Pe),Q),t.onLastReached&&Pe!==-1){let Re=Se.length-1;if(t.skipDisabled)for(;Re>0&&Se[Re].disabled;)Re--;Pe===Re&&t.onLastReached()}}if(G===null)return;let ge=r.get(G)?.el;if(ge?.isConnected){w=G;let Se=t.query(),Pe=t.items(),Re=Se!==T||Pe!==z;T=Se,z=Pe,J(ge,se,Re)}}function b(G,{loop:se=t.loop()&&Math.abs(Number(G))===1}={}){let Q=j(),ge=Q.length;if(!ge)return;let Se=n.get().highlighted;if(!t.skipDisabled){let U=Se===null?-1:x(Q,Se);return U!==-1||typeof G!="number"?Q[Ru(U,G,ge,se)].key:Q[G>0?0:ge-1].key}if(G==="first"){for(let U=0;U<ge;U++)if(!Q[U].disabled)return Q[U].key;return}if(G==="last"){for(let U=ge-1;U>=0;U--)if(!Q[U].disabled)return Q[U].key;return}let Pe=Se===null?-1:x(Q,Se);if(Pe===-1){if(G>0){for(let U=0;U<ge;U++)if(!Q[U].disabled)return Q[U].key}else for(let U=ge-1;U>=0;U--)if(!Q[U].disabled)return Q[U].key;return}if(G===1){for(let U=Pe+1;U<ge;U++)if(!Q[U].disabled)return Q[U].key;if(se){for(let U=0;U<=Pe;U++)if(!Q[U].disabled)return Q[U].key;return}if(!Q[Pe].disabled)return Q[Pe].key;for(let U=0;U<Pe;U++)if(!Q[U].disabled)return Q[Pe].key;return}if(G===-1){for(let U=Pe-1;U>=0;U--)if(!Q[U].disabled)return Q[U].key;if(se){for(let U=ge-1;U>=Pe;U--)if(!Q[U].disabled)return Q[U].key;return}if(!Q[Pe].disabled)return Q[Pe].key;for(let U=Pe+1;U<ge;U++)if(!Q[U].disabled)return Q[Pe].key;return}let Re=[],Fe=-1,We=0;for(let U=0;U<ge;U++)Q[U].disabled||(U===Pe?Fe=Re.length:U<Pe&&We++,Re.push(Q[U]));if(Re.length)return Fe!==-1?Re[Ru(Fe,G,Re.length,se)].key:!se&&We===(G>0?Re.length:0)?Q[Pe].key:Re[Ru(G>0?We-1:We,G,Re.length,se)].key}function A(G,se){let Q=b(G);Q!==void 0&&F(Q,{event:se})}function k(G,se){let Q=j().filter(Se=>!Se.pinned),ge=a(G,Q.map(Se=>H(Se)?"":Se.label),Q.findIndex(Se=>Se.key===se));return ge===-1?void 0:Q[ge]}function I(G){let se=G.ownerDocument;return!se.activeElement||se.activeElement===se.body}let E,N;function K(G){typeof MutationObserver>"u"||(E||(E=new MutationObserver(D)),N||(N=new WeakSet),N.has(G)||(N.add(G),E.observe(G,{childList:!0})))}function D(){let G=n.get().highlighted,se=G===null?void 0:r.get(G)?.el;se?.isConnected&&I(se)&&J(se,!0)}let X,Z;function oe(){let G=X;if(X=void 0,!!G)for(let se=0;se<G.length;se++){let Q=G[se];r.get(Q.key)!==Q||!Q.el.isConnected||(V(Q.key,Q),n.get().highlighted===Q.key&&w!==Q.key&&(w=Q.key,J(Q.el,!1)),Q.el.parentNode&&K(Q.el.parentNode))}}function fe(){let G=Z;if(Z=void 0,!!G)for(let se=0;se<G.length;se++)ve(G[se][0],G[se][1])}let be,Ee=!1;t.onDestroy?.(()=>{Ee=!0,be?.()});function _e(G,se){let Q=()=>n.get().highlighted===G&&t.active();i()!=="real"||!Q()||se.ownerDocument.activeElement===se||queueMicrotask(()=>{Q()&&se.isConnected&&(be?.(),J(se,!0))})}function Ce(G,se,Q){p++,Ye&&q(G,se),T===void 0&&(T=t.query(),z=t.items());let ge={key:G,el:se,meta:Q},Se=r.add(ge),Pe=Q();if(Pe.index!==void 0&&Y.add(G),Pe.pinned)o.add(G);else{let Re=s.get(G);Pe.label!==void 0&&Re?.label!==Pe.label&&d++,s.set(G,{...Re,label:Pe.label??Re?.label??"",value:Pe.value,keywords:Pe.keywords,group:Pe.group})}return X?X.push(ge):(X=[ge],queueMicrotask(oe)),t.onRegister?.(G),_e(G,se),()=>{r.get(G)===ge&&(Se(),p++,o.delete(G),r.size()||(E?.disconnect(),N=void 0),t.onRegister?.(G),Z?Z.push([G,se]):(Z=[[G,se]],queueMicrotask(fe)))}}function ve(G,se){if(Ee||r.get(G)||n.get().highlighted!==G)return;let Q=i()==="real"&&t.active()&&I(se);if(C(G)){Q&&ye(G,se);return}n.set({highlighted:null}),t.onHighlight?.(null,-1),Q&&t.container?.()?.focus({preventScroll:!0})}function ye(G,se){be?.(),be=Kw(se,()=>{be=void 0,n.get().highlighted===G&&(n.set({highlighted:null}),t.onHighlight?.(null,-1))})}return{entries:j,visibleData:P,dataItems:()=>_()?.flat,find:ee,disabled:H,isItemDisabled:G=>!!ee(G)?.disabled,highlight:F,move:A,stepKey:b,firstEnabled:()=>j().find(G=>!G.pinned&&!H(G))?.key,search:k,register:Ce,typing:()=>a.active(),resetTyping:()=>a.reset(),labelOf(G){let se=C(G);if(se)return se.label;let Q=r.get(G);return Q?V(G,Q):s.get(G)?.label},valueOf(G){let se=C(G);return se?se.value:r.get(G)?.meta().value??s.get(G)?.value},matches:$,listing(G,se,Q){let ge=_()?R():void 0,Se=!!ge||!_()&&!!t.query().trim();if(!Se&&(!G||se!==void 0)){if(!Y.size&&(!se||!se.length))return yT;let le={};if(Y.size){let we=String(j().length),Ze=se?.length?new Set(se):void 0;for(let ut of Y)(B.get(ut)??r.get(ut)?.meta())?.index!==void 0?le[ut]=Ze?.has(ut)?`${we}s`:we:Y.delete(ut)}if(se)for(let we=0;we<se.length;we++){let Ze=se[we];typeof le[Ze]!="string"&&(le[Ze]="s")}return le}let Pe={},Re=new Set,Fe,We=Se&&!ge?new Set(te().map(le=>le.key)):void 0,U=(le,we,Ze)=>{if(Re.has(le))return;Re.add(le);let ut=r.get(le),zn=Ze?we:ut?.meta()??we,Tn=(ge?L(le,ge):!We||We.has(le)||!ut?.el.isConnected&&ce(le,zn))?"":"-";zn.index!==void 0&&(Tn+=Fe??=j().length),G&&(Tn+=G(le,zn.value)),(Tn||ne.size&&ne.delete(le)&&typeof Q?.[le]!="string")&&(Pe[le]=Tn)};for(let[le,we]of B)U(le,we,!0);for(let[le,we]of s)U(le,we,!1);let it=_()?.flat;if(it)for(let le=0;le<it.length;le++){let we=it[le];U(we.key,we,!1)}let lt=S()?.flat;if(lt)for(let le=0;le<lt.length;le++){let we=lt[le];U(we.key,we,!1)}return Pe},listingInputs:()=>[t.items()?o.size:p,t.items()?0:d,t.query(),t.filter(),t.items(),t.emptyItems?.(),t.showEmpty?.(),t.rank?.(),t.maxVisible?.()],selectable(G){let se=[];for(let Q of j())Q.pinned||Q.disabled||G!==void 0&&(r.get(Q.key)?.meta().group??Q.group)!==G||se.push(Q.key);return se},count(){let G=0;for(let se of j())se.pinned||G++;return G},groupMatches(G){return _()||!t.query().trim()?!0:r.list().some(se=>se.meta().group===G&&ce(se.key,se.meta()))},element:G=>r.get(G)?.el,labelsVersion:()=>d,remember(G,se,Q,ge){let Se=s.get(G),Pe=Se?.keywords,Re=Se?.label===se&&(!ge||Pe?.length===ge.length&&ge.every((Fe,We)=>Fe===Pe[We]));if(Se&&Re){Se.value!==Q&&s.set(G,{...Se,value:Q});return}s.set(G,{...Se,label:se,value:Q,...ge&&{keywords:ge}}),d++}}}var yT=Object.freeze({});function Xo(t,e,n){let i=Yi(t);return n==="startsWith"?i.startsWith(e,_1(i)):i.includes(e)}function gd(t,e,n){if(Xo(t.label,e,n))return!0;let i=t.keywords;if(i){for(let r=0;r<i.length;r++)if(Xo(i[r],e,n))return!0}return!1}function xT(t,e,n){if(n===!1||n===void 0||!e.trim())return 1;if(typeof n=="function"){let r=n(t,e);return typeof r=="number"?Math.max(0,r):r?1:0}let i=Yi(e.trim());return!i||gd(t,i,n)?1:0}function bT(t,e,n){return xT(t,e,n)>0}function _T(t,e,n,{rank:i=!1}={}){if(n===!1||n===void 0)return t;let r=e.trim();if(!r)return t;if(i)return MT(t,e,r,n);let s=typeof n=="function"?"":Yi(r);if(typeof n!="function"&&!s)return t;let a=u=>{if(typeof n=="function"){let h=n(Or(u),e);return typeof h=="number"?h>0:!!h}return typeof u=="string"?Xo(u,s,n):gd(u,s,n)},o=[],l,c=u=>{l&&o.length&&o.push(l),l=void 0,o.push(u)};for(let u=0;u<t.length;u++){let h=t[u];if(Br(h)){l=h;continue}if(ia(h)){let d=[];for(let p=0;p<h.items.length;p++){let g=h.items[p];a(g)&&d.push(g)}d.length&&c({...h,items:d});continue}a(h)&&c(h)}return o}var Rm=(t,e)=>e.score-t.score;function MT(t,e,n,i){let r=typeof i=="function"?"":Yi(n),s=d=>{if(typeof i=="function"){let p=i(Or(d),e);return typeof p=="number"?Math.max(0,p):p?1:0}return r?(typeof d=="string"?Xo(d,r,i):gd(d,r,i))?1:0:1},a=[],o=!0,l=1/0,c,u=(d,p)=>{p>l&&(o=!1),l=p,a.push({entry:d,score:p,separator:a.length?c:void 0}),c=void 0};for(let d=0;d<t.length;d++){let p=t[d];if(Br(p)){c=p;continue}if(ia(p)){let y=[],f=!0,m=1/0;for(let x=0;x<p.items.length;x++){let _=p.items[x],S=s(_);S>0&&(S>m&&(f=!1),m=S,y.push({entry:_,score:S}))}if(!y.length)continue;f||y.sort(Rm);let v=[];for(let x=0;x<y.length;x++)v.push(y[x].entry);u({...p,items:v},y[0].score);continue}let g=s(p);g>0&&u(p,g)}if(!o){a.sort(Rm);let d=[];for(let p=0;p<a.length;p++)d.push(a[p].entry);return d}let h=[];for(let d=0;d<a.length;d++){let p=a[d];p.separator&&h.push(p.separator),h.push(p.entry)}return h}var ST={data:_T,matches:bT};function wT(t){return vT(t,ST)}function TT(t,e){return n=>{if(n!==null)return n==="false"?!1:t.includes(n)?n:e}}function Gr(t){return{"data-open":t?"":void 0,"data-closed":t?void 0:""}}function ET(t){return{"data-checked":t===!0?"":void 0,"data-unchecked":t===!1?"":void 0,"data-indeterminate":t==="indeterminate"?"":void 0}}var AT=/[\s%]/;function yl(t){return AT.test(t)?t.replace(/[\s%]/g,encodeURIComponent):t}var qs="\0select-all",CT=t=>t===void 0?qs:`${qs}:${t}`,T1=t=>t.startsWith(qs);function E1(t,e){return e.startsWith("\0")?`${t}-${e.slice(1).replace(/[^\w-]/g,"-")}`:`${t}-option-${yl(e)}`}var RT={};function PT(t,e,n){let i;TS({store:t},["listing"],r=>{let s=[...e.listingInputs(),...n?.inputs()??[]];if(!i||!gn(s,i.inputs)){let a=e.listing(n?.entry,n?.selectedKeys?.(),r.listing);i={inputs:s,listing:LT(r.listing,a)?r.listing:a}}return{listing:i.listing}},{live:!1})}function LT(t,e){for(let n in t)if(t[n]!==e[n])return!1;for(let n in e)if(typeof t[n]!="string")return!1;return!0}var Pu=new WeakMap;function vd(t,e){let n=Pu.get(t);if(n)return void n.push(e);let i=[e];Pu.set(t,i),fl(()=>{Pu.delete(t);let r={};for(let s of i)s(r);t.set(r)})}function IT(t,e,n){let i=a=>vd(t,o=>{o[e]=a(o[e]??t.get()[e])}),r=!0,s=!1;return i(a=>r?(s=!0,[...a,n]):a),()=>{r=!1,i(a=>{if(!s)return a;let o=a.indexOf(n);return o===-1?a:a.filter((l,c)=>c!==o)})}}function xl(t,e,{now:n=!1}={}){let i=r=>n?t.set({[e]:r}):vd(t,s=>s[e]=r);return i(!0),()=>i(!1)}function A1(t,e){vd(t,n=>{n[e]===void 0&&t.get()[e]===null&&(n[e]=!1)})}Wt();qt();var yo=new WeakMap,$i=new Map,Ys=[],$s;function xo(t,e){if(yo.get(t)?.(),ea.delete(t))t.setAttribute("data-starting-style",""),DT(t);else{let s=t.getAnimations?.({subtree:!0}).filter(bh);t.setAttribute("data-starting-style",""),s?.every(a=>qo(a)!==t)&&bl(t.getAnimations({subtree:!0}).filter(a=>bh(a)&&!s.some(o=>FT(a,o))))}let n,i,r=requestAnimationFrame(()=>i=setTimeout(()=>{t.removeAttribute("data-starting-style"),e&&(n=L1(t,e))}));return()=>{$i.delete(t),cancelAnimationFrame(r),clearTimeout(i),n?.(),t.removeAttribute("data-starting-style")}}function DT(t){let e=t.ownerDocument?.defaultView?.MutationObserver;if(!e)return bl(yd(t,0,new Map));$i.size||queueMicrotask(NT),$s??=new e(n=>Ys.push(...n)),C1(),$s.observe(t,{attributes:!0,childList:!0,subtree:!0}),$i.set(t,Ys.length)}function C1(){Ys.push(...$s?.takeRecords()??[])}function R1(){C1();let t=new Map;return Ys.forEach((e,n)=>{(e.type==="attributes"?[e.target]:e.addedNodes).forEach(i=>t.set(i,n))}),t}function NT(){let t=R1();$s?.disconnect(),$s=void 0;let e=[...$i].map(([n,i])=>yd(n,i,t));$i.clear(),Ys=[],e.forEach(bl)}function yd(t,e,n){return(t.getAnimations?.({subtree:!0})??[]).filter(i=>{let r=qo(i);for(;r&&r!==t;r=r.parentNode)if((n.get(r)??-1)>=e)return!1;return bh(i)})}function bl(t){for(let e of t)try{e.finish()}catch{}}function UT(t,e){return ea.add(t),xo(t,e)}var bh=t=>"transitionProperty"in t,qo=t=>t.effect?.target,FT=(t,e)=>qo(t)===qo(e)&&t.transitionProperty===e.transitionProperty;function Pm(t){return t.split(",").map(e=>{let n=parseFloat(e)||0;return e.trim().endsWith("ms")?n/1e3:n})}function kT(t){return Math.max(Lm(getComputedStyle(t)),Lm(getComputedStyle(t,"::backdrop")))}function Lm(t){let e=(n,i,r="1")=>{let s=Pm(n),a=Pm(i),o=r.split(",").map(l=>l.trim()==="infinite"?1:parseFloat(l)||1);return s.map((l,c)=>(l*(o[c%o.length]??1)+(a[c%a.length]??0))*1e3)};return Math.max(0,...e(t.transitionDuration,t.transitionDelay),...e(t.animationDuration,t.animationDelay,t.animationIterationCount))}function OT(t){let e=0;for(let n of t){let i=n.effect?.getComputedTiming(),r=Number(i?.endTime);if(!i||!Number.isFinite(r))continue;let s=r-(Number(i.localTime)||0);e=Math.max(e,s+(zT(n)?BT:0))}return e}var BT=1e3,zT=t=>t.playState==="paused"&&t.startTime===null&&!Number(t.currentTime),P1=t=>!t.timeline||!("source"in t.timeline),VT=t=>t.playState==="paused"||t.pending&&Number(t.currentTime)>0,GT=t=>P1(t)&&!VT(t)&&(t.pending||typeof t.startTime!="number"||t.startTime+2>=Number(t.timeline?.currentTime??1/0));function L1(t,e,n=P1){let i=!1,r=t.getAnimations?.({subtree:!0}).filter(n)??[],s=()=>{i||(i=!0,clearTimeout(a),e())},a=r.length?setTimeout(s,Math.max(kT(t),OT(r))+50):void 0;return r.length?Promise.allSettled(r.map(o=>o.finished)).then(s):Ye?sS(s):s(),()=>{i=!0,clearTimeout(a)}}function Im(t,e){t.toggleAttribute("data-open",e),t.toggleAttribute("data-closed",!e)}function HT(t,e){let n=t.length,i=!1,r=[],s=t.map(a=>jT(a,(o,l)=>{r.push(o),i||=l,!(--n>0)&&(r.forEach(c=>c(i)),e())}));return()=>s.forEach(a=>a())}var WT=t=>({"data-ending-style":t?"":void 0});function jT(t,e){yo.get(t)?.();let n=$i.get(t);n!==void 0&&($i.delete(t),bl(yd(t,n,R1()))),t.removeAttribute("data-starting-style"),t.setAttribute("data-ending-style","");let i=t.hasAttribute("inert");i||t.setAttribute("inert","");let r=t.ownerDocument?.defaultView?.MutationObserver,s=!1,a=r&&new r(()=>s=!0);a?.observe(t,{attributeFilter:["inert"]});let o=0,l=!1,c=()=>{l||(l=!0,cancelAnimationFrame(o),yo.delete(t),t.removeAttribute("data-ending-style"),s||=!!a?.takeRecords().length,a?.disconnect(),s||t.toggleAttribute("inert",i))},u=p=>{if(!p)return c();yo.set(t,c),o=requestAnimationFrame(()=>{o=requestAnimationFrame(c)})},h=!1,d=L1(t,()=>e(u,h),GT);return h=!0,()=>{d(),c()}}var Dm=new Map;function Nm(t,{maxLabels:e,getMoreLabel:n}={},i="en-US"){if(e===void 0)return t.join(", ");let r=t.length>e?[...t.slice(0,e),(n??(o=>`${o} more`))(t.length-e)]:t;if(typeof Intl.ListFormat!="function")return r.join(", ");let s=n?i:"en-US",a=Dm.get(s);return a||Dm.set(s,a=new Intl.ListFormat(s,{type:"conjunction"})),a.format(r)}function bo(t){return Array.isArray(t)?t:t==null?[]:[t]}var XT=(t,e)=>Array.isArray(e)?gn(t.values,e):t.value===e;function qT(t){let{store:e,options:n,listbox:i,toKey:r,onDestroy:s}=t,a,o=!1,l=!1,c=[],u=0,h,d,p=!1,g=!1,y=e.get().value,f,m=B=>x(B).keys.join(`
`),v=e.subscribe(()=>{let{value:B}=e.get();if(B===y)return;let Y=f??=m(y);f=m(B),y=B,!p&&f!==Y&&(g=!0,v())});s(_),s(v),rd({store:e},["value","initial"],(B,Y,ne)=>{if(B.multiple===void 0||B.multiple===Y.multiple)return;let de=$=>B.multiple?bo($):Array.isArray($)?$[0]??null:$;return{initial:de(Y.initial),...ne.value===void 0&&{value:de(Y.value)}}});function x(B){let Y=n(),{itemToValue:ne}=Y,de=h?.value===B?h:void 0,$=a?.restoring===de?a:void 0;if($&&$.value===B&&$.options===Y)return $;if($&&$.itemToValue===ne&&XT($,B))return $.value=B,$.options=Y,$;let ce=[...bo(B)],ae=ce.map((re,te)=>de?.keys.get(te)??r(re));return a={value:B,options:Y,itemToValue:ne,values:ce,keys:ae,set:new Set(ae),restoring:de}}function _(){d?.(),d=h=void 0}function S(){let B=h;if(!B)return;if(e.get().value!==B.value)return _();let Y=[...bo(B.value)],ne=new Map(B.keys);for(let[$,ce]of B.keys){let ae=i.valueOf(ce);ae!==void 0&&(Y[$]=ae,ne.delete($))}if(ne.size===B.keys.size)return;let de=Array.isArray(B.value)?Y:Y[0];ne.size?h={value:de,keys:ne}:_(),p=!0;try{e.set({value:de})}finally{p=!1}}let M=()=>x(e.get().value).values,C=()=>x(e.get().value).keys;function P(B,Y){let ne=n().isItemEqualToValue;return ne&&Y!==void 0?M().some(de=>ne(Y,de)):x(e.get().value).set.has(B)}function R(B){let Y=n().itemToLabel;if(Y)return Y(B);let ne=i.labelOf(r(B));return ne!==void 0?ne:typeof B=="string"?B:r(B)}function L(){o||(o=!0,queueMicrotask(()=>{o=!1,e.set({labels:i.labelsVersion()+u})}))}function q(){if(!n().itemToLabel)return;let B=c;queueMicrotask(()=>{V()!==B&&(u++,e.set({labels:i.labelsVersion()+u}))})}function V(){let B=M().map(R);return(B.length!==c.length||B.some((Y,ne)=>Y!==c[ne]))&&(c=B),c}let ie=()=>C().filter(B=>i.labelOf(B)===void 0);return{values:M,keys:C,keysOf:B=>x(B).keys,isSelected:P,isChanged:()=>g,labelOf:R,labels:V,relabel:q,queueLabels:L,learn(B){if(n().itemToLabel)return!1;let Y=new Set(C().filter($=>!i.element($)));if(!Y.size)return!1;let ne=i.labelsVersion();for(let{value:$,label:ce}of B(Y))i.remember(r($),ce,$);let de=i.labelsVersion()!==ne;return de&&l&&L(),l=!0,de},needsItems:B=>ie().length>0||B&&C().length>0,toggled(B,Y){return P(B,Y)?M().filter(ne=>r(ne)!==B):[...M(),Y]},without:B=>M().filter(Y=>r(Y)!==B),empty:()=>e.get().multiple?[]:null,restore(B,Y){_();let ne=[];try{let j=JSON.parse(B);Array.isArray(j)&&(ne=j)}catch{}let{multiple:de}=e.get();de||(ne=ne.slice(0,1));let $=new Map,ce=ne.map((j,H)=>{let ee=i.valueOf(j);return ee===void 0&&$.set(H,j),ee??j}),ae=de?ce:ce[0]??null;if(!$.size)return Y(ae);let re={value:ae,keys:$};if(h=re,Y(ae),h!==re)return;let te=e.get().value;if(!gn(te,ae))return _();h={value:te,keys:$},d=e.subscribe(S)},stopRestoring:_,isFilling:()=>p}}var YT=[],Lu=["ArrowDown","ArrowUp","PageDown","PageUp","ctrl+n","ctrl+p"],Iu=t=>Lt(t)||t.readOnly,_h=t=>({"data-disabled":Lt(t)?"":void 0,"data-readonly":t.readOnly?"":void 0,"data-required":t.required?"":void 0});function $T(t,e,n){let i=t.ownerDocument.createDocumentFragment(),r=()=>{e()&&i.childNodes.length?t.append(i):!e()&&t.childNodes.length&&i.append(...Array.from(t.childNodes))};r();let s=n(r);return()=>{s(),i.childNodes.length&&t.append(i)}}function I1(t,e,n,i=()=>!1){vt&&setTimeout(()=>{!t.isConnected||i()||t.getAttribute("aria-labelledby")||t.getAttribute("aria-label")||nd(t).length},300)}function KT(t,e){return t===void 0?{}:{"aria-posinset":String(t+1),"aria-setsize":String(e.entries().length)}}function ZT(t,{api:e,key:n,props:i}){return e.internal.listbox.register(n,t,()=>{let r=e.internal.itemProps(n)??i;return{value:r.value,label:r.label,keywords:r.keywords,disabled:r.disabled,group:r.group,index:r.index}})}function JT(t,{api:e,key:n,props:i}){let r=ZT(t,{api:e,key:n,props:i});return e.internal.selection.isSelected(n,i.value)&&e.internal.selection.queueLabels(),r}function QT(){return{props:{id:"id"},role:"group",attrs:(t,{id:e,key:n,api:i})=>({"aria-labelledby":e2(t,e,n),hidden:i.internal.listbox.groupMatches(n)?void 0:""})}}var e2=(t,e,n)=>t.groupLabels.includes(n)?`${e}-group-${yl(n)}`:void 0;function t2(){return{role:"none",attrs:(t,{api:e})=>({"aria-hidden":"true",hidden:e.internal.filterQuery()&&!t.items?"":void 0})}}function n2(){let t=(e,n)=>n.internal.isEmpty(e);return{props:{stash:"boolean"},state:(e,{api:n})=>({loading:e.status==="loading",empty:t(e,n),query:e.query}),role:"status",attrs:(e,{api:n})=>({"aria-live":"polite","aria-atomic":"true","data-empty":t(e,n)?"":void 0,"data-loading":e.status==="loading"?"":void 0}),bind(e,{api:n,store:i,props:r}){if(r.stash)return $T(e,()=>t(i.get(),n),i.subscribe)}}}function i2(){return{state:(t,{api:e})=>({status:t.status,loading:t.status==="loading",count:e.internal.itemCount()}),role:"status",attrs:t=>({"aria-live":"polite","aria-atomic":"true","data-loading":t.status==="loading"?"":void 0})}}function r2({focusOnSelfClick:t}){return{attrs:e=>({..._h(e),...Gr(e.open)}),bind:(e,n)=>s2(e,n,{focusOnSelfClick:t})}}function s2(t,{api:e,store:n},{focusOnSelfClick:i}){let{selection:r}=e.internal,s=tS(t,{value:()=>{let l=r.keys();return n.get().multiple?l:l[0]??null},name:()=>n.get().name,state:()=>JSON.stringify(r.keys()),restore:e.internal.restore,valueMissing:()=>n.get().required&&r.keys().length===0,message:()=>qM("select"),anchor:e.internal.controlElement,focus:e.focus,reset:e.internal.reset,disabled:e.internal.setFormDisabled,subscribe:n.subscribe}),a=()=>{};queueMicrotask(()=>{let l=e.internal.controlElement();l&&(a=iS(t,l))});let o=l=>{l.target===t&&e.focus()};return i&&t.addEventListener("click",o),()=>{s(),a(),t.removeEventListener("click",o)}}function a2(t){return{attrs:(e,{id:n,api:i})=>{let r=i.internal.selection.keysOf(e.value);return{id:`${n}-${t}`,name:e.multiple?void 0:e.name,value:e.multiple?r.join(","):r[0]??"",form:e.form,autocomplete:e.autoComplete,required:e.required?"":void 0,disabled:e.disabled?"":void 0,"aria-hidden":"true",tabindex:"-1",style:C0}},bind:(e,{api:n,store:i})=>eS(e,{value:()=>{let r=n.internal.selection.keys();return i.get().multiple?r.join(","):r[0]??""},subscribe:i.subscribe,focus:n.focus,autofill:n.internal.autofill,reset:n.internal.reset,disabled:n.internal.setFormDisabled})}}function o2(){return{props:{value:"string"},attrs:(t,{props:e})=>({type:"hidden",name:t.name,value:e.value,form:t.form,disabled:Lt(t)?"":void 0})}}function l2(){return{props:{item:{kind:"string",from:"item.value",required:!0},keepMounted:"boolean",id:"id"},present:(t,{props:e,api:n})=>!!e.keepMounted||n.internal.selection.isSelected(e.item),state:(t,{props:e,api:n})=>({selected:n.internal.selection.isSelected(e.item)}),attrs:(t,{props:e,api:n})=>({"aria-hidden":"true","data-selected":n.internal.selection.isSelected(e.item)?"":void 0}),bind:(t,{api:e,props:n})=>e.internal.selection.isSelected(n.item)&&e.internal.selection.isChanged()?UT(t):void 0}}function c2(){return{props:{id:{kind:"string",from:"group.id",required:!0},group:{kind:"string",from:"group.id",required:!0}},attrs:(t,{id:e,props:n})=>({id:`${e}-group-${yl(n.group)}`}),bind:(t,{store:e,props:n})=>IT(e,"groupLabels",n.group)}}function u2(){return{present:t=>t.presentation!=="sheet",state:t=>({open:t.open}),attrs:t=>({"aria-hidden":"true",...Gr(t.open)}),bind(t,{api:e}){e.internal.popup.checkPlacement()}}}Xg();function h2(t){return t.type==="removed"?`${t.label} removed`:t.loading?"Loading":t.count?t.count===1?"1 result":`${t.count} results`:"No results"}function d2(t){return t==="contains"||t==="startsWith"||t==="fuzzy"?t:void 0}var p2=t=>({segments:[{text:t,match:!1}],matched:!1});function f2(){let t=new WeakMap,e=(n,i,r)=>{let{matchQuery:s,matchMode:a}=n.internal,o=a()?s():"",l=t.get(n);l||t.set(n,l=new Map);let c=l.get(i);if(c&&c.text===r&&c.query===o)return c.state;let u=o.trim()?lT(r,o,a()):[],h=u.length?{segments:hT(r,u),matched:!0}:c&&!c.state.matched&&c.text===r?c.state:p2(r);return l.set(i,{text:r,query:o,state:h}),h};return{props:{text:"string",write:"boolean",id:"id"},state:(n,{api:i,key:r,props:s})=>e(i,r,s.text),attrs:(n,{api:i,key:r,props:s})=>({"data-matched":e(i,r,s.text).matched?"":void 0}),bind(n,{api:i,key:r,props:s,store:a}){if(!s.write)return;let o,l=()=>{let u=e(i,r,s.text);u!==o&&(o=u,n.replaceChildren(...u.segments.map(({text:h,match:d})=>{if(!d)return h;let p=n.ownerDocument.createElement("mark");return p.textContent=h,p})))};l();let c=a.subscribe(l);return()=>{c(),n.textContent=s.text}}}}var m2=t=>!!t&&hl(t)&&ml(t)==="virtual",g2=500;function v2({store:t,query:e,count:n,loading:i,shown:r,silent:s,empty:a,announcement:o,onDestroy:l}){let c,u=e(),h=i(),d=!1,p=()=>{if(c=void 0,!r()||s()||!e().trim())return;let g={type:"results",count:n(),query:e(),loading:i()};if(!g.count&&!g.loading&&a()){d=!1;return}let y=(o()??h2)(g);y&&jg(y),d=g.loading};t.subscribe(()=>{let g=e(),y=i(),f=g!==u,m=h&&!y&&d;u=g,h=y,!(!f&&!m)&&(clearTimeout(c),c=setTimeout(p,g2))}),l(()=>clearTimeout(c))}function y2({count:t,query:e,status:n,onLoadMore:i}){let r=-1,s="";function a(){let l=i(),c=n();!l||c==="loading"||t()===r&&e()===s&&c!=="error"||(r=t(),s=e(),l())}function o(l){let c=u=>{let h=u.target;h instanceof HTMLElement&&h.scrollTop+h.clientHeight>=h.scrollHeight-40&&a()};return l.addEventListener("scroll",c,{capture:!0,passive:!0}),()=>l.removeEventListener("scroll",c,{capture:!0})}return{reached:a,bind:o}}function x2(t,e=t.query??t.defaultQuery??""){let n=()=>t.multiple?[]:null,i=t.value!==void 0?t.value:t.defaultValue??n();return{open:t.defaultOpen??!1,mounted:t.open??t.defaultOpen??!1,payload:void 0,titled:!1,described:!1,modal:!1,value:i,initial:t.defaultValue??n(),highlighted:null,trigger:null,prepared:!1,listed:!1,multiple:!!t.multiple,disabled:!!t.disabled,readOnly:!!t.readOnly,required:!!t.required,name:t.name,form:t.form,formDisabled:!1,items:t.items,labels:0,icons:0,pageLocale:null,query:e,composingFrom:null,focusInList:!1,status:t.status??"idle",mounts:0,settled:!1,presentation:"popover",groupLabels:[],listing:RT}}function b2(t){return{multiple:!!t.multiple,disabled:!!t.disabled,readOnly:!!t.readOnly,required:!!t.required,name:t.name,form:t.form,items:t.items,status:t.status??"idle",...t.defaultValue===void 0?{}:{initial:t.defaultValue},...t.open===void 0?{}:{open:t.open},...t.value===void 0?{}:{value:t.value},...t.query===void 0?{}:{query:t.query}}}function _2(t,e){let{id:n,store:i,options:r,element:s}=t,a=m1(t),o=m=>id(m,r().itemToValue),l=y2({count:()=>u.count(),query:e.query,status:()=>i.get().status,onLoadMore:()=>r().onLoadMore}),c=!1,u=wT({store:i,onDestroy:t.onDestroy,focus:e.focus,items:()=>i.get().items,emptyItems:()=>r().emptyItems,showEmpty:e.showEmpty,toKey:o,filter:e.filter,rank:()=>typeof r().filter=="function",query:e.query,loop:()=>r().loop??!0,skipDisabled:!0,active:()=>i.get().open,blocked:e.blocked?m=>e.blocked(m,h):void 0,onHighlight:(m,v,x)=>r().onHighlight?.(m===null||T1(m)||e.skip?.(m)?null:u.valueOf(m)??null,{index:v,event:x}),onLastReached:l.reached,container:e.container??(()=>s("list")??e.contentElement()),scrollRoot:e.contentElement,onRegister(){c||(c=!0,fl(()=>{c=!1,i.set({mounts:i.get().mounts+1})}))}}),h=qT({store:i,options:r,listbox:u,toKey:o,onDestroy:t.onDestroy});t.onOptions(h.relabel);let d=()=>{let m=s("root");return E0(m)?m:s("form-input")};function p(m,{reason:v="imperative",event:x}={}){let _=i.get();if(v!=="reset"&&(Lt(_)||_.readOnly))return!1;h.stopRestoring();let S=a("value",m,{reason:v,event:x});return S&&v!=="reset"&&v!=="restore"&&$M(d()),S}let g=()=>t.props("value-icon")!==void 0,y=()=>i.get().items||r().itemToLabel?g()&&h.keys().length>0:h.needsItems(g()),f={options:r,listbox:u,selection:h,store:i,changeValue:p,hasValueIcon:g,needsList:y,loadMore:l,matchMode:()=>d2(r().filter??"contains"),isEmpty:m=>(!!m.items||m.settled)&&u.count()===0,itemCount:()=>u.count(),activeDescendant(m){let{highlighted:v}=m;if(!(!m.open||m.focusInList||v===null)&&u.element(v)?.isConnected)return E1(n,v)},formElement:d,keyOf:o,isSelected:h.isSelected,labels:h.labels,queueLabels:h.queueLabels,serialized:h.keys,arrowElement:()=>s("arrow"),adoptValue:m=>i.set({value:m}),setFormDisabled(m){i.set({formDisabled:m})},restore(m){h.restore(m,v=>a("value",v,{reason:"restore"}))}};return{change:a,toKey:o,loadMore:l,listbox:u,selection:h,formElement:d,setValue:p,hasValueIcon:g,needsList:y,internal:f}}function D1(t,e,n,i){let r=t.element(e);if(r?.matches("a[href]"))return r.click();n(e,i)}var Um=10;function M2(t,{apple:e}){let{key:n}=t;if(n==="ArrowDown")return t.metaKey?"last":1;if(n==="ArrowUp")return t.metaKey?"first":-1;if(n==="PageDown")return Um;if(n==="PageUp")return-Um;let i=e&&t.ctrlKey&&!t.metaKey&&!t.altKey&&!t.shiftKey;if(i&&n==="n")return 1;if(i&&n==="p")return-1}Ht();Ht();function S2(t,e){let{x:n,y:i}=t,{borders:r}=e,s=n>=r.left&&n<e.width-r.right&&i>=r.top&&i<e.height-r.bottom,a=n>=e.clientLeft&&n<e.clientLeft+e.clientWidth&&i>=e.clientTop&&i<e.clientTop+e.clientHeight;return s&&!a}function w2(t,e){if(!(e instanceof Element))return!1;let n=e.ownerDocument;if(e===n.documentElement)return t.clientX>=e.clientWidth||t.clientY>=e.clientHeight;if(e.clientWidth===0&&e.clientHeight===0)return!1;let i=e.getBoundingClientRect(),r=getComputedStyle(e);return S2({x:t.clientX-i.left,y:t.clientY-i.top},{width:i.width,height:i.height,clientLeft:e.clientLeft,clientTop:e.clientTop,clientWidth:e.clientWidth,clientHeight:e.clientHeight,borders:{top:parseFloat(r.borderTopWidth)||0,right:parseFloat(r.borderRightWidth)||0,bottom:parseFloat(r.borderBottomWidth)||0,left:parseFloat(r.borderLeftWidth)||0}})}var _t=globalThis[Symbol.for("ui-sdk.layers@2")]??={stack:[],listening:new Map};function N1(){return _t.persistent??=new Set}function U1(t){for(let e of N1())if(Et(e,t))return!0;return!1}function T2(){return[...N1()].filter(t=>t.isConnected)}function E2(){return _t.pushed??0}function Du(t){return Hr().some(e=>(e.order??0)>t)}function Hr(){return _t.stack.filter(t=>t.active())}function Rr(){return Hr()}function A2(){return _t.escapeAt??-1/0}function _o(t,e,n){return F1(t,gl(e),n)}function F1(t,e,n){return e.some(i=>t.contains(i,n))?!0:Hr().some(i=>i.parent===t&&(e.some(r=>i.covers?.(r))||F1(i,e,n)))}function C2(t,e){let n=!1,i,r;function s(d,p,g){let y=[],f=!1;if(U1(p))return{dismissed:y,consume:f};for(let m of[..._t.stack].reverse())if(m.active()){if(_o(m,p,d)||m.shield&&f||(m.modal!==!1&&(f=!0),y.push(m),m.shield))break}else if(m.exiting?.()){if(_o(m,p,d))break;if(m.modal===!1)continue;m.overBackdrop?.(g.x,g.y)&&(f=!0);break}return{dismissed:y,consume:f}}function a(d,p,g){let{dismissed:y,consume:f}=s(d,p,g);for(let m of y)m.onOutsidePress?.(d);return f}let o=He(e,"pointerdown",d=>{n=!1;let p=d.composedPath()[0];if(d.pointerType==="touch"){i={x:d.clientX,y:d.clientY,target:p};return}if(i=void 0,r=void 0,w2(d,p))return;let g={x:d.clientX,y:d.clientY},{dismissed:y,consume:f}=s(d,p,g);if(y[0]?.outsidePress==="click"){if(d.button!==0)return;r={layer:y[0],target:p,point:g},f&&(d.preventDefault(),n=!0);return}f&&(d.preventDefault(),n=!0);for(let m of y)m.onOutsidePress?.(d)},{capture:!0}),l=He(e,"pointerup",d=>{let p=r;r=void 0,!(!p||!p.layer.active())&&(_o(p.layer,d.composedPath()[0],d)||a(d,p.target,p.point))},{capture:!0}),c=He(e,"click",d=>{if(n&&d.detail){n=!1,d.preventDefault(),d.stopPropagation();return}if(n=!1,!i)return;let p=i;i=void 0,!(Math.hypot(d.clientX-p.x,d.clientY-p.y)>10)&&a(d,p.target,{x:p.x,y:p.y})&&(d.preventDefault(),d.stopPropagation())},{capture:!0}),u=He(t,"keydown",d=>O1(t,d)),h=He(e,"blur",d=>{for(let p of Hr().reverse())p.onBlur?.(d)});return()=>{if(o(),l(),u(),h(),!n)return c();let d=()=>(c(),p(),g()),p=He(e,"pointerdown",d,{capture:!0}),g=He(e,"click",d,{capture:!0})}}function Ja(t,e){return _o(t,e)}function Is(t){let e=gl(t);return Hr().reverse().find(n=>e.some(i=>n.contains(i)))}function R2(t){_t.closed=t,setTimeout(()=>{_t.closed===t&&(_t.closed=void 0)})}function Fm(){return _t.closed}function km(){Ye&&_t.stack.map(t=>({component:t.component??"popup",id:t.id??"",modal:t.modal,blocking:!!t.blocking,el:t.el}))}function P2(t){let e=t.defaultView;if(!e)return()=>{};let n=_t.listening.get(t);n||_t.listening.set(t,n={layers:0,stop:C2(t,e)});let i=n;return i.layers++,()=>{--i.layers>0||(_t.listening.delete(t),i.stop())}}function xd(t){return t.el?.ownerDocument??document}function k1(t){return Hr().reverse().find(e=>xd(e)===t&&e.takesEscape?.()!==!1)}function O1(t,e,n){if(e.key!=="Escape"||e.defaultPrevented||Vr(e))return;let i=k1(t);!i?.onEscape||n&&i!==n||(_t.escapeAt=performance.now(),i.onEscape(e))}function L2(t,e=document){let n=k1(e);return!!n?.onEscape&&(n.order??0)>t}function I2(t,e){O1(xd(t),e,t)}function D2(t){_t.pushed=(_t.pushed??0)+1,t.order=_t.pushed,_t.stack.push(t);let e=P2(xd(t));km();let n=!1;return()=>{if(n)return;n=!0;let i=_t.stack.indexOf(t);i!==-1&&_t.stack.splice(i,1),e(),km()}}Ht();Wt();qt();var mn=globalThis[Symbol.for("ui-sdk.modal@2")]??={holders:new WeakMap,thaw:new WeakMap,inert:new WeakMap},Pr=mn.watches??=new WeakMap;function N2(t=document,e){let n={},i=mn.holders.get(t);i||mn.holders.set(t,i=new Set),i.size||mn.thaw.set(t,F2(t)),i.add(n);let r=e&&Io()?j2(e):void 0;return()=>{i.delete(n)&&(r?.(),!i.size&&(mn.thaw.get(t)?.(),mn.thaw.delete(t)))}}function U2({scrollbar:t,gutter:e,padding:n}){let i={overflow:"hidden","scroll-behavior":"auto"};return t>0&&(e?i["scrollbar-gutter"]="stable":i["padding-right"]=`${n+t}px`),i}function F2(t){let{scroller:e,viewport:n,gutter:i,padding:r}=Mo.get(t)??B1(t),s=U2({scrollbar:i,gutter:qg("scrollbar-gutter","stable"),padding:r}),a=Object.entries(s).map(([o,l])=>ji(n&&o==="scrollbar-gutter"?t.documentElement:e,o,l));return i>0&&a.push(ji(t.documentElement,"--scrollbar-width",`${i}px`)),()=>a.forEach(o=>o())}var Mo=new WeakMap;function k2(t){Mo.has(t)||(Mo.set(t,B1(t)),setTimeout(()=>Mo.delete(t)))}function B1(t){let e=t.defaultView??window,n=t.documentElement,i=O2(t,e),r=i===n||e.getComputedStyle(n).overflowY==="visible",s=e.getComputedStyle(i);return{scroller:i,viewport:r,gutter:r?e.innerWidth-n.clientWidth:B2(i,s),padding:parseFloat(s.paddingRight)||0}}function O2(t,e){let{body:n,documentElement:i}=t;if(!n)return i;let r=e.getComputedStyle(n),s=e.getComputedStyle(i),a=r.overflowY;return s.overflowY==="visible"?a!=="visible"&&s.overflowX==="visible"&&!Om(r)&&!Om(s)?n:i:/auto|scroll/.test(a)?n:i}var Om=t=>!!t.contain&&t.contain!=="none"||!!t.contentVisibility&&t.contentVisibility!=="visible";function B2(t,e){let n=(parseFloat(e.borderLeftWidth)||0)+(parseFloat(e.borderRightWidth)||0);return t.offsetWidth-t.clientWidth-n}function z2(t,e){let n=e.getComputedStyle(t),i=/auto|scroll/.test(n.overflowY)&&t.scrollHeight>t.clientHeight,r=/auto|scroll/.test(n.overflowX)&&t.scrollWidth>t.clientWidth;return i||r}function V2(t,e){let{body:n,documentElement:i}=t.ownerDocument;for(let r=t;r&&r!==n&&r!==i;r=r.parentElement??(r.parentNode instanceof ShadowRoot?r.parentNode.host:null))if(z2(r,e))return!0;return!1}function G2(t){return t.fingers>1||t.zoomed?"browser":t.scroller||t.slider||t.selecting?"element":"page"}var H2="@layer ui-sdk { [data-scroll-guard], [data-scroll-guard] * { overscroll-behavior: contain } }",W2=8;function j2(t){let e=t.ownerDocument,n=e.defaultView??window;Ki(e,"ui-sdk-scroll-guard",H2);let i=!t.hasAttribute("data-scroll-guard");i&&t.setAttribute("data-scroll-guard","");let r="browser",s={x:0,y:0},a=!1,o=!0,l=He(e,"touchstart",h=>{let[d]=h.composedPath(),p=d instanceof Element?d:null,g=h.touches[0];s={x:g?.clientX??0,y:g?.clientY??0},a=!1,o=!0,r=G2({fingers:h.touches.length,zoomed:(n.visualViewport?.scale??1)!==1,scroller:!!p&&V2(p,n),slider:!!p?.closest('input[type="range"]'),selecting:e.getSelection()?.type==="Range"})},{capture:!0,passive:!0}),c=He(e,"touchmove",h=>{let d=h.touches[0];(!d||Math.hypot(d.clientX-s.x,d.clientY-s.y)>W2)&&(o=!1),r==="page"&&h.cancelable&&(h.preventDefault(),a=!0)},{passive:!1}),u=He(e,"touchend",h=>{let[d]=h.composedPath();h.defaultPrevented||!a||!o||!h.cancelable||!(d instanceof n.Element)||(h.preventDefault(),d.closest("input, textarea, select, [contenteditable]")?.focus(),d instanceof n.HTMLElement?d.click():d.dispatchEvent(new n.MouseEvent("click",{bubbles:!0,cancelable:!0,composed:!0})))},{passive:!1});return()=>{l(),c(),u(),i&&t.removeAttribute("data-scroll-guard")}}var X2=['[aria-live]:not([data-slot="carousel-content"]):not([data-slot="calendar-heading"])','[role="status"]','[role="alert"]','[role="log"]',"output"].map(t=>`${t}:not([aria-live="off"])`).join(",");function Bm(t){let e=t.parentNode;return e instanceof ShadowRoot?e.host:e}function zm(t){let e=t[0]?.ownerDocument??document,n=[...t,...Array.from(e.querySelectorAll(X2)),...T2()],i=n.filter(a=>!n.some(o=>o!==a&&o.contains(a))),r=new Set;for(let a of i)for(let o=a;o;o=Bm(o))r.add(o);let s=[];for(let a of i)for(let o=a;o&&o!==e.body;o=Bm(o))for(let l of Array.from(o.parentNode?.children??[])){if(r.has(l)||!(l instanceof HTMLElement))continue;let c=mn.inert.get(l)??(l.inert?1/0:0);c!==1/0&&(c===0&&(Pr.get(l)?.(),Pr.delete(l),l.inert=!0),Pr.has(l)||q2(l),mn.inert.set(l,c+1),s.push(l))}return Object.assign(()=>{for(let a of s){let o=mn.inert.get(a);if(o!==void 0)if(o<=1){let l=Pr.get(a)?.();Pr.delete(a),a.inert=!!l,mn.inert.delete(a)}else mn.inert.set(a,o-1)}},{changed:s})}function q2(t){let e=t.ownerDocument.defaultView?.MutationObserver;if(!e)return;let n=!1,i=!1,r=a=>{n||=a.length>0,i||=a.some(o=>o.oldValue===null)},s=new e(r);s.observe(t,{attributeFilter:["inert"],attributeOldValue:!0}),Pr.set(t,()=>(r(s.takeRecords()),s.disconnect(),n&&!i&&t.hasAttribute("inert")))}function Y2(t){let e=t,n=zm(e),i=!1,r=t[0]?.ownerDocument.defaultView?.MutationObserver,s=c=>c.isConnected&&!e.some(u=>u.contains(c)),a=r&&new r(c=>{let u=c.some(d=>d.addedNodes.length)&&n.changed.some(d=>e.some(p=>p.contains(d))),h=c.some(d=>[...d.removedNodes].some(s));(u||h)&&l(e)}),o=()=>{a?.disconnect();for(let c of e)a?.observe(c,{childList:!0,subtree:!0})},l=c=>{let u=n;e=c,n=zm(c),u(),o()};return o(),Object.assign(()=>{i||(i=!0,a?.disconnect(),n())},{keep(c){return i?()=>{}:(l([...e,c]),()=>{i||l(e.filter(u=>u!==c))})}})}Wt();qt();var Gn={tab:"close",blur:"always",outsidePress:"pointerdown",shield:!1,keepTrigger:!0,focusOnMount:!1,dismissOnFocusLoss:!0,closeWatcher:!1,blocking:!1,movesFocus:!0},Vm=t=>t.trapFocus?"trap":"flow",$2={menu:{...Gn,closeWatcher:!0},select:{...Gn,closeWatcher:!0},combobox:{...Gn,tab:"native",closeWatcher:!0},popover:{...Gn,tab:Vm,blur:"iframe",closeWatcher:!0},dialog:{...Gn,tab:Vm,blur:"never",outsidePress:"click",shield:!0,keepTrigger:!1,focusOnMount:!0,dismissOnFocusLoss:!1,closeWatcher:!0,blocking:t=>t.inertAndLock},tooltip:{...Gn,tab:"native",movesFocus:!1},hoverCard:{...Gn,tab:"flow"},navigationMenu:{...Gn,tab:"flow",blur:"never"}};function K2(t,e){let n={...$2[t]};for(let i of Object.keys(Gn)){let r=e[i];r!==void 0&&Object.assign(n,{[i]:r})}return n}var z1=()=>globalThis[Symbol.for("ui-sdk.popup-elements@1")]??=new WeakMap;function _l(t){let e=z1();e.set(t,(e.get(t)??0)+1);let n=!1;return()=>{if(n)return;n=!0;let i=(e.get(t)??1)-1;i>0?e.set(t,i):e.delete(t)}}function Z2(t){let e=z1();for(let n=t;n;n=n.parentNode??n.host??null)if(e.has(n))return!0;return!1}function J2(t,e,n=`[data-slot="${t.getAttribute("data-slot")}"]`){return e.target.closest(n)===t}Ht();var V1=["a[href]","area[href]","button","input:not([type='hidden'])","select","textarea","iframe","summary","audio[controls]","video[controls]","[contenteditable]:not([contenteditable='false'])","[tabindex]"].join(",");function Ks(t){return!(t instanceof HTMLElement)||t.tabIndex<0||t.matches(":disabled")||t.closest("[inert]")||(t.checked?[]:G1(t)).some(e=>e.checked&&Ks(e))?!1:typeof t.checkVisibility=="function"?t.checkVisibility({visibilityProperty:!0}):t.getClientRects().length>0&&getComputedStyle(t).visibility!=="hidden"}function G1(t){return!(t instanceof HTMLInputElement)||t.type!=="radio"||!t.name?[]:(t.form?Array.from(t.form.elements):Array.from(t.getRootNode().querySelectorAll(`input[name="${CSS.escape(t.name)}"]`))).filter(e=>e instanceof HTMLInputElement&&e.type==="radio"&&e.name===t.name&&e.form===t.form)}function Ds(t){return Array.from(t.querySelectorAll(V1)).filter(Ks)}function Yo(t){let e=r=>[...r.filter(s=>s.index>0).sort((s,a)=>s.index-a.index),...r.filter(s=>s.index<=0)].flatMap(s=>s.stops),n=(r,s)=>{for(let a of r){let o=a.hasAttribute("tabindex")?a.tabIndex:0;if(a.hasAttribute("inert")||a.shadowRoot&&o<0)continue;let l=a.matches(V1)&&!a.shadowRoot?.delegatesFocus&&Ks(a)?[a]:[],c=a instanceof HTMLSlotElement?a.assignedElements():[];if(a.shadowRoot||c.length){let u=[];n(a.shadowRoot?.children??c,u),s.push({index:o,stops:[...l,...e(u)]})}else s.push({index:o,stops:l}),n(a.children,s)}},i=[];return n(t.children,i),i.flatMap(r=>r.stops)}function Q2(t,e){let n=i=>{for(let r=i;r&&r!==e;r=r.parentElement)if(r.assignedSlot)return!0;return!1};return t.filter(i=>i.tabIndex>0&&!n(i)).sort((i,r)=>i.tabIndex-r.tabIndex)}function eE(t,e){let n=t.ownerDocument??document;return Ds(n.body).find(i=>!i.contains(t)&&!e?.contains(i)&&ui(t,i))}var tE="position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;outline:none";function nE(t,e){let n=t.ownerDocument,i,r=[],s=()=>{r.forEach(d=>d.remove()),r=[],i=void 0},a=()=>{let d=n.createElement("span");return d.tabIndex=0,d.setAttribute("aria-hidden","true"),d.style.cssText=tE,d},o=()=>{let d=ft(n);r.length||!e()||!(d instanceof HTMLIFrameElement)||!Et(t,d)||(i=d,r=[a(),a()],d.before(r[0]),d.after(r[1]))},l=()=>{o(),setTimeout(o)},c=He(n.defaultView??window,"blur",l),u=He(n,"focusout",l),h=He(n,"focusin",d=>{let p=r.indexOf(d.composedPath()[0]),g=i;if(s(),p<0||!g)return;let y=Yo(t),f=p===0?-1:1;(y.at((y.indexOf(g)+f)%y.length)??t).focus({preventScroll:!0})});return()=>{c(),u(),h(),s()}}var So=t=>t===t.ownerDocument.body||!t.isConnected||t.matches(":disabled")||pd(t,"[inert]")!==null||t.checkVisibility?.({visibilityProperty:!0})===!1;function Mh(t){return{consumeOutsidePress:t===!0||t==="pointer",trapFocus:t===!0||t==="trap-focus",inertAndLock:t===!0}}var iE={mouse:"pointer",pen:"pointer",touch:"touch",keyboard:"keyboard",virtual:"keyboard",programmatic:"imperative",agent:"imperative"},H1=t=>t?iE[ml(t)]:"imperative",rE=new Set;function sE(t){return t==="initial"||t==="hover"?"none":t==="touch"?"popup":"auto"}function aE(t){return t.focusable&&!t.consumed?!1:t.type==="pointerdown"?"later":!0}var oE=new Set(["text","search","url","tel","email","password"]);function lE(t){t.localName==="input"&&oE.has(t.type)&&t.value&&t.getAttribute("aria-expanded")!=="true"&&t.select()}function Gm(t,e){for(let n of t){let i=n();if(i&&e(i))return i}}function W1(t,e,n){rd(t,e,(i,r)=>"open"in i&&i.open!==r.open?n(!!i.open,r):void 0)}function j1(t,e,n,i="",r){let s=t.trigger==null||t.trigger===i,a=t.open&&s;return{id:(t.trigger??r??i)===i?`${e}-trigger`:void 0,"aria-haspopup":n,"aria-expanded":String(a),"aria-controls":s&&t.mounted?`${e}-content`:void 0,...Gr(a)}}function X1(t){let e=t.disabled&&t.focusableWhenDisabled;return{disabled:t.disabled&&!e?"":void 0,"aria-disabled":e?"true":void 0,"data-disabled":t.disabled?"":void 0}}function q1(t){return{hidden:t.mounted?void 0:"",...Gr(t.open),...WT(!t.open&&t.mounted)}}function Y1(t,e){return{id:`${e}-content`,tabindex:"-1",...q1(t)}}var cE="a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]";function uE(t,e){return typeof t=="function"?t()??void 0:typeof t=="string"?e.querySelector(t)??void 0:t}function Nu(t){return t.isConnected&&!pd(t,"[inert]")}function Hm(t){let e=t.getRangeAt(0).cloneRange(),n=!e.collapsed&&t.anchorNode===e.endContainer&&t.anchorOffset===e.endOffset;return{range:e,backward:n}}function Qa(){let t=ft();return!t||So(t)}function Uu(t,e){return t.x<e.left||t.x>e.right||t.y<e.top||t.y>e.bottom}function Wm(t){return t.getRootNode().activeElement}var jm=()=>globalThis[Symbol.for("ui-sdk.popover-reset@2")]??=new WeakMap;function $1(t,e){let n=jm().get(t);n||jm().set(t,n={selectors:new Set,css:""});let i=n.selectors;if(!e.every(r=>i.has(r))){e.forEach(o=>i.add(o));let r=o=>o.map(l=>`${l}[popover]`).join(", "),s=[...i].filter(o=>/-(backdrop|viewport)"\]$/.test(o)),a=s.length?` :where(${r(s)}) { inset: 0 }`:"";n.css=`@layer ui-sdk { :where(${r([...i])}) { inset: auto; width: auto; height: auto; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: visible; color: inherit; background: none }${a} }`}n.css&&Ki(t,"ui-sdk-popover-reset",n.css)}var Xm=new WeakSet;function qm(t){!vt||Xm.has(t)||(Xm.add(t),Bh(()=>{$1(document,t),Gg(document)}))}var eo;function hE(t){let e=globalThis.CloseWatcher;if(!e||!/Android/.test(navigator.userAgent))return;let n,i=!1,r=()=>{if(i)return;try{n=new e}catch{return}let s=!1;n.addEventListener("cancel",a=>{let o=!eo;if(o){let l=eo=[];setTimeout(()=>{eo=void 0;for(let c of l.reverse())c()})}o&&performance.now()-A2()>=100?(s=!0,t(a)&&a.preventDefault()):a.preventDefault()}),n.addEventListener("close",()=>{s||eo?.push(r)})};return r(),()=>{i=!0,n?.destroy()}}var Ym=new WeakSet,$m=new WeakMap,Km=new WeakMap,wo=new WeakSet,Fu=new WeakMap;function Zm(t,e){for(let n=t;n;n=n.parent)if(n===e||wo.has(n)&&(n.order??0)>(e.order??0))return!0;return!1}function dE(t){let e=K2(t.preset,t),n=()=>typeof e.tab=="function"?e.tab(t.modal()):e.tab,{store:i}=t,r,s,a,o=!1,l,c,u,h,d=i.get().open?"initial":"imperative",p=e.focusOnMount&&i.get().open,g=!1,y=!1,f=!1,m=!0,v=!1,x,_,S,M=!1,C,P=i.get().open,R=()=>{},L=[],q=t.returnTrigger??t.trigger,V,ie,B,Y,ne=(E,N)=>t.onOpenChangeComplete?.(E,N),de=E=>E||!!s?.el&&vt;W1({store:i},["mounted"],E=>de(E)===E?{mounted:E}:void 0);function $(E){let N=ft();if(!(!N||N===N.ownerDocument.body))return E?Aw(N,K=>Et(E,K)):N}function ce(E){x=E;let N=E?.isContentEditable?E.ownerDocument.getSelection():null;C=N?.rangeCount&&E.contains(N.anchorNode)?Hm(N):void 0;let K=x&&Is(x),D=K?void 0:Fm();R=K?.returnTarget??(()=>D)}function ae(){if(re(),_=void 0,!vt||r||!e.movesFocus)return;let E=new Map,N=D=>{let X=D;for(;X&&!E.has(X);)E.set(X,[X.scrollTop,X.scrollLeft]),X=X.parentElement??X.getRootNode().host};N(t.trigger()??x??document.scrollingElement);let K=D=>N(D instanceof Element?D:D.host);S={watch:K,stop:kw(K)},_=E}function re(){S?.stop(),S=void 0}let te=i.get().open;i.subscribe(()=>{let{open:E}=i.get();if(E===te)return;if(te=E,E){if(Y?.(!0),t.onOpenChange?.(!0),l?.(),l=c=void 0,s)for(let U of[s.el,s.backdrop])U&&Im(U,!0);let Re=t.trigger();v=d==="imperative"&&!!Re&&rE.has(Re),p=!v,g=!0,m=!0,ce(vt?$(r?.el):void 0),ae();let Fe=q();P=d==="imperative"||f&&!!x&&!Is(x)&&!Fm()&&!(Fe&&Et(Fe,x));let We=!!s;i.set({mounted:!0}),r?(We&&A(),z()):vt||(g=!1,ne(!0));return}re();let N=e.movesFocus&&!v&&m;m=!0,p=!1,g=!1,d="imperative",f=!1;let K=Y?.(!1);o=K?.reason==="outside-press";let D=s?.el;u?.(),u=void 0,a&&R2(ee());let X=R,Z=C;if(C=void 0,!D||!vt){t.onOpenChange?.(!1,K),i.set({mounted:!1}),ne(!1,K);return}let oe=ft(),fe=t.trigger(),be=!oe||oe===D.ownerDocument.body||Et(D,oe)||!!a&&Ja(a,oe)&&!(fe&&Et(fe,oe));t.onOpenChange?.(!1,K),r?.config.onClose?.();let Ee=E2(),_e=t.finalFocus?.()??"trigger",Ce=[D,...s?.backdrop?[s.backdrop]:[]];Ce.forEach(Re=>Im(Re,!1));let ve=N===!0&&be&&xw(),ye=!1,G,se=()=>{ye=!0,l=c=void 0,i.set({mounted:!1}),A(),ne(!1,K)},Q=HT(Ce,()=>{ve?G=se:se()});if(!ye){let Re=()=>{G=void 0,Q()};l=Re,c=()=>{Re(),se()}}if(h?.(),h=void 0,!N||!be)return;if(N===!0){let Re=Fe=>{J(D,X,!1,Z,Fe);let We=ft();setTimeout(()=>{We&&!We.isConnected&&Qa()&&!Du(Ee)&&J(D,X,!1,void 0,Fe)})};ve?queueMicrotask(()=>{Du(Ee)||Re(t.finalFocus?.()??_e),ve=!1,G?.()}):Re(_e);return}if(N==="unless-moved"){queueMicrotask(()=>{let Re=ft();!(Re&&Re!==D.ownerDocument.body&&!Et(D,Re))&&!Du(Ee)&&J(D,X,!1,Z,_e)});return}let ge=()=>{Se(),clearTimeout(Pe),setTimeout(()=>{let Re=ft();(Qa()||Re&&Et(D,Re))&&J(D,X,!1,Z,_e)})},Se=He(window,"pointerup",ge,{capture:!0}),Pe=setTimeout(ge,1e3)});function j(E,N,K=R,D=!1){let X=()=>K(N,D),Z=()=>he(E,D);return P?[()=>x,X,q,Z,t.trigger]:[q,()=>x,X,Z,t.trigger]}let H=!1;function ee(E=Nu,N=!1){if(!H){H=!0;try{return Gm(j(s?.el,E,R,N),E)}finally{H=!1}}}function he(E,N=!1){let K=L[0]?.node;if(K?.isConnected&&!E?.contains(K)){for(let ve of[...L.slice(1).map(ye=>ye.node),K.ownerDocument.body]){let ye=Ds(ve).filter(se=>!E?.contains(se)),G=ye.find(se=>ui(K,se)&&!K.contains(se))??ye.filter(se=>ui(se,K)).pop();if(G)return G}return}let D=L.findIndex((ve,ye)=>!ve.node.isConnected&&L[ye+1]?.node.isConnected);if(D===-1)return;let X=L[D],Z=X.next?.deref(),oe=X.previous?.deref(),fe=L[D+1].node,be=ve=>!!ve?.isConnected&&ve.parentNode===fe,Ee=be(Z)?Z.previousElementSibling===(X.previous?oe:null):!X.next&&(X.previous?be(oe)&&!oe.nextElementSibling:!fe.firstElementChild);if(N&&!Ee)return;let _e=(ve,ye)=>ve.contains(ye)||ui(ve,ye),Ce=be(Z)?ve=>_e(Z,ve):be(oe)?ve=>ui(oe,ve)&&!oe.contains(ve):ve=>_e(fe,ve);for(let{node:ve}of L.slice(D+1)){let ye=Ds(ve).filter(Q=>!E?.contains(Q)),G=be(oe)?ye.filter(Q=>!_e(oe,Q)||oe.contains(Q)).pop():void 0,se=ye.find(Ce)??G??ye[0];if(se)return se}}function J(E,N,K=!1,D,X=t.finalFocus?.()??"trigger"){if(X==="none")return;let Z=fe=>{if(!Nu(fe)||E.contains(fe))return!1;let be=fe.ownerDocument.getSelection(),Ee=D&&fe===x?be?.rangeCount&&fe.contains(be.anchorNode)?Hm(be):D:void 0;if(Pw(fe),ft()!==fe)return!1;if(Ee&&fe.contains(Ee.range.startContainer)){let{startContainer:_e,startOffset:Ce,endContainer:ve,endOffset:ye}=Ee.range;Ee.backward?be?.setBaseAndExtent(ve,ye,_e,Ce):be?.setBaseAndExtent(_e,Ce,ve,ye)}return!0},oe=j(E,Z,N,K);X!=="trigger"&&oe.unshift(()=>uE(X,E.ownerDocument)),Gm(oe,Z)}function w(E,N){if(!p||!s||!i.get().open||!e.movesFocus)return;p=!1;let K=sE(d),D=d==="initial"&&e.focusOnMount||K==="popup"&&N?.()?"auto":K;if(D==="none")return;let X=()=>{if(!s||!i.get().open)return;let Z=D==="popup"?s.el:E?.();if(!Z||(Cu(Z),!s||!i.get().open))return;let oe=ft();if(!oe||!Et(Z,oe)&&!Et(s.el,oe)){Cu(s.el);return}lE(Z)};y?requestAnimationFrame(()=>{let Z=ft();(!s||!Z||!Et(s.el,Z))&&X()}):X()}function T(E,N,K){let D=[],X=t.trigger(),Z=N.host?.()??E;re(),d==="initial"&&!x&&ce($(E));let oe=E.hasAttribute("hidden");E.removeAttribute("hidden"),Z.removeAttribute("hidden");let fe=s?.backdrop;if(fe){let le=F(fe,N.inline);D.push(()=>{le(),b(fe)})}if(!N.inline){Z.setAttribute("popover","manual");try{Z.showPopover()}catch{}let le=_&&ft();if(le&&Et(E,le))for(let[we,[Ze,ut]]of _)we.scrollTo({top:Ze,left:ut,behavior:"instant"})}if(_=void 0,(K||oe)&&ea.add(E),N.position&&t.position){let le=t.position(()=>N.anchor?.()??t.trigger(),E,N.position,()=>t.close("anchor-hidden",{focus:!1}));V=le.place,ie=le.follow,D.push(le,()=>V=ie=void 0),N.rendered&&D.push(N.rendered(le.follow))}!N.inline&&!yh()&&!Z.style.zIndex&&(Z.style.zIndex="2147483000"),D.push(xo(E,g?()=>{g=!1,ne(!0)}:void 0)),dd(E);let be=v?Mh(!1):t.modal(),Ee=e.blur,_e=t.persistent?.()??[],Ce=(le,we)=>le===E&&!!we&&"clientX"in we&&Uu({x:we.clientX,y:we.clientY},E.getBoundingClientRect()),ve=q()??(!X&&x?.isConnected?x:void 0);(ve||!X)&&(L=[]);for(let le=ve??null;le&&le!==E.ownerDocument.body;le=le.parentElement){let{nextElementSibling:we,previousElementSibling:Ze}=le;L.push({node:le,next:we&&new WeakRef(we),previous:Ze&&new WeakRef(Ze)})}let ye={parent:t.parent?.()??(X?Is(X):Rr().reverse().find(le=>{let we=Km.get(le)??le.el;return!!we&&gm(we,E)})),active:()=>i.get().open,exiting:()=>!i.get().open&&i.get().mounted,modal:be.consumeOutsidePress,blocking:typeof e.blocking=="function"?e.blocking(be):e.blocking,outsidePress:e.outsidePress,shield:e.shield,component:t.owner?.component,id:t.owner?.id,el:E,covers:le=>Z.contains(le),contains:(le,we)=>E.contains(le)&&!Ce(le,we)||_e.some(Ze=>Ze.contains(le))||(t.contains?t.contains(le,we):!!t.trigger()?.contains(le)),overBackdrop:(le,we)=>o&&!!s?.backdrop&&!Uu({x:le,y:we},s.backdrop.getBoundingClientRect())&&Uu({x:le,y:we},E.getBoundingClientRect()),returnTarget:ee,onOutsidePress:le=>{let we=le.composedPath()[0];t.close("outside-press",{event:le,focus:aE({type:le.type,focusable:!!we?.closest?.(cE),consumed:be.consumeOutsidePress})})},takesEscape:t.takesEscape,onEscape:k,onBlur:Ee==="never"?void 0:Ee==="always"?le=>t.close("window-blur",{event:le,focus:!1}):(le=>setTimeout(()=>{let we=Wm(E)??E.ownerDocument.activeElement;we?.tagName==="IFRAME"&&!E.contains(we)&&t.close("focus-out",{event:le,focus:!1})}))};a=ye,$m.set(ye,[E,...fe?[fe]:[]]),Km.set(ye,Z),D.push(D2(ye)),Fu.set(ye,{inside:le=>gm(le,E)||!!X&&le.contains(X),again:()=>{let le=ft();A();for(let we of[Z,fe])try{we?.hidePopover()}catch{}z(),le&&le!==ft()&&le.focus({preventScroll:!0})}}),be.inertAndLock&&wo.add(ye);for(let le of[t.onShow,N.onShow]){let we=le?.(ye);we&&D.push(we)}let G,se,Q,ge=()=>{let le=[E,...s?.backdrop?[s.backdrop]:[],..._e];X&&e.keepTrigger&&le.push(X);for(let Ze of Rr())Ze!==ye&&Zm(Ze,ye)&&le.push(...$m.get(Ze)??[]);G=N2(E.ownerDocument,E);let we=Y2(le);ye.keep=we.keep,u=se=we},Se=()=>{Q?.(),se?.(),G?.(),u===se&&(u=void 0),se=G=ye.keep=void 0};be.inertAndLock&&(Q=r_(()=>{if(Q=void 0,!i.get().open)return;let le=ft();ge(),n()==="trap"&&le&&!Nu(le)&&(p=!0,w(N.initialFocus,N.chosenFocus))})),B=()=>{let le=v?Mh(!1):t.modal();ye.modal=le.consumeOutsidePress,ye.blocking=typeof e.blocking=="function"?e.blocking(le):e.blocking,le.inertAndLock?wo.add(ye):wo.delete(ye),le.inertAndLock&&!be.inertAndLock&&i.get().open?ge():!le.inertAndLock&&be.inertAndLock&&Se(),be=le},D.push(Se,()=>B=void 0);let Pe=new Set(Rr());for(let le=ye.parent;le;le=le.parent)Pe.add(le);Pe.delete(ye);for(let le of Pe)if(le.keep&&Zm(ye,le))for(let we of[E,...fe?[fe]:[]])D.push(le.keep(we));if(n()==="flow"&&e.dismissOnFocusLoss){let le;D.push(He(E.ownerDocument,"mousedown",we=>{le=we,M=!1,setTimeout(()=>{le===we&&(le=void 0)})},{capture:!0}),He(E.ownerDocument,"focusin",we=>{M=!1;let Ze=Wm(E)??we.target;!i.get().open||Ja(ye,Ze)||le&&ye.contains(Ze,le)||t.close("focus-out",{event:we,focus:!1})}),He(E,"focusout",we=>{!M||we.relatedTarget||setTimeout(()=>{let Ze=ft(E.ownerDocument);i.get().open&&!(Ze&&Ja(ye,Ze))&&t.close("focus-out",{event:we,focus:!1})})}))}if(e.movesFocus){let le,we,Ze=wt=>{clearTimeout(we),we=setTimeout(()=>{let Pt=ft(E.ownerDocument);i.get().open&&So(wt)&&(!Pt||So(Pt))&&Cu(E)})},ut=new MutationObserver(wt=>{if(!le)return;let Pt=le,As=wt.some(Sr=>Sr.type==="attributes"&&Sr.target!==E&&Et(Sr.target,Pt));(!le.isConnected||As&&So(le))&&(Ze(le),le=void 0)}),zn={childList:!0,subtree:!0,attributes:!0},Tn=wt=>{le=wt;for(let Pt=wt.getRootNode();Pt instanceof ShadowRoot&&Pt!==E.getRootNode();Pt=Pt.host.getRootNode())ut.observe(Pt,zn)};ut.observe(E,zn);let Fi=ft(E.ownerDocument);Fi&&Et(E,Fi)&&Tn(Fi);let Es=wt=>Ym.has(wt)?!1:(Ym.add(wt),!0);D.push(He(E,"focusin",wt=>{Es(wt)&&Tn(wt.composedPath()[0])}),He(E,"focusout",wt=>{Es(wt)&&(le=void 0,wt.relatedTarget||Ze(wt.composedPath()[0]))}),()=>{ut.disconnect(),clearTimeout(we)})}if(D.push(nE(E,()=>n()==="trap")),e.closeWatcher){let le=hE(we=>(t.close("back",{event:we,focus:!0}),i.get().open));le&&(h=le,D.push(()=>{le(),h===le&&(h=void 0)}))}let Re,Fe=(le,we=le.target)=>{Re=le;let Ze=le.submitter,ut=Ze?.getAttribute("formmethod")??we.getAttribute("method");le.defaultPrevented||ut?.toLowerCase()!=="dialog"||Is(we)!==ye||(le.preventDefault(),t.close("close-press",{event:le,focus:!0,returnValue:Ze?.value||void 0}))},We,U=le=>{let we=le.target;We=setTimeout(()=>Re!==le&&Fe(le,we))},it=E.getRootNode();it.addEventListener("submit",Fe),E.addEventListener("submit",U,!0),D.push(()=>{it.removeEventListener("submit",Fe),E.removeEventListener("submit",U,!0),clearTimeout(We)}),i.get().open&&!p&&n()==="trap"&&Qa()&&(p=!0);let lt=()=>{let le=Rr().filter(we=>we!==ye&&(we.order??0)<(ye.order??0)&&Fu.get(we)?.inside(Z));for(let we of le){let Ze=Fu.get(we);le.some(ut=>ut!==we&&ut.el instanceof HTMLElement&&Ze.inside(ut.el))||Ze.again()}};return lt(),queueMicrotask(()=>a===ye&&lt()),queueMicrotask(()=>w(N.initialFocus,N.chosenFocus)),()=>{if(D.forEach(le=>le()),a===ye&&(a=void 0),!i.get().mounted&&(E.toggleAttribute("hidden",!0),!N.inline))try{Z.hidePopover()}catch{}}}function z(E=!1){if(!r||s)return;let{el:N,config:K}=r;s={el:N,cleanup:()=>{},backdrop:K.backdrop?.()},s.cleanup=T(N,K,E)}function F(E,N=!1){if(E.removeAttribute("hidden"),N)return xo(E);E.setAttribute("popover","manual");try{E.showPopover()}catch{}return!yh()&&!E.style.zIndex&&(E.style.zIndex="2147483000"),xo(E)}function b(E){if(!i.get().mounted){E.toggleAttribute("hidden",!0);try{E.hidePopover()}catch{}}}function A(){if(!s)return;let{cleanup:E}=s;s=void 0,E()}function k(E){E.preventDefault(),t.onEscape?t.onEscape(E):t.close("escape-key",{event:E,focus:!0})}function I(E){if(M=E.key==="Tab",E.key==="Escape"&&a)return I2(a,E);if(E.key==="Escape"&&i.get().open&&!Rr().length&&!E.defaultPrevented&&!Vr(E))return k(E);let N=s?.el;if(E.key!=="Tab"||!N)return;let K=n();if(K==="native")return;if(K==="close")return t.close("focus-out",{event:E,focus:!1});let D=Ds(N),X=Yo(N),Z=X[0],oe=X.at(-1),fe=ft(),be=!Z||fe===Z||fe===N,Ee=!oe||fe===oe,_e=K==="trap"?Q2(D,N):[];if(_e.length){let ve=[..._e,...D.filter(Se=>!_e.includes(Se))],ye=ve.indexOf(fe),G=fe===N?ve.at(E.shiftKey?-1:0):ve.at((ye+(E.shiftKey?-1:1))%ve.length),se=_e.includes(fe)||!!G&&_e.includes(G),Q=fe?.shadowRoot,ge=!E.shiftKey&&!!Q&&Ds(Q).length>0;if(fe!==N&&(ye<0||!se||ge))return;E.preventDefault(),G?.focus({preventScroll:!0});return}if(K==="trap"){if(E.shiftKey?be:Ee){E.preventDefault(),((E.shiftKey?oe:Z)??N).focus({preventScroll:!0});return}let ve=D.indexOf(fe),ye=ve<0?void 0:D[ve+(E.shiftKey?-1:1)],G=ye&&!ye.checked?G1(ye):[];if(G.some(se=>se.checked)&&!G.includes(fe)){E.preventDefault(),ye?.focus({preventScroll:!0});return}setTimeout(()=>{let se=ft(N.ownerDocument);s?.el===N&&!(se&&(Et(N,se)||a&&Ja(a,se)))&&((E.shiftKey?oe:Z)??N).focus({preventScroll:!0})});return}let Ce=t.trigger()??(x?.isConnected?x:void 0);if(Ce){if(E.shiftKey&&be)E.preventDefault(),Ce.focus({preventScroll:!0});else if(!E.shiftKey&&Ee){let ve=eE(Ce,N);if(!ve)return;E.preventDefault(),ve.focus()}}}return{bind(E,N={}){let K=!1,D=_l(E),X=()=>{r={el:E,config:N},i.get().mounted&&(s&&s.el!==E&&A(),z(!0))};return E.isConnected?X():queueMicrotask(()=>{!K&&E.isConnected&&X()}),()=>{K=!0;let Z=t.finalFocus?.()??"trigger";if(D(),r?.el===E&&(r=void 0,s?.el===E)){let oe=ft(),fe=i.get().open&&e.movesFocus&&!v&&(!oe||oe===E.ownerDocument.body||Et(E,oe)),be=R;if(c?.(),A(),fe){let Ee=C;C=void 0,queueMicrotask(()=>{!r&&!E.isConnected&&Qa()&&J(E,be,!0,Ee,Z)})}}}},keydown:I,triggerKeydown(E){let N=s?.el;E.key!=="Tab"||E.shiftKey||!N||!i.get().open||n()==="flow"&&(E.preventDefault(),(Yo(N)[0]??N).focus({preventScroll:!0}))},opening(E,N){d=E,y=N?.type==="pointerdown",f=N?.type==="keydown"},opener:()=>d,observe(E){Y=E},requestClose:(E,N)=>t.close(E,{event:N,focus:!0}),returnFocus(E){m=E},initialFocus:w,place:()=>V?.(),checkPlacement:()=>ie?.(),updateModal:()=>B?.(),layer:()=>a,element:()=>s?.el,mountedAs:de,backdrop(E){if(!s||s.backdrop===E)return()=>{};let{el:N}=s,K=r?.config.host?.()??N,D=!!r?.config.inline;s.backdrop=E;let X=F(E,D),Z=ft();if(!D)try{K.hidePopover(),K.showPopover()}catch{}Z&&Z!==ft()&&Z.focus({preventScroll:!0});let oe=a?.keep?.(E);return()=>{oe?.(),X(),s?.backdrop===E&&(s.backdrop=void 0),b(E)}}}}function pE(t){let e=t.labels;return e&&typeof e.item=="function"?[...e]:[]}function Jm(t,e){return U0(Promise.resolve({reason:t,source:na(t,e)}))}function fE(t){let{popup:e,store:n,rules:i={}}=t,r="imperative",s="trigger-press",a,o,l;e.observe(m=>{let v=m?void 0:o??{reason:r,source:"programmatic"};if(o=void 0,!!v)return a?.resolve(v),a=void 0,v}),t.onDestroy(()=>{a?.resolve({reason:"unmount",source:"programmatic"}),a=void 0});function c(m){if(!a){let v;a={promise:U0(new Promise(x=>v=x)),resolve:v}}if(m&&!m.aborted){let v=()=>e.requestClose("imperative");m.addEventListener("abort",v,{once:!0}),a.promise.then(()=>m.removeEventListener("abort",v))}return a.promise}let u,h=(m,v)=>{let x=u;u=m;try{return t.change(m,v)}finally{u=x}};function d(m={},v){return p(m,v).result}function p(m,v){let{event:x,signal:_}=m;if(_?.aborted)return{opened:!1,result:Jm(r)};let S=m.reason??(x?s:r),M=v??S,C={...m,reason:M,payloadReason:S},P=!1,R=(L=m.by??"imperative")=>{l=m.anchor;let q=t.payload?.opening(m.trigger,m.payload,{reason:S,event:x});return e.opening(L,x),P=h(!0,{reason:M,event:x}),P||q?.(),P};return n.get().open?(e.opener()==="hover"&&m.by!=="hover"&&e.opening(m.by??"imperative",x),m.trigger===void 0&&t.payload?.reopening(m,{reason:S})&&m.anchor&&(l=m.anchor),i.reopen?.(C,R),{opened:P,result:c(_)}):(i.open?i.open(C,R):R(),{opened:P,result:P?c(_):Jm(M,x)})}function g(m={}){if(!n.get().open)return!1;let{event:v,returnValue:x}=m,_=m.reason??r;if(t.dismissal&&!t.dismissal.allows(_,v))return!1;let S=!1,M=()=>{o={reason:_,source:na(_,v),returnValue:x},e.returnFocus(m.focus??t.returnFocus??!0);let C=h(!1,{reason:_,event:v,...x!==void 0&&{returnValue:x}});return C||(e.returnFocus(!0),o=void 0),S=C,C};return i.close?i.close({...m,reason:_},M):M(),S}function y({trigger:m,payload:v,anchor:x,reason:_,event:S}){l=x,t.payload?.handOver(m,v,{reason:_,event:S})}let f=(m,v)=>p({reason:r,event:v},m).opened;return{api:{isOpen:()=>n.get().open,setOpen:(m,{reason:v,event:x}={})=>m!==(u??n.get().open)&&(m?f(v,x):g({reason:v,event:x})),open:(m={})=>d({...m,reason:m.reason??r}),close:({reason:m,event:v,returnValue:x}={})=>g({reason:m,event:v,returnValue:x}),toggle:({reason:m,event:v}={})=>n.get().open?g({reason:m,event:v}):f(m,v)},show:d,attempt:p,hide:g,takeOver:y,result:c,anchor:()=>l}}function K1(t,e){let n=t,{store:i,element:r,options:s}=n,{preset:a}=e,o=e.slot??"content",l=e.trigger??"trigger",c=m1(n),u=$=>$!==void 0&&n.props(o,$)||di(n,o)[0]?.props||n.props(o)||{},h=()=>{if(v?.trigger)return v.trigger();let $=i.get().trigger;return $!==null&&r(l,$)||r(l)},d=null,p,g=()=>{let $=i.get().trigger;if(v?.trigger||$===null||$===d)return h();let ce=p??di(n,l).length<=1;return r(l,$)??(ce?r(l):void 0)},y=i.get().open;i.subscribe(()=>{let{open:$,trigger:ce}=i.get();$!==y&&(y=$,$&&(d=ce!==null&&!r(l,ce)?ce:null,p=di(n,l).length<=1))});function f($){for(let ce of n.parts())if(ce.slot===l&&ce.key!==$&&ce.el?.isConnected)return ce.key}let m={label:n.label,role:e.role??a.role,store:i,options:s,onOptions:n.onOptions,onDestroy:n.onDestroy,element:r,parts:n.parts,preset:a,get popup(){return B},get control(){return Y},triggerElement:h,triggerSlot:l,nextTrigger:f,firstTrigger(){for(let $ of n.parts())if($.slot===l)return f()??$.key},triggerDisabled:$=>!!n.props(l,$)?.disabled,contentProps:u},v=m.rules=e.rules?.(m),x=a.dismissal?.(s,v),_=a.presentation?.(m,x),S=a.press?.(m),M=a.group?.(m),C=a.hover?.(m,M),P=a.focus?.(m),R=a.triggerName?.(m),L=a.modality?.(m);a.resetStyles?.prepare(n.label,o),a.placement?.prepare();function q($,ce){if(a.modal!==void 0)return{modal:$.modal??(ce.presentation==="sheet"?!0:a.modal)}}function V(){let $=q(s(),i.get());$&&i.set($)}function ie($,ce){v?.dismiss?v.dismiss($,ce):Y.hide({reason:$,...ce})}let B=dE({...e.behavior,preset:a.behavior,position:a.placement?.position,owner:{component:n.label,id:n.id},store:i,trigger:h,returnTrigger:g,contains:($,ce)=>v?.contains?v.contains($,ce):!!h()?.contains($)||!!S?.contains($,ce),close:ie,modal:()=>v?.modal?.()??Mh(i.get().modal),parent:()=>v?.parent?.(),persistent:()=>v?.persistent?.()??[],finalFocus:()=>u().finalFocus,takesEscape:v?.takesEscape,onEscape:$=>v?.onEscape?v.onEscape($):ie("escape-key",{event:$,focus:!0}),onShow($){let ce=v?.onShow?.($),ae=L&&B.element();if(!ae)return ce;let re=L(ae);return()=>{ce?.(),re()}},onOpenChange($,ce){if(v?.onOpenChange?.($,ce),M?.change($),C?.change($),$){_?.open(),V();return}C?.clear(),P?.clear()},onOpenChangeComplete($,ce){v?.onOpenChangeComplete?.($,ce),s().onOpenChangeComplete?.($)}}),Y=fE({dismissal:x,popup:B,store:i,payload:a.payload?.(i,($,ce)=>c("payload",$,ce)),change:($,ce)=>c("open",$,{...ce,...v?.details?.()}),onDestroy:n.onDestroy,get returnFocus(){return v?.returnFocus},rules:{open($,ce){C?.clear(),M?.opening($.event),v?.open?v.open($,ce):ce()},reopen($){if(C?.clear(),v?.reopen)return v.reopen($);let{trigger:ce,payload:ae,payloadReason:re,event:te}=$;ce!==void 0&&ce!==i.get().trigger&&Y.takeOver({trigger:ce,payload:ae,reason:re,event:te})},close($,ce){return C?.closing(),v?.close?v.close($,ce):ce()}}});V(),rd(n,["modal"],($,ce,ae)=>q(ae,{...ce,...$}));let ne=i.get().modal;i.subscribe(()=>{let{modal:$}=i.get();$!==ne&&(ne=$,B.updateModal())});let de={dismissal:x,presentation:_,press:S,group:M,hover:C,focus:P,triggerName:R,rules:v};return{...Y.api,getPayload:()=>i.get().payload,focus:()=>h()?.focus(),internal:Object.assign(m,de)}}function bd(t,e={}){let n=()=>t().dismissible!==!1,i=(r,s)=>t().onDismissAttempt?.({reason:r,event:s});return{allows(r,s){let a=e.refusal?.(r)??(L0(r)&&!n()?"attempt":void 0);return a?(a==="attempt"&&r!=="focus-out"&&r!=="window-blur"&&(i(r,s),e.refused?.(r)),!1):!0},sheet:{dismissible:n,onDismissAttempt:r=>i("swipe",r)}}}Wt();Wh();var Qm;function mE(){return Qm??=typeof CSS<"u"&&typeof CSS.supports=="function"&&["position-anchor: --a","position-try-fallbacks: flip-y","position-visibility: always"].every(t=>CSS.supports(t)),Qm}var Z1=t=>{let e=document.documentElement;return!t.x&&!t.y&&Math.abs(t.width-e.clientWidth)<1&&Math.abs(t.height-e.clientHeight)<1};function gE(t,e,n,i,r){if(!mE()||t.getRootNode()!==n.getRootNode()||!(e.width||e.height)||!Z1(r))return!1;let s=a=>a.split(",").some(o=>parseFloat(o)>0);return!s(i.transitionDuration)&&(i.animationName==="none"||!s(i.animationDuration))}function vE(t,e,n,i,r){let{sideOffset:s,alignOffset:a,collisionPadding:o}=i,l=e==="top"||e==="bottom",[c,u]=l?["left","right"]:["top","bottom"],h=l?r.width:r.height,d=n==="start"?`anchor(${c}) + ${a}px`:n==="end"?`anchor(${u}) - ${h+a}px`:`anchor(center) - ${h/2-a}px`,p=Hh[e];return{[p]:`round(anchor(${e}), 1px)`,[e]:"auto",[`margin-${p}`]:`${s}px`,[`margin-${e}`]:`${o}px`,[c]:`round(min(max(${d}, min(${o}px, anchor(${u}))), max(100% - ${h+o}px, anchor(${c}) - ${h}px)), 1px)`,"position-anchor":t,"position-try-fallbacks":l?"flip-y":"flip-x","position-visibility":"always"}}var Sh=new WeakMap,yE=globalThis[Symbol.for("ui-sdk.anchor-names@1")]??={count:0};function eg(t){let e=Sh.get(t);if(e||(e=`--ui-anchor-${++yE.count}`,Sh.set(t,e)),!t.style.getPropertyValue("anchor-name").split(",").some(n=>n.trim()===e)){let n=getComputedStyle(t).getPropertyValue("anchor-name");t.style.setProperty("anchor-name",n&&n!=="none"?`${n}, ${e}`:e)}return e}function xE(t){let e=Sh.get(t),n=t.style.getPropertyValue("anchor-name").split(",").map(i=>i.trim()).filter(i=>i&&i!==e);n.length?t.style.setProperty("anchor-name",n.join(", ")):t.style.removeProperty("anchor-name"),t.getAttribute("style")||t.removeAttribute("style")}var Ir=new Map,J1=()=>{},ku=J1,Q1=t=>Ir.forEach((e,n)=>t.target instanceof Node&&e?.contains(t.target)||n()),ev=t=>Ir.forEach((e,n)=>t.some(i=>i.attributeName!="aria-activedescendant"&&!e?.contains(i.target))&&n());function bE(){let t=new AbortController,e={capture:!0,passive:!0,signal:t.signal},n=[[document,["scroll","load","input","pointermove","focusin","transitionstart","animationstart"]],[window,["resize"]],[window.visualViewport,["resize","scroll"]],[document.fonts,["loadingdone"]]];for(let[r,s]of n)for(let a of s)r?.addEventListener(a,Q1,e);let i=new MutationObserver(ev);return i.observe(document,{subtree:!0,childList:!0,attributes:!0,characterData:!0}),()=>{t.abort(),i.disconnect()}}var to=new Map;function _E(t){let e=new AbortController,n={capture:!0,passive:!0,signal:e.signal};for(let r of["scroll","load","transitionstart","animationstart"])t.addEventListener(r,Q1,n);let i=new MutationObserver(ev);return i.observe(t,{subtree:!0,childList:!0,attributes:!0,characterData:!0}),()=>{e.abort(),i.disconnect()}}function ME(t){let e=[];for(let n=t;n;)n.nodeType===11&&"host"in n?(e.push(n),n=n.host):n=n.assignedSlot??n.parentNode;return e}function SE(t){let e=[...t];for(let n of e){let i=to.get(n)??{count:0,stop:_E(n)};i.count++,to.set(n,i)}return()=>{for(let n of e.splice(0)){let i=to.get(n);--i.count||(i.stop(),to.delete(n))}}}function wE(t,e){Ir.size||(ku=bE());let n=typeof ResizeObserver=="function"?new ResizeObserver(t):void 0;return e&&n?.observe(e),Ir.set(t,n&&e),()=>{n?.disconnect(),Ir.delete(t),!Ir.size&&(ku(),ku=J1)}}Wh();qt();function TE(t){let e=t;if(!t.getClientRects().length&&(getComputedStyle(t).display!=="contents"||(e=t.ownerDocument.createRange(),e.selectNodeContents(t),!e.getClientRects().length)))return;let{x:n,y:i,width:r,height:s}=e.getBoundingClientRect();return{x:n,y:i,width:r,height:s}}function EE(t){let e="getBoundingClientRect"in t?t.getBoundingClientRect():{width:0,height:0,...t};return{x:e.x,y:e.y,width:e.width,height:e.height,left:e.x,top:e.y,right:e.x+e.width,bottom:e.y+e.height}}var Bi=t=>t==="top"||t==="bottom";function tg(t,e,n,i,r){let{sideOffset:s,alignOffset:a}=r,o=n==="top"||n==="bottom",l=0,c=0;return n==="bottom"&&(c=t.y+t.height+s),n==="top"&&(c=t.y-e.height-s),n==="right"&&(l=t.x+t.width+s),n==="left"&&(l=t.x-e.width-s),o?(i==="start"&&(l=t.x+a),i==="center"&&(l=t.x+t.width/2-e.width/2+a),i==="end"&&(l=t.x+t.width-e.width-a)):(i==="start"&&(c=t.y+a),i==="center"&&(c=t.y+t.height/2-e.height/2+a),i==="end"&&(c=t.y+t.height-e.height-a)),{x:l,y:c}}function Ou(t,e,n,i,r){return t==="bottom"?e.y+n.height-(i.y+i.height-r):t==="top"?i.y+r-e.y:t==="right"?e.x+n.width-(i.x+i.width-r):i.x+r-e.x}function AE(t,e,n,i){let{sideOffset:r,collisionPadding:s}=i,a=t==="bottom"?n.y+n.height-s-(e.y+e.height+r):t==="top"?e.y-r-s-n.y:n.height-s*2,o=t==="right"?n.x+n.width-s-(e.x+e.width+r):t==="left"?e.x-r-s-n.x:n.width-s*2;return{width:Math.max(0,o),height:Math.max(0,a)}}var tv=(t,e,n=!1)=>n&&Bi(t)&&e!=="center"?e==="start"?"end":"start":e,ai=(t,e,n)=>Math.min(Math.max(t,e),Math.max(e,n));function no(t,e,n,i){let r={x:0,y:0,...n},s={...i,side:Gh(i.side,i.rtl)},a=tv(s.side,s.align,s.rtl),o=s.side,l=tg(t,e,o,a,s),c=Ou(o,l,e,r,s.collisionPadding);if(c>0){let p=Hh[o],g=tg(t,e,p,a,s);Ou(p,g,e,r,s.collisionPadding)<c&&(o=p,l=g)}let u=s.collisionPadding,h=AE(o,t,r,s),d=!1;if(Ou(o,l,e,r,u)>0&&((o==="top"||o==="bottom")&&e.height&&(t.height>=e.height||s.inside)?(d=!0,l.y=ai(ai(l.y,r.y+u,r.y+r.height-e.height-u),t.y,t.y+t.height-e.height),h.height=Math.max(0,r.height-u*2)):(o==="left"||o==="right")&&e.width&&(t.width>=e.width||s.inside)&&(d=!0,l.x=ai(ai(l.x,r.x+u,r.x+r.width-e.width-u),t.x,t.x+t.width-e.width),h.width=Math.max(0,r.width-u*2))),o==="top"||o==="bottom"){let p=ai(l.x,r.x+u,r.x+r.width-e.width-u);l.x=p===l.x?p:ai(p,t.x-e.width,t.x+t.width)}else{let p=ai(l.y,r.y+u,r.y+r.height-e.height-u);l.y=p===l.y?p:ai(p,t.y-e.height,t.y+t.height)}return{...l,side:o,align:s.align,available:h,inside:d}}var CE=3,RE=500,nv=["--available-height","--available-width"],ng=!1;function PE(){ng||(ng=!0,Bh(()=>Vg(nv)))}function ig(t){let e=new Map,n=(i,r)=>e.get(i)===r?!1:(e.set(i,r),!0);return{style(i,r){n(`style:${i}`,r)&&t.style.setProperty(i,r)},attribute(i,r){n(i,r)&&(r===null?t.removeAttribute(i):t.setAttribute(i,r))},reset:()=>e.clear()}}function LE(){let t=window.visualViewport;return{x:t?.offsetLeft??0,y:t?.offsetTop??0,width:t?.width??document.documentElement.clientWidth,height:t?.height??document.documentElement.clientHeight}}function IE(t,e,n={},i){let r=()=>typeof n=="function"?n():n,s=()=>typeof t=="function"?t():t,a=ae=>({side:ae.side??"bottom",align:ae.align??"start",sideOffset:Number(ae.sideOffset??4),alignOffset:Number(ae.alignOffset??0),collisionPadding:Number(ae.collisionPadding??8)});Vg(nv),Object.assign(e.style,{position:"fixed",inset:"auto",margin:"0",left:"0",top:"0"});let o=ig(e),l=getComputedStyle(e),c,u="",h="",d=!1,p,g=!1,y=!1,f=[],m=()=>{},v=!1,x,_={left:"0",top:"0"},S,M=new Set;function C(ae={left:"0",top:"0"}){x&&xE(x.anchor),x=void 0;for(let re of M)o.style(re,"");M.clear(),u="",o.style("inset","auto"),o.style("margin","0"),o.style("left",ae.left),o.style("top",ae.top)}function P(){if(y)return!1;let ae=r(),re=a(ae),te=Number(ae.arrowPadding??6),j=s();if(!j)return!1;let H="nodeType"in j?j:void 0,ee=H&&TE(H);if(H&&d&&(!H.isConnected||!ee))return x&&C(_),H.isConnected&&p===H&&(p=void 0,i?.()),!1;p=ee?H:void 0;let he=H?ME(H):[];(he.length!==f.length||he.some((U,it)=>U!==f[it]))&&(m(),f=he,m=SE(he)),g=!H&&"getBoundingClientRect"in j;let J=LE();if(x&&(H!==x.anchor||!Z1(J))&&C(),v)x&&eg(x.anchor);else if(v=!0,H&&ee&&gE(H,ee,e,l,J))x={anchor:H,name:eg(H)};else for(let U of DE)e.style.getPropertyValue(U)&&e.style.removeProperty(U);let w=!d,T=w&&ea.has(e),z=e.style.transition;w&&!T&&(e.style.transition="none");let F=EE(ee??j),b={width:e.offsetWidth,height:e.offsetHeight},A=Bu(ae),k=A?{width:A.offsetWidth,height:A.offsetHeight}:void 0,I=`${F.x},${F.y},${F.width},${F.height},${J.x},${J.y},${J.width},${J.height},${re.side},${re.align},${re.sideOffset},${re.alignOffset},${re.collisionPadding}`,E=`${e.scrollWidth},${e.scrollHeight}`,N=`${I},${b.width},${b.height},${E},${k?.width??""},${k?.height??""},${te}`;if(N===u&&(!A||A===c?.el))return!1;u=N;let K={left:e.clientLeft,top:e.clientTop,width:e.clientWidth,height:e.clientHeight},D=l.direction==="rtl",X=sg(l,b);if(x){let U=Gh(re.side,D),it=vE(x.name,U,tv(U,re.align,D),re,X);for(let[lt,le]of Object.entries(it))M.add(lt),o.style(lt,le)}let Z=UE(e.getBoundingClientRect(),X,l),{scale:oe}=Z,fe={width:X.width*oe.x,height:X.height*oe.y},be={...re,inside:h===I,sideOffset:re.sideOffset*(Bi(re.side)?oe.y:oe.x),alignOffset:re.alignOffset*(Bi(re.side)?oe.x:oe.y),rtl:D},Ee={x:F.x,y:F.y,width:F.width,height:F.height},_e=no(Ee,fe,J,be),Ce=Bi(_e.side),ve=Ce?"height":"width",ye=Ce?"--available-height":"--available-width",G=e.style.getPropertyValue(ye),se=!1;if(X[ve]>=parseFloat(G)-1){let U=no(Ee,{...fe,[ve]:fe[ve]+1},J,be);if(U.side!==_e.side){let it=Ce?oe.y:oe.x;e.style.setProperty(ye,`${U.available[ve]/it}px`);let lt=sg(l,{width:e.offsetWidth,height:e.offsetHeight});e.style.setProperty(ye,G);let le={...fe,[ve]:lt[ve]*it},we=no(Ee,le,J,be);we.side!==_e.side&&(fe=le,_e=we,se=!0)}}h=_e.inside?I:"";let Q=S;S=Ee;let ge=U=>Math.abs(Z.x-U.x)<=1&&Math.abs(Z.y-U.y)<=1;if(x){let U=ge(_e),it=!U&&(se||!!Q&&ge(no(Q,fe,J,be)));if(!U&&!it)return C(),T||(e.style.transition=z),P();it&&(u=""),_={left:`${parseFloat(l.left)+parseFloat(l.marginLeft)}px`,top:`${parseFloat(l.top)+parseFloat(l.marginTop)}px`}}else{let U={x:Z.x-(parseFloat(l.left)||0)*oe.x,y:Z.y-(parseFloat(l.top)||0)*oe.y},it=e.ownerDocument.defaultView?.devicePixelRatio||1,lt=le=>Math.round(le*it)/it;o.style("left",`${lt((_e.x-U.x)/oe.x)}px`),o.style("top",`${lt((_e.y-U.y)/oe.y)}px`)}let Se=Bi(_e.side)?oe.x:oe.y;w&&(d=!0,T||(l.left,e.style.transition=z)),o.attribute("data-side",_e.side),o.attribute("data-align",_e.align),o.style("--available-height",`${_e.available.height/oe.y}px`),o.style("--available-width",`${_e.available.width/oe.x}px`),o.style("--anchor-width",`${F.width/oe.x}px`),o.style("--anchor-height",`${F.height/oe.y}px`);let[Pe,Re]=OE(_e.side,_e.align,D,F,fe,_e);o.style("--transform-origin",`${Math.round(Pe/oe.x)}px ${Math.round(Re/oe.y)}px`);let Fe={x:_e.x+K.left*oe.x,y:_e.y+K.top*oe.y,width:K.width*oe.x,height:K.height*oe.y},We=kE(F,Fe,_e.side,te*Se);if(o.style("--arrow-offset",`${Math.round(We/Se)}px`),A&&k){let U={...Fe,...fe},it={width:k.width*oe.x,height:k.height*oe.y},lt=FE(F,U,it,_e.side,te*Se),le=Math.round(lt.offset/Se);c?.el!==A&&(c={el:A,write:ig(A)});let{write:we}=c;we.style("position","absolute"),we.style("left",Bi(_e.side)?`${le}px`:""),we.style("top",Bi(_e.side)?"":`${le}px`),we.attribute("data-side",_e.side),we.attribute("data-align",_e.align),we.attribute("data-arrow-clamped",lt.clamped?"":null)}return!0}let R=0,L=0;function q(){R=0,L=P()?0:L+1,(L<CE||g)&&(R=requestAnimationFrame(q))}function V(){L=0,R||=requestAnimationFrame(q)}let ie=wE(V,e),B=setInterval(()=>R||P()&&V(),RE);P(),V();let Y=()=>{cancelAnimationFrame(R),clearInterval(B),ie(),m(),f=[],y=!0},ne=r(),de=rg(ne),$=Bu(ne);function ce(){let ae=r(),re=rg(ae),te=Bu(ae);re===de&&te===$||(de=re,$=te,V())}return Object.assign(Y,{follow:ce,place(){d=!1,u="",o.reset(),c?.write.reset(),P()}})}var DE=["position-anchor","position-try-fallbacks","position-visibility"],Bu=t=>typeof t.arrow=="function"?t.arrow():t.arrow,rg=t=>[t.side,t.align,t.sideOffset,t.alignOffset,t.collisionPadding,t.arrowPadding].join();function sg(t,e){let n=o=>parseFloat(t.getPropertyValue(o))||0,i=(o,l)=>t.boxSizing==="border-box"?0:n(`padding-${o}`)+n(`padding-${l}`)+n(`border-${o}-width`)+n(`border-${l}-width`),r=parseFloat(t.width)+i("left","right"),s=parseFloat(t.height)+i("top","bottom"),a={width:Math.abs(r-e.width)<1,height:Math.abs(s-e.height)<1};return{width:a.width?r:e.width,height:a.height?s:e.height,exact:a}}var NE=t=>{let e=parseFloat(t)||0;return t.endsWith("turn")?e*2*Math.PI:t.endsWith("grad")?e*Math.PI/200:t.endsWith("rad")?e:e*Math.PI/180},io=(t,e,n=!1)=>e>.01&&Math.abs(t-e)>=(n?.05:1)?t/e:1;function UE(t,e,n){let i=!!n.translate&&n.translate!=="none",r=!!n.rotate&&n.rotate!=="none",s=!!n.scale&&n.scale!=="none",a=!!n.transform&&n.transform!=="none";if(!i&&!r&&!s&&!a)return{x:t.x,y:t.y,scale:{x:io(t.width,e.width,e.exact?.width),y:io(t.height,e.height,e.exact?.height)}};let[o=0,l=0]=n.transformOrigin.split(" ").map(z=>parseFloat(z)||0),c=(z,F)=>z?z.endsWith("%")?parseFloat(z)/100*F:parseFloat(z)||0:0,u=i?n.translate.split(" "):[],h=c(u[0],e.width),d=c(u[1],e.height),p=r?n.rotate.split(" "):[],g={x:[1,0,0],y:[0,1,0],z:[0,0,1]}[p[0]],[y,f,m]=g??(p.length===4?p.slice(0,3).map(parseFloat):[0,0,1]),v=Math.hypot(y,f,m)||1,[x,_,S]=[y/v,f/v,m/v],M=p.length?NE(p[p.length-1]):0,[C,P]=[Math.cos(M),Math.sin(M)],R=[C+(1-C)*x*x,(1-C)*x*_-P*S,(1-C)*x*_+P*S,C+(1-C)*_*_],[L=1,q=L]=s?n.scale.split(" ").map(parseFloat):[],V=a?/^matrix(3d)?\((.*)\)$/.exec(n.transform):null,ie=V?.[2].split(",").map(parseFloat)??[],[B,Y,ne,de,$,ce,ae,re,te]=V?V[1]?[ie[0],ie[1],ie[4],ie[5],ie[12],ie[13],ie[3],ie[7],ie[15]]:[...ie,0,0,1]:[1,0,0,1,0,0,0,0,1],j=(z,F)=>{let[b,A]=[z-o,F-l],k=ae*b+re*A+te||1,I=L*(B*b+ne*A+$)/k,E=q*(Y*b+de*A+ce)/k;return[o+h+R[0]*I+R[1]*E,l+d+R[2]*I+R[3]*E]},H=[j(0,0),j(e.width,0),j(0,e.height),j(e.width,e.height)],ee=H.map(([z])=>z),he=H.map(([,z])=>z),J=Math.min(...ee),w=Math.min(...he),T={x:io(t.width,Math.max(...ee)-J,e.exact?.width),y:io(t.height,Math.max(...he)-w,e.exact?.height)};return{x:t.x-T.x*J,y:t.y-T.y*w,scale:T}}function FE(t,e,n,i,r){let s=i==="top"||i==="bottom",a=s?n.width:n.height,o=(s?t.x+t.width/2-e.x:t.y+t.height/2-e.y)-a/2,l=(s?e.width:e.height)-a-r,c=Math.max(r,Math.min(o,l));return{offset:Math.round(c),clamped:Math.abs(c-o)>.5}}function kE(t,e,n,i){let r=n==="top"||n==="bottom",s=r?t.x+t.width/2-e.x:t.y+t.height/2-e.y,a=r?e.width:e.height;return Math.round(Math.min(Math.max(s,i),Math.max(i,a-i)))}function OE(t,e,n,i,r,s){if(t==="top"||t==="bottom"){let o=n?i.right-s.x:i.left-s.x,l=n?i.left-s.x:i.right-s.x,c=e==="center"?i.left+i.width/2-s.x:e==="start"?o:l;return s.inside?[c,t==="bottom"?0:r.height]:[c,(t==="bottom"?i.bottom:i.top)-s.y]}let a=e==="center"?i.top+i.height/2-s.y:e==="start"?i.top-s.y:i.bottom-s.y;return s.inside?[t==="right"?0:r.width,a]:[(t==="right"?i.right:i.left)-s.x,a]}var BE=new WeakMap;function zE(t){return BE.get(t)?.()}function VE(t,e){let n=t.ownerDocument.defaultView?.getComputedStyle(t).display;return!!n&&n!=="inline"&&(!n.startsWith("inline")||!!e.trim())}var GE=[["button","button"],["a[href]","link"],["input[type=checkbox][switch]","switch"],["input[type=checkbox]","checkbox"],["input[type=radio]","radio"],["input[type=range]","slider"],["dialog","dialog"],["h1, h2, h3, h4, h5, h6","heading"]],HE=new Set(["button","cell","checkbox","columnheader","gridcell","heading","link","menuitem","menuitemcheckbox","menuitemradio","option","radio","row","rowheader","switch","tab","treeitem"]);function WE(t){return t.getAttribute("role")?.trim().split(/\s+/)[0]||(GE.find(([n])=>t.matches(n))?.[1]??"")}function ag(t){if(t.hasAttribute("hidden")||t.getAttribute("aria-hidden")==="true")return!0;let e=t.ownerDocument.defaultView?.getComputedStyle(t);return e?.display==="none"||e?.visibility==="hidden"}function jE(t,e){return t.getRootNode().getElementById?.(e)??null}function iv(t){return(t.getAttribute("aria-labelledby")??"").split(/\s+/).map(e=>e&&jE(t,e)).filter(e=>!!e).map(e=>e.getAttribute("aria-label")??ra(e,!0)).join(" ")}function rv(t){if(t.localName==="img")return t.getAttribute("alt")??"";if(t.localName==="fieldset"){let e=[...t.children].find(n=>n.localName==="legend");return e?ra(e):""}return t.localName!=="svg"?"":[...t.children].find(e=>e.localName==="title")?.textContent??""}function XE(t,e,n){if(t.matches("input, select, textarea"))return"";let i=!e&&iv(t)||t.getAttribute("aria-label")?.trim()||rv(t);if(i)return` ${i} `;if(t.localName==="svg")return"";let r=ra(t,e,n),s=t.getAttribute("title");return r||(s?` ${s} `:"")}function ra(t,e=!1,n){let i="";for(let r of t.childNodes)if(r.nodeType===Node.TEXT_NODE)i+=r.nodeValue;else if(r.nodeType===Node.ELEMENT_NODE){if(n??=ag(t),!n&&ag(r))continue;let s=XE(r,e,n);i+=VE(r,s)?` ${s} `:s}return i}var qE=t=>t.replace(/\s+/g," ").trim(),YE=t=>pE(t).map(e=>ra(e)).join(" "),$E=t=>t.getAttribute("aria-label")??"",KE=t=>HE.has(WE(t))?ra(t):"",ZE=t=>t.getAttribute("title")??"",JE=[iv,$E,YE,rv,KE,ZE];function QE(t,e){for(let n of e){let i=qE(n(t));if(i)return i}return""}function sv(t){return QE(t,JE)}function av(t,e="auto",n){if(e!=="none"){if(e==="content")return t;if(e==="auto"){let i=Yo(t)[0],r=i&&zE(i);return n?.()??(r&&Et(t,r)?r:i)??t}return typeof e=="function"?e()??t:typeof e=="string"?t.querySelector(e)??t:vt&&e instanceof HTMLElement?e:t}}function ov(t,e,n){if(typeof e!="string")return e??n();let i=t.getRootNode();return(i===t.ownerDocument?null:i.querySelector(e))??t.ownerDocument.querySelector(e)}function lv(t,e,n){return{side:t.side??e.side??"bottom",align:t.align??e.align,sideOffset:t.sideOffset??e.sideOffset??4,alignOffset:t.alignOffset??e.alignOffset??0,collisionPadding:t.collisionPadding,arrow:n,arrowPadding:t.arrowPadding}}var eA={position:IE,prepare:()=>pl(PE),anchor:ov,options:lv};function cv(t){let{store:e,preset:n}=t;function i(r,s,a){if(s.disabled)return;let o=H1(a);if(!e.get().open)return t.control.show({event:a,by:o,reason:"trigger-press",trigger:r,payload:s.payload});let l=e.get().trigger;if(l!==null&&l!==r)return t.control.takeOver({trigger:r,payload:s.payload,reason:"trigger-press",event:a});if(t.popup.opener()==="hover")return t.control.show({event:a,by:o});t.control.hide({reason:"trigger-press",event:a})}return{press:i,contains:(r,s)=>!!s&&di(t,t.triggerSlot).some(({el:a,props:o})=>a.contains(r)&&!o.disabled),initialFocus:av,contentAttrs:(r,s,a)=>({"aria-labelledby":a?r.titled?`${s}-title`:r.named?void 0:`${s}-trigger`:void 0,"aria-describedby":r.described?`${s}-description`:void 0,"aria-modal":(a==="dialog"||a==="alertdialog")&&r.modal===!0?"true":void 0,"data-presentation":n.presentation&&r.presentation}),triggerAttrs(r,s,a,o,l){let c=l==="menu"||l==="listbox"?l:l&&"dialog";return{...j1(r,s,c??"",a,t.firstTrigger()),"aria-haspopup":c,type:"button",...X1(o)}}}}var tA=t=>t&&sv(t)||void 0;function uv(t){return{contentAttrs:(e,n)=>({"aria-labelledby":e.titled!==!1?`${n}-title`:void 0,"aria-label":e.titled===!1?tA(t.triggerElement()):void 0,"aria-modal":e.modal===!0?"true":void 0})}}var og=new Map;function lg(t,e){let n=`${t}-${e}`,i=og.get(n);return i||(i=[`[data-slot="${n}"]`,`[data-slot="${t}-backdrop"]`],og.set(n,i)),i}var _d={prepare(t,e){let n=lg(t,e);pl(()=>qm(n))},prepareClient(t,e){qm(lg(t,e))},bind(t){$1(t.ownerDocument,[`[data-slot="${t.getAttribute("data-slot")}"]`])}};function nA(t){return e=>Iw(e,Lw(t.popup.opener()),()=>t.rules?.modalityKeys?t.rules.modalityKeys():[t.triggerElement()])}function hv(t,e){return{opening(n,i,r){let s={trigger:t.get().trigger,payload:t.get().payload};return n!==void 0&&t.set({trigger:n}),e(i,r),()=>{t.set({trigger:s.trigger}),e(s.payload,r)||t.set({payload:s.payload})}},handOver(n,i,r){t.set({trigger:n}),e(i,r)},reopening(n,i){return"payload"in n&&e(n.payload,i)}}}Wt();var dv,cg=()=>dv??=Promise.resolve().then(()=>(IM(),S0)),pv=t=>vt&&typeof matchMedia=="function"&&matchMedia(t).matches;function iA(){return pv("(max-width: 640px) and (pointer: coarse)")}function rA(t,e,n,i,r){let s=()=>{let l=n();return l==="sheet"||l==="auto"&&iA()?"sheet":i},a=()=>t.set({presentation:s()}),o=n();return o==="sheet"&&a(),vt&&!dv&&(o==="sheet"||o==="auto"&&pv("(pointer: coarse)"))&&(window.requestIdleCallback??setTimeout)(()=>cg().then(l=>l.prepareVariables())),{open:a,resolve:s,bind(l,c){let u=e();if(n()==="auto"&&u.opener()==="initial"&&t.get().open&&queueMicrotask(a),t.get().presentation!=="sheet")return u.bind(l,c);let h,d=!1,p=()=>l.hidden||(l.hidden=!0),g=new MutationObserver(p),y=m=>{g.disconnect(),d||(h=m())};cg().then(({presentSheet:m})=>y(()=>m(l,u,{...r?.sheet,...c})),()=>y(()=>u.bind(l,c))),p(),g.observe(l,{attributeFilter:["hidden"]});let f=_l(l);return()=>{d=!0,g.disconnect(),f(),h?.()}}}}function fv(t,e){let n=t.preset.behavior==="dialog";return n&&t.store.set({presentation:"dialog"}),rA(t.store,()=>t.popup,()=>t.rules?.presentation?t.rules.presentation():t.options().presentation,n?"dialog":"popover",e)}var sA={payload:hv,behavior:"dialog",role:"dialog",dismissal:bd,modal:!0,presentation:fv,press:cv,triggerName:uv,resetStyles:_d},aA={payload:hv,behavior:"dialog",role:"alertdialog",dismissal:bd,press:cv,triggerName:uv,resetStyles:_d},oA={behavior:"select",modal:"pointer",dismissal:bd,placement:eA,presentation:fv,modality:nA};qt();var ug=new WeakMap;function hg(t,e){let n=ug.get(t);return n||ug.set(t,n={}),n[e]=(n[e]??0)+1,n[e]===1&&t.setAttribute(e,""),()=>{n[e]--,n[e]===0&&t.removeAttribute(e)}}var lA="@layer ui-sdk{:where([data-mirror][aria-hidden]){display:inline-block}:where([data-mirror][aria-hidden]:dir(rtl)){scale:-1 1}}";function cA(t){Ki(t,"ui-sdk-mirror",lA)}function uA(t,e,n,i){let r,s,a,o=!0,l=()=>{let u=t.parentElement?.closest(e.item);if(!u)return!1;if(r||(r=hg(u,"data-has-icon"),i(u)),!e.list)return!0;let h=u.parentElement?.closest(e.list);return h&&(s=hg(h,"data-has-icons")),!!h},c=()=>{l()&&(a?.(),a=void 0)};return l()||queueMicrotask(()=>{o&&!l()&&(a=n(c))}),()=>{o=!1,a?.(),r?.(),s?.()}}function hA(t){return{props:{mirror:"boolean",id:"id",item:{kind:"string",from:"item.value"}},state:(e,{props:n})=>({mirror:!!n.mirror}),attrs:(e,{props:n})=>({"aria-hidden":"true","data-mirror":n.mirror?"":void 0}),bind(e,{api:n,props:i,id:r,store:s}){cA(e.ownerDocument);let a=u=>Ye&&queueMicrotask(()=>{u.isConnected&&t.component}),o=t.subscribe?.(n),l=uA(e,t,u=>{let h=[s.subscribe(u),o?.(u)];return()=>h.forEach(d=>d?.())},a),c=t.register?.(e,{api:n,props:i});return()=>{l(),c?.()}}}}function dA(t){let e=new Map,n=!1,i=()=>{n||(n=!0,queueMicrotask(()=>{n=!1,t.set({icons:t.get().icons+1})}))};return{get:r=>e.get(r),register(r,s,a){return e.set(r,s),i(),()=>{e.get(r)===s&&a&&e.set(r,a(s))}}}}function pA(t){return{slots:{"item-icon":hA(t),"value-icon":vA()},extend(e){e.internal.hooks.icons=dA(e.internal.store)}}}var fA=t=>t.cloneNode(!0),mA={item:'[role="option"]',list:'[role="listbox"]'};function gA(t,{api:e,props:n}){return n.item===void 0?()=>{}:e.internal.icons.register(n.item,t,fA)}function zu(t){let e=t.internal.selection.keys();return e.length===1?t.internal.icons.get(e[0]):void 0}function dg(t,e){e.replaceChildren(...Array.from(t?.childNodes??[],n=>n.cloneNode(!0))),e.toggleAttribute("data-mirror",!!t?.hasAttribute("data-mirror"))}function vA(){return{present:(t,{api:e})=>zu(e)!==void 0,attrs:()=>({"aria-hidden":"true"}),bind(t,{api:e,store:n}){let i,r,s=()=>{let o=zu(e);if(o===i)return;i=o,dg(o,t),r?.disconnect();let l=o?.isConnected?o.ownerDocument.defaultView:null;o&&l?.MutationObserver&&(r??=new l.MutationObserver(()=>{zu(e)===i?dg(i,t):s()}),r.observe(o,{childList:!0,subtree:!0,characterData:!0,attributes:!0}))};s();let a=n.subscribe(s);return()=>{a(),r?.disconnect()}}}}Ht();Wt();var yA=/[\u1100-\u11ff\u3130-\u318f\uac00-\ud7af]/;function xA(t,e,n){let i=!!e&&Vr(e)&&!l_()&&!yA.test(e.data??""),r=t.get().composingFrom!==null;return i&&!r?t.set({composingFrom:n()}):!i&&r&&t.set({composingFrom:null}),i}function bA(t,e,n,i,r){if(e.get().composingFrom===null)return;e.set({composingFrom:null});let s=D0({reason:"input-change",event:r,composing:!1},na("input-change",r));Ho(t,n,i,s);let a=t.options()[c1(n,"Change")];typeof a=="function"&&a(i,s),Ws.change?.(t.id,n,i,s,i)}var _A='input, textarea, select, [contenteditable]:not([contenteditable="false"])';function $o(t,{el:e}){let n=t.target.closest(_A);n&&!n.contains(e??null)||t.preventDefault()}var MA={pointerdown:$o,mousedown:$o};function SA(t,e,n,i,r){let{aligned:s}=r,a=!0;fl(()=>a&&n.set({settled:!0}));let o=i.loadMore.bind(t),l=i.presentation.bind(t,{snapPoints:r.snapPoints,anchor:()=>ov(t,i.contentProps(e).anchor,()=>s?.()||r.anchor()),position:()=>{let c=i.contentProps(e),u=s?.()?{...c,side:"bottom",align:"start",sideOffset:0}:c;return lv(u,{align:"start"},i.arrowElement())},rendered:c=>ld(r.part,c),initialFocus:i.initialFocus,chosenFocus:i.chosenFocus});return()=>{a=!1,o(),l(),n.set({settled:!1})}}var mv=(t,e)=>(t==="aria-labelledby"||t==="for")&&kr(e);function Ko(t){return{read:t,attach(e,n){let i=`live:${e.id}`,r=()=>fg(n,$S(e),i);r();let s=ad(e,r);return()=>{s(),fg(n,{},i)}}}}function pg(t){let e=new WeakMap;return{names:t,attach:(n,i)=>{let r=qi(n),s=e.get(i);if(s){for(let[o,l]of s)r[o]===void 0&&i.getAttribute(o)===l&&i.removeAttribute(o);s.clear()}let a=o=>{for(let l=0;l<t.length;l++){let c=t[l],u=o[c];if(u===void 0){r[c]!==void 0&&i.getAttribute(c)===r[c]&&i.removeAttribute(c);continue}let h=i.getAttribute(c);if(c==="aria-labelledby"&&kr(u)){let d=i.getAttribute("aria-label");if(d?.trim()&&d!==o["aria-label"]){h!==null&&h===r[c]&&i.removeAttribute(c);continue}}h!==u&&(Dr.has(c)&&h!==null&&h!==r[c]||(i.setAttribute(c,u),s||e.set(i,s=new Map),s.set(c,u)))}r=o};return a(r),ad(n,()=>a(qi(n)))}}}var mi=new WeakMap,Vi=new WeakMap,To;function fg(t,e,n="render"){Sd(t,e,n,!1)}function wA(t,e,n=[]){let i=mi.get(t)?.[e],r={};for(let s of n)r[s]=i?.get(s);Sd(t,r,e,!0)}function Md(t,e){if(t!==To){for(let n of Object.values(mi.get(t)??{}))n.delete(e);for(let n of Object.values(Vi.get(t)??{}))n.delete(e)}}function TA(t,e){let n=t.getAttribute(e);if(n===null)return!1;for(let i of Object.values(mi.get(t)??{}))if(i.get(e)===n)return!1;return!0}function Sd(t,e,n,i,r){let s=To;To=t;try{r&&!mi.get(t)?.[n]&&r(t,e,n,mi.get(t)),EA(t,e,n,i)}finally{To=s}}function EA(t,e,n,i){let r=mi.get(t);if(!r&&!i){AA(t,e,n);return}CA(t,e,n,i,r)}function AA(t,e,n){let i=new Map;if(e.style!==void 0)for(let[s,a]of yv(e.style))i.set(`style:${s}`,a),t.style.getPropertyValue(s)!==a&&t.style.setProperty(s,a);let r=kr(e["aria-labelledby"])&&!!t.getAttribute("aria-label")?.trim();for(let[s,a]of Object.entries(e)){if(a===void 0||s==="style")continue;let o=t.getAttribute(s);if(!(s==="id"&&gv(o,{},n))){if(s==="aria-labelledby"&&r){kr(o)&&(Zs(t,n,s,o),t.removeAttribute(s));continue}o!==null&&o!==a&&Dr.has(s)&&!mv(s,o)||(i.set(s,a),o!==null&&Zs(t,n,s,o),o!==a&&(s==="value"&&vv(t)&&t.value!==a&&(t.value=a),t.setAttribute(s,a)))}}mi.set(t,{[n]:i})}function CA(t,e,n,i,r){let s=r?.[n],a=!1,o=!1;for(let y in e)e[y]!==void 0&&(a=!0,Dr.has(y)&&(o=!0));if(!s&&!a){i&&delete Vi.get(t)?.[n];return}r||mi.set(t,r={});let l=new Map,c=e.style===void 0?void 0:yv(e.style);if(c)for(let y=0;y<c.length;y++)l.set(`style:${c[y][0]}`,c[y][1]);for(let y in e){let f=e[y];f!==void 0&&y!=="style"&&l.set(y,f)}let u=l.has("id")||s?.has("id")?t.getAttribute("id"):null,h=gv(u,r,n);if(h&&l.delete("id"),!o&&s){for(let y of s.keys())if(Dr.has(y)){o=!0;break}}let d,p;if(o){d=new Set,p=new Map;let y=f=>{if(!Dr.has(f)||p.has(f))return;let m=t.getAttribute(f);if(p.set(f,m),!(m===null||m===l.get(f)||mv(f,m))){for(let v in r)if(r[v].get(f)===m)return;d.add(f)}};for(let f of l.keys())y(f);if(s)for(let f of s.keys())y(f);for(let f of d)l.delete(f)}let g=l.get("aria-labelledby");if(g!==void 0&&kr(g)&&TA(t,"aria-label")&&t.getAttribute("aria-label")?.trim()&&l.delete("aria-labelledby"),s)for(let y of s.keys()){if(l.has(y)||d?.has(y)||y==="id"&&h)continue;if(y.startsWith("style:")){t.style.removeProperty(y.slice(6));continue}if(!i){t.removeAttribute(y),Zs(t,n,y,null);continue}let f=t.getAttribute(y);if(f!==s.get(y))continue;let m=Vi.get(t)?.[n]?.get(y);m===void 0?t.removeAttribute(y):f!==m&&t.setAttribute(y,m)}if(c)for(let y=0;y<c.length;y++){let[f,m]=c[y];t.style.getPropertyValue(f)!==m&&t.style.setProperty(f,m)}for(let y in e){let f=e[y];if(f===void 0||!l.has(y))continue;let m=y==="id"?u:p?.has(y)?p.get(y):t.getAttribute(y);m!==(s?.get(y)??null)&&Zs(t,n,y,m),m!==f&&(y==="value"&&vv(t)&&t.value!==f&&(t.value=f),t.setAttribute(y,f))}if(l.size?r[n]=l:delete r[n],i){let y=Vi.get(t)?.[n];for(let[f,m]of y??[])!s?.has(f)&&!t.hasAttribute(f)&&t.setAttribute(f,m);for(let f of y?[...y.keys()]:[])l.has(f)||y.delete(f)}}function Zs(t,e,n,i){let r=i==null||n==="id"?void 0:mh.includes(n)?RA(i):i;if(r===void 0)return void Vi.get(t)?.[e]?.delete(n);let s=Vi.get(t);s||Vi.set(t,s={}),(s[e]??=new Map).set(n,r)}var RA=t=>t.split(/\s+/).filter(e=>e&&!e.startsWith("ui-sdk-")).join(" ")||void 0;function gv(t,e,n){if(t===null||t===e[n]?.get("id"))return!1;if(!t.startsWith("ui-sdk-"))return!0;for(let i in e)if(e[i].get("id")===t)return!0;return!1}var vv=t=>t.localName==="textarea"||t.localName==="input"&&t.type!=="file";function yv(t){let e=[];for(let n of t.split(";")){let i=n.indexOf(":");i>0&&e.push([n.slice(0,i).trim(),n.slice(i+1).trim()])}return e}var PA=t=>t===qs?void 0:t.slice(qs.length+1);function xv({listbox:t,selection:e,limit:n},i){let r=t.selectable(PA(i)),s=0;for(let l of r)e.isSelected(l)&&s++;let a=n?.(),o=a===void 0||e.keys().length+r.length-s<=a;return{keys:r,selected:s,fits:o}}function mg(t,e,n){let{keys:i,selected:r,fits:s}=xv(t.internal,e),a=i.length>0&&r===i.length;return{checked:a,indeterminate:r>0&&!a,highlighted:n===e,disabled:!i.length||!a&&!s}}function LA(t,e){let{listbox:n,selection:i}=t.internal,{keys:r,selected:s,fits:a}=xv(t.internal,e);if(!r.length)return;if(s===r.length){let l=new Set(r);return i.values().filter(c=>!l.has(i.keysOf([c])[0]))}if(!a)return;let o=r.filter(l=>!i.isSelected(l));for(let l of o){let c=n.find(l);c&&n.remember(l,c.label,c.value)}return[...i.values(),...o.map(l=>n.valueOf(l))]}function IA({focus:t}){return{slots:{"select-all":DA({focus:t})},extend(e){e.internal.hooks.choose=(n,i)=>{let r=LA(e,n);r&&e.internal.changeValue(r,{reason:"item-press",event:i})}}}}function DA({focus:t}){return{present:e=>e.multiple,state:(e,{api:n,key:i})=>mg(n,i,e.highlighted),role:"option",focus:t,attrs:(e,{id:n,api:i,key:r})=>{let{checked:s,indeterminate:a,disabled:o}=mg(i,r,e.highlighted);return{id:E1(n,r),tabindex:t==="roving"||e.focusInList?"-1":void 0,"aria-selected":String(s),"aria-checked":s?"true":a?"mixed":"false","aria-disabled":o?"true":void 0,"data-disabled":o?"":void 0,...ET(a?"indeterminate":s)}},live:Ko((e,{key:n})=>({"data-highlighted":e.highlighted===n?"":void 0})),on:{...MA,pointermove:(e,{api:n,key:i})=>n.internal.hover(i,e)},press:({api:e,key:n},i)=>e.internal.choose(n,i),bind:(e,{api:n,key:i})=>n.internal.listbox.register(i,e,()=>({value:i,label:S1(e),pinned:!0}))}}Wt();Ht();function NA(t,e,n=()=>!1,i=()=>!1){if(!t)return 0;let r=typeof t=="function"?t():t;if(!r||!r.isConnected)return null;if(n(r))return 1/0;let s=e(r);return s?s.order??0:i(r)?null:0}function UA(t,e){return t===null?!1:e===void 0||t>=e}function FA(t){if(!t||!t.tagName)return!1;let e=t;if(e.isContentEditable||e.tagName==="TEXTAREA"||e.tagName==="SELECT")return!0;if(e.tagName!=="INPUT")return!1;let n=e.type;return!/^(button|checkbox|radio|submit|reset|range|color|file|image)$/.test(n)}function kA(t,e){if(e!=="Enter"&&e!==" "||!t?.tagName)return!1;let n=t;if(n.tagName==="BUTTON"||n.tagName==="SUMMARY")return!0;if(n.tagName==="A"||n.tagName==="AREA")return e==="Enter"&&n.hasAttribute("href");if(n.tagName!=="INPUT")return!1;let i=n.type;return/^(button|submit|reset|image|file|color)$/.test(i)||e===" "&&/^(checkbox|radio)$/.test(i)}var OA=new WeakMap,BA=t=>(typeof t=="function"?t():t)?.ownerDocument??document,Ls=t=>(typeof t.keys=="function"?t.keys():t.keys)||void 0;function gg(t){return fd(t,!0).split(" ").map(e=>e.split("+").sort().join("+"))}function zA(){let t=[],e=new Set,n=0,i=new Map;function r(){return Rr().filter(c=>c.blocking).at(-1)?.order}function s(c,u){let{scope:h,when:d,layer:p}=c.options;if(h!==void 0&&!e.has(h)||d&&!d())return null;let g=NA(p,Is,U1,Z2);return UA(g,u)?g:null}function a(c){if(c.defaultPrevented||Vr(c))return;let u,h,d=fi(),p=c.target,g=p?.ownerDocument??p;for(let y of t){if(g&&y.doc&&y.doc!==g)continue;let f=Ls(y),m=f&&Yw(c,f,d);if(!m)continue;u??={typing:FA(c.composedPath()[0]),activates:kA(c.composedPath()[0],c.key),blocking:r()};let v=y.options.allowInInput??"modifier";if(u.typing&&!(v==="modifier"?_m(m):v)||u.activates&&!_m(m))continue;let x=s(y,u.blocking);x!==null&&(!h||x>h.order||x===h.order&&y.id>h.entry.id)&&(h={entry:y,order:x})}if(!(!h||c.repeat&&!h.entry.options.repeat||c.key==="Escape"&&L2(h.order,h.entry.doc)))return h.entry}function o(c){let u=a(c);u&&(c.preventDefault(),u.handler(c))}let l={register(c,u,h={}){let d=Ye&&typeof c=="string"&&!h.when?gg(c).find(y=>t.some(f=>typeof f.keys=="string"&&gg(f.keys).includes(y)&&f.options.scope===h.scope&&f.options.layer===h.layer&&!f.options.when)):void 0;Ye&&d&&`${c}`;let p=vt?BA(h.layer):void 0,g={keys:c,handler:u,options:h,id:n++,doc:p};return t.push(g),p&&!i.has(p)&&i.set(p,He(p,"keydown",o)),()=>{let y=t.indexOf(g);y!==-1&&t.splice(y,1),p&&!t.some(f=>f.doc===p)&&(i.get(p)?.(),i.delete(p))}},list(){let c=vt?r():void 0,u=fi();return t.filter(h=>!!Ls(h)&&s(h,c)!==null).map(h=>({keys:Ls(h),hint:y1(Ls(h),u),ariaKeyshortcuts:fd(Ls(h),u),description:h.options.description,scope:h.options.scope}))},setScope(c,u){u?e.add(c):e.delete(c)},isScopeActive:c=>e.has(c),destroy(){t.length=0,e.clear(),i.forEach(c=>c()),i.clear()}};return OA.set(l,c=>!!a(c)),l}var VA=globalThis[Symbol.for("ui-sdk.shortcuts@1")]??=zA();function vg(t,e){return t?y1(t,e):""}function bv(t){queueMicrotask(()=>t.get().apple!==fi()&&t.set({apple:fi()}))}function GA(t,e,n,i,r){let s,a,o=()=>{let c=t()||void 0;c!==s&&(a?.(),s=c,c?(r&&bv(r),a=VA.register(c,e,n)):a=void 0)};o();let l=i(o);return()=>{l(),a?.()}}function _v(t,e,n,{beside:i=!1}={}){let r="parts"in t?t:{parts:()=>e1(t)};return di(r,e).find(s=>s.el.contains(n)||i&&!!n.parentElement?.contains(s.el))?.props?.shortcut}function HA(t,e){return t({props:{shortcut:"string"},state:(n,i)=>({text:vg(i.props.shortcut??e(n),n.apple)}),attrs:()=>({"aria-hidden":"true",translate:"no"}),asleep(n,i){let{store:r,props:s}=i;if(bv(r),n.childNodes.length)return;let a=()=>{let l=r.get();n.textContent=vg(s.shortcut??e(l,n,i),l.apple)};a();let o=r.subscribe(a);return()=>{o(),n.textContent=""}}})}Ht();Ht();var WA=200,jA=4;function XA({store:t,listbox:e,selection:n,show:i,hide:r,choose:s,setValue:a,prepare:o,searchElement:l,popupKeyDown:c}){let u=!1;function h(_){let S=t.get();if(S.multiple||S.readOnly||Lt(S))return!1;let M=e.search(_.key,n.keys()[0]??null);if(!M)return _.key!==" ";let C=e.find(M.key)??M;return e.remember(C.key,C.label,C.value),a(C.value,{reason:"list-navigation",event:_}),!0}function d(_,S){let{open:M,virtualFocus:C,searchable:P,focusInList:R}=t.get();if(M){C&&!P&&!R&&g(_,S);return}if(_.key===" "&&e.typing()&&(_.preventDefault(),h(_)))return;let L=qA(_.key);if(L){_.preventDefault(),i({event:_,by:"keyboard",focus:L});return}if(S?.tagName!=="BUTTON"&&(_.key==="Enter"||_.key===" ")){_.preventDefault(),i({event:_,by:"keyboard"});return}Em(_)&&_.key!==" "&&(o(),h(_)&&_.preventDefault())}function p(_){_.target!==l()&&g(_)}function g(_,S){let{highlighted:M}=t.get();if(_.altKey&&_.key==="ArrowDown")return;if(_.altKey&&_.key==="ArrowUp")return f(_);let C=Mv(_,{field:!1});if(C!==void 0)return y(_,C);switch(_.key){case"Tab":return S?r({reason:"focus-out",event:_,focus:!1}):c(_);case"Escape":return c(_);case"Enter":case" ":return m(_,M)}Em(_)&&v(_,M)}function y(_,S){_.preventDefault(),e.move(S,_)}function f(_){let{highlighted:S,multiple:M}=t.get();_.preventDefault(),S!==null&&!M?s(S,_):r({reason:"item-press",event:_})}function m(_,S){if(_.key===" "&&e.typing()){if(v(_,S))return;e.resetTyping()}_.preventDefault(),S!==null&&D1(e,S,s,_)}function v(_,S){let M=e.search(_.key,S);return M?(_.preventDefault(),e.highlight(M.key,{event:_}),!0):!1}function x(_,S){u=!0;let M=!t.get().open;M?i({event:S,by:"pointer"}):r({reason:"trigger-press",event:S});let C={x:S.clientX,y:S.clientY},P=He(_.ownerDocument,"pointerup",R=>{P();let L=R.composedPath()[0];if(Et(_,L)||(u=!1),!M)return;let q=R.timeStamp-S.timeStamp>=WA,V=Math.hypot(R.clientX-C.x,R.clientY-C.y)>jA;if(!q&&!V||Et(_,L))return;let ie=pd(L,'[role="option"]'),B=ie&&e.entries().find(Y=>e.element(Y.key)===ie);B&&s(B.key,R)})}return{onTriggerKeyDown:d,onContentKeyDown:p,pointerPress:x,consumePressClick(){let _=u;return u=!1,_}}}function Mv(t,{field:e}){return t.key==="PageUp"||!e&&t.key==="Home"?"first":t.key==="PageDown"||!e&&t.key==="End"?"last":M2(t,{apple:fi()})}function qA(t){if(t==="ArrowDown"||t==="ArrowUp")return"selected";if(t==="Home")return"first";if(t==="End")return"last"}var Eo=t=>(t.searchable||t.virtualFocus)&&!t.focusInList;function YA(t){return{...x2(t),labeled:null,autoComplete:t.autoComplete,placeholder:t.placeholder,searchable:!1,virtualFocus:!!t.virtualFocus}}function $A(t){return{...b2(t),virtualFocus:!!t.virtualFocus,autoComplete:t.autoComplete,placeholder:t.placeholder}}function KA(t){let{id:e,store:n,options:i,element:r}=t;W1(t,["highlighted","prepared"],te=>te?void 0:{highlighted:null,prepared:!0});let s="selected",a,o=()=>r("trigger"),l=te=>o()?.focus(te),c=()=>P.element()??r("content"),u=()=>r("input"),h=()=>Eo(n.get()),d=()=>{let{searchable:te,mounted:j,query:H,composingFrom:ee}=n.get();return te&&j?ee??H:""},p=NaN,g=NaN,y=_2(t,{focus:()=>h()?"virtual":"real",showEmpty:()=>n.get().searchable&&n.get().mounted&&!(n.get().composingFrom??n.get().query).trim(),filter:()=>n.get().searchable?i().filter??"contains":void 0,query:d,contentElement:c}),{change:f,listbox:m,selection:v,setValue:x,needsList:_}=y;PT(n,m,{entry:(te,j)=>v.isSelected(te,j)?"s":"",selectedKeys:()=>i().isItemEqualToValue?void 0:v.keys(),inputs:()=>[n.get().value]});let S={},M=K1(t,{preset:oA,rules:()=>({dismiss(te,{event:j,focus:H}){if(te==="focus-out")return o()?.focus({preventScroll:!0}),q({reason:te,event:j,focus:!1});q({reason:te,event:j,focus:H})},onOpenChange(te){if(te){a=void 0;return}m.resetTyping(),n.set({highlighted:null})},onOpenChangeComplete(te,j){j&&(n.set({focusInList:!1}),n.get().query&&Y("",j.reason))},onShow(){n.get().presentation==="sheet"&&queueMicrotask(V)},open(te,j){let{event:H,by:ee}=te;if(Lt(n.get()))return;s=te.focus??"selected";let he=m2(H);n.set({focusInList:he}),j(he?"keyboard":ee??H1(H))}})}),{control:C,popup:P}=M.internal,R=M.internal.presentation,{show:L,hide:q}=C;function V(){let te=m.entries().find(H=>v.isSelected(H.key,H.value)),j=te&&m.element(te.key);j&&w1(j,c())}let ie=()=>(M.internal.contentProps().initialFocus??"auto")!=="auto";function B(){let te=m.entries().filter(T=>!T.pinned&&!m.disabled(T)),j=te.find(T=>v.isSelected(T.key,T.value)),H=s==="last"?te.at(-1):s==="first"?te[0]:j??te[0];s="selected";let ee=M.internal.contentProps().initialFocus??"auto",he=c(),J=ee==="auto"||!he?null:av(he,ee),w=(J&&te.find(T=>m.element(T.key)?.contains(J)))??H;return w&&m.highlight(w.key,{focus:!1}),J!==null?J:h()?u()??(n.get().virtualFocus?o():void 0)??c():H?m.element(H.key)??c():c()}function Y(te,j,H,ee=!1){return f("query",te,{reason:j,event:H,composing:ee})?(ne(H),!0):!1}function ne(te){if(!n.get().open)return;let j=m.firstEnabled()??null;S.settling?.(!0);try{n.get().highlighted!==j&&m.highlight(j,{focus:!1,event:te})}finally{S.settling?.(!1)}S.onHighlightFirst?.(j)}function de(te,j){let H=n.get();if(T1(te)){!Lt(H)&&!H.readOnly&&S.choose?.(te,j);return}let ee=m.find(te);if(!(!ee||m.disabled(ee)||Lt(H)||H.readOnly)){if(m.remember(te,ee.label,ee.value),H.multiple){x(v.toggled(te,ee.value),{reason:"item-press",event:j});return}x(ee.value,{reason:"item-press",event:j}),q({reason:"item-press",event:j})}}function $(){n.get().prepared||n.set({prepared:!0})}let ce=XA({store:n,listbox:m,selection:v,show:L,hide:q,choose:de,setValue:x,prepare:$,searchElement:u,popupKeyDown:te=>P.keydown(te)});function ae(te){let j=o();if(!j||P.opener()==="touch")return null;let H=m.entries().find(F=>v.isSelected(F.key,F.value)),ee=H&&m.element(H.key);if(!ee)return null;let he=j.getBoundingClientRect(),J=te.getBoundingClientRect(),w=ee.getBoundingClientRect();a??=w.top-J.top+w.height/2;let T=he.top+he.height/2-a,z=te.ownerDocument.documentElement;return T<8||T+J.height>z.clientHeight-8?null:{getBoundingClientRect:()=>({x:he.x,y:T,width:he.width,height:0})}}let re=n.get().value;return n.subscribe(()=>{let{value:te,prepared:j}=n.get();te!==re&&(re=te,!j&&_()&&n.set({prepared:!0}))}),{id:e,...M,getValue:()=>n.get().value,setValue:(te,{reason:j,event:H}={})=>x(te,{reason:j,event:H}),clear:({reason:te,event:j}={})=>x(v.empty(),{reason:te,event:j}),getQuery:()=>n.get().query,setQuery:(te,{reason:j="imperative",event:H}={})=>Y(te,j,H),focus:()=>l(),internal:{...y.internal,context:t,focusTrigger:l,hooks:S,get icons(){return S.icons},popup:P,presentation:R,show:L,hide:q,choose:de,prepare:$,initialFocus:B,chosenFocus:ie,searchElement:u,filterQuery:d,matchQuery:d,setQuery:Y,highlightFirst:ne,hover(te,j){let{open:H,highlighted:ee}=n.get();if(j.pointerType==="touch")return;let he=p!==j.clientX||g!==j.clientY;if(p=j.clientX,g=j.clientY,!H||m.isItemDisabled(te)||!he&&ee!==null)return;let J=m.element(te),w=h()||J?.ownerDocument.activeElement===J;(ee!==te||!w)&&m.highlight(te,{event:j})},alignedAnchor:ae,triggerElement:o,controlElement:o,onContentKeyDown:ce.onContentKeyDown,onTriggerKeyDown:ce.onTriggerKeyDown,pointerPress:ce.pointerPress,consumePressClick:ce.consumePressClick,learnLabels:v.learn,scrollElement:()=>r("list")??c(),itemProps:te=>t.props("item",te),contentProps:te=>M.internal.contentProps(te),reset(){GM(i().value,i().defaultValue)||x(n.get().initial,{reason:"reset"})},autofill(te){let j=te.toLowerCase(),H=m.entries().find(ee=>ee.key.toLowerCase()===j||ee.label.toLowerCase()===j);H&&!n.get().multiple&&x(H.value,{reason:"item-press"})}}}}var ZA=KA,JA=.5;function QA(t,e,n){let i=t.ownerDocument.defaultView,r=0,s=0,a=()=>{i.cancelAnimationFrame(r),r=0},o=()=>{let d=(e<0?n.scrollTop:n.scrollHeight-n.clientHeight-n.scrollTop)<1;t.hidden!==d&&(t.hidden=d),d&&a()},l=d=>{n.scrollTop+=e*JA*(s?d-s:16),s=d,r=i.requestAnimationFrame(l)},c=d=>{d.pointerType!=="touch"&&!r&&(s=0,r=i.requestAnimationFrame(l))};o();let u=typeof ResizeObserver>"u"?void 0:new ResizeObserver(o);u?.observe(n);let h=new MutationObserver(o);return h.observe(n,{childList:!0,subtree:!0,attributeFilter:["hidden"]}),n.addEventListener("scroll",o,{passive:!0}),t.addEventListener("pointerenter",c),t.addEventListener("pointerleave",a),()=>{a(),u?.disconnect(),h.disconnect(),n.removeEventListener("scroll",o),t.removeEventListener("pointerenter",c),t.removeEventListener("pointerleave",a)}}function yg(t){return{attrs:()=>({"aria-hidden":"true"}),bind(e,{api:n}){let i,r=!0;return queueMicrotask(()=>{let s=n.internal.scrollElement();r&&s&&(i=QA(e,t,s))}),()=>{r=!1,i?.()}}}}var wd=t=>bo(t.value).length>0;function xg(t,e){return{open:t.open,disabled:Lt(t)||!!e.disabled,readOnly:t.readOnly,required:t.required,placeholder:!wd(t)}}function bg(t,e,n,i){return{highlighted:t.highlighted===e,selected:i.internal.selection.isSelected(e,n.value),disabled:!!n.disabled}}function Sv(t,{api:e}){return{open:t.open,presentation:t.presentation,multiple:t.multiple,items:e.internal.listbox.visibleData()?.list??YT,status:t.status}}function wv(t,e,n){if(t.labeled)return{"aria-labelledby":`${e}-label`};let i=t.open&&t.labeled===!1?n.internal.triggerElement():void 0,r=i&&sv(i)||void 0;return{"aria-labelledby":r?void 0:`${e}-trigger`,"aria-label":r}}var e3={open:[],mounted:[],value:[],initial:[],trigger:[],prepared:[],listed:[],labeled:[],multiple:[],disabled:[],readOnly:[],required:[],name:[],form:[],autoComplete:[],formDisabled:[],placeholder:[],items:[],labels:[],icons:[],pageLocale:[],query:[],composingFrom:[],searchable:[],focusInList:[],virtualFocus:[],status:[],mounts:[],settled:[],presentation:[],groupLabels:[],payload:[],titled:[],named:[],described:[],modal:[]},t3=t=>t.searchable&&!t.focusInList,n3=t=>({root:t(r2({focusOnSelfClick:!0})),label:t({attrs:(e,{id:n})=>({id:`${n}-label`,..._h(e)}),press:({api:e})=>e.focus(),bind:(e,{store:n})=>xl(n,"labeled")}),trigger:t({role:"combobox",focus:"native",keys:e=>e.virtualFocus?[...Lu,"Home","End","Enter"," ","Tab","typeahead"]:["ArrowDown","ArrowUp","Home","End","Enter"," ","typeahead"],props:{disabled:"boolean",named:{kind:"boolean",from:"field"}},state:(e,{props:n})=>xg(e,n),attrs:(e,{id:n,props:i})=>{let{disabled:r,placeholder:s}=xg(e,i);return{id:`${n}-trigger`,type:"button","aria-haspopup":"listbox","aria-expanded":String(e.open),"aria-controls":e.mounted?`${n}-${e.listed?"list":"content"}`:void 0,"aria-labelledby":e.labeled||e.labeled===null&&!i.named?`${n}-label`:void 0,"aria-readonly":e.readOnly?"true":void 0,"aria-required":e.required?"true":void 0,disabled:r?"":void 0,"data-placeholder":s?"":void 0,...Gr(e.open),..._h(e),"data-disabled":r?"":void 0}},direct:pg(["aria-labelledby"]),live:Ko((e,{api:n})=>({"aria-activedescendant":e.virtualFocus&&!e.searchable?n.internal.activeDescendant(e):void 0})),on:{keydown:(e,{api:n,el:i})=>n.internal.onTriggerKeyDown(e,i),pointerdown(e,{api:n,el:i,props:r,store:s}){e.button!==0||e.pointerType==="touch"||r.disabled||Lt(s.get())||n.internal.pointerPress(i,e)},pointerenter:(e,{api:n})=>n.internal.prepare(),focusin:(e,{api:n})=>n.internal.prepare()},press({api:e,props:n,store:i},r){n.disabled||e.internal.consumePressClick()||(i.get().open?e.internal.hide({reason:"trigger-press",event:r}):e.internal.show({event:r,reason:"trigger-press"}))},bind(e,{api:n,id:i,store:r}){A1(r,"labeled"),Jw(e,s=>r.set({pageLocale:s})),queueMicrotask(()=>n.internal.needsList()&&n.internal.prepare()),Ye&&I1(e,"The trigger has no accessible name. Add a SelectLabel, a Field label or an aria-label.",{component:"select",id:i},()=>!!r.get().labeled)}}),value:t({props:{placeholder:"string",maxLabels:"number",getMoreLabel:"value",text:"boolean"},state:(e,{api:n,props:i})=>{let r=n.internal.selection.labels();return{value:e.value,label:Nm(r,i,Mm(e)),labels:r,placeholder:r.length===0}},attrs:(e,{id:n})=>({id:`${n}-value`,"data-placeholder":wd(e)?void 0:""}),bind(e,{api:n,store:i,props:r}){if(!r.text)return;let s=()=>{let a=n.internal.selection.labels(),o=a.length?Nm(a,r,Mm(i.get())):r.placeholder??i.get().placeholder??"";e.textContent!==o&&(e.textContent=o)};return s(),i.subscribe(s)}}),content:t({props:{side:"string",align:"string",sideOffset:"number",alignOffset:"number",collisionPadding:"number",arrowPadding:"number",container:"value",anchor:"string",alignItemWithTrigger:"boolean",initialFocus:"string",finalFocus:"string",keepMounted:"boolean"},connect:_l,state:Sv,present:(e,{props:n})=>e.mounted||!!n.keepMounted||e.prepared,role:e=>e.listed?void 0:"listbox",roles:["listbox"],keys:e=>t3(e)?[...Lu,"Enter","Tab"]:[...Lu,"Home","End","Enter"," ","Tab","typeahead"],attrs:(e,{id:n,api:i})=>({...Y1(e,n),"aria-multiselectable":!e.listed&&e.multiple?"true":void 0,...e.listed?void 0:wv(e,n,i),"aria-busy":!e.listed&&e.status==="loading"?"true":void 0,"data-presentation":e.presentation}),on:{keydown(e,{api:n,el:i}){J2(i,e)&&n.internal.onContentKeyDown(e)}},bind(e,n){let{internal:i}=n.api;return SA(e,n.key,n.store,i,{part:n,anchor:i.triggerElement,aligned:()=>!!i.contentProps(n.key).alignItemWithTrigger&&i.alignedAnchor(e)})}}),viewport:t({present:e=>e.presentation==="sheet"}),item:t({role:"option",focus:e=>Eo(e)?"active-descendant":"roving",props:{label:"string",disabled:"boolean",index:"number",value:"key",group:{kind:"string",from:"group.id"}},selects:US({highlighted:({key:e})=>[e],listing:({key:e})=>[e],...e3}),state:(e,{key:n,props:i,api:r})=>bg(e,n,i,r),attrs:(e,{id:n,key:i,props:r,api:s})=>{let{selected:a,disabled:o}=bg(e,i,r,s);return{id:`${n}-option-${yl(i)}`,tabindex:"-1","aria-selected":String(a),"aria-disabled":o?"true":void 0,...KT(r.index,s.internal.listbox),hidden:s.internal.listbox.matches(i,r)?void 0:"","data-selected":a?"":void 0,"data-disabled":o?"":void 0}},direct:pg(["hidden"]),live:Ko((e,{key:n})=>({"data-highlighted":e.highlighted===n?"":void 0})),on:{pointermove:(e,{api:n,key:i})=>n.internal.hover(i,e),pointerdown:(e,n)=>Eo(n.store.get())&&$o(e,n),mousedown:(e,n)=>Eo(n.store.get())&&$o(e,n)},press:({api:e,key:n},i)=>e.internal.choose(n,i),bind(e,n){return JT(e,n)}}),group:t(QT()),"group-label":t(c2()),separator:t(t2()),"scroll-up-arrow":t(yg(-1)),"scroll-down-arrow":t(yg(1)),"form-input":t(a2("form-input")),"value-input":t(o2())}),gi=t=>t,_g={slots:{list:gi({role:"listbox",keys:{none:"The content around it handles them."},state:Sv,attrs:(t,{id:e,api:n})=>({id:`${e}-list`,"aria-multiselectable":t.multiple?"true":void 0,...wv(t,e,n),"aria-busy":t.status==="loading"?"true":void 0}),bind:(t,{store:e})=>xl(e,"listed")}),input:gi({role:"combobox",focus:"native",keys:{none:"The content around it handles them as they bubble from the field."},state:t=>({open:t.open,disabled:Lt(t)}),attrs:(t,{id:e})=>({id:`${e}-input`,type:"text",value:t.query,autocomplete:"off",autocapitalize:"none",spellcheck:"false","aria-autocomplete":"list","aria-expanded":String(t.open),"aria-controls":`${e}-list`,disabled:Lt(t)?"":void 0}),live:Ko((t,{api:e})=>({"aria-activedescendant":e.internal.activeDescendant(t)})),on:{keydown(t,{api:e,store:n}){if(Vr(t))return;let{highlighted:i,multiple:r}=n.get();if(t.altKey&&t.key==="ArrowUp"){t.preventDefault(),i!==null&&!r?e.internal.choose(i,t):e.internal.hide({reason:"item-press",event:t});return}let s=Mv(t,{field:!0});if(s!==void 0){t.preventDefault(),e.internal.listbox.move(s,t);return}switch(t.key){case"Tab":case"Escape":return e.internal.popup.keydown(t);case"Enter":t.preventDefault(),i!==null&&D1(e.internal.listbox,i,e.internal.choose,t)}},input:(t,{api:e,store:n})=>e.internal.setQuery(t.target.value,"input-change",t,xA(n,t,e.internal.filterQuery)),compositionend:(t,{api:e,store:n})=>{let i=t.target.value;i===n.get().query?(bA(e.internal.context,n,"query",i,t),e.internal.highlightFirst(t)):e.internal.setQuery(i,"input-change",t)}},bind(t,{api:e,id:n,store:i}){i.set({searchable:!0});let r=t,s=!1,a=()=>{!s&&r.value!==i.get().query&&(r.value=i.get().query)},o=()=>{s=!0,setTimeout(()=>{s=!1})};r.addEventListener("input",o,{capture:!0}),a(),Ye&&I1(t,"The search field has no accessible name. Add an aria-label.",{component:"select",id:n});let l=i.subscribe(a);return()=>{l(),r.removeEventListener("input",o,{capture:!0}),queueMicrotask(()=>!e.internal.searchElement()&&i.set({searchable:!1}))}}})},extend(t){let{store:e,listbox:n,hooks:i,context:r,options:s,filterQuery:a,highlightFirst:o}=t.internal,l,c=!1,u=e.get().highlighted,h={items:e.get().items,mounts:e.get().mounts};i.settling=d=>{c=d},i.onHighlightFirst=d=>{l=d},e.subscribe(()=>{let d=e.get();(!d.open||d.highlighted!==u&&d.highlighted&&!c)&&(l=void 0),u=d.highlighted,!(d.items===h.items&&d.mounts===h.mounts)&&(h={items:d.items,mounts:d.mounts},queueMicrotask(()=>{let{open:p,searchable:g,highlighted:y}=e.get();if(!p||!g)return;let f=y!==null&&n.entries().some(m=>m.key===y);(y===null?l!==void 0:!f||y===l)&&o()}))}),v2({store:e,query:a,count:()=>n.count(),loading:()=>e.get().status==="loading",shown:()=>e.get().open&&e.get().searchable,silent:()=>di(r,"status").length>0,empty:()=>di(r,"empty").length>0,announcement:()=>s().announcement,onDestroy:r.onDestroy})}},i3={slots:{"item-text":gi(f2())}},r3={slots:{"item-indicator":gi(l2())}},s3={slots:{empty:gi(n2())}},a3={slots:{status:gi(i2())}},o3={slots:{clear:gi({props:{keepMounted:"boolean"},present:(t,{props:e})=>!!e.keepMounted||wd(t)&&!Iu(t),state:t=>({disabled:Iu(t)}),attrs:t=>({type:"button",disabled:Lt(t)?"":void 0,"data-disabled":Iu(t)?"":void 0}),press({api:t}){t.internal.focusTrigger({preventScroll:!0}),t.clear({reason:"clear-press"})}})}},l3={slots:{arrow:gi(u2())}},c3=IA({focus:"roving"}),Mg=pA({component:"select",...mA,register:gA});function u3(t,e){t.focus?.keydown(e)||t.popup.triggerKeydown(e)}function h3(t,e,n,i){let{preset:r,control:s,contentProps:a,triggerElement:o,element:l,popup:c,press:u,rules:h,presentation:d}=e,{placement:p}=r;r.resetStyles?.bind(t);let g=!!a(n).inline;return(d??c).bind(t,{inline:g,anchor:()=>s.anchor()??p?.anchor(t,a().anchor,o),position:p&&!g?()=>p.options(a(n),{side:r.side,align:"center"},l("arrow")):void 0,rendered:i&&(y=>ld(i,y)),initialFocus:u&&(()=>u.initialFocus(c.element(),a().initialFocus,h?.preferredFocus)),chosenFocus:u&&(()=>(a().initialFocus??"auto")!=="auto"),backdrop:()=>l("backdrop"),...h?.bind?.(t,i)})}function Tv(t,e,n){return t.get().trigger===null&&t.set({trigger:e}),()=>{t.get().trigger===e&&!t.get().open&&t.set({trigger:n?.(e)??null})}}function d3(t){return t({props:{id:"id",disabled:"boolean",focusableWhenDisabled:"boolean",payload:"value"},state:(e,{key:n,props:i})=>({open:e.open&&(e.trigger===null||e.trigger===n),disabled:!!i.disabled}),attrs:(e,{id:n,key:i,props:r,api:s})=>{let{press:a,focus:o,role:l}=s.internal;return(a??o)?.triggerAttrs(e,n,i,r,l)??{}},on:{pointerenter:(e,{api:n,key:i,props:r})=>!r.disabled&&n.internal.hover?.enter(e,i,r.payload),pointerleave:(e,{api:n})=>n.internal.hover?.leave(e),focusin:(e,{api:n,key:i,props:r})=>!r.disabled&&n.internal.focus?.enter(i,r.payload,e),focusout:(e,{api:n})=>n.internal.focus?.leave(e),keydown:(e,{api:n})=>u3(n.internal,e)},press:({api:e,key:n,props:i},r)=>e.internal.press?.press(n,i,r),bind(e,{api:n,key:i,id:r,store:s}){Ye&&n.internal.label,n.internal.press&&H0(e);let a=Tv(s,i,n.internal.nextTrigger);return s.get().trigger===i&&!e.hasAttribute("id")&&(e.id=`${r}-trigger`),a}})}function p3(t){return t({attrs:(e,{id:n})=>({id:`${n}-title`}),bind:(e,{store:n})=>xl(n,"titled",{now:!0})})}function f3(t){return t({attrs:(e,{id:n})=>({id:`${n}-description`}),bind:(e,{store:n})=>xl(n,"described",{now:!0})})}var wh=new WeakMap,Ev=new WeakMap;function Ao(t,e,...n){e==="customValidity"&&Ev.set(t,n[0]);let i=wh.get(t)?.[e];return i?.(...n),!!i}function m3(t,e,n){let i="",r=()=>{let c=n.value();if(c instanceof FormData)e.setFormValue(c,n.state());else if(Array.isArray(c)){let p=new FormData,g=n.name?.();if(g)for(let y of c)p.append(g,y);e.setFormValue(p,n.state())}else e.setFormValue(c,n.state());let u=n.valueMissing(),h=Ev.get(t),d=n.invalid?.();h?e.setValidity({customError:!0},h,n.anchor?.()??t):d?e.setValidity(d.flags,d.message,d.anchor??n.anchor?.()??t):u?e.setValidity({valueMissing:!0},n.message(),n.anchor?.()??t):e.setValidity({}),(d?.message??"")!==i&&(i=d?.message??"",A0(t))};r();let s=n.subscribe(r),a=n.focus?HM(t,n.focus):()=>{};KM(t)&&n.disabled(!0),wh.set(t,{reset:()=>{n.reset(),r()},disabled:c=>n.disabled(c),restore:c=>{typeof c=="string"&&n.restore(c)},customValidity:r});let o=P0(t,()=>nd(t)),l=()=>{n.focus&&jM(t,e.form)};return t.addEventListener("invalid",l),()=>{t.removeEventListener("invalid",l),s(),o(),wh.delete(t),a()}}var g3=[["data-open","data-closed"],["data-checked","data-unchecked","data-indeterminate"]];function v3(t,e,n,i){let r;for(let s of g3){let a=s.filter(o=>o in e);if(!(a.length<2||a.every(o=>e[o]===void 0)))for(let o of a)e[o]!==void 0||!t.hasAttribute(o)||(r??=Object.values(i??{}),r.some(l=>l.has(o))||(Zs(t,n,o,t.getAttribute(o)),t.removeAttribute(o)))}}function y3(t,e,n="render"){Sd(t,e,n,!1,v3)}qt();function Av(){let t=[],e=!0;return{waitUntil:n=>{if(!e)throw new DOMException("waitUntil() can only be called while the event dispatches.","InvalidStateError");t.push(n)},done:()=>(e=!1,t)}}var Cv=t=>(e,n)=>{let{waitUntil:i,done:r}=Av(),s=t.dispatchEvent(new CustomEvent("action",{cancelable:!0,composed:!0,detail:{...n,waitUntil:i}})),a=r();return s?a.length?Promise.all(a):void 0:F0},Vu=new WeakMap,Rv=0,Sg=new Set;function Pv(t){return typeof customElements>"u"||Sg.has(t)?!1:customElements.get(t)?(`${t}`,!1):(Sg.add(t),!0)}function Zo(t){return Vu.has(t)||Vu.set(t,`auto-${++Rv}`),Vu.get(t)}var Lv=t=>!!t.closest("[data-drag-preview]");function Gi(t){return t.querySelector(":scope > button, :scope > a, :scope > ui-button > button, :scope > ui-button > a")??t.firstElementChild}var x3=t=>e=>e.querySelector(`:scope > ${t}`)??e.firstElementChild,b3=new WeakSet;function zi(t,e){return e?e(t):t.hasAttribute("as-child")?t.firstElementChild:t}var Iv=(t,e)=>t.id!==e.id||t.value!==e.value,Td=t=>t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`),Jo=["role","aria-disabled"];function Th(t,e){if(e!==null){if(typeof t=="function")return t(e);if(t==="boolean")return e!=="false";if(t==="number"){let n=Number(e);return e.trim()===""||Number.isNaN(n)?void 0:n}return t==="list"?e.split(",").map(n=>n.trim()).filter(Boolean):e}}var Dv=new Set(["disabled","required"]);function Nv(t){return Object.entries(t).map(([e,n])=>[e,Td(e),n,n==="boolean"&&Dv.has(e)])}function Uv(t,e,n,i){let r=t.getAttribute(e);return i?r===null?void 0:!0:Th(n,r)}var Qo=new WeakMap;function Fv(t,e,n){let i=Qo.get(t);return i&&e in i?i[e]:Uv(t,Td(e),n,n==="boolean"&&Dv.has(e))}function kv(t,e){let n={},i=Qo.get(t);if(!e.length||!i&&!t.hasAttributes())return n;for(let[r,s,a,o]of e){let l=i&&r in i?i[r]:Uv(t,s,a,o);l!==void 0&&(n[r]=l)}return n}var wg=(t,e)=>typeof e=="function"?e(t):e;function Ov(t,e,n={},i=[]){for(let[r,s]of Object.entries(e)){if(r in t)continue;let a=Td(r);Object.defineProperty(t,r,{configurable:!0,get(){return Fv(this,r,s)??wg(this,n[r])??(s==="boolean"?!1:void 0)},set(o){let l=Qo.get(this),c=this.getAttribute(a);if(typeof s=="function"&&typeof o=="object"&&o!==null){Qo.set(this,{...l,[r]:o}),c===null?Tg(this,a):this.removeAttribute(a);return}let u=!!l&&r in l;u&&delete l[r];let h=o===!1&&s==="boolean"&&!i.includes(r)&&!wg(this,n[r]);o==null||h?this.removeAttribute(a):this.setAttribute(a,o===!0?"":Array.isArray(o)?o.join(","):String(o)),u&&this.getAttribute(a)===c&&Tg(this,a)}})}}var Tg=(t,e)=>t.attributeChangedCallback?.(e,null,null);function Bv(t,e){for(let n of e){if(!Object.prototype.hasOwnProperty.call(t,n))continue;let i=t[n];delete t[n],t[n]=i}}var pi=new Set;function zv(t,e,n){pi.add(t);try{return Ao(t,"restore",e,n)}finally{pi.delete(t)}}var Hi=new Map;function Eh(t){for(let e of Hi.keys())e.contains(t)&&Hi.delete(e)}function Vv(t,e,n){let i={};Hi.set(t,i),queueMicrotask(()=>{Hi.get(t)===i&&(Hi.delete(t),zv(t,e,n))})}function _3(t){let e=Wi.get(t);if(pi.has(t)||e&&pi.has(e))return!0;for(let n of pi)if(t.contains(n))return!0;return!1}function M3(t,e){return e===void 0&&!!t&&typeof t=="object"&&"reason"in t&&!(typeof Event<"u"&&t instanceof Event)}var Ah=[],S3={};function Ch(t,e,n=Ah,i=Ah,r=S3){let s;return new Proxy(e,{get(a,o){if(o in a||typeof o!="string"||!/^on[A-Z]/.test(o))return a[o];if(n.length&&n.includes(o))return;if(s&&o in s)return s[o];let l=r[o]??o.slice(2).toLowerCase(),c=o.endsWith("ChangeComplete"),u=i.length>0&&i.includes(o),h=(d,p)=>{if(_3(t)&&!c)return;let g=M3(d,p),{cancel:y,canceled:f,...m}=(g?d:p)??{},v=g?m:{...m,value:d},x=u?Av():void 0;x&&(v.waitUntil=x.waitUntil);let _=new CustomEvent(l,{detail:v,bubbles:!1,cancelable:typeof y=="function"||typeof d?.preventDefault=="function",composed:!0}),S=t.dispatchEvent(_),M=x?.done()??[];return S||(typeof y=="function"?y():d&&typeof d.preventDefault=="function"&&d.preventDefault()),M.length>1?Promise.all(M).then(C=>C.at(-1)):M[0]};return(s??={})[o]=h,h}})}var Co=new WeakMap;function Gv(t){return t?Co.get(t):void 0}var w3=/^(?:get|is|can)[A-Z]|^focus$/;function T3(t,e,n){let i={};for(let r of n){let s=e[r];typeof s=="function"&&(i[r]=(...a)=>(w3.test(r)||Eh(t),s.apply(e,a)))}return Object.freeze(i)}var Hv=new Map,Wv=new Set,Gu;function jv(){if(Gu)return Gu;let t=globalThis,e=Symbol.for("ui-sdk.web-styles@1");return t[e]=(t[e]??0)+1,Gu=`ui-sdk-web-${t[e]}`}var el="",Js=0,Eg=new WeakMap;function Ed(t,e,n=!1){n&&Wv.add(t),!(!e&&!n)&&(e&&Hv.set(t,e),el=Xv(),Ki(document,jv(),el),Js++)}function Xv(){return["@layer ui-sdk {",'  :where([data-slot][hidden]:not([hidden="until-found"])) { display: none !important }',...[...Hv].map(([t,e])=>`  :where(${t}:not([hidden]), ${t}[hidden="until-found"]) { display: ${e} }`),...[...Wv].map(t=>`  :where(${t}[align]) { text-align: inherit }`),"  :where([as-child]) { display: contents }","}"].join(`
`)}function Rh(t){let e=t.getRootNode();if(!qv(e))return A3(t.ownerDocument);let n=E3(e.ownerDocument);!n||e.adoptedStyleSheets.includes(n)||(e.adoptedStyleSheets=[n,...e.adoptedStyleSheets])}var qv=t=>t.nodeType===11&&"host"in t;function E3(t){let e=t.defaultView;if(!e)return;let n=Eg.get(t);return n||Eg.set(t,n={sheet:new e.CSSStyleSheet,version:-1}),n.version!==Js&&(n.sheet.replaceSync(Xv()),n.version=Js),n.sheet}var Ag=new WeakMap;function A3(t){if(!el)return;let e=Ag.get(t);if(e&&e.version===Js&&e.el?.isConnected)return;let n=jv();Ki(t,n,el),Ag.set(t,{el:t.getElementById(n),version:Js})}var ro,Cg=new Set;function C3(t,e){if(!t)return!1;let n=0;for(let r in t)if(t[r]!==void 0&&(n++,e[r]!==t[r]))return!1;let i=0;for(let r in e)e[r]!==void 0&&i++;return n===i}function R3(t,e){let n;return XS(e,i=>((n??=[]).push([i,t.getAttribute(i)]),!1)),n}function P3(t){if(!t.authored)return!0;for(let[e,n]of t.authored)if(t.el.getAttribute(e)!==n)return!1;return!0}var Ph=new Set;function Rg(t){for(let e of Ph)e!==t&&t.contains(e)&&e.reconfigure()}var tl=new WeakMap,Lh=new WeakMap;function L3(t,e){Lh.set(t,e)}function I3(t){for(let e=t.parentElement;e;e=e.parentElement){let n=tl.get(e);if(n)return Lh.has(n)?Lh.get(n):n}return null}var Wi=new WeakMap,D3=(t,e)=>Wi.get(t)===e,zr=new WeakMap;function N3(t,e){for(let n=t.el;n&&n!==e;n=n.parentElement){let i=zr.get(n);if(i===t)return;if(i?.el===t.el&&Qs.has(i))return i}}function U3(t){t.dataSlot=void 0;let e=[];for(let n=t.el;n;n=n.parentElement){let i=zr.get(n);i&&i!==t&&i.el===t.el&&Qs.has(i)&&e.push(i)}if(e.length){t.el.removeAttribute("data-slot"),Md(t.el,"data-slot");for(let n of e)n.lastAttrs=void 0,n.sync?.()}}var Qs=new WeakSet,Hu=[],nl;function Pg(t){for(let e of t)try{e()}catch(n){queueMicrotask(()=>{throw n})}}function F3(t){Hu.length||queueMicrotask(()=>{let e=nl=[];Pg(Hu.splice(0)),nl=void 0,Pg(e)}),Hu.push(t)}var Ih=new WeakMap,Yv=t=>t.value!==void 0&&typeof t.value!="string";function k3(t,e,n){for(let i=t.parentElement;i;i=i.parentElement){let r=zr.get(i);if(!(r?.slot!==e||Wi.get(i)!==n))return r.keyed&&Yv(r.props)?{...r.props,value:r.props.id}:r.props}}var Lg=new Map,O3=/^[a-z][a-z0-9-]*$/;function B3(t){let e=Lg.get(t);if(e)return e;let n=t.split(",").map(i=>i.trim());if(n.every(i=>O3.test(i)))if(n.length===1){let i=n[0];e=r=>r.localName===i}else{let i=new Set(n);e=r=>i.has(r.localName)}else e=i=>i.matches(t);return Lg.set(t,e),e}function so(t,e){let n=B3(e),i=t.getAttribute("for");if(i){let r=t.getRootNode(),s="getElementById"in r?r.getElementById(i):null;if(s&&n(s))return s}for(let r=t.parentElement;r;r=r.parentElement){if(n(r))return r;let s=Wi.get(r);if(s&&n(s))return s}}var Ig=new WeakMap;function z3(t,e){for(let n=t.getRootNode();;n=n.host.getRootNode()){let i=n.querySelector(e);if(i)return i;if(!qv(n))break}return Ig.get(t)!==e&&`${t.localName}${e}`,Ig.set(t,e),null}function $v(t,e){queueMicrotask(()=>{t.isConnected||e()})}var Kv=new WeakMap,V3=(t,e,n)=>(Kv.set(t,n.state),m3(t,e,n));function Zv(t){return class extends t{static formAssociated=!0;#e;constructor(){super(),this.#e=this.attachInternals(),XM(this,this.#e,V3)}get form(){return this.#e.form}get labels(){return this.#e.labels}get name(){return this.getAttribute("name")??""}set name(e){this.setAttribute("name",e)}get validity(){return this.#e.validity}get validationMessage(){return this.#e.validationMessage}get willValidate(){return this.#e.willValidate}checkValidity(){return this.#e.checkValidity()}reportValidity(){return this.#e.reportValidity()}setCustomValidity(e){Ao(this,"customValidity",e)||this.#e.setValidity(e?{customError:!0}:{},e)}formResetCallback(){Hi.delete(this),Ao(this,"reset")}formDisabledCallback(e){Ao(this,"disabled",e)}formStateRestoreCallback(e,n){Hi.delete(this),zv(this,e,n)||Vv(this,e,n)}}}var Wu=t=>`default${t[0].toUpperCase()}${t.slice(1)}`;function G3(t,e,n){if(!Pv(t))return;let i={debug:"boolean",...n.attributes},r=Nv(i);Ed(t,n.display,"align"in i);let s=n.state??{},a=Object.entries(s),o=a.map(([y])=>y),l=o.map(Wu),c=Object.entries(n.host??{}),u=Object.entries(n.children??{}),h=[...o,...n.properties??[],...r.map(([y])=>y)],d=`ui-sdk-${t.replace(/^ui-/,"")}-`,p=!!n.options&&n.options.length>0,g=(y,f,m)=>{let v=kv(y,r);if(m.size)for(let _ of m)delete v[_];for(let _ in f){let S=f[_];S!==void 0&&(v[_]=S)}for(let _=0;_<o.length;_++){let S=o[_];if(!(S in v))continue;let M=l[_];M in v||(v[M]=v[S]),delete v[S]}let x=n.options?.(y);return x&&Object.assign(v,x),v};customElements.define(t,class Ro extends(n.formAssociated?Zv(HTMLElement):HTMLElement){static observedAttributes=[...r.map(([,f])=>f),...Jo];#e;#t;get#n(){return Co.get(this)}get api(){if(this.#n)return this.#e??=T3(this,this.#n.api,n.api??[])}#r=new Set;#i=new Set;#s=!1;#c=!1;#u=new Set;#h=new Set;#S=new Set;#d=!1;#p={};#f={};#b;static{for(let[f,{get:m,set:v}]of a)Object.defineProperty(Ro.prototype,f,{get(){return f in this.#f?this.#f[f]:this.#n?m(this.#n.api):void 0},set(x){Eh(this);let _=typeof x=="string"&&i[f]==="list"?Th("list",x):x;this.#n&&!this.#d?this.#w(()=>v(this.#n.api,_)):this.#f[f]=_}});for(let f of n.properties??[])Object.defineProperty(Ro.prototype,f,{get(){return this.#p[f]},set(m){Object.is(this.#p[f],m)||(this.#p[f]=m,this.#s&&(this.#a(),this.#T()))}});Ov(Ro.prototype,i,n.defaults)}#a(f){this.#n?.setOptions(Ch(this,{...g(this,this.#p,this.#u),...f,id:this.#n.id},n.silent,n.actions,n.events))}attributeChangedCallback(f,m,v){if(Md(this,f),Jo.includes(f))return;let x=f.replace(/-(\w)/g,(M,C)=>C.toUpperCase());if(x in s&&v!==m&&!this.#c&&Eh(this),!this.#c||v===null?this.#u.delete(x):m===null&&this.#u.add(x),!this.#s||(this.#a(),Rg(this),!(x in s)||v===m))return;let _=i[x],S=_==="boolean"?!1:_==="list"?[]:null;this.#w(()=>s[x].set(this.#n.api,v===null?S:Th(_,v)))}#w(f){let m=pi.has(this);pi.add(this);try{zM(this,f)}finally{m||(pi.delete(this),A0(this))}}connectedCallback(){if(Rh(this),Lv(this))return;if(this.#s){for(let S of this.#r)JM(S.el),S.given=void 0;ro&&this.#_(),n.options&&this.#a();return}Bv(this,h);for(let[S,M]of c)this.hasAttribute(S)||this.setAttribute(S,M);let f=Object.keys(this.#f).length>0,m=this.#d&&!f?this.#b:void 0,v={},x=!1;if(this.#d&&m===void 0)for(let[S,{get:M}]of a)v[S]=M(this.#n.api),x=!0;f&&(Object.assign(v,this.#f),this.#f={},x=!0),this.#d&&(Co.delete(this),this.#e=void 0,this.#d=!1,this.#b=void 0);let _=this.#n;if(_)this.#a();else{let S=g(this,this.#p,this.#u);if(x)for(let M in v)S[Wu(M)]=v[M];S.id=this.id||(this.#t??=`${d}${++Rv}`),_=e(Ch(this,S,n.silent,n.actions,n.events)),Co.set(this,_)}if(n.formAssociated&&x){let S=_.startState(g(this,this.#p,this.#u)),M={};for(let C in v)M[Wu(C)]=S[C];this.#a(M)}if(this.#s=!0,Cg.add(this.#_),p&&Ph.add(this),n.self){let S=zi(this,n.target);S?this.#E(S):`${t}`}for(let[S,M]of u){let C=M(this);C?this.#A(S,C):n.optionalChildren?.includes(S)||`${t}${S}`}if((n.children||n.target)&&(this.#y=new MutationObserver(()=>{this.#N(),this.#D()}),this.#y.observe(this,{childList:!0})),this.#T(),this.id){let S=this.getRootNode();for(let M of S.querySelectorAll(`[for="${CSS.escape(this.id)}"]`))Ih.get(M)?.()}m!==void 0&&Vv(this,m,"restore")}#g;#T(){this.#g?.(),this.#g=n.render?.(this,this.#n)||void 0}reconfigure(){this.#s&&this.#a()}#v=new Map;#y;#o;#E(f){this.#o={slot:n.self,el:f,props:{}},f!==this&&zr.set(this,this.#o),this.register(this.#o)}#D(){if(!n.self||!n.target)return;let f=zi(this,n.target);f!==this.#o?.el&&(this.#o&&this.unregister(this.#o),this.#o=void 0,this.#a(),f&&this.#E(f))}#A(f,m){let v={slot:f,el:m,props:n.childProps?.read?.(m)??{}};n.childProps&&(v.observer=new MutationObserver(()=>{v.props=n.childProps.read?.(m)??{},this.#a(),this.update(v,!1)}),v.observer.observe(m,{attributeFilter:n.childProps.attributes})),this.#v.set(f,v),this.register(v)}#N(){for(let[f,m]of Object.entries(n.children??{})){let v=m(this),x=this.#v.get(f);x?.el!==v&&(x&&(this.unregister(x),this.#v.delete(f)),v&&this.#A(f,v))}}disconnectedCallback(){$v(this,()=>{this.#b=Kv.get(this)?.(),this.#g?.(),this.#g=void 0,this.#y?.disconnect(),this.#y=void 0,this.#v.clear(),this.#o=void 0,this.#s=!1,Ph.delete(this),Cg.delete(this.#_);for(let f of this.#r)this.unregister(f);this.#n?.destroy(),this.#d=!0})}register(f){this.#r.add(f),Qs.add(f),f.sync=()=>this.#i.has(f)||this.#l(f),this.#i.size||F3(()=>this.#U()),this.#i.add(f)}#U(){let f=this.#i.size>1?Bo([...this.#i]):[...this.#i];this.#i.clear();for(let m of f)this.#r.has(m)&&(m.reread&&(m.props=m.reread()),m.feature&&this.#n.use(m.feature),this.#C(m),this.#l(m))}#C(f){let m=this.#n;f.unwatch?.();let v=m.part(f.slot,f.props);f.record=v,f.selected=sm(v),f.version=Au(m),f.unwatch=ad(v,x=>{if(rm(v)!==f.shown)return f.version=Au(m),this.#l(f);if(x)return;let _=Au(m);_!==f.version&&(f.version=_,this.#l(f))})}unregister(f){this.#r.delete(f),f.unwatch?.(),f.unwatch=void 0,f.observer?.disconnect(),f.observer=void 0,this.#m(f),wA(f.el,this.#x,f.el.isConnected?[]:["src"]),ro?.release(f,`${this.#x}:given`),f.record=void 0,f.lastAttrs=void 0,f.disconnect?.(),f.disconnect=void 0,this.#M(f),Qs.delete(f),this.#i.delete(f),U3(f)}rebind(){let f=Bo([...this.#r].filter(m=>!this.#i.has(m)));for(let m of f)this.#m(m),m.record=void 0,m.lastAttrs=void 0;for(let m of f)this.#l(m)}update(f,m){if(!(this.#i.has(f)||!this.#r.has(f))){this.#R(f,m),this.#l(f);for(let v of this.#r)if(!(v===f||this.#i.has(v))){if(v.reread){let x=v.props;v.props=v.reread(),this.#R(v,Iv(x,v.props))}this.#l(v)}Rg(f.el)}}#R(f,m){m&&(this.#m(f),f.lastAttrs=void 0);let v=this.#n.part(f.slot,f.props),x=v!==f.record||sm(v)!==f.selected;f.record=v,x&&this.#C(f)}#l(f){if(this.#h.has(f))return void this.#S.add(f);Rh(f.el);let m=this.#n,v=m.part(f.slot,f.props);if(f.record=v,f.disconnect??=ow(v,f.el),f.shown=rm(v),f.shown){let x=this.#F(f);x!==void 0&&this.#k(f,x)&&(this.#m(f),this.#O(f,x));let _=qi(v);_.hidden===void 0&&(YS(v)||"hidden"in _)&&f.el.removeAttribute("hidden"),this.#I(f,_),nl?nl.push(()=>{!f.unbind&&f.shown&&this.#r.has(f)&&this.#P(f,f.record??this.#n.part(f.slot,f.props))}):f.unbind||this.#P(f,v)}else f.unbind&&(this.#I(f,qi(v)),this.#m(f)),f.lastAttrs=void 0,f.el.hasAttribute("hidden")||f.el.setAttribute("hidden",""),f.el.hasAttribute("data-slot")||f.el.setAttribute("data-slot",f.slot==="root"?m.name:`${m.name}-${f.slot}`),this.#M(f)}#P(f,m){let v,x=!1;f.unbind=()=>{x=!0,v?.()},v=sw(m,f.el),x&&v()}#m(f){let m=f.unbind;f.unbind=void 0,m?.()}#F(f){if(n.portal?.slots.includes(f.slot))return g1(n.portal.container(this,f))}#k(f,m){return m?f.el.parentNode!==m:!!f.placeholder}#O(f,m){this.#M(f),m&&(f.placeholder=document.createComment(`${t} ${f.slot}`),f.el.replaceWith(f.placeholder),m.appendChild(f.el),tl.set(f.el,m),Ow(f.el,()=>f.placeholder))}#L(f){ro?.give(this,e,f,`${this.#x}:given`)}#_=()=>{for(let f of this.#r)this.#L(f)};#I(f,m){let v=N3(f,this);if(v?.dataSlot&&(m={...m,"data-slot":v.dataSlot}),ro&&this.#L(f),C3(f.lastAttrs,m)&&P3(f))return;f.lastAttrs=m,f.dataSlot=m["data-slot"];let x=this.#c;this.#c=f.el===this,this.#h.add(f);try{y3(f.el,m,this.#x),f.authored=R3(f.el,m)}finally{this.#c=x,this.#h.delete(f)}this.#S.delete(f)&&this.#l(f)}get#x(){return`render:${Zo(this)}`}#M(f){f.placeholder&&(f.placeholder.replaceWith(f.el),f.placeholder=void 0,tl.delete(f.el))}})}var H3=new Set(["payload"]);function W3(t,e){if(!Pv(t))return;let n=e.props??{},i=Nv(n),r=e.properties??[],s=r.filter(u=>H3.has(u)),a=new Set(s),o=Object.entries(e.from??{}),l=e.ids??[],c=[...r,...i.map(([u])=>u)];Ed(t,e.display,"align"in n),customElements.define(t,class Dh extends(e.formAssociated?Zv(HTMLElement):HTMLElement){static observedAttributes=[...i.map(([,h])=>h),...s,"for",...Jo];#e;#t;#n;static{for(let h of r){let d=a.has(h);Object.defineProperty(Dh.prototype,h,{get(){let p=this.#n?.[h];return d?p!==void 0?p:this.getAttribute(h)??void 0:p??(n[h]&&Fv(this,h,n[h]))},set(p){(this.#n??={})[h]=p,this.attributeChangedCallback("")}})}Ov(Dh.prototype,n,e.defaults,o.map(([h])=>h))}#r(){let h=kv(this,i);if(e.context){let d=e.context(this);for(let p in d)p in h||(h[p]=d[p])}for(let d of r){let p=this.#n?.[d];p!==void 0?h[d]=p:a.has(d)&&this.hasAttribute(d)&&(h[d]=this.getAttribute(d))}for(let[d,{slot:p,prop:g}]of o)h[d]??=k3(this,p,this.#e)?.[g];for(let d of l)h[d]??=Zo(this);return h.value===void 0&&h.id===void 0&&(h.id=Zo(this)),e.keyed&&Yv(h)&&(h.id??=Gv(this.#e)?.api.internal.keyOf(h.value)),Ch(this,h,Ah,e.actions)}#i;#s=new Set;connectedCallback(){if(Lv(this))return;Bv(this,c),Rh(this),(e.target||this.hasAttribute("as-child"))&&!this.#i&&(this.#i=new MutationObserver(()=>this.#h()),this.#i.observe(this,{childList:!0})),e.target&&b3.has(e.target)&&this.#u();let h=so(this,e.owner)??this.#e;if(!h)return queueMicrotask(()=>this.#c());if(!("register"in h)){customElements.whenDefined(h.localName).then(()=>this.isConnected&&this.connectedCallback());return}if(h===this.#e&&this.#t&&Qs.has(this.#t))return;this.#e&&this.#t&&this.#e.unregister(this.#t);let d=zi(this,e.target);if(!d)return queueMicrotask(()=>{this.isConnected&&!this.#t&&!zi(this,e.target)&&`${t}`});if(!this.#t&&(e.render?.(this),this.#t))return;this.#e=h;let p=!!(e.context||e.from);this.#t={slot:e.slot,feature:e.feature,el:d,props:p?{}:this.#r(),reread:p?()=>this.#r():void 0,keyed:e.keyed},Wi.set(this,h),zr.set(this,this.#t),h.register(this.#t)}#c(){!this.isConnected||this.#e||(so(this,e.owner)?this.connectedCallback():e.alone?e.alone(zi(this,e.target)??this,this):this.hasAttribute("for")||`${t}${e.owner}`)}#u(){for(let h of this.querySelectorAll(":not(:defined)")){let d=h.localName;if(!this.#s.has(d)){this.#s.add(d);let p=new WeakRef(this);customElements.whenDefined(d).then(()=>{let g=p.deref();g&&(g.#s.delete(d),g.#h())})}}}#h(){let h=this.#t?.el;if(!this.isConnected||h&&tl.has(h))return;let d=zi(this,e.target);d!==(h??null)&&(this.#e&&this.#t&&this.#e.unregister(this.#t),this.#e=void 0,this.#t=void 0,d&&this.connectedCallback())}disconnectedCallback(){$v(this,()=>{this.#i?.disconnect(),this.#i=void 0,this.#e&&this.#t&&this.#e.unregister(this.#t),Wi.delete(this),zr.delete(this),this.#e=void 0,this.#t=void 0})}attributeChangedCallback(h){if(Md(this,h),Jo.includes(h))return;if(h==="for"){if(this.hasAttribute("for")&&!Ih.has(this)&&Ih.set(this,()=>{this.isConnected&&this.connectedCallback()}),!this.isConnected)return;!so(this,e.owner)&&this.#e&&this.#t&&(this.#e.unregister(this.#t),this.#e=void 0,Wi.delete(this)),this.connectedCallback();return}if(!this.#e||!this.#t){e.alone&&this.isConnected&&!so(this,e.owner)&&e.alone(zi(this,e.target)??this,this);return}let d=this.#t.props;this.#t.props=this.#r();let p=this.#t.props,g=Iv(d,p)||!!e.rebind?.some(y=>d[y]!==p[y]);this.#e.update(this.#t,g),e.changed?.(this)}})}var ju=new WeakMap,j3=new Map;function Dg(t,e,n={},i=!1){let r={},s=[],a=[],o=[],l=!1,c={};for(let[u,h]of Object.entries({...t,...n})){if(!h)continue;if(typeof h=="object"){let[p,g=u]=h.from.split(".");if(p in e.slots&&(c[u]={slot:p,prop:g}),!(i&&p in e.slots)&&!(u in n))continue}let d=typeof h=="object"?h.kind:h;d==="value"?s.push(u):d==="action"?o.push(u):d==="id"?a.push(u):d==="key"&&(l=!0),!(d==="value"||d==="action"||d==="callback")&&(u!=="id"||u in n)&&(r[u]=d==="id"||d==="key"?"string":d)}return{attributes:r,properties:s,ids:a,actions:o,keyed:l,from:Object.keys(c).length?c:void 0}}var X3=["anchor","initialFocus","finalFocus"],Ng=t=>typeof t=="string"?{tag:t}:t;function Nh(t,e,n,i,r=!1){let s=yw(t);if(e==="root"){let{tag:m,self:v,kinds:x,properties:_=[],...S}=Ng(n);ju.set(t,[...new Set([...ju.get(t)??[],m])]),j3.set(m,S.target);let{debug:M,...C}=s.options,P=Dg(C,s,x),R={...S,self:v??("root"in s.slots&&!S.children?.root?"root":void 0),attributes:P.attributes,properties:[...new Set([...P.properties,..._])].filter(L=>!S.state?.[L]),actions:P.actions};return{kind:"owner",key:e,tagName:m,config:R}}let{tag:a,slot:o=e,owners:l=[],kinds:c,properties:u=[],...h}=Ng(n),d=ju.get(t);if(!d)throw new Error(`<${a}> is a part of ${t.name}: define its root first.`);let p=s.slots[o]??(h.feature?.slots[o]&&(h.feature.slots[o].props??{}));if(!p)throw new Error(`<${a}>: ${t.name} has no ${o} slot.`);let{attributes:g,...y}=Dg(p,s,c,r),f={...h,slot:o,owner:[...new Set([...i?[i]:[],...d,...l])].join(", "),props:g,...y,properties:[...new Set([...y.properties,...u,...X3.filter(m=>m in p)])]};return{kind:"part",key:e,tagName:a,config:f}}function q3(t,e,n=!1){let{root:i,...r}=e,s=Nh(t,"root",i,void 0,n);return[s,...Object.entries(r).flatMap(([a,o])=>o?[Nh(t,a,o,s.tagName,n)]:[])]}function Jv(t,e){e.kind==="owner"?G3(e.tagName,t,e.config):W3(e.tagName,e.config)}var Y3=t=>t.replace(/(^|-)(\w)/g,(e,n,i)=>i.toUpperCase());function Ad(t,e,n=!1){let i={};for(let r of q3(t,e,n))Jv(t,r),i[Y3(r.key)]=typeof customElements>"u"?void 0:customElements.get(r.tagName);return i}function oi(t,e,n){Jv(t,Nh(t,e,n))}var ao=new WeakMap;function $3(t){let e=Gi(t);if(!e)return;let n=e.getAttribute("type"),i=ao.get(e),r=Hs(i)?i:"button";(!ao.has(e)||n!==r)&&ao.set(e,n);let s=ao.get(e);return Hs(s)?s:void 0}function K3(){Ad(Fw,{root:{tag:"ui-button",target:Gi,display:"contents",kinds:{type:null},options:t=>({type:$3(t),action:Cv(t)})}})}K3();function Z3(t){if(t!==null)return t==="false"?!1:t==="pointer"||t==="trap-focus"?t:!0}function J3(t){if(t!==null)return t==="false"?!1:t==="pointer"?"pointer":!0}Zh();Wt();var Xu=new WeakMap,Uh=new WeakSet;function Q3(t,e){for(let n=e.target;n;n=n.parentElement)if(Uh.has(n))return n===t;return!1}var eC=["imperative","action","parent-close"];function tC(t,e){let n=L0(t);if(e.pending&&!eC.includes(t)||n&&(!e.dismissible||t==="outside-press"&&!e.outsidePress))return n&&!(t==="outside-press"&&e.beside)?"attempt":"silent"}function nC(t){return!t||!vt?[]:typeof t=="function"?t():t.flatMap(e=>typeof e=="string"?Array.from(document.querySelectorAll(e)):[e])}function iC(t,e,n={}){let{store:i,element:r}=t,s=t.options;O0(t,()=>i.get().pending!==null);let a=()=>i.get().modal,o=0,l=()=>!e&&(s().closeOnOutsidePress??a()!==!1),c,u=new Set;function h(){let m=u.size?Math.max(...[...u].map(v=>v.stack()+1)):0;m!==i.get().stack&&(i.set({stack:m}),c?.add(d))}let d={close:m=>g.hide({reason:m}),stack:()=>i.get().stack,add(m){u.add(m),h()},remove(m){u.delete(m),h()}},p=K1(t,{preset:n.preset??aA,role:e?"alertdialog":"dialog",rules:m=>({persistent:()=>nC(s().persistentElements),takesEscape:()=>a()!==!1||!!m.popup.element()?.contains(ft()),onEscape(v){m.control.hide({reason:"escape-key",event:v})},onShow(v){Xu.set(v,d),c=void 0;for(let _=v.parent;_&&!c;_=_.parent)c=Xu.get(_);c?.add(d),i.set({nested:!!c});let x=n.onShow?.(v);return()=>{x?.(),Xu.delete(v)}},onOpenChange(v){if(n.onOpenChange?.(v),v){if(vt){let x=m.triggerElement()?.ownerDocument??document;a()===!0&&k2(x),G_(x.defaultView)}return}o++,i.set({pending:null});for(let x of[...u])x.close("parent-close");c?.remove(d),c=void 0},open(v,x){i.set({errors:{}}),x()},refusal:v=>tC(v,{dismissible:s().dismissible!==!1,outsidePress:l(),pending:i.get().pending!==null,beside:a()!==!0&&!e}),refused:v=>n.onRefuse?.(v),dismiss(v,x){n.intercept?.(v,x.event)||m.control.hide({reason:v,...x})},preferredFocus(){let v=m.popup.element()?.querySelector("[autofocus], [data-autofocus]");if(v&&Ks(v))return v;if(e)return di(t,"close").find(({el:x})=>Ks(x))?.el},bind:n.bind})}),{control:g}=p.internal;function y(m,v,x){if(!i.get().open||i.get().pending!==null)return;let _=v.action;if(!_)return g.hide({reason:"close-press",event:x,returnValue:v.value});let{[m]:S,...M}=i.get().errors;i.set({errors:M});let C=na("action",x),P=!1,R=o;k0(L=>_(x,L),C,{pending(L){R===o&&(P=!0,i.set({pending:L?m:null}),Ho(t,"pending",L,{reason:"action",source:C}))},done(){R===o&&g.hide({reason:"action",event:P?void 0:x,returnValue:v.value})},failed:L=>{R===o&&(i.set({errors:{...i.get().errors,[m]:L}}),Ho(t,"error",L,{reason:"action",source:C}))}})}function f(m,v){let x=t.props("trigger",m)??{};if(!x.disabled){if(i.get().open)return g.hide({reason:"shortcut",event:v});g.show({event:v,by:"keyboard",reason:"shortcut",trigger:m,payload:x.payload})}}return{...p,internal:Object.assign(p.internal,{options:s,show:g.show,hide:g.hide,takeOver:g.takeOver,alert:e,initialFocus:()=>{let{press:m,popup:v,contentProps:x,rules:_}=p.internal;return m.initialFocus(v.element(),x().initialFocus,_?.preferredFocus)},chosenFocus:()=>(p.internal.contentProps().initialFocus??"auto")!=="auto",closePress:y,shortcutPress:f,shortcutOf:m=>_v(t,"trigger",m,{beside:!0}),backdropElement:()=>r("backdrop")})}}var rC=iC;Zh();function sC(t,{name:e,alert:n=!1,around:i}){let r=d3(t);return{trigger:t({props:{id:"id",disabled:"boolean",focusableWhenDisabled:"boolean",payload:"value",shortcut:"string"},state:r.state,attrs:(s,a)=>({...j1(s,a.id,"dialog",a.key,s.trigger===null?QS(a,"trigger")??a.api.internal.firstTrigger():void 0),"aria-haspopup":"dialog",type:"button",...X1(a.props),...s.modal===!0&&{"aria-expanded":void 0},"aria-keyshortcuts":a.props.shortcut?fd(a.props.shortcut,s.apple):void 0}),on:{keydown:r.on.keydown},press:r.press,asleep(s,a){let{key:o,id:l,store:c}=a;_d.prepareClient(e,"content"),dd(s),H0(s);let u=Tv(c,o,d=>ew(a,"trigger",d));c.get().trigger===o&&!s.hasAttribute("id")&&(s.id=`${l}-trigger`);let h=GA(()=>a.props.shortcut,d=>od(a).internal.shortcutPress(o,d),{layer:s},d=>ld(a,d),c);return()=>{h(),u()}}}),backdrop:t({state:s=>({open:s.open,nested:s.nested,nestedOpen:s.stack>0}),present:(s,a)=>s.mounted||!!(t1(a,"content")??a.api.internal.contentProps()).keepMounted||!!i?.(a)?.keepMounted,role:"presentation",attrs:s=>({...q1(s),"data-nested":s.nested?"":void 0,"data-nested-open":s.stack>0?"":void 0}),bind(s,{api:a}){return a.internal.preset.resetStyles?.bind(s),a.internal.popup.backdrop(s)}}),content:t({props:{container:"value",initialFocus:"string",finalFocus:"string",keepMounted:"boolean",inline:"boolean"},connect:_l,role:n?"alertdialog":"dialog",state:s=>({open:s.open,modal:s.modal,nested:s.nested,nestedOpen:s.stack>0,stack:s.stack,payload:s.payload,pending:s.pending!==null,presentation:s.presentation}),present:(s,a)=>s.mounted||!!a.props.keepMounted||!!i?.(a)?.keepMounted,attrs:(s,a,{id:o,api:l}=a)=>({...Y1(s,o),"data-viewport":i?.(a)?"":void 0,...l.internal.triggerName?.contentAttrs(s,o),"aria-describedby":s.described?`${o}-description`:void 0,"data-nested":s.nested?"":void 0,"data-nested-open":s.stack>0?"":void 0,"data-presentation":l.internal.presentation&&s.presentation}),on:{keydown(s,{api:a,el:o}){Q3(o,s)&&a.internal.popup.keydown(s)}},bind(s,a){let{api:o,store:l,id:c,key:u}=a,h=()=>s.style.setProperty("--dialog-stack",String(l.get().stack));h();let d=l.subscribe(h);Ye&&a.props.container!=null&&i?.(a),Ye&&s.parentElement?.closest("form"),Uh.add(s);let p=h3(s,o.internal,u,a);A1(l,"titled");let g=l.get().presentation==="sheet"?void 0:o0(s);return()=>{d(),g?.(),p(),Uh.delete(s),s.style.removeProperty("--dialog-stack")}}}),title:p3(t),description:f3(t),close:t({props:{id:"id",value:"string",action:"action"},state:(s,{key:a})=>({pending:s.pending===a,error:s.errors[a]}),attrs:(s,{key:a})=>{let o=s.pending!==null&&s.pending!==a;return{type:"button","data-pending":s.pending===a?"":void 0,"aria-busy":s.pending===a?"true":void 0,"aria-disabled":s.pending!==null?"true":void 0,"data-disabled":o?"":void 0}},press:({api:s,key:a,props:o},l)=>s.internal.closePress(a,o,l)}),shortcut:HA(t,(s,a,o)=>a&&o&&_v(o,"trigger",a,{beside:!0}))}}function aC(t,e,n,i){return cd({name:t,options:{container:"value",open:"boolean",defaultOpen:"boolean",onOpenChangeComplete:"callback",dismissible:"boolean",onDismissAttempt:"callback",persistentElements:"list",pendingAnnouncement:"string",...n},state:r=>({open:r.defaultOpen??!1,mounted:r.open??r.defaultOpen??!1,titled:null,described:!1,trigger:null,payload:void 0,modal:!0,nested:!1,stack:0,pending:null,errors:{},apple:zw(),presentation:"dialog"}),asleep:r=>r.open===void 0&&!r.defaultOpen&&!r.controller&&!r.presentation,sync:r=>({...r.open!==void 0&&{open:r.open},modal:e?!0:r.modal??!0}),api:r=>rC(r,e,i?.rules(r.store,r.options)),slots:r=>({...sC(r,{name:t,alert:e,around:i?.around}),...i?.slots(r)}),agent:{actions:["setOpen"]}})}function oC(t,e){for(let n of e1(e))if(n.slot==="viewport"&&n.props.placed){let i=t.getAttribute("data-slot")?.replace(/content$/,"viewport");return t.parentElement?.closest(`[data-slot="${i}"]`)}}function lC(t){let e=t1(t,"viewport");if(e)return e.placed?e:void 0;for(let n of t.api.internal.parts())if(n.slot==="viewport"&&n.props.placed)return n.props}var cC={rules(){let t;return{preset:sA,bind:(e,n)=>({onSheet:i=>t=i,host:()=>(n&&oC(e,n))??void 0}),onRefuse:()=>t?.nudge()}},around:lC,slots:t=>({viewport:t({props:{placed:"boolean",keepMounted:"boolean"},present:(e,{props:n})=>n.placed?e.mounted||!!n.keepMounted:e.presentation==="sheet",state:e=>({open:e.open,presentation:e.presentation}),attrs:(e,{props:n})=>n.placed?{hidden:e.mounted?void 0:"",...Gr(e.open),"data-presentation":e.presentation}:{},bind:(e,{api:n,props:i})=>i.placed?n.internal.preset.resetStyles?.bind(e):void 0})})},uC=aC("dialog",!1,{onOpenChange:"callback",onPayloadChange:"callback",modal:Z3,closeOnOutsidePress:"boolean",presentation:"string",controller:"value"},cC),qu=uC,Ug={slots:["content"],container:(t,e)=>{let n=(e?.slot==="content"?e.el?.getAttribute("container")??null:null)??t.getAttribute("container");return n?z3(t,n):I3(t)}},Fg=new WeakMap,Qv=new WeakSet,Fh=t=>Qv.has(t);function ey(t,e=Ug.slots){return{slots:e,container(n,i){let r=i.slot==="content"?i.el?.parentElement:null,s=r?.closest(t);if(r&&s&&D3(s,n)&&!Fh(s))return r;let a=Ug.container(n,i),o=Gv(n);if(!o||i.slot==="viewport"||qi(o.part(i.slot,i.props))["data-presentation"]!=="sheet")return a;let l=Fg.get(n);if(!l){let h=n.ownerDocument.createElement(t);h.setAttribute("data-slot",qi(o.part("viewport",{}))["data-slot"]??""),new MutationObserver(()=>h.hasChildNodes()||h.remove()).observe(h,{childList:!0}),Fg.set(n,h),Qv.add(h),l=h}let c=g1(a),u=c??n;return l.parentNode!==u&&u.append(l),L3(l,c),l}}}var il={container:"string"},hC=["isOpen","setOpen","open","close","toggle","getPayload","focus"],ty={open:{get:t=>t.isOpen(),set:(t,e)=>t.setOpen(!!e)}},dC=t=>t.getAttribute("modal")!=="false";function pC(t){t.hasAttribute("as-child")||t.hasAttribute("role")||t.querySelector("h1, h2, h3, h4, h5, h6, [role=heading]")||(t.setAttribute("role","heading"),t.setAttribute("aria-level","2"))}var fC=["backdrop","content"],mC=()=>({container:void 0});function gC(t,e){oi(t,"trigger",{tag:`${e}-trigger`,display:"contents",target:Gi}),oi(t,"close",{tag:`${e}-close`,display:"contents",target:Gi,context:n=>n.hasAttribute("action")?{action:Cv(n)}:{}}),oi(t,"shortcut",{tag:`${e}-shortcut`,context:n=>({shortcut:n.closest(`${e}-trigger`)?.getAttribute("shortcut")??void 0})}),oi(t,"backdrop",`${e}-backdrop`),oi(t,"content",{tag:`${e}-content`,kinds:il}),oi(t,"title",{tag:`${e}-title`,display:"block",render:pC}),oi(t,"description",{tag:`${e}-description`,display:"block",render(n){!n.hasAttribute("as-child")&&!n.hasAttribute("role")&&n.setAttribute("role","paragraph")}})}function vC(){Ad(qu,{root:{tag:"ui-dialog",display:"contents",kinds:il,defaults:{modal:!0,dismissible:!0,closeOnOutsidePress:dC},properties:["persistentElements"],options:mC,state:ty,api:hC,portal:ey("ui-dialog-viewport",[...fC,"viewport"])}}),oi(qu,"viewport",{tag:"ui-dialog-viewport",kinds:{placed:null},context:t=>({placed:!Fh(t)}),alone(t,e){Fh(e)}}),typeof document<"u"&&Ed("ui-dialog-content[data-viewport]","block"),gC(qu,"ui-dialog")}vC();var yC=cd({name:"select",options:{container:"value",value:"string",defaultValue:"string",onValueChange:"callback",open:"boolean",defaultOpen:"boolean",onOpenChange:"callback",onOpenChangeComplete:"callback",multiple:"boolean",items:"value",emptyItems:"value",query:"string",defaultQuery:"string",onQueryChange:"callback",filter:TT(["contains","startsWith"],"contains"),status:"string",onLoadMore:"callback",announcement:"value",placeholder:"string",itemToValue:"value",itemToLabel:"value",isItemEqualToValue:"value",onHighlight:"callback",loop:"boolean",virtualFocus:"boolean",modal:J3,presentation:"string",disabled:"boolean",readOnly:"boolean",required:"boolean",name:"string",form:"string",autoComplete:"string",controller:"value",dismissible:"boolean",onDismissAttempt:"callback"},state:YA,live:["highlighted","labels"],controlled:["open","value","query"],sync:$A,api:ZA,slots:t=>n3(t),agent:{actions:["setOpen","setValue","clear","setQuery"],closed:!0}}),xC=yC,ny=t=>t?.querySelector(":scope > template")??null;function Cd(t,e,n=!0){let i=t?.content.querySelector(e);return i?i.cloneNode(n):document.createElement(e)}function oo(t,e={},n,i){let r=Cd(i,t);for(let[s,a]of Object.entries(e))a===void 0||a===!1||r.setAttribute(s,a===!0?"":a);if(n){let s=r.querySelector(`${t}-text`);s?s.textContent=n:r.prepend(n)}return r}function kh(t){return t.split(",").map(e=>e.trim()).filter(Boolean)}var bC={context:t=>({text:t.textContent||(t.parentElement?.closest(t.localName.replace(/-text$/,""))?.getAttribute("label")??""),write:!0}),kinds:{text:null,write:null}},_C={display:"block",context:()=>({stash:!0}),kinds:{stash:null}};function rl(t,e,n=r=>String(r),i){return e.map(r=>{if(typeof r=="string")return oo(`${t}-item`,{value:r,label:r},r,i);if("type"in r&&r.type==="separator")return oo(`${t}-separator`,{},"",i);if("type"in r&&r.type==="group"){let o=Cd(i,`${t}-group`,!1);return r.label&&o.append(oo(`${t}-group-label`,{},r.label,i)),o.append(...rl(t,r.items,n,i)),o}let s=r,a=oo(`${t}-item`,{value:n(s.value),label:s.label,disabled:s.disabled},s.label,i);return s.keywords&&a.setAttribute("keywords",s.keywords.join(",")),s.shortcut&&a.setAttribute("shortcut",s.shortcut),a})}function iy(t,e,n){if(!e)return t;let i=new Map(mT(e,r=>id(r,n)).map(r=>[r.key,r]));return t.map(r=>i.get(r)?.value??r)}function MC(t,e,n){let i=t.getAttribute("default-value")??t.getAttribute("value");if(i===null||!e||!n)return;let r=t.hasAttribute("multiple")&&t.getAttribute("multiple")!=="false",s=r?kh(i):[i],a=n.getValue();if(!(r?Array.isArray(a)&&a.length===s.length&&a.every((l,c)=>l===s[c]):a===s[0]))return;let o=iy(s,e,n.internal.options().itemToValue);o.every((l,c)=>l===s[c])||n.internal.adoptValue(r?o:o[0])}var Ns=new WeakSet,Yu=new WeakMap,SC=t=>Ns.has(t);function wC(t,e,n,i,r){let s=Array.from(t.querySelectorAll(`${e}-item`)).some(o=>!Ns.has(o));if(!s&&Yu.get(t)===n)return;if(s){for(let o of Array.from(t.children))Ns.has(o)&&o.remove();Yu.delete(t);return}Yu.set(t,n);let a=rl(e,n,r,i);for(let o of a)Ns.add(o),o.querySelectorAll(`${e}-item`).forEach(l=>Ns.add(l));TC(t,a,SC,`${e}-select-all`)}var kg=new WeakMap;function TC(t,e,n,i){let r=new Map;for(let h of t.children){let d=kg.get(h);d!==void 0&&n(h)&&!r.has(d)&&r.set(d,h)}let s=e.map(h=>{let d=h.outerHTML,p=r.get(d);return p?(r.delete(d),p):(kg.set(h,d),h)}),a=new Set(s);for(let h of Array.from(t.children))n(h)&&!a.has(h)&&h.remove();let o=Array.from(t.children).filter(n),l=Array.from(t.children).find(h=>!n(h)&&h.localName!==i)??null,c=new Set,u=0;for(let h of s){for(;o[u]&&c.has(o[u]);)u++;o[u]===h?u++:t.insertBefore(h,o[u]??l),c.add(h)}}var EC="ui-select",$u=new WeakMap,Og=new WeakSet,Po=new WeakMap;function AC(){Ad(xC,{root:{tag:EC,defaults:{loop:!0,dismissible:!0},formAssociated:!0,display:"contents",kinds:il,properties:["filter"],options:t=>{let e=t,n=t.hasAttribute("multiple")&&t.getAttribute("multiple")!=="false",i=t.getAttribute("default-value")??t.getAttribute("value"),r=e.items??Oh(t),s=a=>iy(a,r,e.itemToValue);return{items:r,...(typeof e.filter=="function"||e.filter===!1)&&{filter:e.filter},itemToValue:e.itemToValue,itemToLabel:e.itemToLabel,isItemEqualToValue:e.isItemEqualToValue,container:void 0,...i!==null&&{defaultValue:n?s(kh(i)):s([i])[0]}}},state:{value:{get:t=>t.getValue(),set:(t,e)=>{if(typeof e!="string")return t.setValue(e);let n=(t.internal.options().multiple?kh(e):[e]).map(i=>t.internal.listbox.valueOf(i)??i);t.setValue(t.internal.options().multiple?n:n[0]??null)}},query:{get:t=>t.getQuery(),set:(t,e)=>t.setQuery(e??"")},...ty},api:["isOpen","setOpen","open","close","toggle","getValue","setValue","clear","getQuery","setQuery","focus"],portal:ey("ui-select-viewport"),render(t,e){let n=t,i=n.items??Oh(t),r=$u.get(t);if(!i){r?.remove(),$u.delete(t);return}let{api:s,subscribe:a}=e,o=s.internal.keyOf,l=ny(t);if(MC(t,i,s),r){r.replaceChildren(...rl("ui-select",i,o,l));return}let c=t.querySelector(":scope > ui-select-content");if(c&&!Po.has(t)&&Po.set(t,c.querySelector("ui-select-list")),Po.has(t))return Bg(n,s),a(()=>Bg(n,s));let u=Cd(l,"ui-select-content",!1);u.append(...rl("ui-select",i,o,l)),$u.set(t,u),t.append(u)}},label:{tag:"ui-select-label",display:"block"},trigger:{tag:"ui-select-trigger",display:"contents",target:Gi,render(t){let e=Gi(t);e&&!e.childNodes.length&&e.append(document.createElement("ui-select-value"))}},value:{tag:"ui-select-value",rebind:["placeholder","maxLabels","getMoreLabel"],render(t){!t.childNodes.length&&!t.hasAttribute("as-child")&&Og.add(t)},context:t=>({text:Og.has(t)}),kinds:{text:null}},clear:{tag:"ui-select-clear",display:"contents",target:Gi,feature:o3},content:{tag:"ui-select-content",kinds:il},list:{tag:"ui-select-list",display:"block",feature:_g},input:{tag:"ui-select-input",display:"contents",target:x3("input"),feature:_g},empty:{tag:"ui-select-empty",feature:s3,..._C},status:{tag:"ui-select-status",display:"block",feature:a3},"item-text":{tag:"ui-select-item-text",feature:i3,...bC},"select-all":{tag:"ui-select-select-all",display:"block",feature:c3,context:t=>{let e=t.closest("ui-select-group");return{id:CT(e?Zo(e):void 0)}}},item:{tag:"ui-select-item",display:"block",properties:["value"]},"item-indicator":{tag:"ui-select-item-indicator",feature:r3},"item-icon":{tag:"ui-select-item-icon",feature:Mg},"value-icon":{tag:"ui-select-value-icon",feature:Mg},group:{tag:"ui-select-group",display:"block"},"group-label":{tag:"ui-select-group-label",display:"block"},separator:{tag:"ui-select-separator",display:"block"},arrow:{tag:"ui-select-arrow",display:"block",feature:l3},"scroll-up-arrow":{tag:"ui-select-scroll-up-arrow",display:"block"},"scroll-down-arrow":{tag:"ui-select-scroll-down-arrow",display:"block"}})}function Bg(t,e){let n=Po.get(t),i=t.items??Oh(t);if(!n||!i)return;let r=e.internal.listbox.visibleData()?.list??i;wC(n,"ui-select",r,ny(t),e.internal.keyOf)}var Ku=new WeakMap;function Oh(t){return Ku.has(t)||Ku.set(t,CC(t)),Ku.get(t)}function CC(t){let e;for(let i=t.firstElementChild;i;i=i.nextElementSibling)(i.localName==="option"||i.localName==="optgroup")&&(e??=[]).push(i);if(!e)return;let n=i=>({value:i.value,label:i.label||i.textContent?.trim()||i.value,disabled:i.disabled||void 0});return e.map(i=>(i.hidden=!0,i instanceof HTMLOptGroupElement?{type:"group",label:i.label,items:Array.from(i.querySelectorAll("option")).map(n)}:n(i)))}AC();Rd();Dd();Nd();async function py(t,e,n){if(t.sampleRate!==44100)throw new Error("DRMS requires 44.1 kHz");let[i]=await Promise.all([fetch("synth.wasm").then(d=>d.arrayBuffer()).then(d=>WebAssembly.compile(d)),t.audioWorklet.addModule("./worklet.js")]),r=new AudioWorkletNode(t,"drms",{processorOptions:{module:i,bank:e},numberOfInputs:0,outputChannelCount:[2]}),s=10**(-2/20);n.gain.value=s;let a=t.createGain();a.gain.value=0;let o=t.createAnalyser();o.fftSize=4096,o.smoothingTimeConstant=.35,r.connect(a).connect(o).connect(t.destination);let l=new Float32Array(o.frequencyBinCount),c=new Uint8Array(128),u=!1;function h(d){let p=!!(d.mask||d.manual.some(y=>y!==null));if(p===u)return;u=p;let g=t.currentTime;a.gain.setTargetAtTime(p?s:0,g,.005),n.gain.setTargetAtTime(p?0:s,g,.005)}return{sync(d,p,g){h(g),r.port.postMessage({type:"sync",beat:d.beat,kit:d.kit,looping:d.looping,playing:d.playing&&d.sound,start:Math.round(p*44100),mix:g})},edit(d){r.port.postMessage({type:"mix",mix:d}),h(d)},spectrum(){if(u){o.getFloatFrequencyData(l);for(let d=0;d<64;d++){let p=31.25*2**(d/7)*o.fftSize/44100,g=-1/0;for(let y=Math.round(p*.952);y<=Math.round(p*1.051);y++)g=Math.max(g,l[y]);c[d]=Math.max(0,Math.min(255,Math.round((g+76)*4))),c[d+64]=Math.max(c[d],c[d+64]-9)}return c}}}}function fy(t,e,n,i,r=()=>{}){let s=new Map,a=new Map,o={mask:0,manual:Array(6).fill(null),revision:0},l,c,u=0,h={beat:i?.beat??0,kit:i?.kit??0,looping:!!i,waiting:!0,playing:!1,sound:!1},d=t.beats[h.beat].samples/44100,p,g,y=performance.now()/1e3,f=0,m=0,v,x=(ae,re)=>(ae+re)%re,_=()=>h.sound?p.currentTime:performance.now()/1e3;function S(){let ae=h.playing?Math.max(0,_()-y):f;return h.looping?ae%d:ae}let M=ae=>h.beat+"-"+x(h.kit+ae,t.kits.length);async function C(ae){let re=await fetch("media/"+ae);if(!re.ok)throw new Error("Unavailable clip "+ae);return re.arrayBuffer()}function P(ae){if(!s.has(ae)){let re={},te=Math.ceil(t.beats[Number(ae.split("-")[0])].samples/1470);re.ready=C(ae+".bin").then(j=>{if(j.byteLength!==te*128)throw new Error("Incomplete spectrum");return re.bands=new Uint8Array(j),re}).catch(j=>{throw s.delete(ae),j}),s.set(ae,re),s.size>6&&s.delete(s.keys().next().value)}return s.get(ae)}function R(){m++;for(let ae of a.values())ae.stop();a.clear()}function L(ae,re){return ae.audio??=C(re+".mp3").then(te=>p.decodeAudioData(te)).catch(te=>{throw ae.audio=void 0,te}),ae.audio}function q(ae,re,te,j){!h.playing||!h.sound||L(ae,re).then(H=>{if(j!==m||a.has(te))return;let ee=Math.max(0,p.currentTime-te);if(!h.looping&&ee>=d)return;let he=p.createBufferSource();he.buffer=H,he.connect(g),he.addEventListener("ended",()=>{a.get(te)===he&&a.delete(te)},{once:!0}),a.set(te,he);let J=Math.max(te,p.currentTime);h.looping?(he.loop=!0,he.loopEnd=d,he.start(J,ee%d)):he.start(J,ee,d-ee)}).catch(()=>{j===m&&(Y(),r("audio-error"),n("Audio unavailable. Select Sound to retry."))})}function V(){let ae=m,re=M(0);if(v=P(re),v.ready.catch(()=>{ae===m&&n("Kit unavailable. Try another kit.")}),q(v,re,y,ae),h.looping)return;let te=M(1),j=P(te);j.ready.catch(()=>{}),q(j,te,y+d,ae)}function ie(){if(!h.playing||h.looping)return;let ae=Math.floor(S()/d);ae&&(h.kit=x(h.kit+ae%t.kits.length,t.kits.length),y+=ae*d,V(),e(h))}function B(ae){R(),f=ae,d=t.beats[h.beat].samples/44100,y=_()-ae+(h.sound&&h.playing&&ae===0?.09:0),l?.sync(h,y,o),V(),e(h)}function Y(){let ae=S();h.sound=!1,B(ae)}async function ne(){let ae=++u;if("audioSession"in navigator)try{navigator.audioSession.type="playback"}catch{}try{if(p||(p=new AudioContext({sampleRate:44100}),g=p.createGain(),g.connect(p.destination)),await p.resume(),ae!==u)return;if(p.state!=="running"){r("audio-error");return}for(c??=py(p,t,g).catch(re=>{throw c=void 0,re}),l=await c;ae===u;){let re=v;if(await L(re,M(0)),ae!==u)return;if(v!==re)continue;let te=S();h.sound=!0,h.waiting&&(h.waiting=!1,h.playing=!0),B(te);return}}catch{if(ae!==u)return;r("audio-error"),n(h.waiting?"Could not start audio. Try again or play muted.":"Select Sound to retry audio.")}}function de(){h.waiting?(u++,h.waiting=!1,h.playing=!0,B(0)):h.sound?Y():ne()}function $(){if(h.waiting)return ne();ie();let ae=S();h.playing=!h.playing,B(ae)}function ce(ae,re){let te=h.beat,j=h.kit;h.beat=x(ae,t.beats.length),h.kit=x(re,t.kits.length),h.kit!==j&&(h.looping=!1),B(0),h.beat!==te&&r("beat: "+t.beats[h.beat].name),h.kit!==j&&r("kit: "+t.kits[h.kit].name)}return V(),e(h),setInterval(ie,500),{state:h,mix:o,edit(){o.revision++,l?.edit(o)},pause:$,sound:de,select:ce,read(){ie();let ae=Math.ceil(t.beats[h.beat].samples/1470),re=Math.min(ae-1,Math.floor(S()*30)),te=h.sound&&h.playing&&l?.spectrum();return{frame:re,bands:te||v.bands}}}}var wl=t=>t.name.toLowerCase().replaceAll(" ","-");function my(t,e){let n=new URLSearchParams(e),i=(a,o)=>{let l=n.getAll(o);return l.length===1?a.findIndex(c=>wl(c)===l[0]):-1},r=i(t.kits,"kit"),s=i(t.beats,"beat");if(r>=0&&s>=0)return{kit:r,beat:s}}function NC(t,e,n){let i=new URL(t);return i.search=new URLSearchParams({kit:wl(e),beat:wl(n)}),i.hash="",i.href}function gy(t){let e=new URL(location.href);t?e.searchParams.set("beat",wl(t)):(e.searchParams.delete("kit"),e.searchParams.delete("beat")),e.href!==location.href&&history.replaceState(history.state,"",e)}async function vy(t,e,n){let i=t.name+" \xB7 "+e.name,{alpha:r,shareBase:s}=document.documentElement.dataset,a=r===void 0?location.href:s||document.querySelector('link[rel="canonical"]').href,o=NC(a,t,e);if(navigator.share&&matchMedia("(pointer: coarse)").matches)try{return await navigator.share({title:"DRMS \xB7 "+i,url:o}),!0}catch(l){if(l.name==="AbortError")return}try{return await navigator.clipboard.writeText(o),n("Link copied: "+i),!0}catch{globalThis.prompt("Copy the link for "+i,o)}}Id();Ef();var Je=t=>document.querySelector("#"+t),oP=Je("beats"),ws=Je("picker"),Ts=Je("view"),Ni=(t,e)=>Je(t).parentElement.addEventListener("action",e),Gb=new Set;async function Ui(t,{repeat:e=!1}={}){let n="roos";if(!n||Gb.has(t)||location.origin!=="https://drms.shawnroos.com"||document.documentElement.dataset.alpha!==void 0||navigator.globalPrivacyControl||navigator.doNotTrack==="1"||navigator.webdriver)return;e||Gb.add(t);let i=new URLSearchParams({p:t,e:String(t!=="/")});try{await fetch("https://"+n+".goatcounter.com/count?"+i,{mode:"no-cors",credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store",keepalive:!0})}catch{}}var Hb;function gu(t){document.body.classList.add("ready"),Je("notice").textContent=t,clearTimeout(Hb),Hb=setTimeout(()=>Je("notice").textContent="",4500)}var lP=Ml(),Pf=Je("mark").getContext("2d");function jb(t){Pf.clearRect(0,0,112,32),lP.pixels.forEach((e,n)=>{e&&(Pf.fillStyle=e===1?t:"#fff9e6",Pf.fillRect(n%112,Math.floor(n/112),1,1))})}jb("#aeff32");function cP(t,e){let n=Je("scrub"),i=Je("timeline"),r=Je("kit-range"),s=Je("kit-tip"),a=t.map(()=>document.createElement("i"));i.append(...a),r.max=t.length;let o,l,c;function u(){a[l]?.removeAttribute("data-preview"),l=void 0,s.hidden=!0}function h(g){if(l===g)return;let y=n.getBoundingClientRect();u(),l=g,a[g].dataset.preview="",s.dataset.number=String(g+1).padStart(2,"0"),s.textContent=t[g].name,s.hidden=!1;let f=(g+.5)*y.width/t.length;s.style.left=f+"px",s.style.setProperty("--screen-x",y.left+f+"px")}function d(g){let{left:y,width:f}=n.getBoundingClientRect(),m=Math.floor((g.clientX-y)*t.length/f);return Math.max(0,Math.min(t.length-1,m))}n.addEventListener("click",g=>{g.detail||r.focus({preventScroll:!0})}),n.addEventListener("pointerdown",g=>{!g.isPrimary||g.button!==0||g.target===s||(c=g.pointerId,n.setPointerCapture(c),h(d(g)))}),n.addEventListener("pointermove",g=>{(c===g.pointerId||c===void 0&&g.pointerType==="mouse"&&g.target!==s)&&h(d(g))}),n.addEventListener("pointerup",g=>{if(c!==g.pointerId)return;c=void 0;let y=d(g);y!==o&&e(y),g.pointerType!=="mouse"||!n.matches(":hover")?u():h(y)});function p(){c=void 0,u()}return n.addEventListener("pointercancel",p),n.addEventListener("pointerleave",()=>{c===void 0&&u()}),r.addEventListener("focus",()=>h(o)),r.addEventListener("blur",u),r.addEventListener("input",()=>{e(r.valueAsNumber-1),h(o)}),document.addEventListener("keydown",g=>{g.key==="Escape"&&p()}),window.addEventListener("blur",p),window.addEventListener("resize",p),g=>{a[o]?.removeAttribute("data-active"),o=g,a[g].dataset.active="",r.value=g+1,r.setAttribute("aria-valuetext",g+1+": "+t[g].name),r.matches(":focus-visible")&&l!==void 0&&!n.matches(":hover")&&h(g)}}function uP(t){let{state:e,select:n,pause:i,sound:r}=t,s=c=>{e.waiting||n(e.beat,e.kit+c)},a=Je("enter");async function o(){if(!(!e.waiting||a.hasAttribute("aria-busy"))){a.setAttribute("aria-busy","true"),a.querySelector("span").textContent="Starting\u2026";try{await i()}finally{a.removeAttribute("aria-busy"),a.querySelector("span").textContent="Play with sound"}}}Ni("enter",o),ws.addEventListener("valuechange",c=>{let u=Number(c.detail.value);u!==e.beat&&n(u,e.kit)});let l=[...document.querySelectorAll("ui-dialog")];document.addEventListener("keydown",c=>{if(!(l.some(u=>u.open)||ws.open||c.target===Je("kit-range"))&&!(c.altKey||c.ctrlKey||c.metaKey)){if(e.waiting){if(c.code!=="Space"||c.target.closest("button"))return;c.preventDefault(),!c.repeat&&document.body.classList.contains("ready")&&o();return}if(c.key==="ArrowLeft"||c.key==="ArrowRight"){c.preventDefault();let u=c.key==="ArrowLeft"?-1:1;c.target.closest(".selector")?n(e.beat+u,e.kit):s(u)}c.code==="Space"&&!c.target.closest("button")&&(c.preventDefault(),c.repeat||i())}}),Ni("back",()=>n(e.beat-1,e.kit)),Ni("forward",()=>n(e.beat+1,e.kit)),Ni("previous",()=>s(-1)),Ni("next",()=>s(1)),Ni("sound",r),Ni("transport",i),hP(Ts.closest("main"),s)}function hP(t,e){let n,i,r;function s(){n=i=r=void 0}function a(l){let c=l.clientX-n.clientX,u=l.clientY-n.clientY;return!i&&Math.max(Math.abs(c),Math.abs(u))>=9&&(i=Math.abs(c)>1.3*Math.abs(u)?"kit":"vertical"),c}function o(l){let c=r.getBoundingClientRect();r.value=Math.round(100-200*(l-c.top)/c.height),r.dispatchEvent(new Event("input"))}t.addEventListener("touchstart",l=>{s(),l.touches.length===1&&(n=l.touches[0],r=l.target.closest(".fader"),r&&l.cancelable&&l.preventDefault())},{passive:!1}),t.addEventListener("touchmove",l=>{if(n){if(l.touches.length!==1)return s();a(l.touches[0]),r&&i==="vertical"&&o(l.touches[0].clientY)}},{passive:!0}),t.addEventListener("touchcancel",s),t.addEventListener("touchend",l=>{if(!n)return;let c=l.changedTouches[0],u=a(c);i==="kit"?(l.cancelable&&l.preventDefault(),Math.abs(u)>=40&&e(u<0?1:-1)):r&&o(c.clientY),s()},{passive:!1})}function dP(){let t=matchMedia("(prefers-reduced-motion: reduce)"),e={tube:0,fill:0,starting:!0},n={tube:1,fill:1,starting:!1},i=!1,r,s=e;return a=>s===n?n:(i&&(r??=a),i=!0,(t.matches||r!==void 0&&a-r>=500)&&(s=n,document.body.classList.add("ready")),s)}function Wb(t){return Je("stage").hidden=!0,Je("flat").hidden=!1,{resize(){this.width=0},draw(e,n,i,r,s,a,o,l){if(Je("flat").style.opacity=.24+.76*l.fill,e.style.opacity=Math.min(1,l.tube),Je("flat").replaceChildren(e),!this.width){let c=e.getBoundingClientRect();this.width=Math.min(c.width,c.height*e.width/e.height);let u=this.width*e.height/e.width,h=c.top+c.height/2,d=e.width<e.height;t.place(d,c.left+(c.width-this.width)/2,h-u/2,this.width,u),d&&Sl(Ts.closest("main"),h,this.width,u)}}}}async function pP(){Ui("/");for(let M of document.querySelectorAll("#alpha a[download]")){let C=/-(grid|performance|thud)\.zip$/i.exec(M.pathname)?.[1];!C||M.origin!==location.origin||M.addEventListener("click",P=>{P.isTrusted&&!P.defaultPrevented&&Ui("download-"+C.toLowerCase(),{repeat:!0})})}let t=await fetch("bank.json");if(!t.ok)throw new Error("Missing kit bank");let e=await t.json(),n=e.beats.map(M=>hy(M));ws.items=e.beats.map(({name:M},C)=>({value:String(C),label:M}));for(let M of ws.items){let C=document.createElement("ui-select-item");C.setAttribute("value",M.value),C.textContent=M.label,C.dataset.tempo=e.beats[M.value].bpm+" BPM",oP.append(C)}let i=cP(e.kits,M=>g.select(g.state.beat,M)),r,s,a=!0,o,l,c=-1,u,h,d=my(e,location.search);d&&Ui("shared-link");function p({beat:M,kit:C,playing:P,sound:R,waiting:L,looping:q}){u={...e.kits[C],...n[M],looping:q},d&&(M!==d.beat||!q)&&(gy(q?e.beats[M]:void 0),d=q?{beat:M,kit:C}:void 0),Je("shared").hidden=!q||!L,q&&L&&(Je("pair").textContent=u.name+" \xB7 "+e.beats[M].name),h?.name(u);let V=vi[C%vi.length];document.documentElement.style.setProperty("--color",V),jb(V),Je("kit").textContent="Kit "+(C+1)+" of "+e.kits.length+": "+u.name,ws.value!==String(M)&&(ws.value=String(M)),i(C),Je("transport").querySelector("use").setAttribute("href",P?"#pause":"#play");let ie=!L&&document.body.classList.contains("waiting");document.body.classList.toggle("waiting",L),ie&&(Ui(R?"start-sound":"start-muted"),Je("notice").textContent="",document.activeElement===Je("enter")&&Je("transport").focus({preventScroll:!0}));let B=P?"Pause":"Play";Je("transport").querySelector("span").textContent=B,Je("transport").setAttribute("aria-label",B),Je("sound").setAttribute("aria-label",L?"Play muted":"Sound"),L?Je("sound").removeAttribute("aria-pressed"):Je("sound").setAttribute("aria-pressed",String(R)),Je("sound").querySelector("span").textContent=L?"Play muted":R?"Sound on":"Sound off",c=-1,a=!0}let g=fy(e,p,gu,d,Ui);Je("release").addEventListener("openchangecomplete",M=>{M.detail.value&&Ui("download-open")}),Ni("share",async()=>{let{kit:M,beat:C}=g.state;await vy(e.kits[M],e.beats[C],gu)&&Ui("share")}),h=ay(Ts,g,()=>{c=-1,a=!0}),h.name(u),uP(g);function y(){let M=Ts.clientWidth<Ts.clientHeight;M!==l&&(l=M,s=uy(l)),r.resize(l,document.querySelector("header").getBoundingClientRect().bottom,Je("playback").getBoundingClientRect().top),c=-1,a=!0}try{let{stage:M}=await Promise.resolve().then(()=>(Vb(),zb));r=M(Je("stage"),h)}catch(M){console.warn("Using the flat display",M),r=Wb(h)}Je("stage").addEventListener("webglcontextlost",()=>{r=Wb(h),y()}),y(),new ResizeObserver(y).observe(Ts);let f=_b(document.documentElement,()=>{a=!0},Je("stage").hidden?void 0:Je("tilt"),gu),m=dP(),v=matchMedia("(prefers-reduced-motion: reduce)");v.addEventListener("change",()=>{a=!0});let x=Je("stage"),_=-1/0;function S(M){let{frame:C,bands:P}=g.read(),{waiting:R,kit:L,playing:q}=g.state,V=R&&!x.hidden&&!v.matches&&M-_>=1e3/24;if(P&&(a||C!==c||V)){if(R&&(_=M),a=!1,c!==C){u.mix=g.mix;let Y=u.moves.findLast(([ne])=>ne<=C*1470+735);h.values(Y),o=s(u,L,C,P,Y,R)}c=C;let ie=m(M),B=r.draw(o,u,C,L*u.samples/44100+C/30,f(M),M,q,ie,R);(ie.starting||B&&!q)&&(a=!0)}requestAnimationFrame(S)}requestAnimationFrame(S)}pP().catch(t=>{Ui("load-error"),console.error(t),gu("Could not load DRMS. Reload to retry.")});
