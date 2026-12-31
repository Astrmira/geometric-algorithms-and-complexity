import assert from "node:assert/strict";
let checks=0,projectBanks=0,repairBanks=0,typeBanks=0,tailBanks=0,weightBanks=0;
const gcd=(a,b)=>{if(a<0n)a=-a;while(b){[a,b]=[b,a%b]}return a};
class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);assert(b!==0n);if(b<0n){a=-a;b=-b}const g=gcd(a,b);this.a=a/g;this.b=b/g}
 static of(x){return x instanceof Q?x:new Q(x)}
 add(x){x=Q.of(x);return new Q(this.a*x.b+this.b*x.a,this.b*x.b)}
 sub(x){x=Q.of(x);return new Q(this.a*x.b-this.b*x.a,this.b*x.b)}
 mul(x){x=Q.of(x);return new Q(this.a*x.a,this.b*x.b)}
 div(x){x=Q.of(x);return new Q(this.a*x.b,this.b*x.a)}
 abs(){return this.a<0n?new Q(-this.a,this.b):this}
 cmp(x){x=Q.of(x);const s=this.a*x.b-this.b*x.a;return s<0n?-1:s>0n?1:0}
 sq(){return this.mul(this)}
}
const zero=new Q(0),one=new Q(1),sum=a=>a.reduce((x,y)=>x.add(y),zero),min=(a,b)=>a.cmp(b)<=0?a:b,max=(a,b)=>a.cmp(b)>=0?a:b;
const eq=(a,b)=>{assert(a.cmp(b)===0);checks++},ge=(a,b)=>{assert(a.cmp(b)>=0);checks++};
const cols=V=>V[0].map((_,i)=>sum(V.map(r=>r[i]))),gram=V=>V[0].map((_,i)=>V[0].map((_,j)=>sum(V.map(r=>r[i].mul(r[j])))));
const center=V=>{const m=cols(V);return V.map(r=>r.map((x,i)=>x.sub(m[i].div(V.length))))};
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i]));
const mul=(A,B)=>{const Bt=tr(B);return A.map(r=>Bt.map(c=>sum(r.map((x,i)=>x.mul(c[i])))))};
const matEq=(A,B)=>A.forEach((r,i)=>r.forEach((x,j)=>eq(x,B[i][j])));
const scale=(A,q)=>A.map(r=>r.map(x=>x.mul(q)));
const proj=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>new Q(i===j?1:0).sub(new Q(1,n))));
function rowOne(V){for(const row of V){eq(sum(row),one);for(const x of row)ge(x,zero)}}
let state=1417529;function rand(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
function sample(M,K,D){return Array.from({length:M},()=>{const r=Array(K).fill(0);for(let i=0;i<D;i++)r[rand(K)]++;return r.map(x=>new Q(x,D))})}
function pfFill(V,Qm){
 const X=mul(V,Qm),T=Qm[0].length;
 const Y=X.map(r=>{const miss=one.sub(sum(r));ge(miss,zero);return r.map(x=>x.add(miss.div(T)))});
 rowOne(Y);
 const m=cols(V),mq=mul([m],Qm)[0],miss=new Q(V.length).sub(sum(mq)).div(T),my=cols(Y);
 my.forEach((x,i)=>eq(x,mq[i].add(miss)));
 const P=proj(T),H=gram(center(V)),Hnew=gram(center(Y));
 matEq(Hnew,mul(mul(mul(mul(P,tr(Qm)),H),Qm),P));
 const GX=gram(X),GY=gram(Y);
 for(let i=0;i<T;i++)ge(GY[i][i],GX[i][i]);
 return Y;
}
const forms=[[new Q(1)], [new Q(3,5),new Q(4,5)], [new Q(1,3),new Q(2,3),new Q(2,3)], [new Q(5,13),new Q(12,13)]];
for(let T=1;T<=5;T++)for(let rep=0;rep<12;rep++){
 const p=Array.from({length:T},()=>forms[rand(forms.length)]),K=p.reduce((n,x)=>n+x.length,0)+rand(3),Qm=Array.from({length:K},()=>Array(T).fill(zero));let off=0;
 for(let i=0;i<T;i++)for(const x of p[i])Qm[off++][i]=x;
 matEq(mul(tr(Qm),Qm),Array.from({length:T},(_,i)=>Array.from({length:T},(_,j)=>new Q(i===j?1:0))));
 pfFill(sample(5+rand(9),K,12),Qm); projectBanks++;
}
for(let T=1;T<=7;T++)for(let rep=0;rep<10;rep++){
 const d=Array.from({length:T},()=>new Q(1,1+rand(5))),Qm=Array.from({length:T},(_,i)=>Array.from({length:T},(_,j)=>i===j?d[i]:zero));
 const V=sample(8+rand(9),T,18),Y=pfFill(V,Qm),m=cols(V),G=gram(V),Gy=gram(Y);
 // O(1/T) raw diagonal gain bound for scaled-fill rows.
 for(let i=0;i<T;i++)ge(d[i].sq().mul(G[i][i]).add(m[i].mul(d[i]).mul(2).div(T)).add(new Q(V.length,T*T)),Gy[i][i]);
 weightBanks++;
}
function fill(V,targets){
 let have=cols(V);for(let i=0;i<targets.length;i++){
  let need=max(zero,have[i].sub(targets[i]));
  for(let j=0;j<V.length&&need.cmp(zero)>0;j++){const x=min(need,V[j][i]);V[j][i]=V[j][i].sub(x);need=need.sub(x)}eq(need,zero);
 }
 have=cols(V);
 for(let j=0;j<V.length;j++){let rowDef=one.sub(sum(V[j]));ge(rowDef,zero);for(let i=0;i<targets.length&&rowDef.cmp(zero)>0;i++){
  const x=min(rowDef,targets[i].sub(have[i]));ge(x,zero);V[j][i]=V[j][i].add(x);rowDef=rowDef.sub(x);have[i]=have[i].add(x)
 }eq(rowDef,zero)}
 have.forEach((x,i)=>eq(x,targets[i]));return V;
}
for(let M=2;M<=10;M++)for(let K=2;K<=7;K++)for(let rep=0;rep<8;rep++){
 const U=sample(M,K,12);
 for(let i=0;i<2*M;i++){const c=rand(K),j=rand(M),l=rand(M);if(j===l)continue;const x=U[j][c].div(2);U[j][c]=U[j][c].sub(x);U[l][c]=U[l][c].add(x)}
 const margin=cols(U),delta=U.map(r=>max(zero,sum(r).sub(one))),bound=sum(delta.map(x=>x.mul(4).add(x.sq())));
 const V=U.map(r=>sum(r).cmp(one)>0?r.map(x=>x.div(sum(r))):[...r]);fill(V,margin);rowOne(V);
 const diff=gram(V).map((r,i)=>r.map((x,j)=>x.sub(gram(U)[i][j]).abs()));
 ge(bound,sum(diff.flat()));
 const cutoff=new Q(1,5),bad=diff.filter(r=>sum(r).cmp(cutoff)>0).length;ge(bound,cutoff.mul(bad));
 repairBanks++;
}
function typeSum(V,types){return V.map(r=>types.map(ix=>sum(ix.map(i=>r[i]))))}
function typeCovRaw(V,types){return gram(center(typeSum(V,types)))}
function typeEnergy(V,types){const G=gram(V);return types.map(ix=>sum(ix.map(i=>G[i][i])).div(ix.length))}
for(let k=1;k<=4;k++)for(let rep=0;rep<15;rep++){
 const n=Array.from({length:k},()=>1+rand(3)),K=n.reduce((x,y)=>x+y,0),M=K+3,types=[];let off=0;
 for(const g of n)types.push(Array.from({length:g},()=>off++));
 const raw=sample(M,K,16),m=cols(raw),floorMarg=new Q(M,K);
 // Make margins positive and close within a type for the affine equalizer.
 const V=raw.map(r=>r.map(x=>x.div(4).add(new Q(3,4*K))));
 const vm=cols(V),bar=types.map(ix=>sum(ix.map(i=>vm[i])).div(ix.length));
 let rho0=new Q(1,2);
 // Choose enough exact common shrink for every finite margin ratio.
 for(let a=0;a<k;a++)for(const i of types[a])rho0=max(rho0,one.sub(bar[a].div(vm[i])));
 const eqV=V.map(row=>{const out=[...row];for(let a=0;a<k;a++)for(const i of types[a])out[i]=row[i].sub(vm[i].div(M)).mul(one.sub(rho0)).add(bar[a].div(M));return out});
 rowOne(eqV);matEq(gram(center(eqV)),scale(gram(center(V)),one.sub(rho0).sq()));
 // Column expansion factor 2/3 (double each count and then triple), using type fill.
 // Work with source counts expanded by fixed block copies to get integral factor.
 const M0=M*2,K0=K*2;
 const V0=Array.from({length:M0},(_,j)=>Array.from({length:K0},(_,i)=>Math.floor(i/K)===Math.floor(j/M)?eqV[j%M][i%K]:zero));
 const types0=types.map(ix=>[...ix,...ix.map(i=>i+K)]),types1=[];off=K0;
 for(let a=0;a<k;a++)types1.push([...types0[a],...Array.from({length:n[a]},()=>off++)]);
 const X=V0.map(r=>[...r,...Array(K).fill(zero)]),s=new Q(2,3),rawBefore=typeSum(V0,types0),diagBefore=typeEnergy(V0,types0);
 for(let a=0;a<k;a++){
  const old=types0[a],added=types1[a].slice(old.length),target=bar[a].mul(s),have=Array(added.length).fill(zero);
  for(let j=0;j<M0;j++){
   let rem=zero;for(const i of old){const x=X[j][i].mul(one.sub(s));X[j][i]=X[j][i].sub(x);rem=rem.add(x)}
   for(let l=0;l<added.length&&rem.cmp(zero)>0;l++){const v=min(rem,target.sub(have[l]));X[j][added[l]]=v;have[l]=have[l].add(v);rem=rem.sub(v)}eq(rem,zero);
  }have.forEach(x=>eq(x,target));
 }
 rowOne(X);matEq(typeSum(X,types1),rawBefore);matEq(typeCovRaw(X,types1),typeCovRaw(V0,types0));
 const diagAfter=typeEnergy(X,types1);for(let a=0;a<k;a++)ge(diagAfter[a],s.mul(s).mul(s).mul(diagBefore[a]));
 const cm=cols(X),t=types1.map(ix=>sum(ix.map(i=>cm[i])).div(M0)),tmin=t.reduce(min),rho=new Q(1+rand(3),5),rhop=rho.mul(one.sub(tmin)),beforeType=typeSum(X,types1),beforeCov=typeCovRaw(X,types1);
 const Y=X.map((row,j)=>{const out=[...row];for(let a=0;a<k;a++){const extra=rhop.sub(rho).mul(beforeType[j][a]).add(rho.mul(t[a])).div(types1[a].length);ge(extra,zero);for(const i of types1[a])out[i]=one.sub(rhop).mul(row[i]).add(extra)}return out});
 rowOne(Y);cols(Y).forEach((x,i)=>eq(x,cm[i]));
 matEq(typeCovRaw(Y,types1),scale(beforeCov,one.sub(rho).sq()));
 const diagD=typeEnergy(Y,types1);for(let a=0;a<k;a++)ge(diagD[a],one.sub(rhop).sq().mul(diagAfter[a]));
 for(let j=0;j<M0;j++)for(const ix of types1)for(const i of ix)eq(Y[j][i].sub(Y[j][ix[0]]),one.sub(rhop).mul(X[j][i].sub(X[j][ix[0]])));
 // Independent exact type smoothing energy quadratic.
 const sm=new Q(1,3),Ytype=typeSum(Y,types1);
 const Z=Y.map((row,j)=>{const out=[...row];for(let a=0;a<k;a++)for(const i of types1[a])out[i]=one.sub(sm).mul(row[i]).add(sm.mul(Ytype[j][a]).div(types1[a].length));return out});
 rowOne(Z);matEq(typeCovRaw(Z,types1),typeCovRaw(Y,types1));const dZ=typeEnergy(Z,types1);
 for(let a=0;a<k;a++){const dmean=sum(Ytype.map(r=>r[a].sq())).div(types1[a].length**2);eq(dZ[a],dmean.add(one.sub(sm).sq().mul(diagD[a].sub(dmean))))}
 typeBanks++;
}
// Geometric bin loss bound; include escaped first-moment mass.
for(let rep=0;rep<200;rep++){
 const K=3+rand(14),base=new Q(3,2),lo=[new Q(1)];
 for(let a=1;a<K;a++)lo.push(lo[a-1].mul(base));
 const cnt=Array.from({length:K},()=>new Q(1+rand(20))),cs=sum(cnt),p=cnt.map(x=>x.div(cs)),margin=lo.map(x=>x.mul(new Q(1+rand(3),3).add(1)));
 const mu=sum(p.map((x,i)=>x.mul(margin[i]))).add(new Q(rand(10),7)),mass=p.map((x,i)=>x.mul(margin[i]).div(mu));
 const start=1+rand(K-1);const tau=mass.slice(0,start).reduce(min).div(2);
 const lost=p.filter((x,i)=>mass[i].cmp(tau)<0),loss=sum(lost),cap=mu.mul(tau).mul(sum(lo.slice(start).map(x=>one.div(x))));
 ge(cap,loss);
 // Damping scalar inequality in all cases with p<=rho*t.
 const tr=new Q(1+rand(9),10),rho=new Q(1+rand(8),10),pp=rho.mul(tr).mul(new Q(1+rand(4),5)),s=one.sub(pp),rhop=rho.mul(one.sub(tr));
 ge(one.sub(rhop).sq().mul(s).mul(s),one.sub(rho).sq());
 tailBanks++;
}
console.log(JSON.stringify({projectBanks,repairBanks,typeBanks,tailBanks,weightBanks,checks},null,2));