"use strict";
const P=[[-128,-43,-231],[-45,101,56],[-403,-139,-124],[-98,-429,512],[-30,440,-120],[-2,-27,31],[-512,261,512],[140,-144,-40],[-80,-29,50],[512,50,-98],[-40,-101,-5],[253,-28,-422],[164,140,196],[67,51,-23],[102,-333,-31],[-41,80,-110]],coeff=[[-70,549,317,-575,558],[-272,-908,235,-307,20],[-6,229,-771,85,628],[-8,414,-331,429,764],[-76,175,167,-488,334],[-106,-426,-731,137,551],[-91,-218,-44,-951,294],[-220,-781,164,-499,337],[25,375,261,-552,731],[-68,-50,722,-581,426],[8,-18,222,314,949],[-275,-367,362,-788,296],[-84,-300,-493,531,653],[55,-17,-129,541,858],[-343,290,-264,882,20],[-384,-666,258,625,20],[-349,197,-907,248,68],[-438,131,-560,724,35],[-19,609,-257,-355,697],[-113,561,-399,-30,749],[2,-330,50,-211,945],[-251,59,580,743,306],[-354,-151,207,678,210],[-251,49,-818,-190,500],[-10,303,-287,-597,719],[-71,142,-412,-673,633],[-81,-170,-230,-755,624],[-220,-482,-235,-573,620],[-66,592,-240,637,481],[-139,99,-727,-517,473],[-7,628,285,-125,746],[-42,-392,524,38,785],[-53,-118,684,198,724],[-152,35,375,725,598],[-195,-163,-750,-539,357],[-107,339,724,-232,505],[-276,-208,733,-608,150],[-133,-476,839,-149,279],[-157,-318,861,-116,409],[-315,247,-626,-618,339],[-238,-75,-702,-644,281],[-398,449,-145,-734,309],[-71,-34,-115,-124,20],[-298,-901,46,151,351],[-16,-616,85,-153,799],[-14,-610,445,160,673],[-72,-386,-79,435,836],[-122,-219,-429,815,360],[-42,-719,92,-116,700],[-498,805,375,-56,96],[-452,733,-304,442,49],[-101,-770,-246,24,619],[-94,23,627,397,698],[-391,594,182,712,53],[-364,662,-138,670,68]],D=512n;
let assertions=0;function ok(v){if(!v)throw Error("assertion "+assertions);assertions++;}
const fd=(a,b,n)=>a===b?0:n-31+Math.clz32(a^b);
function rev(s,n){let y=0;for(let j=0;j<n;j++)y=y*2+((s>>j)&1);return y;}
function trace(n,x,y,L){let N=1<<n,ans=[];for(let s=0;s<N;s++){let t=rev(s,n),i=fd(s,x,n),j=fd(t,y,n);if(i>0&&j>0&&i+j===L&&((s>x)===(t>y)))ans.push(s);}return ans;}
let traces=[],used=new Map;
for(let L=2;L<=4;L++)for(let x=0;x<(1<<L);x++)for(let y=0;y<(1<<L);y++){
 let s=trace(4,x<<(4-L),y<<(4-L),L),key=s.join(",");
 if(s.length&&!used.has(key)){used.set(key,traces.length);traces.push(s);}
}
ok(traces.length===55&&coeff.length===55);
ok(new Set(P.map(x=>x.join(","))).size===16);
let min=null,physicalSigns=0;
for(let i=0;i<coeff.length;i++){
 let[a,b,c,d,e]=coeff[i].map(BigInt),t=new Set(traces[i]);
 ok(e>0n&&4n*a*e+b*b+c*c+d*d>0n);
 for(let s=0;s<P.length;s++){
  let[X,Y,Z]=P[s].map(BigInt),f=a*D*D+D*(b*X+c*Y+d*Z)-e*(X*X+Y*Y+Z*Z),r=(t.has(s)?1n:-1n)*f;
  ok(r>0n);physicalSigns++;if(min===null||r<min)min=r;
 }
}
ok(min===188488n);
let masks=traces.map(t=>t.reduce((m,s)=>m|(1<<s),0)),hitting=[];
for(let k=1;k<=4;k++){let es=masks.filter((_,i)=>traces[i].length>=k);let best=17,wit=0;for(let m=0;m<65536;m++){
 let p=m,c=0;while(p&&c<best){p&=p-1;c++;}if(c>=best)continue;
 if(es.every(e=>(e&m)!==0)){best=c;wit=m;}
 }
 hitting.push({k,edges:es.length,tau:best,witness:wit});}
ok(hitting.map(x=>x.tau).join(",")==="14,9,4,3");
let recursivePairs=0;
for(let n=1;n<=7;n++)for(let x=0;x<(1<<(n+1));x++)for(let y=0;y<(1<<(n+1));y++){
 let bit=x>>n,xp=x&((1<<n)-1),yp=y>>1;
 let a=trace(n+1,x,y,n+1),b=trace(n,xp,yp,n).map(v=>(bit<<n)|v);
 if(bit===(yp&1))b.push(((1-bit)<<n)|rev(yp^1,n));
 b.sort((a,b)=>a-b);ok(a.join(",")===b.join(","));recursivePairs++;
}
console.log(JSON.stringify({traces:traces.length,physicalSigns,minPowerNumerator:min.toString(),hitting,recursivePairs,assertions}));
