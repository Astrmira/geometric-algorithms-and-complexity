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

const out={chordFractionChecks:0,chordBoundChecks:0,actualBanks:[],actualScoreChecks:0,actualPairTraces:0,crossingPairChecks:0,cancellationChecks:0,sameSignNoiseChecks:0,sameColorGapChecks:0,BZeroCrossings:0,bothNoiseCrossings:0,H2OnlyCrossings:0,extremeCliqueBanks:[],cliqueAdjacentChecks:0,cliqueRatioBoundaryChecks:0,cliqueMultiplierChecks:0,repeatedKeySignChecks:0,physicalBanks:[],physicalSphereChecks:0,physicalRankChecks:0,physicalResidualGramChecks:0,physicalResidualBounds:0,physicalScoreIdentities:0,physicalTrueBallPowerChecks:0,physicalTrueBallSigns:0,physicalPositiveRadiusQueries:0,physicalPairCrossings:0,hereditaryBanks:[],hereditaryExpectChecks:0,hereditaryWitnessChecks:0,hereditaryDegeneracyChecks:0,meanBanks:[]};
const min=(a,b)=>a.cmp(b)<=0?a:b;
function frac(a,b,c){
 let l=a.mul(a.add(b).add(c)).div(a.add(c).mul(a.add(b))),m=a.mul(b).div(a.add(c).mul(b.add(c))),d=l.sub(m),exact=a.mul(c).div(a.add(c)).mul(q(1).div(a.add(b)).add(q(1).div(b.add(c))));
 A(l.cmp(0)>0&&l.cmp(1)<0&&m.cmp(0)>0&&m.cmp(1)<0&&d.cmp(0)>0&&d.eq(exact),"exact proper crossing chord fractions");out.chordFractionChecks++;
 A(d.cmp(min(a,c).mul(2).div(b))<=0,"actual min-endpoint gap bound");out.chordBoundChecks++;return [l,m,d]
}
for(let x of [-400,-100,-3,0,3,100,400])for(let y of [-400,-100,-3,0,3,100,400])for(let z of [-400,-100,-3,0,3,100,400]){
 const p=e=>e<0?dyad(-e):q(1n<<BigInt(e));frac(p(x),p(y),p(z));
}
function score(p,Q){return Q.A.mul(p.T).add(Q.B.mul(p.Q)).add(Q.C.mul(p.T.pow(2).add(p.H2))).add(Q.D.mul(p.H1)).sub(Q.b)}
const hitset=(P,Q)=>range(P.length).filter(i=>score(P[i],Q).cmp(0)>0);
function sorted(P){return [...P].sort((a,b)=>a.T.cmp(b.T))}
function mix(p,q0,l,key){return p[key].mul(q(1).sub(l)).add(q0[key].mul(l))}
function mixScore(p,q0,l,Q){return score(p,Q).mul(q(1).sub(l)).add(score(q0,Q).mul(l))}
const norm1=z=>z.reduce((s,x)=>s.add(x.abs()),q(0));
function fl(x){return x.a>=0n?x.a/x.b:(x.a-x.b+1n)/x.b}
function edgeColor(P,e,gamma){let v=[];for(let j of e.ids)for(let key of ["H1","H2"])v.push(fl(P[j][key].div(gamma.div(8))).toString());return (e.Q.B.cmp(0)>=0?"pos":"neg")+":"+v.join(",")}
function checkCross(P,e,f,gamma,U,physical=false){
 let [i,k]=e.ids,[j,l]=f.ids;if(j<i)return checkCross(P,f,e,gamma,U,physical);if(!(i<j&&j<k&&k<l))return false;
 let a=P[j].T.sub(P[i].T),b=P[k].T.sub(P[j].T),c=P[l].T.sub(P[k].T),[lam,mu,dd]=frac(a,b,c);
 let tE=mix(P[i],P[k],lam,"T"),tF=mix(P[j],P[l],mu,"T"),
 sE=P[i].T.pow(2).mul(q(1).sub(lam)).add(P[k].T.pow(2).mul(lam)),sF=P[j].T.pow(2).mul(q(1).sub(mu)).add(P[l].T.pow(2).mul(mu));
 A(tE.eq(tF)&&sE.eq(sF),"genuine projected parabolic chord crossing");
 let dq=mix(P[i],P[k],lam,"Q").sub(mix(P[j],P[l],mu,"Q")),dh1=mix(P[i],P[k],lam,"H1").sub(mix(P[j],P[l],mu,"H1")),dh2=mix(P[i],P[k],lam,"H2").sub(mix(P[j],P[l],mu,"H2"));
 let X1=mixScore(P[i],P[k],lam,e.Q).sub(mixScore(P[j],P[l],mu,e.Q)),X2=mixScore(P[i],P[k],lam,f.Q).sub(mixScore(P[j],P[l],mu,f.Q));
 A(X1.eq(e.Q.B.mul(dq).add(e.Q.C.mul(dh2)).add(e.Q.D.mul(dh1)))&&X2.eq(f.Q.B.mul(dq).add(f.Q.C.mul(dh2)).add(f.Q.D.mul(dh1))),"exact actual chord chord score cancellation");out.cancellationChecks+=2;
 A(X1.cmp(gamma.mul(2))>=0&&X2.cmp(gamma.mul(-2))<=0,"both true separated pair score differences");
 out.crossingPairChecks++;if(physical)out.physicalPairCrossings++;
 let same=(e.Q.B.cmp(0)>=0)===(f.Q.B.cmp(0)>=0),hn=dh1.abs().add(dh2.abs());
 if(same){
  A(hn.cmp(gamma.mul(2))>=0,"actual same-sign crossing two-noise lower");out.sameSignNoiseChecks++;
  if(e.Q.B.eq(0)||f.Q.B.eq(0))out.BZeroCrossings++;
  if(!dh1.eq(0)&&!dh2.eq(0))out.bothNoiseCrossings++;
  if(dh1.eq(0)&&!dh2.eq(0))out.H2OnlyCrossings++;
  if(edgeColor(P,e,gamma)===edgeColor(P,f,gamma)){
   A(hn.cmp(gamma.div(4).add(U.mul(gamma).mul(dd).mul(2)))<=0,"actual same-color interpolation upper");
   A(dd.cmp(q(7,8).div(U))>=0&&min(a,c).cmp(b.div(U).div(8))>=0,"actual same-color separated crossing gap");
   out.sameColorGapChecks++;
  }
 }return true;
}
function checkBank(name,P,queries,gamma=null,physical=false){
 A(P.every((p,i)=>i===0||p.T.cmp(P[i-1].T)>0),"actual distinct increasing parabola keys");
 let all=[];
 for(let Q of queries){
  A(Q.C.abs().cmp(1)<=0&&Q.D.abs().cmp(1)<=0,"normalized bounded actual residual coefficients");
  let vals=P.map(p=>score(p,Q));if(vals.some(x=>x.eq(0)))continue;
  let margin=vals.map(x=>x.abs()).reduce(min);if(gamma!==null&&margin.cmp(gamma)<0)continue;
  let ids=range(P.length).filter(i=>vals[i].cmp(0)>0);all.push({Q,ids,margin});out.actualScoreChecks+=P.length;
 }
 if(gamma===null)gamma=all.map(v=>v.margin).reduce(min);
 let U=max(q(1),P.map(p=>norm1([p.H1,p.H2])).reduce(max).div(gamma));
 let edges=[],seen=new Set;
 for(let e of all.filter(x=>x.ids.length===2)){let key=e.ids.join(",")+":"+(e.Q.B.cmp(0)>=0?"pos":"neg");if(!seen.has(key)){seen.add(key);edges.push(e)}}
 let crosses=0;
 for(let i=0;i<edges.length;i++)for(let j=0;j<i;j++)if(checkCross(P,edges[i],edges[j],gamma,U,physical))crosses++;
 let unique=new Set(edges.map(e=>e.ids.join(",")));out.actualPairTraces+=unique.size;
 let result={name,N:P.length,actualSeparatedQueries:all.length,uniquePairs:unique.size,signedPairWitnesses:edges.length,crosses,gamma:gamma.str(),pointwiseU:U.str()};
 out.actualBanks.push(result);return {P,all,edges,gamma,U,result};
}
function query(A0,B0,C0,D0,b0){return {A:q(A0),B:q(B0),C:q(C0),D:q(D0),b:q(b0)}}
function normQuery(Q0){let M=max(q(1),max(Q0.C.abs(),Q0.D.abs()));return query(...["A","B","C","D","b"].map(k=>Q0[k].div(M)))}
function quarticPair(t,u,eps){let Sum=t.add(u),P=t.mul(u);return query(P.mul(Sum).mul(2),Sum.mul(2),Sum.pow(2).add(P.mul(2)).neg(),-1,P.pow(2).sub(eps))}
function momentBank(n){
 let ts=range(n).map(i=>q(i+1,2*n)),noise=dyad(160),P=ts.map((t,i)=>({T:t,Q:t.pow(3),H1:t.pow(4),H2:noise.mul(q(i%3-1))})),eps=q(1,256).div(q(2*n).pow(4)),qs=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)qs.push(normQuery(quarticPair(ts[i],ts[j],eps)));
 let b=checkBank("complete moment-curve true pairs, second ordinate nonzero",P,qs);
 A(b.result.uniquePairs===n*(n-1)/2,"all actual moment curve pairs verified");return b;
}
const mom=momentBank(9);momentBank(15);
// Exact crossing solely due second noise, B=0 (and optional nonzero B).
{
 let P=range(4).map(i=>({T:q(i),Q:q(0),H1:q(0),H2:q(i%2-i*i)}));
 let Bk=checkBank("true B=0 crossing with only second ordinate",P,[query(0,0,-1,0,q(-1,2)),query(0,0,1,0,q(1,2)),query(0,1,-1,0,q(-1,2)),query(0,-1,1,0,q(1,2))],q(1,2));
 A(Bk.result.uniquePairs===2&&Bk.result.crosses>=1);
}
// A same-color crossing at a true margin, with two widely separated endpoint-height levels.
{
 let P=[{T:q(0),Q:q(0),H1:q(0),H2:q(0)},{T:q(5),Q:q(0),H1:q(0),H2:q(0)},
        {T:q(6),Q:q(0),H1:q(10),H2:q(0)},{T:q(11),Q:q(0),H1:q(10),H2:q(0)}];
 // Need pairs (0,2),(1,3); solve via actual curvature. For first, simplest D=+1, B=0 and
 // C chosen negative to put both inside a parabolic arc at endpoints, q1=miss due height discontinuity.
 // Search exact integer query coefficients; keep all true pair traces.
 let qs=[];
 for(let A0 of range(23).map(i=>i-11))for(let C0 of [-1,0,1])for(let D0 of [-1,0,1]){
  let Q0=query(A0,0,C0,D0,0),vals=P.map(p=>score(p,Q0)).sort((a,b)=>a.cmp(b));
  if(vals[2].sub(vals[1]).cmp(q(1))>=0){Q0.b=vals[2].add(vals[1]).div(2);qs.push(Q0)}
 }
 let b=checkBank("exact same-endpoint-bin crossing controls",P,qs,q(1,2));
 // Force meaningful same-color crossing via two projected 3D affine plateaus:
 // e={0,2}, f={1,3} separated by H relative to a quadratic baseline.
 A(b.result.uniquePairs>=2);
}
// Dense arbitrary actual banks of integer/half-integer height and both signs.
let seed=56789123;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
let herbBank=null;
for(let n of [8,13,22]){
 let P=range(n).map(i=>({T:q(i*i+3*i,3),Q:q(rnd(61)-30,2),H1:q(rnd(33)-16,2),H2:q(rnd(33)-16,2)})),qs=[];
 for(let it=0;it<700;it++){
  let Q0=query(q(rnd(45)-22,4),q(rnd(15)-7,3),q(rnd(9)-4,4),q(rnd(9)-4,4),0);
  let vals=P.map(p=>score(p,Q0)).sort((a,b)=>a.cmp(b));
  for(let j of [1,n-2,n-1,Math.max(1,n-4),Math.max(1,n-5)])if(vals[j].sub(vals[j-1]).cmp(q(1,2))>=0){let Q1={...Q0,b:vals[j].add(vals[j-1]).div(2)};qs.push(Q1)}
 }
 let b=checkBank("mixed bounded vector noise actual affine-parabolic bank "+n,P,qs,q(1,4));if(n===8)herbBank=b;
}
// Preserve actual strict score signs while splitting tied T keys; original queries use true labels.
{
 let P=[{T:q(0),Q:q(0),H1:q(0),H2:q(0)},{T:q(0),Q:q(0),H1:q(2),H2:q(0)},{T:q(0),Q:q(2),H1:q(0),H2:q(0)},{T:q(1),Q:q(0),H1:q(0),H2:q(0)},{T:q(1),Q:q(0),H1:q(2),H2:q(0)}],qs=[query(0,0,0,1,1),query(0,1,0,0,1),query(1,0,0,0,q(1,2)),query(0,0,-1,1,q(1,2))];
 let P1=P.map((p,i)=>({...p,T:p.T.add(dyad(100).mul(i+1))}));
 for(let Q0 of qs)for(let i=0;i<P.length;i++){let s=score(P[i],Q0),z=score(P1[i],Q0);A(!s.eq(0)&&z.cmp(0)===s.cmp(0)&&z.abs().cmp(s.abs().div(2))>=0);out.repeatedKeySignChecks++}
 checkBank("real repeated keys preserved by independent tiny T perturbation",P1,qs);
}
// Exact extreme first/last clique radial ratio controls (only adjacent inequalities needed).
for(let U of [1,2,8,32,128,512]){
 let eta=q(1,8*U),Ls=[q(1n<<400n),q(1)],Rs=[dyad(400),eta.mul(2)],steps=0;
 // Maximal recurrence with rational coefficients: stop before L becomes nonpositive.
 while(steps<2000){
  let L=Ls.at(-1),R=Rs.at(-1),Ln=L.sub(eta.mul(R)).div(q(1).add(eta));if(Ln.cmp(0)<=0||R.div(L).cmp(q(1).div(eta).mul(q(3,4)))>=0)break;
  let Rn=R.add(eta.mul(Ln.add(R)));Ls.push(Ln);Rs.push(Rn);steps++;
 }
 // attach final extremely outlying ratio while preserving previous left loss if possible.
 let L=Ls.at(-1),R=Rs.at(-1),Ln=L.sub(eta.mul(R)).div(q(1).add(eta)).div(2);
 if(Ln.cmp(0)>0){Ls.push(Ln);Rs.push(q(1n<<400n))}
 for(let i=0;i+1<Ls.length;i++){
  let g=Ls[i+1].add(Rs[i]),a=Ls[i].sub(Ls[i+1]),c=Rs[i+1].sub(Rs[i]);
  A(a.cmp(eta.mul(g))>=0&&c.cmp(eta.mul(g))>=0,"extreme exact adjacent chord gap hypotheses");out.cliqueAdjacentChecks++;
  A(Rs[i+1].div(Ls[i+1]).cmp(Rs[i].div(Ls[i]).mul(q(1).add(eta).pow(2)))>=0,"exact clique ratio multiplier");out.cliqueMultiplierChecks++;
 }
 for(let i=1;i+1<Ls.length;i++){let r=Rs[i].div(Ls[i]);A(r.cmp(eta)>=0&&r.cmp(q(1).div(eta))<=0,"every intermediate clique ratio bounded, extremes excluded");out.cliqueRatioBoundaryChecks++}
 // Compare m to standard soft constant using exact powers rather than floating logs.
 if(Ls.length>=3)A(q(1).add(eta).pow(2*(Ls.length-3)).cmp(q(1).div(eta.pow(2)))<=0);
 out.extremeCliqueBanks.push({U,edges:Ls.length,firstRatioTiny:Rs[0].div(Ls[0]).cmp(dyad(700))<0,lastRatioHuge:Rs.at(-1).div(Ls.at(-1)).cmp(q(1n<<300n))>0});
}
// Exact fixed rank-one W0 ten-equation projection basis.
const X0=v(1,0,0,0,1),e1=v(0,1,0,0,0),e2=v(0,0,1,0,0),Ar=v(0,0,0,0,q(-1,2));
const outer=(a,b)=>a.flatMap(x=>b.map(y=>x.mul(y))),DV=z=>add(outer(X0,z),outer(z,X0));
const W=[outer(X0,X0),DV(e1),DV(e2),add(outer(e1,e1),DV(Ar))],G=W.map(a=>W.map(b=>dot(a,b)));
for(let w of W){A(w[0].sub(w[6]).sub(w[12]).sub(w[18]).sub(w[24]).eq(0),"actual W0 basis in sphere-restriction hyperplane");out.physicalRankChecks++}
function physPoint(p){
 let den=q(1).add(norm(p)),x=scale(p,q(2).div(den)).concat([q(1).sub(norm(p)).div(den)]),H1=p[2],H2=p[1].pow(2).add(p[2].pow(2)),V=outer(v(1,...x),v(1,...x)),r=W.map(w=>dot(V,w)),coeff=solve(G,r),res2=norm(V).sub(dot(r,coeff));
 A(norm(x).eq(1));out.physicalSphereChecks++;A(res2.cmp(0)>=0);out.physicalResidualGramChecks++;
 let residual=V;for(let j=0;j<4;j++)residual=sub(residual,scale(W[j],coeff[j]));A(norm(residual).eq(res2),"independent actual Frobenius residual norm vs Gram solve");
 A(norm1([H1,H2]).pow(2).cmp(res2.mul(1000))<=0,"true physical residual bounds both actual ordinates");out.physicalResidualBounds++;
 return {T:p[0],Q:p[1],H1,H2,p,x,den,res2};
}
function checkPhys(name,P,qs,gamma=null){
 let qbank=[],pairs=0,minGamma=null;
 for(let Q0 of qs){
  let n=v(Q0.A.div(2),Q0.B.div(2),Q0.D.div(2),Q0.C.neg().sub(Q0.b).div(2)),k=Q0.C.neg().add(Q0.b).div(2),normCap=norm(n);
  let M=q(1);while(normCap.cmp(M.pow(2))>0)M=M.mul(2);
  if(k.abs().cmp(M)>0)continue;
  n=scale(n,q(1).div(M));k=k.div(M);A(norm(n).cmp(1)<=0&&k.abs().cmp(1)<=0,"actual physical affine unit normal bound");
  let den=n[3].add(k);if(den.cmp(0)<=0)continue;
  let center=scale(n.slice(0,3),q(1).div(den)),r2=norm(center).add(n[3].sub(k).div(den));if(r2.cmp(0)<=0)continue;
  out.physicalPositiveRadiusQueries++;
  let QQ=query(n[0],n[1],n[3].add(k).div(-2),n[2],k.sub(n[3]).div(2)); // half the true denominator-multiplied score, normalized C,D≤1.
  A(QQ.C.abs().cmp(1)<=0&&QQ.D.abs().cmp(1)<=0);
  let capvals=[];
  for(let p of P){
   let cap=dot(n,p.x).sub(k),pow=r2.sub(norm(sub(p.p,center))),sc=score(p,QQ);
   A(sc.mul(2).eq(p.den.mul(cap)),"exact true physical shared parabolic score with both ordinates");out.physicalScoreIdentities++;
   A(pow.mul(den).div(p.den).eq(cap),"independent true bounded open ball physical power identity");out.physicalTrueBallPowerChecks++;
   A(pow.cmp(0)===sc.cmp(0)&&cap.cmp(0)===sc.cmp(0),"actual physical ball signs");out.physicalTrueBallSigns++;
   capvals.push(cap);
  }
  if(capvals.some(z=>z.eq(0)))continue;
  let g=capvals.map(z=>z.abs()).reduce(min).div(2); // True physical margin /2 retained by denominator≥1.
  if(gamma!==null&&g.cmp(gamma)<0)continue;
  if(minGamma===null||g.cmp(minGamma)<0)minGamma=g;
  qbank.push(QQ);
 }
 if(gamma!==null)minGamma=gamma;let Bk=checkBank(name,P,qbank,minGamma,true);out.physicalBanks.push(Bk.result);return Bk;
}
{
 // Every abstract positive-t moment-curve pair transfers to a genuine small actual W0 stock;
 // H2 is real v²+z² and not set to zero even though small in this bank.
 let n=10,ts=range(n).map(i=>q(i+1,2*n)),eps=dyad(24),qs=[],P=ts.map(t=>physPoint(v(eps.pow(4).mul(t),eps.pow(7).mul(t.pow(3)),eps.pow(10).mul(t.pow(4)))));
 let tol=q(1,256).div(q(2*n).pow(4));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let Q0=quarticPair(ts[i],ts[j],tol);qs.push(query(eps.pow(6).mul(Q0.A),eps.pow(3).mul(Q0.B),eps.pow(2).mul(Q0.C),Q0.D,eps.pow(10).mul(Q0.b)));
 }
 let Bk=checkPhys("actual tiny fixed-W0 bounded balls: all pair moment transfer",P,qs);
 A(Bk.result.uniquePairs===n*(n-1)/2,"all true physical pair transfers");
}
for(let n of [10,16]){
 let eps=dyad(8),P=range(n).map(i=>physPoint(v(eps.pow(4).mul(q(i-5,2)),eps.pow(4).mul(q(rnd(17)-8,2)),eps.pow(8).mul(q(rnd(17)-8,2))))),qs=[];
 for(let it=0;it<600;it++){
  let A0=eps.pow(4).mul(q(rnd(25)-12,2)),B0=eps.pow(4).mul(q(rnd(17)-8,2)),C0=q(-(rnd(4)+1),4),D0=q(rnd(9)-4,4),Q0=query(A0,B0,C0,D0,0),vals=P.map(p=>score(p,Q0)).sort((a,b)=>a.cmp(b));
  if(vals[n-2].sub(vals[n-3]).cmp(eps.pow(8).div(16))>=0){Q0.b=vals[n-2].add(vals[n-3]).div(2);qs.push(Q0)}
 }
 checkPhys("actual W0 two comparable noise scales bounded balls "+n,P,qs);
}
// Exact hereditary co-hit witness sampling on all substocks of a real n=8 trace bank.
{
 let P=herbBank.P,n=P.length,F=[...new Set(herbBank.all.map(e=>e.ids.reduce((s,i)=>s|(1<<i),0)))],pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
 for(let Z=1;Z<(1<<n);Z++)for(let l of [2,3,4,5]){
  let Wits=new Map,shallow=[...new Set(F.map(f=>f&Z))].filter(f=>pop(f)<=l);
  for(let f of shallow)for(let i=0;i<n;i++)if(f&(1<<i))for(let j=i+1;j<n;j++)if(f&(1<<j)){let e=(1<<i)|(1<<j);if(!Wits.has(e))Wits.set(e,f)}
  let E=Wits.size,acc=q(0),ev=q(0),p=q(1,l),zpop=pop(Z);
  for(let W0=Z;;W0=(W0-1)&Z){
   let m=pop(W0),prob=p.pow(m).mul(q(1).sub(p).pow(zpop-m)),actual=new Set(F.map(f=>f&W0).filter(f=>pop(f)===2));
   acc=acc.add(prob.mul(actual.size));let witnessed=0;
   for(let [e,f]of Wits)if((f&W0)===e){A(actual.has(e),"actual sampled two-trace of original witness");witnessed++;out.hereditaryWitnessChecks++}
   ev=ev.add(prob.mul(witnessed));if(W0===0)break;
  }
  let exact=q(0);for(let [e,f]of Wits)exact=exact.add(p.pow(2).mul(q(1).sub(p).pow(pop(f)-2)));
  A(ev.eq(exact)&&acc.cmp(ev)>=0&&ev.cmp(p.pow(2).mul(q(1).sub(p).pow(l-2)).mul(E))>=0,"full exact hereditary random pair witness inequality");out.hereditaryExpectChecks++;
  // Every shallow trace is a clique, and greedy degeneracy order charge is exact.
  let remaining=Z,deg=0,seen=new Set;
  while(remaining){let ids=range(n).filter(i=>remaining&(1<<i)),ds=ids.map(i=>[i,ids.filter(j=>i!==j&&Wits.has((1<<i)|(1<<j))).length]);ds.sort((a,b)=>a[1]-b[1]);deg=Math.max(deg,ds[0][1]);let first=ds[0][0];for(let f of shallow)if(f&(1<<first)&&!seen.has(f)){let rem=f&~(1<<first);for(let j=0;j<n;j++)if(rem&(1<<j)){A(Wits.has((1<<first)|(1<<j)))}A((rem&remaining)===rem);seen.add(f);out.hereditaryDegeneracyChecks++}remaining&=~(1<<first)}
  A(seen.size===shallow.filter(f=>f!==0).length);
 }
 out.hereditaryBanks.push({N:n,actualOriginalDistinctTraces:F.length,allNonemptySubstocks:(1<<n)-1});
}
for(let n of [37,200,900]){
 let populations=range(16).map(j=>j===0?n:Math.floor(n/(2**j*(j+1)**2))),N=populations.reduce((s,x)=>s+x,0),k=q(Math.floor(n/8)+1),height=populations.reduce((s,x,j)=>s+BigInt(x)*(1n<<BigInt(j)),0n),sum=q(0),cost=q(0);
 for(let j=0;j<populations.length;j++){let kj=k.div(q(8n<<BigInt(Math.ceil(j/2))));sum=sum.add(kj);cost=cost.add(q(populations[j]*(1+j)).div(kj))}
 A(sum.cmp(k)<0&&cost.cmp(q(height).mul(24).div(k))<=0);out.meanBanks.push({N,k:k.str(),weightedHeight:height.toString(),sumThreshold:sum.str(),costProxy:cost.str()})
}
console.log(JSON.stringify(out,null,2));
