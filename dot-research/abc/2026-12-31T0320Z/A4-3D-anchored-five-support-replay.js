/* Exact convex-intersection certificates for the 3D common-exterior five-point obstruction. */
const G=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let z=a%b;a=b;b=z}return a};
class Q{constructor(a,b=1n){if(a instanceof Q){this.a=a.a;this.b=a.b;return}a=BigInt(a);b=BigInt(b);if(b<0){a=-a;b=-b}if(!b)throw Error("zero");let g=G(a,b);this.a=a/g;this.b=b/g}
add(x){x=new Q(x);return new Q(this.a*x.b+x.a*this.b,this.b*x.b)}
sub(x){x=new Q(x);return new Q(this.a*x.b-x.a*this.b,this.b*x.b)}
mul(x){x=new Q(x);return new Q(this.a*x.a,this.b*x.b)}
div(x){x=new Q(x);return new Q(this.a*x.b,this.b*x.a)}
neg(){return new Q(-this.a,this.b)}
cmp(x){let a=this.sub(x).a;return a<0n?-1:a>0n?1:0}
toString(){return this.a+"/"+this.b}}
const q=(a,b=1)=>new Q(a,b),assert=x=>{if(!x)throw Error("assert")},sum=a=>a.reduce((s,x)=>s.add(x),q(0));
function rref(M){M=M.map(r=>r.map(x=>new Q(x)));let n=M.length,k=M[0].length,piv=[],r=0;
 for(let j=0;j<k&&r<n;j++){let i=r;while(i<n&&!M[i][j].a)i++;if(i===n)continue;[M[i],M[r]]=[M[r],M[i]];let p=M[r][j];M[r]=M[r].map(x=>x.div(p));for(let h=0;h<n;h++)if(h!==r&&M[h][j].a){let a=M[h][j];M[h]=M[h].map((x,l)=>x.sub(a.mul(M[r][l])))}piv.push(j);r++}
 return{M,piv}}
function dep(P,ids){const cols=ids.map(i=>[1n,...P[i]]),M=Array.from({length:4},(_,i)=>cols.map(c=>c[i])),r=rref(M);if(r.piv.length===ids.length)return null;
 const f=ids.findIndex((_,j)=>!r.piv.includes(j)),a=Array(ids.length).fill(q(0));a[f]=q(1);r.piv.forEach((j,i)=>a[j]=r.M[i][f].neg());assert(a.every(x=>x.a!==0n));return a}
function bary(P,ids,p){const cols=ids.map(i=>[1n,...P[i]]),M=Array.from({length:4},(_,i)=>[...cols.map(c=>c[i]),i===0?1n:p[i-1]]),r=rref(M);assert(r.piv.join(",")==="0,1,2,3");return r.M.map(row=>row[4])}
const totals={banks:0,smallRadon:0,interiorRadon:0,nonnegativeRatioBranch:0,zeroThirdRatio:0,threeNegativeBranch:0,medianTies:0,convexIntersections:0,coordinateEqualities:0,weightProfiles:0};
const records=[];
function check(P,O,label){P=P.map(p=>p.map(BigInt));O=O.map(BigInt);let ids,rel;outer:for(let k=2;k<=5;k++)for(let mask=1;mask<32;mask++){let I=P.map((_,i)=>i).filter(i=>mask&(1<<i));if(I.length!==k)continue;let a=dep(P,I);if(a){ids=I;rel=a;break outer}}
 totals.banks++;
 let plus=ids.filter((_,i)=>rel[i].a>0n),minus=ids.filter((_,i)=>rel[i].a<0n),L,R,pair,branch,extra={};
 const coef=i=>rel[ids.indexOf(i)];
 if(Math.min(plus.length,minus.length)===1&&ids.length===5){
  totals.interiorRadon++;let p=plus.length===1?plus[0]:minus[0],V=P.map((_,i)=>i).filter(i=>i!==p),beta=bary(P,V,P[p]),alpha=bary(P,V,O);
  assert(beta.every(x=>x.a>0n));let r=alpha.map((x,i)=>x.div(beta[i])),order=V.map((_,i)=>i).sort((i,j)=>r[i].cmp(r[j]));
  extra={inner:p,outer:V,beta:beta.map(String),alpha:alpha.map(String),ratios:r.map(String)};
  if(r[order[2]].a>=0n){
   totals.nonnegativeRatioBranch++;if(!r[order[2]].a)totals.zeroThirdRatio++;branch="ratio";
   let t=r[order[2]],A=order.slice(0,2),B=order.slice(2);pair=A.map(i=>V[i]);
   L=[[-1,q(1)],...A.map(i=>[V[i],t.mul(beta[i]).sub(alpha[i])])];
   R=[[p,t],...B.map(i=>[V[i],alpha[i].sub(t.mul(beta[i]))])];
  }else{
   totals.threeNegativeBranch++;branch="negative-median";let h=order[1];
   if(r[order[0]].cmp(r[h])===0||r[order[2]].cmp(r[h])===0)totals.medianTies++;
   const a=[[-1,beta[h]],[p,alpha[h].neg()]];
   V.forEach((v,i)=>{if(i!==h)a.push([v,beta[h].mul(alpha[i]).sub(alpha[h].mul(beta[i])).neg()])});
   L=a.filter(x=>x[1].a>0n);R=a.filter(x=>x[1].a<0n).map(([i,v])=>[i,v.neg()]);
   pair=L.filter(([i,w])=>i>=0).map(([i])=>i);if(pair.length===1)pair.push(V[h]);
  }
 }else{
  totals.smallRadon++;branch="small-radon";
  if(plus.length>minus.length)[plus,minus]=[minus,plus];assert(plus.length<=2&&minus.length<=3);
  L=plus.map(i=>[i,coef(i).a<0n?coef(i).neg():coef(i)]);R=minus.map(i=>[i,coef(i).a<0n?coef(i).neg():coef(i)]);pair=plus.slice();
  if(pair.length===1)pair.push(P.findIndex((_,i)=>!plus.includes(i)&&!minus.includes(i)));
 }
 L=L.filter(x=>x[1].a);R=R.filter(x=>x[1].a);
 assert(pair.length===2&&pair[0]!==pair[1]&&pair.every(i=>i>=0));
 assert(L.every(([i,w])=>w.a>0n&&(i===-1||pair.includes(i))));
 assert(R.every(([i,w])=>w.a>0n&&i>=0&&!pair.includes(i)));
 let sl=sum(L.map(x=>x[1])),sr=sum(R.map(x=>x[1]));assert(sl.cmp(sr)===0&&sl.a>0n);
 let pt=i=>i===-1?O:P[i];
 for(let k=0;k<3;k++){const a=sum(L.map(([i,w])=>w.mul(pt(i)[k]))),b=sum(R.map(([i,w])=>w.mul(pt(i)[k])));assert(a.cmp(b)===0);totals.coordinateEqualities++}
 totals.convexIntersections++;records.push({label,P:P.map(p=>p.map(String)),O:O.map(String),branch,pair,L:L.map(([i,w])=>[i,String(w)]),R:R.map(([i,w])=>[i,String(w)]),sum:sl.toString(),...extra});
}
let seed=19337;function rnd(t){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%t}
for(let k=0;k<300;k++){let P=[];while(P.length<5){let p=Array.from({length:3},()=>rnd(21)-10);if(!P.some(x=>x.join(",")===p.join(",")))P.push(p)}check(P,Array.from({length:3},()=>rnd(81)-40),"generic "+k)}
const T=[[0,0,0],[10,0,0],[0,10,0],[0,0,10],[1,2,3]];
check(T,[-5,-6,0],"third ratio zero");
check(T,[-1,-2,-3],"all negative ratios equal");
check(T,[-1,-2,-7],"two negative ratios equal");
for(let k=0;k<150;k++)check(T,Array.from({length:3},()=>rnd(101)-60),"tetra-interior "+k);
for(let k=0;k<80;k++){let P=[];while(P.length<5){let p=[rnd(21)-10,rnd(21)-10,0];if(!P.some(x=>x.join(",")===p.join(",")))P.push(p)}check(P,[rnd(11)-5,rnd(11)-5,3],"coplanar "+k)}
for(let k=0;k<20;k++)check([[0,0,0],[1,0,0],[2,0,0],[3,0,0],[4,0,0]],[rnd(21)-10,2,3],"collinear "+k);
for(let k=0;k<10000;k++){let n=5+rnd(12),x=Array.from({length:n},()=>1+rnd(30)).sort((a,b)=>b-a),sum=x.reduce((a,b)=>a+b,0),den=1+rnd(sum),delta=sum-den;if(x[0]+x[1]<=delta&&x[2]+x[3]+x[4]<=delta){assert(3*den<=(n-2)*delta);totals.weightProfiles++}}
const result={totals,records,scope:"Exact certificates of convex-hull intersection for an impossible common-exterior pair split, including all ratio branches and affine degeneracies; weighted support bound analytic."};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(result,null,2));else{store("fiveExteriorResult",result);text(totals)}
