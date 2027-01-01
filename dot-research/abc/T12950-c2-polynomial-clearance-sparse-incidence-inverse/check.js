// Exact integer coordinates and squared distances. Dyadic charts, physical radial
// core and stereographic palette margins are tested without floating point.
let seed=0x17c0f5ab>>>0,assertions=0,stocks=0,clusters=0,queries=0,missed=0,deepQ=0,contrib=0,coreChecks=0,chartEntries=0,paletteChecks=0,zeroClusters=0,maxCells=0,maxBit=0,maxLogReg=0;
function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function ri(a,b){return BigInt(a+rng()%(b-a+1));}
function sum(a){return a.reduce((x,y)=>x+y,0n);}
function abs(a){return a<0n?-a:a;}
function norm(a){return sum(a.map(x=>x*x));}
function sub(a,b){return a.map((x,i)=>x-b[i]);}
function d2(a,b){return norm(sub(a,b));}
function ok(v){assertions++;if(!v)throw Error("check "+assertions);}
function gcd(a,b){while(b){let t=a%b;a=b;b=t;}return a;}
function lcm(a,b){return a/gcd(a,b)*b;}
function floorDiv(a,b){let q=a/b;if(a<0n&&a%b!==0n)q--;return q;}
function ceilPow2(x){let s=1n;while(s<x)s*=2n;return s;}
function greedy(P,h){
 let rem=P.map((_,i)=>i),C=[];
 while(rem.length>=h){
  let best=null,rep=-1;
  for(let i of rem){
   let ds=rem.map(j=>d2(P[i],P[j])).sort((a,b)=>a<b?-1:a>b?1:0);
   let rr=ds[h-1];
   if(best===null||rr<best){best=rr;rep=i;}
  }
  let S=[],T=[];
  for(let i of rem)(d2(P[i],P[rep])<=4n*best?S:T).push(i);
  ok(S.length>=h && S.includes(rep));
  ok(T.every(i=>d2(P[i],P[rep])>4n*best));
  C.push({rep,r2:best,S});rem=T;clusters++;
  if(best===0n)zeroClusters++;
 }
 ok(C.length*h<=P.length);
 ok(sum(C.map(c=>BigInt(c.S.length)))+BigInt(rem.length)===BigInt(P.length));
 return C;
}

let charge=0,localize=0,roundedChecks=0,roundedIn=0,deepRound=0,outRound=0,duplicateRound=0,chargePairs=0,robustQueries=0,associationChecks=0;
function roundChart(P,S,O2,L,etaDen){
 let G=4096n*etaDen,H=ceilPow2(4n*BigInt(P.length)+4n),F=G*H;
 let M=new Map,out=new Map,used=new Set;
 for(let id of S){
  let X=P[id].map((x,i)=>2n*x-O2[i]),q=X.map(x=>floorDiv(2n*G*x+L,2n*L)),key=q.join(",");
  let j=M.get(key)||0;M.set(key,j+1);if(j)duplicateRound++;
  let num=q.map((x,i)=>x*H+(i===0?BigInt(j):0n));
  ok(!used.has(num.join(",")));used.add(num.join(","));
  // displacement normalized squared <= eta²/1000² (stricter by chosen G).
  let v=norm(num.map((x,i)=>L*x-F*X[i]));ok(v*etaDen*etaDen*1000000n<=L*L*F*F);
  out.set(id,num);
 }
 return {out,F};
}
function test2(P,C,h,k,cen,r,j,charges){
 queries++;let E=1n<<BigInt(j),r2=r*r,phys=P.map(x=>d2(x,cen));
 let deep=phys.map(x=>x*E*E<=(E-1n)**2n*r2),nd=deep.filter(Boolean).length;
 if(nd<k)return;robustQueries++;
 let remaining=nd,early=[],earlyN=0;
 for(let ci=0;ci<C.length;ci++){
  if(remaining<h)break;
  let c=C[ci],S=c.S.filter(i=>deep[i]);remaining-=S.length;
  ok(c.r2<=4n*r2);
  if(S.length){
   if(16n*c.r2*E*E<r2){
    charge++;ok(c.S.every(i=>phys[i]<r2));
    if(!charges.has(ci)) charges.set(ci,[]);
    for(let prev of charges.get(ci)){ok(c.S.every(i=>prev[i]<prev.r2));chargePairs++;}
    phys.r2=r2;charges.get(ci).push(phys);return;
   }
   ok(c.r2>0n);early.push({ci,S});earlyN+=S.length;contrib++;
  }
 }
 ok(remaining<h&&earlyN>=nd-(h-1));
 let s=ceilPow2(r),M=new Map;
 for(let ci=0;ci<C.length;ci++){
  let c=C[ci];if(c.r2===0n||4n*s*s<c.r2||s*s>64n*c.r2*E*E)continue;
  let q=P[c.rep].map(x=>floorDiv(x,s)),key=q.join(",");
  if(!M.has(key))M.set(key,{q,S:[],ci:[]});
  let A=M.get(key);A.S.push(...c.S);A.ci.push(ci);
 }
 let cells=new Set;
 for(let {ci,S}of early){
  let c=C[ci],rep=P[c.rep];ok(d2(rep,cen)<=25n*r2&&4n*s*s>=c.r2&&s*s<=64n*c.r2*E*E);
  let key=rep.map(x=>floorDiv(x,s)).join(",");ok(M.has(key)&&M.get(key).ci.includes(ci));cells.add(key);
 }
 ok(cells.size>0&&cells.size<=12**3);
 let best=null,maxCnt=0;
 for(let key of cells){let A=M.get(key),cnt=A.S.filter(i=>deep[i]).length;if(cnt>maxCnt){maxCnt=cnt;best=A;}}
 ok(maxCnt*cells.size>=earlyN);localize++;
 let O2=best.q.map(x=>(2n*x+1n)*s),L=12n*s;
 for(let id of best.S)ok(norm(P[id].map((x,i)=>2n*x-O2[i]))<=L*L);
 let {out,F}=roundChart(P,best.S,O2,L,E),Y=cen.map((x,i)=>2n*x-O2[i]),R=2n*r;
 for(let id of best.S){
  let num=out.get(id),dnum=norm(num.map((x,i)=>L*x-F*Y[i])),g=R*R*(2n*E-1n)**2n*F*F-4n*E*E*dnum;
  roundedChecks++;if(g>0n)roundedIn++;
  if(deep[id]){ok(g>0n);deepRound++;}
  if(phys[id]>=r2){ok(g<0n);outRound++;}
 }
}
// Stretched radial clusters from 238 with actual chart-localizing queries.
for(let h of [3,5,7,9])for(let e of [12,40,120]){
 let m=12,k=4*h,D=1n;
 for(let a=0;a<m;a++)D=lcm(D,BigInt(m*m+a*a));
 let r=D*(1n<<BigInt(e)),L=4n*D,dr=D,P=[];
 for(let a=0;a<m;a++){
  let d=BigInt(m*m+a*a),vx=BigInt(m*m-a*a),vy=BigInt(2*m*a);
  for(let j=-(h-1)/2;j<=(h-1)/2;j++){let t=r+dr+BigInt(j)*L;P.push([t/d*vx,t/d*vy,0n]);}
 }
 let C=greedy(P,h),charges=new Map;stocks++;
 let before=localize;test2(P,C,h,k,[0n,0n,0n],r,e-1,charges);ok(localize===before+1);
 // Very large balls charge tiny clusters.
 test2(P,C,h,k,[0n,0n,0n],r*2n,2,charges);
 test2(P,C,h,k,[0n,0n,0n],r*3n,2,charges);
}
for(let b=0;b<60;b++){
 let P=[],scale=1n<<BigInt(b%10);
 for(let i=0;i<80;i++){let q=[ri(-30,30)*scale+BigInt(i),ri(-30,30)*scale,ri(-30,30)*scale];P.push(q);}
 let k=8+Number(ri(0,12)),h=Math.ceil(k/4),C=greedy(P,h),charges=new Map;stocks++;
 for(let j of [2,4,8,20])for(let t=0;t<30;t++)test2(P,C,h,k,[ri(-25,25)*scale,ri(-25,25)*scale,ri(-25,25)*scale],ri(5,40)*scale,j,charges);
}
// Distinct short-bit rounding of many almost-coincident physical labels.
{
 let P=Array.from({length:127},(_,i)=>[BigInt(i-63),BigInt(i%3),0n]);
 let before=duplicateRound;roundChart(P,P.map((_,i)=>i),[0n,0n,0n],1n<<120n,1n<<20n);ok(duplicateRound-before===126);
}
// Association counting for a finite linear source-line family, with duplicated
// target labels and many-to-many but bounded forward/reverse links.
{
 let V=[];for(let i=0;i<8;i++)for(let j=0;j<60;j++)V.push([i,j]);
 let E=[];for(let b=0;b<5;b++)for(let c=0;c<20;c++){let x=[];for(let i=0;i<8;i++)x.push(60*i+b*i+c);E.push(new Set(x));}
 let arr=E.map(e=>[...e]),A=[];
 for(let v=0;v<V.length;v++){A.push([v]);if(v%60!==59)A.push([v,v+1]);}
 let rev=new Array(V.length).fill(0);for(let a of A)for(let v of a)rev[v]++;
 let fwd=Math.max(...A.map(x=>x.length)),back=Math.max(...rev);
 let target=E.map(e=>new Set(A.map((a,i)=>a.some(x=>e.has(x))?i:-1).filter(x=>x!==-1)));
 let thresh=2*back+1,need=Math.ceil(thresh/back);
 function bin(n){return n*(n-1)/2;}
 for(let u=0;u<E.length;u++){
  let U=new Set;for(let x of target[u])for(let v of A[x])U.add(v);
  let near=0;
  for(let v=0;v<E.length;v++){
   let inter=[...target[u]].filter(x=>target[v].has(x)).length;
   if(inter>=thresh){near++;ok([...E[v]].filter(x=>U.has(x)).length>=need);associationChecks++;}
  }
  ok(near*bin(need)<=bin(U.size));ok(U.size<=fwd*back*8);
 }
}
console.log(JSON.stringify({stocks,clusters,queries,robustQueries,charge,chargePairs,localize,contrib,roundedChecks,roundedIn,deepRound,outRound,duplicateRound,associationChecks,assertions},null,2));
