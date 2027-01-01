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
function registrations(C,j){
 let etaDen=1n<<BigInt(j),count=0;
 // All test physical coordinates are integers. Allow s=1/2 by using 2s integer.
 for(let c of C)if(c.r2>0n){
  let S2=1n;while(S2*S2<c.r2)S2*=2n; // 2s >= sqrt(r_C²)
  let n=0;while(S2*S2<=64n*c.r2*etaDen*etaDen){n++;S2*=2n;}
  ok(n<=j+5);
  maxLogReg=Math.max(maxLogReg,n);
  count+=n*c.S.length;
 }
 chartEntries+=count;ok(count<=(j+5)*C.reduce((s,c)=>s+c.S.length,0));
}
function chartAttrs(P,C,s,etaDen){
 let M=new Map;
 for(let ci=0;ci<C.length;ci++){
  let c=C[ci];if(c.r2===0n||4n*s*s<c.r2||s*s>16n*c.r2*etaDen*etaDen)continue;
  let q=P[c.rep].map(x=>floorDiv(x,s));
  let key=q.join(",");
  if(!M.has(key))M.set(key,{q,S:[],ci:[]});
  let A=M.get(key);A.S.push(...c.S);A.ci.push(ci);
 }
 return M;
}
function test(P,C,h,k,cen,r,j,expectMissed=false,expectK=false){
 queries++;let etaDen=1n<<BigInt(j),R2=r*r;
 let physical=P.map(x=>d2(x,cen));
 let deep=physical.map(v=>v*etaDen*etaDen<=R2*(etaDen-1n)**2n);
 let nd=deep.filter(Boolean).length;
 let isMissed=C.every(c=>physical[c.rep]>=R2);if(expectMissed)ok(isMissed);
 if(!isMissed)return;missed++;
 if(expectK)ok(nd>=k);if(nd<h)return;deepQ++;
 let remaining=nd,early=[],earlyN=0;
 for(let ci=0;ci<C.length;ci++){
  let c=C[ci];if(remaining<h)break;
  ok(c.r2<=4n*R2);
  let S=c.S.filter(x=>deep[x]);remaining-=S.length;
  if(S.length){ok(c.r2>0n);ok(4n*c.r2*etaDen*etaDen>=R2);early.push({ci,S});earlyN+=S.length;contrib++;}
 }
 ok(remaining<h && earlyN>=nd-(h-1));
 let s=ceilPow2(r);ok(s>=r&&s<2n*r);
 let A=chartAttrs(P,C,s,etaDen),cells=new Set,assigned=0;
 for(let {ci,S}of early){
  let c=C[ci],rep=P[c.rep];
  ok(d2(rep,cen)<=25n*R2);ok(4n*s*s>=c.r2);ok(s*s<=16n*c.r2*etaDen*etaDen);
  let key=rep.map(x=>floorDiv(x,s)).join(",");
  ok(A.has(key)&&A.get(key).ci.includes(ci));cells.add(key);
  let Q=A.get(key).q;let O2=Q.map(x=>(2n*x+1n)*s),L=12n*s; // ell=6s in d=3
  for(let m of c.S){ok(norm(P[m].map((x,i)=>2n*x-O2[i]))<=L*L);}
  for(let m of S){
   ok(A.get(key).S.includes(m));assigned++;coreChecks++;
   // normalized cap with doubled coordinates P,L,C,R.
   let X=P[m].map((x,i)=>2n*x-O2[i]),Y=cen.map((x,i)=>2n*x-O2[i]),R=2n*r;
   let pp=norm(X),aa=R*R-norm(Y),D=L*L+pp;
   let phi=[...X.map(x=>2n*L*x),pp-L*L];ok(norm(phi)===D*D);
   let B=aa-L*L,W=[...Y.map(y=>2n*L*y),-aa-L*L],WW=norm(W);
   ok(WW-B*B===4n*L*L*R*R);
   let F=B*D+sum(W.map((w,i)=>w*phi[i]));
   ok(F===2n*L*L*(R*R-d2(X,Y))&&F>0n);
   let v=[D,...phi.map(x=>2n*D+x)],coef=[B-2n*sum(W),...W],Sabs=sum(coef.map((x,i)=>abs(x)*v[i]));
   ok(v.every(x=>x>=D&&x<=3n*D));
   ok(sum(coef.map((x,i)=>x*v[i]))===F);
   ok(F*etaDen*100000n>=Sabs);
   // Actual normalized affine hyperplane clearance f=F/(D sqrt(WW)).
   ok(F*F*etaDen*etaDen*10000n**2n>=D*D*WW);
   paletteChecks++;
  }
 }
 ok(assigned===earlyN);ok(cells.size<=12**3);maxCells=Math.max(maxCells,cells.size);
 let maxCount=0;
 for(let key of cells){let cnt=A.get(key).S.filter(x=>deep[x]).length;maxCount=Math.max(maxCount,cnt);}
 ok(maxCount*cells.size>=earlyN);
}
for(let h of [3,5,7,9])for(let e of [12,30,80,256]){
 let m=12,k=4*h,D=1n;
 for(let a=0;a<m;a++)D=lcm(D,BigInt(m*m+a*a));
 let r=D*(1n<<BigInt(e)),L=4n*D,dr=D,P=[];
 for(let a=0;a<m;a++){
  let d=BigInt(m*m+a*a),vx=BigInt(m*m-a*a),vy=BigInt(2*m*a);
  for(let j=-(h-1)/2;j<=(h-1)/2;j++){let t=r+dr+BigInt(j)*L;ok(t%d===0n);P.push([t/d*vx,t/d*vy,0n]);}
 }
 maxBit=Math.max(maxBit,...P.flat().map(x=>abs(x).toString(2).length));
 let C=greedy(P,h);stocks++;
 ok(C.length===m);ok(C.every(x=>x.r2===(BigInt((h-1)/2)*L)**2n && x.S.length===h));
 registrations(C,e-1);
 test(P,C,h,k,[0n,0n,0n],r,e-1,true,true);
 // Extra weaker/stronger cores on the same physical family.
 test(P,C,h,k,[0n,0n,0n],r,e,true);
 test(P,C,h,k,[0n,0n,0n],r,e-2,true);
}
for(let b=0;b<70;b++){
 let P=[];for(let i=0;i<38;i++){let q=[ri(-20,20),ri(-20,20),ri(-20,20)];if(b%5===0&&i%4===0)q=[0n,0n,0n];P.push(q);}
 let h=2+Number(ri(0,6)),C=greedy(P,h);stocks++;
 for(let j of [0,2,5,12]){registrations(C,j);for(let t=0;t<24;t++)test(P,C,h,h,[ri(-25,25),ri(-25,25),ri(-25,25)],ri(1,25),j,false);}
}
console.log(JSON.stringify({stocks,clusters,queries,missed,deepQ,contrib,coreChecks,chartEntries,paletteChecks,zeroClusters,maxCells,maxBit,maxLogReg,assertions},null,2));
