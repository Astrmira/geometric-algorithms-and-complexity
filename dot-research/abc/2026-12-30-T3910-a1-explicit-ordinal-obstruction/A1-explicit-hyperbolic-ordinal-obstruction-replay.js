"use strict";
// Exact source algebra, bounded macro orbit samples, algebraic equal-distance link controls.
const gcd=(a,b)=>{if(a<0n)a=-a;while(b)[a,b]=[b,a%b];return a};
function R(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero den");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,cmp=(a,b)=>sg(sub(a,b)),Z=R(0),O=R(1),str=a=>a.map(String).join("/");
const sq=a=>mul(a,a),abs=a=>sg(a)<0?neg(a):a,pow=(a,n)=>R(a[0]**BigInt(n),a[1]**BigInt(n)),ceil=a=>(a[0]+a[1]-1n)/a[1];
const vd=(a,b)=>a.map((x,i)=>sub(x,b[i])),va=(a,b)=>a.map((x,i)=>add(x,b[i])),sc=(a,s)=>a.map(x=>mul(x,s)),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const Lor=(a,b)=>sub(mul(a[0],b[0]),dot(a.slice(1),b.slice(1)));
function half(x,y){let v=add(sq(x),sq(y)),den=mul(R(2),y);return[div(add(v,O),den),div(x,y),div(sub(v,O),den)]}
const Cosh=(p,q)=>Lor(half(...p),half(...q));
const cross=(a,b)=>[sub(mul(a[1],b[2]),mul(a[2],b[1])),sub(mul(a[2],b[0]),mul(a[0],b[2])),sub(mul(a[0],b[1]),mul(a[1],b[0]))];
function algSign(a,b,z){const x=sg(a),y=sg(b);if(!x)return y;if(!y||x===y)return x;const c=cmp(sq(a),mul(sq(b),z));return c===0?0:(c>0?x:y)}
function tieLink(a,b,C,bound){const x=half(...a),y=half(...b),g=Lor(x,y);if(cmp(g,O)<=0||cmp(g,sub(mul(R(2),sq(C)),O))>=0)throw Error("invalid step");
 const m=sc(va(x,y),div(C,add(O,g))),u=cross([x[0],neg(x[1]),neg(x[2])],[y[0],neg(y[1]),neg(y[2])]),nu=Lor(u,u),nm=Lor(m,m),z=div(sub(nm,O),neg(nu));
 if(sg(nu)>=0||sg(z)<=0||sg(Lor(m,u))||sg(Lor(x,u))||sg(Lor(y,u))||cmp(Lor(m,x),C)||cmp(Lor(m,y),C)||cmp(add(nm,mul(z,nu)),O))throw Error("algebraic equal link");
 if(algSign(m[0],u[0],z)<=0||algSign(sub(m[0],bound),u[0],z)>=0)throw Error("link outside physical ball");
 return {radicand:str(z),a:m.map(str),b:u.map(str)}}
function egcd(a,b){if(!b)return [a,1n,0n];const[g,x,y]=egcd(b,a%b);return[g,y,x-a/b*y]}
const mod=(a,m)=>((a%m)+m)%m;
let seed=4823761;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)|0;return BigInt(seed>>>0)}
const banks=[];
for(const D of [1,2,3,5,8])for(const radius of [R(1,10),R(1),R(10)]){
 const rho=cmp(div(radius,R(100)),R(1,10))<0?div(radius,R(100)):R(1,10),K=3*D+3,q=ceil(div(R(4*K),rho)),p=q+1n,s=R(p,q),M=p**BigInt(D)+2n,J=ceil(div(mul(R(2n*M*BigInt(K)),add(O,rho)),rho)),t=R(1,J),H0=J*(p*q)**BigInt(K);
 if(cmp(pow(s,K),add(O,rho))>0)throw Error("dilation bound");
 const A=(x,m=1)=>sc(x,m===1?s:div(O,s)),T=(x,m=1n)=>[add(x[0],mul(t,R(m))),x[1]],orig=[Z,O],sourceBound=add(O,div(sq(radius),R(128)));
 let wordSamples=0,wordChecks=0,relations=0;
 for(let k=0;k<120;k++){let x=orig;
 for(let j=0;j<K;j++){let type=Number(rnd()%3n);if(type===0)x=A(x);else if(type===1)x=A(x,-1);else{x=T(x,((2n*M+1n)*rnd()/(1n<<32n))-M)}
 if(cmp(abs(x[0]),rho)>0||cmp(x[1],add(O,rho))>0||cmp(x[1],div(O,add(O,rho)))<0||x.some(v=>H0%v[1]!==0n)||cmp(Cosh(orig,x),sourceBound)>=0)throw Error("bounded sample");wordChecks++}
 if(!A(T(A(x,-1),q)).every((r,i)=>!cmp(r,T(x,p)[i])))throw Error("source relation");relations++;wordSamples++}
 let cycles=0,cycleRelations=0;for(let k=1;k<=D;k++){const n=p**BigInt(k)-q**BigInt(k);if(n>=p**BigInt(k)||n<1n)throw Error("factor");if(n===1n){cycles++;continue}
 const[g,inv]=egcd(p,n);if(g!==1n)throw Error("coprime exponents");
 for(let j=0;j<8;j++){let e=mod(rnd(),n),a=e;for(let l=0;l<k;l++){const b=mod(q*inv*e,n);if(mod(q*e-p*b,n)!==0n)throw Error("cycle relation");e=b;cycleRelations++}if(e!==a)throw Error("cycle closure");cycles++}}
 function partitions(n,lo=1){if(!n)return [[]];let out=[];for(let k=lo;k<=n;k++)for(const p of partitions(n-k,k))out.push([k,...p]);return out}
 let partitionChecks=0;for(let m=1;m<=D;m++)for(let ks of partitions(m)){let prod=ks.reduce((s,k)=>s*(p**BigInt(k)-q**BigInt(k)),1n);if(prod>p**BigInt(D))throw Error("actual order");partitionChecks++}
 const y=T(orig,M),C=Cosh(orig,y),links=[];for(const g of [A,x=>T(x)]){const end=g(orig);let m=1;while(true){let ok=true;for(let i=0;i<m;i++){const a=va(orig,sc(vd(end,orig),R(i,m))),b=va(orig,sc(vd(end,orig),R(i+1,m)));if(cmp(Cosh(a,b),sub(mul(R(2),sq(C)),O))>=0){ok=false;break}}if(ok)break;m*=2;if(m>10000)throw Error("steps")}
 for(let i=0;i<m;i++){const a=va(orig,sc(vd(end,orig),R(i,m))),b=va(orig,sc(vd(end,orig),R(i+1,m)));links.push(tieLink(a,b,C,add(O,div(sq(radius),R(2)))))}
 if(cmp(Cosh(g(orig),g(y)),C))throw Error("terminal tie")}
 banks.push({D,radius:str(radius),rho:str(rho),K,p:String(p),q:String(q),M:String(M),J:String(J),denominatorBits:H0.toString(2).length,wordSamples,wordChecks,relations,cycles,cycleRelations,partitionChecks,links:links.length})
}
const stars=[];for(const u of [R(1,1000),R(1,100),R(1,10),R(1,4)]){const c=div(add(O,sq(u)),sub(O,sq(u))),s=div(mul(R(2),u),sub(O,sq(u))),cos=[O,R(1,2),R(-1,2),R(-1),R(-1,2),R(1,2)];let checks=0,min=null;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){let d=sub(sub(sq(c),mul(sq(s),cos[j-i])),c);if(sg(d)<=0)throw Error("star");if(!min||cmp(d,min)<0)min=d;checks++}if(cmp(min,div(sq(sub(c,O)),R(2))))throw Error("star exact minimum");stars.push({u:str(u),vertices:7,checks,minGap:str(min)})}
const out={banks,stars};if(typeof process!=="undefined")console.log(JSON.stringify(out,null,2));
