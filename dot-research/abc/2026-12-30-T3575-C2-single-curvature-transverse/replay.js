"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;
const A=assert,range=n=>Array.from({length:n},(_,i)=>i),mx=a=>a.map(x=>x.abs()).reduce(max),pk=(a,b)=>a+","+b,mon=d=>{let r=[];for(let a=0;a<=d;a++)for(let b=0;b<=d-a;b++)r.push([a,b]);return r};
function pol(entries){let m=new Map();for(let [a,b,c] of entries){let k=pk(a,b);m.set(k,(m.get(k)??q(0)).add(c))}for(let [k,v]of m)if(v.eq(0))m.delete(k);return m}
function pmul(A0,B0){let rows=[];for(let [k,a]of A0)for(let [l,b]of B0){let i=k.split(",").map(Number),j=l.split(",").map(Number);rows.push([i[0]+j[0],i[1]+j[1],a.mul(b)])}return pol(rows)}
function pplus(A0,B0){let rows=[];for(let M of [A0,B0])for(let [k,c]of M){let [a,b]=k.split(",").map(Number);rows.push([a,b,c])}return pol(rows)}
function pval(P,x,y){let s=q(0);for(let [k,c]of P){let [a,b]=k.split(",").map(Number);s=s.add(c.mul(x.pow(a)).mul(y.pow(b)))}return s}
function pnorm(P){return mx([...P.values()])}
function solve(M,b){let n=b.length,W=M.map((r,i)=>[...r,b[i]]);for(let i=0;i<n;i++){let j=i;while(j<n&&W[j][i].eq(0))j++;A(j<n,"nonsingular fixed interpolation");[W[j],W[i]]=[W[i],W[j]];let z=W[i][i];for(let h=i;h<=n;h++)W[i][h]=W[i][h].div(z);for(let k=0;k<n;k++)if(k!==i){let t=W[k][i];for(let h=i;h<=n;h++)W[k][h]=W[k][h].sub(t.mul(W[i][h]))}}return W.map(r=>r[n])}

const out={graphChordChecks:0,curveGapChecks:0,pairBanks:[],actualSigns:0,actualCrossingChecks:0,physicalBanks:[],physicalScoreChecks:0,physicalSphereChecks:0,actualResidualChecks:0,radialErrorChecks:0,graphErrorChecks:0,singleDerivativeChecks:0,largeOtherDerivativeChecks:0,physicalBallPowerChecks:0,physicalBallSigns:0,physicalPositiveRadii:0,physicalPairCrosses:0};
const min=(a,b)=>a.cmp(b)<=0?a:b;
function g(t,sg){return t.pow(2).add(t.pow(4).div(16)).mul(sg)}
for(let A0 of [-120,-20,-4,0,20,120])for(let B0 of [-120,-20,-4,0,20,120])for(let C0 of [-120,-20,-4,0,20,120]){
 let p=e=>e<0?dyad(-e):q(1n<<BigInt(e)),a=p(A0),b=p(B0),c=p(C0),Z=a.add(b).add(c);
 // Affine rescale the four keys into [-1,1], preserving arbitrary relative gaps.
 a=a.div(Z);b=b.div(Z);c=c.div(Z);let ts=[q(-1,2),a.sub(q(1,2)),a.add(b).sub(q(1,2)),q(1,2)],Y=ts.map(t=>g(t,1));
 let E2=Y[0].add(Y[2].sub(Y[0]).mul(a.div(a.add(b)))).sub(Y[1]),E3=Y[1].add(Y[3].sub(Y[1]).mul(b.div(b.add(c)))).sub(Y[2]);
 A(E2.cmp(a.mul(b))>=0&&E2.cmp(a.mul(b).mul(2))<=0&&E3.cmp(b.mul(c))>=0&&E3.cmp(b.mul(c).mul(2))<=0,"exact curved chord interpolation curvature bound");
 let theta=E2.div(E2.add(E3)),lam=a.add(theta.mul(b)).div(a.add(b)),mu=theta.mul(b).div(b.add(c)),d=lam.sub(mu);
 let interp=(v,l,r,x)=>v[l].mul(q(1).sub(x)).add(v[r].mul(x));
 A(interp(ts,0,2,lam).eq(interp(ts,1,3,mu))&&interp(Y,0,2,lam).eq(interp(Y,1,3,mu)),"exact genuine nonparabolic chord crossing");
 A(d.eq(q(1).sub(theta).mul(a.div(a.add(b))).add(theta.mul(c.div(b.add(c)))))&&d.cmp(0)>0&&d.cmp(min(a,c).mul(3).div(b))<=0,"general graph crossing fractions");out.graphChordChecks++;out.curveGapChecks++;
}
const query=(A0,B0,C0,D0,E0,b0)=>({A:q(A0),B:q(B0),C:q(C0),D:q(D0),E:q(E0),b:q(b0)});
const sc=(p,Q)=>Q.A.mul(p.t).add(Q.B.mul(p.free)).add(Q.C.mul(p.g)).add(Q.D.mul(p.H1)).add(Q.E.mul(p.H2)).sub(Q.b);
function evalBank(name,P,queries,gamma,physical=false){
 let edges=[],seen=new Set;
 for(let Q of queries){let val=P.map(p=>sc(p,Q));if(val.some(z=>z.abs().cmp(gamma)<0))continue;out.actualSigns+=P.length;let ids=range(P.length).filter(i=>val[i].cmp(0)>0);if(ids.length===2){let key=ids.join(",")+":"+(Q.B.cmp(0)>=0);if(!seen.has(key)){seen.add(key);edges.push({ids,Q})}}}
 let pairs=new Set(edges.map(e=>e.ids.join(","))),cc=0;
 const mix=(P,i,j,l,key)=>P[i][key].mul(q(1).sub(l)).add(P[j][key].mul(l));
 for(let e of edges)for(let f of edges){let [i,k]=e.ids,[j,l]=f.ids;if(!(i<j&&j<k&&k<l))continue;
  let a=P[j].t.sub(P[i].t),b=P[k].t.sub(P[j].t),c=P[l].t.sub(P[k].t),E2=mix(P,i,k,a.div(a.add(b)),"g").sub(P[j].g),E3=mix(P,j,l,b.div(b.add(c)),"g").sub(P[k].g);
  // Graph may be concave; multiply both heights by -1 if needed.
  A(E2.cmp(0)===E3.cmp(0)&&!E2.eq(0));let theta=E2.div(E2.add(E3)),lam=a.add(theta.mul(b)).div(a.add(b)),mu=theta.mul(b).div(b.add(c));
  A(mix(P,i,k,lam,"g").eq(mix(P,j,l,mu,"g"))&&mix(P,i,k,lam,"t").eq(mix(P,j,l,mu,"t")));
  let dq=mix(P,i,k,lam,"free").sub(mix(P,j,l,mu,"free")),d1=mix(P,i,k,lam,"H1").sub(mix(P,j,l,mu,"H1")),d2=mix(P,i,k,lam,"H2").sub(mix(P,j,l,mu,"H2"));
  let scoreMix=(e1)=>sc(P[i],e1.Q).mul(q(1).sub(lam)).add(sc(P[k],e1.Q).mul(lam)).sub(sc(P[j],e1.Q).mul(q(1).sub(mu))).sub(sc(P[l],e1.Q).mul(mu));
  let ss=scoreMix(e),tt=scoreMix(f);A(ss.eq(e.Q.B.mul(dq).add(e.Q.D.mul(d1)).add(e.Q.E.mul(d2)))&&tt.eq(f.Q.B.mul(dq).add(f.Q.D.mul(d1)).add(f.Q.E.mul(d2))));
  A(ss.cmp(gamma.mul(2))>=0&&tt.cmp(gamma.mul(-2))<=0,"true graph crossing separated scores");
  if((e.Q.B.cmp(0)>=0)===(f.Q.B.cmp(0)>=0)){
   let M=max(q(1),max(max(e.Q.D.abs(),e.Q.E.abs()),max(f.Q.D.abs(),f.Q.E.abs())));A(d1.abs().add(d2.abs()).mul(M).cmp(gamma.mul(2))>=0);
  }
  out.actualCrossingChecks++;cc++;if(physical)out.physicalPairCrosses++;
 }
 return {name,N:P.length,queries:queries.length,distinctPairs:pairs.size,crossings:cc,gamma:gamma.str()}
}
for(let sg of [-1,1])for(let n of [8,12]){
 let ts=range(n).map(i=>q(i+1,2*n)),P=ts.map(t=>({t,g:g(t,sg),free:t.pow(3),H1:t.pow(4),H2:t.pow(5).mul(dyad(80))})),queries=[],eps=q(1,256).div(q(2*n).pow(4));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let S=ts[i].add(ts[j]),P0=ts[i].mul(ts[j]),C0=S.pow(2).add(P0.mul(2)).neg(),D0=q(-1).sub(C0.div(16));
  queries.push(query(P0.mul(S).mul(2),S.mul(2),C0.mul(sg),D0,1,P0.pow(2).sub(eps)));
 }
 let o=evalBank("complete true nonlinear graph pairs sign "+sg+" n"+n,P,queries,eps.div(2));A(o.distinctPairs===n*(n-1)/2);out.pairBanks.push(o);
}
// Independent actual moving full-first-jet cubic/quartic lifts.
const X0=v(1,0,0,0,1),E1=v(0,1,0,0,0),E2=v(0,0,1,0,0),E3=v(0,0,0,1,0),NR=v(0,0,0,0,1);
const outer=(a,b)=>a.flatMap(x=>b.map(y=>x.mul(y))),DV=u=>add(outer(X0,u),outer(u,X0)),V0=outer(X0,X0),Ds=[E1,E2,E3].map(DV),jet=[V0,...Ds],zero=range(25).map(()=>q(0));
function projJet(M){return jet.reduce((z,b)=>add(z,scale(b,dot(M,b).div(norm(b)))),zero)}
function lift(u){let J=add(outer(u,u),DV(scale(NR,q(-1,2))));return sub(J,projJet(J))}
const J1=lift(E1),J3=lift(E3),Jx=add(outer(E1,E2),outer(E2,E1));
let seed=123892;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
for(let m of [3,4])for(let keyBits of [3,7,14])for(let sb of [24,80]){
 let s=dyad(sb),t0=dyad(keyBits),Ls=[zero,J1,m===3?J3:Jx],W=[V0,...Ds.map((D,i)=>add(D,scale(Ls[i],s)))],G=W.map(a=>W.map(b=>dot(a,b))),P=[];
 for(let w of W)A(w[0].sub(w[6]).sub(w[12]).sub(w[18]).sub(w[24]).eq(0),"true sphere-restriction graph basis");
 for(let i=0;i<14;i++){
  let t=t0.mul(q(i+2,8)).mul(i%2===0?-1:1),e=t.abs().pow(m),z=v(t,t.pow(2).add(e.mul(q((i%3)-1,8))),(m===4?t.pow(3):q(0)).add(e.mul(q((i%5)-2,16))));
  let p=scale(z,s.div(2)),den=q(1).add(norm(p)),x=scale(p,q(2).div(den)).concat([q(1).sub(norm(p)).div(den)]);A(norm(x).eq(1));out.physicalSphereChecks++;
  let k=x.slice(0,3).map(y=>y.div(s)),T=k[0],Q1=k[1],Q2=k[2],radL=q(1).sub(s.pow(2).mul(Q1).div(2)),Hrad=x[3].sub(radL),Hgraph=s.pow(2).mul(Q1.sub(T.pow(2))),V=outer(v(1,...x),v(1,...x)),rhs=W.map(w=>dot(V,w)),coeff=solve(G,rhs),d2=norm(V).sub(dot(rhs,coeff)),res=V;for(let j=0;j<4;j++)res=sub(res,scale(W[j],coeff[j]));
  A(d2.eq(norm(res))&&d2.cmp(0)>0,"true moving W_s physical Gram residual exact");out.actualResidualChecks++;
  A(Hrad.pow(2).mul(q(1,1000)).cmp(d2)<=0,"actual radial affine residual bounded");out.radialErrorChecks++;
  A(Hgraph.pow(2).mul(q(1,1000)).cmp(d2)<=0,"actual curvature graph noise physically bounded");out.graphErrorChecks++;
  P.push({t:T,g:T.pow(2),free:Q2,H1:Hrad,H2:Hgraph,x,p,key:k,d2,radL})
 }
 P.sort((a,b)=>a.t.cmp(b.t));
 let qs=[],gamma=null,pairCount=0;
 for(let rep=0;rep<40;rep++){
  let n=v(s.mul(q(rnd(9)-4,4)),s.mul(q(rnd(7)-3,4)),q(rnd(7)-3,4),q(randN(),8));function randN(){return rnd(3)+1}
  if(n[2].eq(0))n[2]=q(1,2);
  while(norm(n).cmp(1)>0)n=scale(n,q(1,2));
  A(n[1].mul(s).abs().cmp(s.pow(2))<=0,"one physical transverse derivative small");out.singleDerivativeChecks++;
  A(n[2].mul(s).abs().div(s.pow(2)).cmp(q(1).div(s.mul(16)))>=0,"other physical transverse derivative genuinely large");out.largeOtherDerivativeChecks++;
  let vals=P.map(p=>dot(n,p.x)).sort((a,b)=>a.cmp(b));
  for(let j of [2,P.length-2]){
   if(vals[j].eq(vals[j-1]))continue;
   let k=vals[j].add(vals[j-1]).div(2),B1=s.mul(n[1]).sub(s.pow(2).mul(n[3]).div(2)),
       QQ=query(s.mul(n[0]),s.mul(n[2]),B1,n[3],B1.div(s.pow(2)),k.sub(n[3]));A(QQ.E.abs().cmp(2)<=0,"bounded graph-noise coefficient");
   let g=null,ballDen=n[3].add(k),center=null,r2=null;
   if(ballDen.cmp(0)>0){center=scale(n.slice(0,3),q(1).div(ballDen));r2=norm(center).add(n[3].sub(k).div(ballDen));if(r2.cmp(0)>0)out.physicalPositiveRadii++;else center=null}
   for(let p of P){let cap=dot(n,p.x).sub(k),f=sc(p,QQ);A(f.eq(cap)&&!f.eq(0),"exact actual physical score with only one small transverse derivative");out.physicalScoreChecks++;
    g=g===null?f.abs():min(g,f.abs());if(center){let power=r2.sub(norm(sub(p.p,center)));A(power.mul(ballDen).div(q(1).add(norm(p.p))).eq(cap),"independent physical ball power");A(power.cmp(0)===f.cmp(0));out.physicalBallPowerChecks++;out.physicalBallSigns++}}
   gamma=gamma===null?g:min(gamma,g);qs.push(QQ)
  }
 }
 let R=evalBank("actual moving fulljet order "+m+" key "+keyBits+" scale "+sb,P,qs,gamma,true);out.physicalBanks.push(R);
}
console.log(JSON.stringify(out,null,2));
