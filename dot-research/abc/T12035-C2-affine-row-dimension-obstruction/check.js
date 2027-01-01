"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));





const lt=(x,y)=>sub(x,y)[0]<0n,abs=x=>x[0]<0n?neg(x):x,le=(x,y)=>!lt(y,x);
let counts={assertions:0,targetRanks:0,robustRanks:0,actualR4Powers:0,actualStrictSigns:0,actualPrefixPowers:0,finitePatternBanks:0,wholeNeighborChecks:0,breakpointAvoidance:0,disjointShiftChecks:0,greedyShiftBound:0};
function ck(x,s){counts.assertions++;if(!x)throw Error(s)}
function rank(A){let R=A.map(r=>r.slice()),r=0;for(let j=0;j<R[0].length&&r<R.length;j++){let i=r;while(i<R.length&&R[i][j][0]===0n)i++;if(i===R.length)continue;[R[r],R[i]]=[R[i],R[r]];let p=R[r][j];R[r]=R[r].map(v=>div(v,p));for(let t=r+1;t<R.length;t++)if(R[t][j][0])R[t]=minus(R[t],scale(R[r],R[t][j]));r++;}return r}
const T6=[[0,0],[1,0],[2,0],[0,1],[1,1],[0,2]].map(a=>a.map(x=>F(x)));
const perms=a=>a.length<=1?[a]:a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p]));
const rset=[Z,F(1,2n**128n),F(1,10000),F(1,2),F(9999,10000),O];
let seed=12797;function ri(n){seed=(1664525*seed+1013904223)>>>0;return seed%n}
for(let xs of [ [Z,F(1,2),O],[F(1,16),F(5,16),F(13,16)],[Z,F(1,4),F(1,2)]])
for(let x of perms(xs))for(let r1 of rset)for(let r2 of rset){
 let m=x.map(u=>T6.map(([b,c])=>add(mul(u,b),c)));
 let z=[r1,r2].map((r,i)=>m[i+1].map((a,j)=>sub(sq(a),mul(r,sq(m[0][j])))));
 ck(rank([m[0].map(()=>O),m[0],m[1],...z])===5,"target rank");counts.targetRanks++;
 let e=F(1,5000),jitter=()=>mul(e,F(ri(21)-10,10));
 let q=m.map(row=>row.map(v=>add(v,jitter()))),w=m.map(row=>row.map(()=>mul(e,F(ri(11),10))));
 let zz=[r1,r2].map((r,i)=>q[i+1].map((a,j)=>sub(sub(sq(a),sq(w[i+1][j])),mul(r,sub(sq(q[0][j]),sq(w[0][j]))))));
 ck(rank([q[0].map(()=>O),q[0],q[1],...zz])===5,"rank uniform under h/s<1/4000");counts.robustRanks++;
}
function rowModel(x,y){
 let l=div(O,add(O,sq(x))),v=[mul(x,l),l],q=[mul(sub(sq(x),O),l),mul(T,mul(x,l))];
 ck(eq(norm(q),O)&&eq(norm(v),l),"row norms");
 return {P:cat(scale(v,y),scale(q,F(1,2))),l}
}
function query(b,c,w){
 let z1=neg(div(add(sub(sq(b),sq(c)),sq(w)),T)),z2=neg(mul(b,c)),C=[b,c,z1,z2],
 r2=add(add(F(1,4),norm(C)),neg(div(sub(add(sq(b),sq(c)),sq(w)),T)));
 ck(lt(Z,r2),"true positive radius");
 return {C,r2}
}
function powerQ(x,y,b,c,w,prefix=false){
 let {P,l}=rowModel(x,y),{C,r2}=query(b,c,w),p=sub(norm(minus(P,C)),r2),d=sub(y,add(mul(b,x),c)),want=mul(l,sub(sq(d),sq(w)));
 ck(eq(p,want),"actual exact R4 sphere power");counts.actualR4Powers++;
 ck((p[0]<0n)===(abs(d)[0]*w[1]<w[0]*abs(d)[1]),"actual open sign");
 if(p[0]!==0n)counts.actualStrictSigns++;
 if(prefix)counts.actualPrefixPowers++;
}
for(let x of [F(-3,2),Z,F(1,3),F(1,2),O,F(7,3)])
for(let y of [F(-2),F(1,16),F(4,9),F(1,2),O,F(3)])
for(let b of [F(-2),F(1,16),F(2,7)])
for(let c of [F(-1,2),F(1,8),O])
for(let w of [F(1,128),F(1,4),O])powerQ(x,y,b,c,w);
for(let k of [4,8])for(let M of [32,64]){
 let A=Math.floor(M/(4*k)),bits=3;
 for(let b=0;b<A;b++)for(let c of [0,Math.floor(M/4)])for(let r=0;r<=bits;r++){
  let W=F(1,BigInt(M)*2n**BigInt(r+3)),v=Math.min(1,2**r-1),nu=add(F(c,M),mul(F(2*v+1),W)),g=F(1,BigInt(M)*2n**BigInt(bits+3));
  for(let i=0;i<k;i++)for(let j of [Math.max(0,b*i+c-1),b*i+c,b*i+c+1])for(let leaf=0;leaf<2**bits;leaf++){
   let y=add(F(j,M),mul(F(2*leaf+1),g)),x=F(i);
   let want=j===b*i+c&&Math.floor(leaf/2**(bits-r))===v;
   ck(lt(abs(sub(y,add(mul(F(b,M),x),nu))),W)===want,"exact source prefix");
   powerQ(x,y,F(b,M),nu,W,true)
  }
 }
}
// Small piecewise banks, using huge but exact integer grids to independently
// extract a clean six-query box and verify required neighboring labels.
for(let k of [4n,16n,64n,128n])for(let bn of [0,1,5,25]){
 const M=2n**50n,idx=[0n,(k-1n)/2n,k-1n],xs=idx.map(i=>F(i,k-1n));
 let breakpoints=xs.map(()=>Array.from({length:bn},()=>F(ri(4096),4096)));
 // fix a small square in the allowed chart where breakpoints absent.
 // find by a rational grid inside the smaller rectangle.
 const del=F(1,4096*(3*bn+1));let B0,C0;
 found:for(let u=0;u<64;u++)for(let v=0;v<64;v++){
  let B=add(F(5,64),F(u,8192)),C=add(F(9,64),F(v,8192));
  if(xs.every((x,i)=>breakpoints[i].every(t=>lt(del,abs(sub(add(mul(B,x),C),t)))))){B0=B;C0=C;break found}
 }
 ck(B0!==undefined,"clean interior square exists in control bank");
 const floor=q=>q[0]/q[1],ceil=q=>(q[0]+q[1]-1n)/q[1];
 const db=F(k-1n,M),dc=F(1,M),Bstart=mul(db,F(ceil(div(sub(B0,div(del,F(16))),db)))),Cstart=mul(dc,F(ceil(div(sub(C0,div(del,F(16))),dc))));
 const t=floor(div(div(del,F(32)),db)),s=mul(db,F(t));
 ck(lt(F(4000,M),s),"large relative six-query scale");
 let indices=["","",""];
 for(let [bb,cc] of T6){
  const B=add(Bstart,mul(s,bb)),C=add(Cstart,mul(s,cc)),bi=div(B,db),ci=div(C,dc);
  ck(bi[1]===1n&&ci[1]===1n,"actual grid query");
  ck(lt(F(1,16),B)&&lt(B,F(1,8))&&lt(F(1,8),C)&&lt(C,F(3,16)),"source query box");
  for(let i=0;i<3;i++)for(let e of [-1n,0n,1n]){
   let j=bi[0]*idx[i]+ci[0]+e,y=F(j,M);
   ck(j>0n&&j<M-1n,"interior selected neighbor");counts.wholeNeighborChecks++;
   let signature=breakpoints[i].map(v=>lt(v,y)?"1":"0").join("");
   if(indices[i]==="")indices[i]=signature||"none";else ck(indices[i]===(signature||"none"),"all six labels plus neighbors same affine piece");
   counts.breakpointAvoidance++;
  }
 }
 counts.finitePatternBanks++;
}
// Exact greedy packing of intercept shifts: all triples, with overlap only
// through one of <=54^2 forbidden differences.
for(let k of [4,8,16])for(let t of [1,3,7]){
 const rows=[0,Math.floor((k-1)/2),k-1];
 let patterns=Array.from({length:250},(_,h)=>new Set(rows.flatMap(i=>T6.flatMap(([b,c])=>[-1,0,1].map(e=>i+":"+(i*(2+t*Number(b[0]))+100+t*(k-1)*Number(c[0])+h+e))))));
 let used=new Set,ng=0,B=patterns[0].size;
 for(let p of patterns)if([...p].every(z=>!used.has(z))){for(let z of p)used.add(z);ng++;counts.disjointShiftChecks++;}
 ck(ng*(B*B+1)>=patterns.length,"greedy shift lower");counts.greedyShiftBound++;
}
process.stdout.write(JSON.stringify(counts)+"\n");