function main(){
let stats={banks:0,specialPairs:0,shadowPairs:0,comparisons:0,sourceIdentities:0,targetSquares:0,parentIdentities:0,asserts:0};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),su=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mu(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],neg=a=>R(-a[0],a[1]),dot=(a,b)=>a.reduce((s,x,i)=>ad(s,mu(x,b[i])),R(0)),va=(a,b)=>a.map((x,i)=>ad(x,b[i])),vs=(a,b)=>a.map((x,i)=>su(x,b[i])),vm=(a,t)=>a.map(x=>mu(x,t)),cross=(a,b)=>su(mu(a[0],b[1]),mu(a[1],b[0])),ass=(x,s)=>{stats.asserts++;if(!x)throw Error(s)};
const eta=R(1,1000),pow=k=>{let a=R(1);for(let i=0;i<k;i++)a=mu(a,eta);return a};
const P=[[-4,0],[4,0],[0,-1],[0,20]].map(p=>p.map(x=>R(x))),Z=P.map(p=>dot(p,p)),rootSlope=[0,15],banks=[];
function solve(a,ra,b,rb){let d=cross(a,b);ass(!!d[0],"singular");return [dv(su(mu(ra,b[1]),mu(a[1],rb)),d),dv(su(mu(a[0],rb),mu(ra,b[0])),d)]}
for(let slope of rootSlope)for(let m of [2,4,8,16]){
 stats.banks++;
 let T=[],K=[],t0=[],BP=[],BZ=[],BK=[],params=[],Q=[],parent=[-1,0,1,-1],sc=[1,4,9,1],off=[0,3,8,0];
 for(let i=0;i<4;i++){
  let j=parent[i];
  if(j<0){T[i]=(i===0?[0,1]:[1,0]).map(x=>R(x));K[i]=R(i===0?slope:0);t0[i]=R(0)}
  else {T[i]=vs(BP[j],P[i]);K[i]=su(BZ[j],Z[i]);t0[i]=neg(pow(off[i]))}
  BP[i]=va(P[i],vm(T[i],t0[i]));BZ[i]=ad(ad(Z[i],mu(K[i],t0[i])),sq(t0[i]));BK[i]=ad(K[i],mu(R(2),t0[i]));
  params[i]=Array.from({length:m},(_,k)=>mu(pow(sc[i]),R(2*k-m+1)));
  Q[i]=params[i].map(s=>{let t=ad(t0[i],s),p=va(P[i],vm(T[i],t)),z=ad(ad(Z[i],mu(K[i],t)),sq(t));ass(eq(z,ad(ad(BZ[i],mu(BK[i],s)),sq(s))),"recenter z");ass(p.every((x,k)=>eq(x,ad(BP[i][k],mu(T[i][k],s)))),"recenter p");ass(j<0||t[0]<0n,"incoming parameter not negative");return {p,z,s,t}})
 }
 let bank={slope,m,ABmax:0,BCmax:0,BCgrandMax:0,shadowMax:0,shadowAnchorMax:0};
 const res=(q,g,h)=>{stats.comparisons++;return su(q.z,ad(dot(g,q.p),h))};
 for(let i of [0,1]){
  let j=i+1,pa=parent[i];
  for(let a of Q[i])for(let b of Q[j]){
   stats.specialPairs++;let C=su(sq(b.t),mu(R(2),b.t)),g=solve(T[j],ad(K[j],mu(R(2),b.t)),T[i],ad(ad(BK[i],a.s),dv(C,a.s))),h=su(b.z,dot(g,b.p)),N=[0,0,0,0];
   ass(C[0]>0n,"C nonpositive");
   let rp=null;if(pa>=0){rp=su(ad(C,su(sq(t0[i]),mu(R(2),t0[i]))),mu(su(R(1),t0[i]),ad(a.s,dv(C,a.s))));ass(rp[0]>0n,"nonpositive grandparent center");ass(eq(rp,su(BZ[pa],ad(dot(g,BP[pa]),h))),"wrong parent residual")}
   for(let l=0;l<4;l++)for(let q of Q[l]){
    let d=res(q,g,h);if(d[0]<=0n)N[l]++;
    if(l===j){stats.targetSquares++;ass(eq(d,sq(su(q.t,b.t))),"wrong target square")}
    if(l===i){stats.sourceIdentities++;ass(eq(d,mu(su(q.s,a.s),su(q.s,dv(C,a.s)))),"wrong source factor")}
    if(l===pa){stats.parentIdentities++;ass(eq(d,ad(ad(rp,mu(su(BK[pa],dot(g,T[pa])),q.s)),sq(q.s))),"wrong parent polynomial");}
   }
   ass(N[j]===1&&N[i]<=m/2&&N[i]>0,"bad half or target");ass(N[3]===0,"unexpected D");
   if(pa>=0){ass(N[pa]<=m/2,"grandparent > half");if(slope===15)ass(N[pa]===0,"aligned grandparent not excluded");bank.BCgrandMax=Math.max(bank.BCgrandMax,N[pa]);bank.BCmax=Math.max(bank.BCmax,N.reduce((s,x)=>s+x,0));}
   else bank.ABmax=Math.max(bank.ABmax,N.reduce((s,x)=>s+x,0));
  }
 }
 // Non-through shadow: tangent at B (target of A), C already strictly below g0=(0,0); D remains excluded.
 for(let b of Q[1])for(let c of Q[2]){
  stats.shadowPairs++;let rt=ad(K[1],mu(R(2),b.t)),g=vm(T[1],dv(rt,dot(T[1],T[1]))),h=su(b.z,dot(g,b.p)),C=su(sq(b.t),mu(R(2),b.t)),N=[0,0,0,0];
  for(let l=0;l<4;l++)for(let q of Q[l]){
   let d=res(q,g,h);if(d[0]<=0n)N[l]++;
   if(l===1){stats.targetSquares++;ass(eq(d,sq(su(q.t,b.t))),"shadow target square")}
   if(l===0){stats.parentIdentities++;ass(eq(d,ad(ad(C,mu(su(BK[0],dot(g,T[0])),q.s)),sq(q.s))),"shadow anchor polynomial")}
  }
  ass(N[1]===1&&N[0]<=m/2&&N[2]===m&&N[3]===0,"shadow fee");bank.shadowMax=Math.max(bank.shadowMax,N.reduce((s,x)=>s+x,0));bank.shadowAnchorMax=Math.max(bank.shadowAnchorMax,N[0]);
 }
 ass(bank.ABmax<=3*m/2+1&&bank.BCmax<=(slope===15?m/2+1:m+1)&&bank.shadowMax<=3*m/2+1,"wrong maxima");
 banks.push(bank);
}
return {stats,banks}
}
console.log(JSON.stringify(main(),null,2));