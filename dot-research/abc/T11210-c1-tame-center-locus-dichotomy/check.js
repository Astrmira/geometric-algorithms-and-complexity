"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,physicalRepresentativeQueries:0,physicalSphereSigns:0,genericPairCrossings:0,allSamples:0,envelopeCells:0,uniqueCells:0,occurrenceChecks:0,appearanceProbabilityIdentities:0,actualMissedRangeCoverage:0,virtualBreakpointCoverage:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,x)=>A.map(r=>dot(r,x)),mm=(A,B)=>A.map(r=>tr(B).map(s=>dot(r,s)));
function rank(A,n){let R=A.map(r=>r.slice()),r=0;for(let j=0;j<n&&r<R.length;j++){let k=r;while(k<R.length&&!R[k][j][0])k++;if(k===R.length)continue;[R[r],R[k]]=[R[k],R[r]];let v=R[r][j];R[r]=R[r].map(x=>div(x,v));for(let i=r+1;i<R.length;i++)if(R[i][j][0])R[i]=minus(R[i],scale(R[r],R[i][j]));r++;}return r;}
const qmul=(a,b)=>{
 let [w,x,y,z]=a,[W,X,Y,Z]=b;
 return [
  sub(sub(sub(mul(w,W),mul(x,X)),mul(y,Y)),mul(z,Z)),
  add(add(mul(w,X),mul(x,W)),sub(mul(y,Z),mul(z,Y))),
  add(add(mul(w,Y),mul(y,W)),sub(mul(z,X),mul(x,Z))),
  add(add(mul(w,Z),mul(z,W)),sub(mul(x,Y),mul(y,X)))
 ];
};
const conj=a=>[a[0],neg(a[1]),neg(a[2]),neg(a[3])];
const omul=(a,b)=>{let A=a.slice(0,4),B=a.slice(4),C=b.slice(0,4),D=b.slice(4);return cat(minus(qmul(A,C),qmul(conj(D),B)),plus(qmul(D,A),qmul(B,conj(C))));};
const cmul=(a,b)=>[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))];
const pad=(a,n)=>a.concat(zeros(n-a.length)),phi=(u,v,B)=>[O,...u,...v,norm(u),norm(v),...B(u,v)],
      key=x=>x.map(r=>r.join("/")).join(",");

const n=7,idx=Array.from({length:n},(_,i)=>i),all=(1<<n)-1,bit=i=>1<<i;
const pts=[[0,0,0],[1,0,1],[-1,2,0],[2,1,-1],[1,-2,2],[-2,-1,-1],[3,0,2]].map(v=>v.map(x=>F(x)));
const vertices=[[0,0,0],[1,2,0],[2,-1,2],[-1,2,3],[3,0,1]].map(v=>v.map(x=>F(x)));
const cmp=(a,b)=>sub(a,b)[0]<0n?-1:sub(a,b)[0]>0n?1:0,mid=(a,b)=>div(add(a,b),T),uniq=a=>a.sort(cmp).filter((x,i,v)=>!i||!eq(x,v[i-1])),keyQ=t=>t.join("/");
const fis=vertices.map(c=>pts.map(p=>sub(norm(p),mul(T,dot(p,c)))));
function at(t,V){let j=0;while(j<3&&cmp(t,F(j+1))>=0)j++;return plus(V[j],scale(minus(V[j+1],V[j]),sub(t,F(j))));}
const baseTimes=Array.from({length:31},(_,i)=>F(i+1,8));
let delta,gs,ts,attempt;
for(attempt=1;attempt<1000;attempt++){
 delta=idx.map(i=>F(((Math.imul((i+3)*attempt,22695477)+1013904223)>>>0)%997-498,100000000000));
 gs=fis.map(f=>plus(f,delta));let bad=false;ts=[F(0),F(1),F(2),F(3),F(4)];let pairCounts=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let count=0;
  for(let l=0;l<4;l++){
   let a=sub(gs[l][i],gs[l][j]),b=sub(gs[l+1][i],gs[l+1][j]);if(!a[0]||!b[0]){bad=true;break;}
   if((a[0]>0n)!==(b[0]>0n)){let t=add(F(l),div(neg(a),sub(b,a))),g=at(t,gs);if(idx.some(h=>h!==i&&h!==j&&eq(g[h],g[i]))){bad=true;break;}ts.push(t);count++;}
  }
  pairCounts.push(count);
 }
 if(!bad){counter.genericPairCrossings=pairCounts.reduce((a,b)=>a+b,0);break;}
}
ck(attempt<1000,"generic offsets found");
ts=uniq(ts);const mids=ts.slice(0,-1).map((x,i)=>mid(x,ts[i+1])),gmid=mids.map(t=>at(t,gs));
const cells=new Map(),byS=[];
for(let S=0;S<=all;S++){
 let seq=[];
 if(!S)seq.push({i:-1,l:0,r:mids.length,D:0,C:all});
 else{
  for(let m=0;m<mids.length;m++){let g=gmid[m],i=idx.filter(j=>S&bit(j)).reduce((a,b)=>cmp(g[b],g[a])<0?b:a);
   if(seq.length&&seq[seq.length-1].i===i)seq[seq.length-1].r=m+1;else seq.push({i,l:m,r:m+1});}
  for(let j=0;j<seq.length;j++){
   let q=seq[j];q.D=bit(q.i)|(j?bit(seq[j-1].i):0)|(j+1<seq.length?bit(seq[j+1].i):0);q.C=0;
   for(let m=q.l;m<q.r;m++)for(let h of idx)if(cmp(gmid[m][h],gmid[m][q.i])<0)q.C|=bit(h);
   ck((q.D&q.C)===0,"defining/conflict disjoint");
  }
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   let a=seq.filter(q=>q.i===i||q.i===j).map(q=>q.i).filter((x,k,v)=>!k||x!==v[k-1]);
   ck(a.length<=5,"order-four DS bound alternating pair");
  }
 }
 const keys=new Set();
 for(let q of seq){let k=[q.i,q.l,q.r].join(",");keys.add(k);if(cells.has(k)){let x=cells.get(k);ck(x.C===q.C&&x.D===q.D,"same canonical defining/conflict lists");}else cells.set(k,q);}
 byS.push({seq,keys});counter.envelopeCells+=seq.length;counter.allSamples++;
}
counter.uniqueCells=cells.size;
const pop=x=>{let m=0;while(x){x&=x-1;m++;}return m;};
for(let [k,q] of cells){
 let num1=0n,num2=0n;
 for(let S=0;S<=all;S++){let want=(S&q.D)===q.D&&(S&q.C)===0,got=byS[S].keys.has(k);ck(want===got,"canonical cell occurrence iff");counter.occurrenceChecks++;if(got){num1++;num2+=3n**BigInt(n-pop(S));}}
 let d=pop(q.D),m=pop(q.C);ck(num1===2n**BigInt(n-d-m),"Bernoulli p incidence");ck(num2===3n**BigInt(m)*4n**BigInt(n-d-m),"Bernoulli p/2 incidence");counter.appearanceProbabilityIdentities+=2;
}
function masks(vals){
 const levels=uniq(vals.slice()),out=[];
 for(let i=0;i<levels.length;i++){let h=i+1<levels.length?mid(levels[i],levels[i+1]):add(levels[i],O);let H=idx.reduce((m,j)=>m|(cmp(vals[j],h)<0?bit(j):0),0);out.push({H,h});}
 return out;
}
function auditCoverage(t,H,kind){
 for(let S=0;S<=all;S++)if(H&&(S&H)===0){
  let seq=byS[S].seq,found=seq.some(q=>cmp(ts[q.l],t)<=0&&cmp(t,ts[q.r])<=0&&(H&q.C)===H);
  ck(found,"whole missed trace in one cell conflict list");counter[kind]++;
 }
}
for(let t of baseTimes){
 let f=at(t,fis),g=at(t,gs),c=at(t,vertices);
 for(let {H,h} of masks(f)){
  let r2=add(h,norm(c));ck(r2[0]>0n,"true positive spherical radius");
  for(let i of idx){let power=sub(norm(minus(pts[i],c)),r2);ck(power[0]!==0n&&(power[0]<0n)===!!(H&bit(i))&&(cmp(g[i],h)<0)===!!(H&bit(i)),"strict original physical signs survive offsets");counter.physicalSphereSigns++;}
  counter.physicalRepresentativeQueries++;auditCoverage(t,H,"actualMissedRangeCoverage");
 }
}
for(let t of ts.slice(1,-1)){let g=at(t,gs);for(let {H} of masks(g))auditCoverage(t,H,"virtualBreakpointCoverage");}
console.log(JSON.stringify({scope:"nonplanar piecewise affine physical center path, exact original strict sphere signs, auxiliary envelope potential cells and finite breakpoint repair",counter,genericOffsetAttempt:attempt,pathSegments:4,actualDataLabels:n},null,2)+"\n");
