// Packet 288: exact nonconvex tangent union Lorentz-product controls.
let assertions=0,highBanks=0,highCandidates=0,maxTies=0,productChecks=0,cancellationChecks=0,reverseDots=0,boostChecks=0,nullChecks=0,lowBanks=0,lowChecks=0,packingPairs=0;
function ok(x,m){assertions++;if(!x)throw Error(m)}
const abs=x=>x<0n?-x:x;
function gcd(x,y){x=abs(x);y=abs(y);while(y){let t=x%y;x=y;y=t}return x||1n}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a);
const cmp=(a,b)=>{let z=a[0]*b[1]-b[0]*a[1];return z<0n?-1:z===0n?0:1};
const sum=X=>X.reduce(add,R(0));
const mix=(a,b,t)=>a.map((x,i)=>add(mul(sub(R(1),t),x),mul(t,b[i])));


const z=R(0),one=R(1),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),vecsub=(a,b)=>a.map((x,i)=>sub(x,b[i])),vecadd=(a,b)=>a.map((x,i)=>add(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),norm2=a=>dot(a,a),dist2=(a,b)=>norm2(vecsub(a,b)),zero=d=>Array(d).fill(z),unit=(d,i)=>Array.from({length:d},(_,j)=>R(i===j?1:0));
const absR=a=>a[0]<0n?neg(a):a,lc=(a,b)=>a/gcd(a,b)*b;
function vecEq(a,b,m){a.forEach((x,i)=>ok(cmp(x,b[i])===0,m))}
function floorR(a){let q=a[0]/a[1];return a[0]<0n&&a[0]%a[1]!==0n?q-1n:q}
function det(A){
 let M=A.map(r=>r.slice()),n=M.length,prev=1n,sgn=1n;
 for(let k=0;k<n-1;k++){
  let j=k;while(j<n&&M[j][k]===0n)j++;if(j===n)return 0n;
  if(j!==k){[M[j],M[k]]=[M[k],M[j]];sgn=-sgn}
  const p=M[k][k];
  for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/prev;
  for(let i=k+1;i<n;i++)M[i][k]=0n;prev=p;
 }
 return sgn*M[n-1][n-1];
}
function* choose(n,k,j=0,s=[]){if(k===0){yield s;return}for(let i=j;i<=n-k;i++)yield*choose(n,k-1,i+1,[...s,i]);}
function intRow(row,b){const X=[...row,b],D=X.reduce((a,v)=>lc(a,v[1]),1n);return X.map(v=>v[0]*(D/v[1]));}
function rref(A,d){
 let M=A.map(a=>a.slice()),piv=[],i=0;
 for(let j=0;j<d&&i<M.length;j++){
  let k=i;while(k<M.length&&cmp(M[k][j],z)===0)k++;
  if(k===M.length)continue;[M[k],M[i]]=[M[i],M[k]];
  M[i]=scale(M[i],div(one,M[i][j]));
  for(let l=0;l<M.length;l++)if(l!==i)M[l]=vecsub(M[l],scale(M[i],M[l][j]));
  piv.push(j);i++;
 }
 return {M,piv,rank:i};
}
function nullVec(A,d){const rr=rref(A,d),j=Array.from({length:d},(_,i)=>i).find(i=>!rr.piv.includes(i)),w=unit(d,j);rr.piv.forEach((k,i)=>w[k]=neg(rr.M[i][j]));return w;}
function fea(A,c){return A.every(([a,b])=>cmp(dot(a,c),b)<=0)}

function stereo(x){let s=norm2(x),h=add(one,s);return [...scale(x,div(R(2),h)),div(sub(s,one),h)]}
function rot(v,i,j,t){const w=v.slice(),cs=div(sub(one,sq(t)),add(one,sq(t))),sn=div(mul(R(2),t),add(one,sq(t)));w[i]=sub(mul(cs,v[i]),mul(sn,v[j]));w[j]=add(mul(sn,v[i]),mul(cs,v[j]));return w;}
function pow2(k){return k>=0?R(2n**BigInt(k)):R(1n,2n**BigInt(-k));}
function Qop(w,y){return vecsub(scale(w,mul(R(2),dot(w,y))),y)}

const L=(w,x)=>dot(x,Qop(w,x)),pair=(w,x,y)=>dot(x,Qop(w,y));
function tangentFrame(w){
 const e=unit(w.length,0),q=vecsub(e,w),den=sub(one,w[0]);
 return Array.from({length:w.length-1},(_,i)=>{const v=unit(w.length,i+1);return cmp(den,z)===0?v:vecsub(v,scale(q,div(dot(q,v),den)));});
}
function boost(w,t,x,rho){
 const a=div(add(one,sq(rho)),sub(one,sq(rho))),b=div(mul(R(2),rho),sub(one,sq(rho))),c=dot(w,x),d=dot(t,x);
 return vecadd(x,vecadd(scale(w,add(mul(sub(a,one),c),mul(b,d))),scale(t,add(mul(sub(a,one),d),mul(b,c)))));
}
function maximum(C,w,rayCone=true){
 let best=null,out=[];
 for(let a of C){if(cmp(dot(w,a),z)<=0||cmp(L(w,a),z)<=0)continue;let p=L(w,a);
 if(best===null||cmp(p,best)>0){best=p;out=[a];}else if(cmp(p,best)===0)out.push(a);}
 ok(best!==null,"actual finite nonconvex positive candidate");return out;
}
let seed=882341;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
for(let d=2;d<=6;d++)for(let [angle,M] of [[R(1,4),100000n],[R(5,13),10000000n],[R(414,1000),10n**13n]]){
 const cs=div(sub(one,sq(angle)),add(one,sq(angle))),sn=div(mul(R(2),angle),add(one,sq(angle)));
 const w=[cs,sn,...Array(d-2).fill(z)],u=unit(d,0),kappa=sub(sq(cs),sq(sn)),sin=mul(R(2),mul(cs,sn)),n=[kappa,sin,...Array(d-2).fill(z)];
 const t=sub(div(sn,cs),R(1n,M)),ps=div(mul(R(2),t),add(one,sq(t))),pc=div(sub(one,sq(t)),add(one,sq(t))),eta=div(ps,sin);
 const gamma=sub(one,sq(eta)),l=add(mul(sq(eta),kappa),mul(eta,pc)),zz=vecadd(scale(u,gamma),scale(n,l)),z2=norm2(zz),h=dot(u,zz);
 ok(cmp(norm2(vecsub(zz,u)),sq(eta))===0&&cmp(z2,h)>=0,"actual outer root of individual shrunk ball");
 ok(cmp(sq(h),mul(R(4096),mul(gamma,z2)))>0,"high-alignment target");
 ok(cmp(norm2(w),one)===0&&cmp(L(w,u),kappa)===0&&cmp(pair(w,u,n),one)===0,"exact midpoint quadratic pair");
 for(let rep=0;rep<10;rep++){
  let S=1n<<7n,wp,idx=rep%d,jdx=(rep+1)%d;
  do{wp=rot(w,idx,jdx,R(rep%2?1n:-1n,S));S*=2n;}while(cmp(norm2(vecsub(w,wp)),div(gamma,R(128*128)))>0);
  const D=dist2(w,wp),Lu=L(wp,u),Ln=L(wp,n),C=pair(wp,u,n);
  ok(cmp(Lu,z)>0&&cmp(Ln,z)>0&&cmp(L(wp,zz),z)>0&&cmp(dot(wp,zz),z)>0,"actual future cone u,n,v");
  const du=sub(Lu,kappa),dn=sub(Ln,kappa);
  ok(cmp(sq(du),mul(R(36),D))<=0&&cmp(sq(dn),mul(R(36),D))<=0,"individual linear perturbations");
  ok(cmp(absR(add(du,dn)),mul(R(4),D))<=0,"midpoint first-order cancellation");
  ok(cmp(absR(sub(C,one)),mul(R(4),D))<=0,"pair cross quadratic cancellation");cancellationChecks++;
  ok(cmp(mul(Lu,Ln),sub(sq(kappa),mul(R(40),D)))>=0,"actual Lorentz product bound");
  ok(cmp(mul(Lu,L(wp,zz)),sub(sq(h),div(mul(gamma,z2),R(32))))>=0,"scaled exact product loss");productChecks++;
  const F=tangentFrame(wp),stock=[u];
  for(let i=0;i<d-1;i++){
   const v=F[i];ok(cmp(norm2(v),one)===0&&cmp(dot(v,wp),z)===0,"actual rational midpoint tangent");
   const ray=vecadd(wp,v);ok(cmp(L(wp,ray),z)===0&&cmp(dot(ray,zz),z)>0,"null recession strictly positive dot");nullChecks++;
   for(let rho of [R(1,3),R(-1,3),sub(one,pow2(-40)),neg(sub(one,pow2(-50)))]){
    const a=boost(wp,v,u,rho);ok(cmp(L(wp,a),Lu)===0&&cmp(dot(wp,a),z)>0,"arbitrary distant boost equal Lorentz value");boostChecks++;
    stock.push(a);
   }
  }
  // Unrelated centers, possibly outside the future cone, and occasionally a slightly higher value.
  for(let i=0;i<8;i++)stock.push(scale(stereo(Array.from({length:d-1},()=>R((rand()%41)-20,11))),pow2((rand()%37)-18)));
  if(rep%2)stock.push(scale(stock[stock.length>2?2:0],R(10001,10000)));
  for(let a of stock)if(cmp(dot(wp,a),z)>0&&cmp(L(wp,a),z)>=0){
   const q=dot(a,zz);ok(cmp(q,z)>0&&cmp(sq(q),mul(L(wp,a),L(wp,zz)))>=0,"Euclidean reverse Cauchy actual nonconvex center");reverseDots++;
  }
  const vals=maximum(stock,wp);highBanks++;highCandidates+=stock.length;maxTies+=vals.length;
  for(let a of vals)ok(cmp(mul(R(2),dot(a,zz)),z2)>0,"any finite nonconvex maximizer covers outer radial limit strictly");
 }
}
for(let d=2;d<=5;d++)for(let e of [2,7,12,20]){
 const t=pow2(-e),eps=div(mul(R(2),t),add(one,sq(t))),gamma=sq(eps),alpha=div(eps,R(8192)),u=unit(d,0);
 const w=rot(u,0,1,div(alpha,R(8))),C=[u];
 for(let j=0;j<20;j++){
  const a=scale(rot(w,0,(j%(d-1))+1,mul(div(alpha,R(8)),R((rand()%19)-9,9))),pow2((rand()%31)-15));C.push(a);
 }
 const max=maximum(C,w);
 for(let f of [1,4,16]){
  let q=mul(eps,R(f)),k=div(mul(R(2),q),add(one,sq(q)));if(cmp(k,eps)<=0||cmp(k,mul(R(64),eps))>0)continue;
  const v=[k,div(sub(one,sq(q)),add(one,sq(q))),...Array(d-2).fill(z)];
  ok(cmp(norm2(v),one)===0,"actual low radial unit");
  for(let a of max){const loss=sub(k,dot(a,v));ok(cmp(loss,mul(R(3),alpha))<=0&&cmp(loss,div(gamma,mul(R(4),k)))<0,"low nonconvex norm palette margin");lowChecks++;}
  lowBanks++;
 }
}
// Simple finite packing obstruction: cardinality in a fixed rational arc.
const delta=R(1,10000),eta=sub(one,delta),Y=Array.from({length:40},(_,i)=>stereo([R(i,30)]));
for(let [i,j] of choose(Y.length,2)){const a=Y[i],y=Y[j];if(cmp(dist2(a,y),delta)>0){const z0=scale(y,add(one,eta));ok(cmp(mul(R(2),dot(a,z0)),norm2(z0))<0,"other separated unit center cannot cover closed radial limit");packingPairs++;}}
console.log(JSON.stringify({scope:"288 arbitrary nonconvex tangent union, exact Lorentz midpoint product, finite-stock boosts and null-ray controls",highBanks,highCandidates,maxTies,productChecks,cancellationChecks,reverseDots,boostChecks,nullChecks,lowBanks,lowChecks,packingPairs,assertions}));
