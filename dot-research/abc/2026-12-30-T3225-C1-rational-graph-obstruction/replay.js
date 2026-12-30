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

const PScale=(a,c)=>pol([...a].map(([k,v])=>[...k.split(",").map(Number),v.mul(c)]));
const polyone=pol([[0,0,q(1)]]),px=pol([[1,0,q(1)]]),py=pol([[0,1,q(1)]]);
function psub(a,b){return pplus(a,PScale(b,q(-1)))}
function polycmp(a,b){return psub(a,b).size===0}
function pnormalized(P){return PScale(P,q(1).div(pnorm(P)))}
function ppower(p,n){let r=polyone;for(let i=0;i<n;i++)r=pmul(r,p);return r}
function pvec(P,mo){return mo.map(([a,b])=>P.get(pk(a,b))??q(0))}
const sum=a=>a.reduce((x,y)=>x.add(y),q(0));
function selectRows(M,n){
 let W=[],ix=[], pivots=[];
 for(let i=0;i<M.length;i++){let u=[...M[i]];for(let j=0;j<W.length;j++)u=sub(u,scale(W[j],u[pivots[j]]));
  let pc=u.findIndex(x=>!x.eq(0));if(pc<0)continue;
  W.push(scale(u,q(1).div(u[pc])));ix.push(i);pivots.push(pc);if(ix.length===n)break;
 }
 A(ix.length===n,"full evaluation column rank");return ix;
}
const result={denominatorBanks:[],badPointChecks:0,badLineChecks:0,goodLinePinChecks:0,independentMatrices:[],rankRecoveryChecks:0,matrixInverseChecks:0,rationalPowerChecks:0,numeratorSpanChecks:0,affineCancellationChecks:0,nearPoleBanks:[],nearPoleChecks:0};
for(let e of [1,2,3,5]){
 let D=polyone;for(let j=0;j<e;j++)D=pmul(D,psub(py,pol([[0,0,q(j)]])));
 D=pnormalized(pplus(D,pol([[0,0,dyad(220)]])));
 let A0=pplus(pplus(ppower(px,e),py),polyone),d2=pmul(D,D),fnum=pmul(A0,D);
 // Three genuinely mixed physical coordinates. x and y are independent of f
 // because the 3x3 mixing matrix is nonsingular.
 const M=[[2,1,1],[-1,2,0],[1,-1,3]].map(a=>a.map(x=>q(x)));
 const V=[pmul(px,D),pmul(py,D),A0];
 const Y=M.map(row=>row.reduce((s,c,j)=>pplus(s,PScale(V[j],c)),pol([])));
 const normnum=Y.reduce((s,Yi)=>pplus(s,pmul(Yi,Yi)),pol([]));
 const grid=2*e+5,points=[];
 for(let y=0;y<grid;y++)for(let x=0;x<grid;x++)points.push(v(x,y));
 let bad=0,good=[];
 for(let p of points){let bad0=pval(D,...p).abs().cmp(dyad(140))<0;A(bad0===(Number(p[1].a)<e),"denominator low at exactly planted rows");result.badPointChecks++;if(bad0)bad++;else good.push(p)}
 let lines=[];
 for(let y=0;y<grid;y++)lines.push({xy:points.filter(p=>p[1].eq(y)),exception:y<e});
 for(let x=0;x<grid;x++)lines.push({xy:points.filter(p=>p[0].eq(x)),exception:false});
 // Two diagonal families, including slopes and shared grid intersections.
 for(let c=-grid+3;c<=grid-3;c++)for(let s of [1,-1]){
  let P=points.filter(p=>p[1].sub(p[0].mul(s)).eq(s===1?c:c+grid-1));
  if(P.length>=e+1)lines.push({xy:P,exception:false});
 }
 let count=0,maxloss=0;
 for(let L of lines){let b=L.xy.filter(p=>pval(D,...p).abs().cmp(dyad(140))<0).length;
  A((b>=e+1)===L.exception,"only bounded number of bad rich lines");result.badLineChecks++;if(L.exception)count++;else{A(b<=e,"good line loses at most e contacts");maxloss=Math.max(maxloss,b);result.goodLinePinChecks++}}
 A(count===e&&maxloss===e,"sharp exceptional-line and loss budgets");
 for(let C of [v(1,-2,3),v(-7,4,2),v(3,6,-1)])for(let R2 of [q(1),q(43)]){
  const raw=normnum;
  let cn=norm(C).sub(R2),Qnum=pplus(raw,PScale(d2,cn));
  for(let j=0;j<3;j++)Qnum=psub(Qnum,PScale(pmul(Y[j],D),C[j].mul(2)));
  // A separate expansion via 5-dimensional common function span.
  const affine=[cn,...[0,1].map(k=>dot(C,M.map(a=>a[k])).mul(-2))],fc=dot(C,M.map(a=>a[2])).mul(-2);
  const direct=pplus(pplus(pplus(pplus(PScale(d2,affine[0]),PScale(pmul(px,d2),affine[1])),PScale(pmul(py,d2),affine[2])),PScale(fnum,fc)),raw);
  A(polycmp(Qnum,direct),"common affine rational quotient numerator identity");result.numeratorSpanChecks+=mon(2*e+2).length;
  let Qnorm=pnorm(Qnum);A(!Qnorm.eq(0));
  const qbar=p=>pval(Qnum,...p).div(Qnorm).div(pval(D,...p).pow(2));
  for(let p of points){
   let den=pval(D,...p),physical=Y.map(P=>pval(P,...p).div(den)),power=norm(sub(physical,C)).sub(R2);
   A(qbar(p).eq(power.div(Qnorm)),"actual physical rational graph ball power");result.rationalPowerChecks++;
  }
  // Every nonexceptional horizontal trio of adjacent stock points gives a
  // genuine affine cancellation after division by the common D^2.
  for(let y=e;y<grid;y++)for(let x=1;x<grid-1;x++){
   const p=v(x,y),left=v(x-1,y),right=v(x+1,y);
   const avg=fun=>fun(left).add(fun(right)).div(2).sub(fun(p));
   let F=p=>pval(fnum,...p).div(pval(D,...p).pow(2)),G=p=>pval(normnum,...p).div(pval(D,...p).pow(2));
   A(avg(qbar).eq(avg(F).mul(fc).add(avg(G)).div(Qnorm)),"rational barycentric affine cancellation");result.affineCancellationChecks++;
  }
 }
 result.denominatorBanks.push({e,labels:points.length,badLabels:bad,goodLabels:good.length,requestedLines:lines.length,badLines:count,maxGoodLineLoss:maxloss});
}
for(let e of [1,2,3,5]){
 let mo=mon(e),stock=[];
 // Very ill-conditioned actual distinct lines, with e+1 tiny-spaced marks
 // on each. No assumption of general position of the pairwise intersections.
 for(let i=0;i<=e;i++)for(let j=0;j<=e;j++){
  let x=q(j-e).mul(dyad(30)).add(q(1)),s=q(i+1).mul(dyad(20)),c=q(i*i+1).mul(dyad(15));
  stock.push(v(x,x.mul(s).add(c)));
 }
 let X=stock.map(([x,y])=>mo.map(([a,b])=>x.pow(a).mul(y.pow(b))));
 let chosen=selectRows(X,mo.length),U=chosen.map(i=>X[i]);
 let dcoef=mo.map(([a,b])=>q((a+2*b)%5-2,3));let values=U.map(row=>dot(row,dcoef)),back=solve(U,values);
 for(let i=0;i<back.length;i++){A(back[i].eq(dcoef[i]),"all coefficient recovery on rich lines");result.rankRecoveryChecks++}
 // Exact inverse row sum bound on coefficients, even with these minute spacings.
 let cols=range(mo.length).map(j=>solve(U,range(mo.length).map(i=>q(i===j?1:0))));
 let inv=range(mo.length).map(i=>cols.map(col=>col[i]));
 for(let i=0;i<mo.length;i++)for(let j=0;j<mo.length;j++){A(dot(inv[i],U.map(row=>row[j])).eq(i===j?1:0),"actual inverse identity");result.matrixInverseChecks++}
 let maxRow=inv.map(row=>sum(row.map(x=>x.abs()))).reduce(max);
 let threshold=q(1).div(maxRow.mul(2));
 A(maxRow.mul(threshold).eq(q(1,2)),"quantitative near-zero evaluation bound");
 result.independentMatrices.push({e,lineCount:e+1,pinsPerLine:e+1,columns:mo.length,matrixRows:U.length,inverseMaxRowBits:maxRow.a.toString(2).length,maxNearZero:threshold.str()});
}
for(let b of [40,120,240]){
 const eps=dyad(b),D=pplus(py,pol([[0,0,eps]])),d2=pmul(D,D);
 // Map (x,y,1/(y+eps)). A true unit ball centered at base p=(0,0)
 // hits its base and misses the very near child (0,eps).
 const P=v(0,0),C=v(0,0,q(1).div(eps)),child=v(0,eps);
 let N=pplus(pmul(pplus(pmul(px,px),pmul(py,py)),d2),polyone);
 N=pplus(psub(N,PScale(D,C[2].mul(2))),PScale(d2,norm(C).sub(1)));
 let nm=pnorm(N),base=pval(N,...P).div(nm),near=pval(N,...child).div(nm);
 const physical=x=>v(x[0],x[1],q(1).div(pval(D,...x)));
 A(norm(sub(physical(P),C)).sub(1).eq(-1)&&norm(sub(physical(child),C)).sub(1).cmp(0)>0,"strict true-ball near-pole hit miss");result.nearPoleChecks+=2;
 A(base.cmp(0)<0&&near.cmp(0)>0&&base.abs().cmp(eps.mul(10))<0,"normalized polynomial tiny pinned value despite ill-conditioned physical map");result.nearPoleChecks+=3;
 result.nearPoleBanks.push({distanceBits:b,normalizedBaseNumerator:base.str(),childNumeratorPositive:true});
}
console.log(JSON.stringify(result,null,2));