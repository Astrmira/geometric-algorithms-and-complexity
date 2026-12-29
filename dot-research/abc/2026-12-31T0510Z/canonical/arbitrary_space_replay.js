"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const sum=A=>A.reduce((s,x)=>s.add(x),q(0));

function ceilLog2(x){assert(x.cmp(0)>0,"positive log");let b=Math.max(0,x.a.toString(2).length-x.b.toString(2).length);while(x.cmp(q(1n<<B(b)))>0)b++;return b}
function logIndex(x){return x.cmp(0)===0?0:ceilLog2(q(1).add(x.abs()))}
let exponentWindows=0,exponentComparisons=0,maxWindow=0;
const I=[[0,0],[21,21],[28,37],[42,42],[56,74],[112,148]].map(x=>x.map(B));
const U=Array.from({length:201},(_,j)=>4n*8n**B(j));
for(let a=0;a<I.length;a++)for(let b=a+1;b<I.length;b++){
 const gap=I[b][0]-I[a][1],spread=I[b][1]-I[a][0];
 const Lset=new Set(["0","-100","100","56","-56"]);
 for(let u of U)for(let t of [gap*u-56n,spread*u+56n,gap*u,spread*u])for(let f of [-1n,0n,1n])Lset.add((t+f).toString());
 for(let str of Lset){let l=B(str),k=0;
  for(let u of U){const lo=gap*u-56n,hi=spread*u+56n;if(lo<=l&&l<=hi)k++;exponentComparisons++;}
  assert(k<=4,"at most four levels per fixed pair");maxWindow=Math.max(maxWindow,k);exponentWindows++;
 }
}
let rowsChecked=0,actualHits=0,refinedVerticalChecks=0,affineExpansions=0,ratioComparisons=0,dominanceChecks=0,adaptiveMargins=0,adaptiveDeepest=0,chargeLowerChecks=0,weightedBudgets=0,heavyTracesChecked=0,weightedNetBounds=0,querySubsetCases=0;const levels=new Set(),banks=[];
for(let d of [1,2,3]){
 const n=2**d,S=Array.from({length:d+1},(_,j)=>dyad(4*(8**j))),A=[],Z=[],Bv=[];
 for(let s=0;s<n;s++){let a=q(1),z=0;for(let k=1;k<=d;k++)if((s>>(d-k))&1){a=a.add(S[k].mul(2));z+=18*8**(d-k)}A.push(a);Z.push(z);Bv.push(q(1n<<B(z)))}
 const lam=dyad(4*Z[n-1]+12*8**d+10),lam2=lam.pow(2),P=[];
 for(let i=0;i<=d;i++){let j=d-i;
  for(let p=0;p<2**j;p+=2)for(let t=0;t<2**i;t+=2){
   const X=A[2**i*p].sub(S[j].pow(3).div(4)),Y=Bv[2**j*t].mul(S[j].pow(2)),H=Y.pow(2),L=lam2.mul(X.pow(2)).add(lam2.pow(2).mul(H.pow(2).add(H.pow(4))));
   P.push({i,j,p,t,X,Y,H,L});rowsChecked++;
  }
 }
 const Qs=[];
 for(let s=0;s<n;s++)for(let t=0;t<n;t++){
  if(d===3&&((s+3*t)%4!==0&&!(s===0&&t===0)))continue;
  let hits=[];
  for(let i=0;i<P.length;i++){let p=P[i];if(Math.floor(s/2**p.i)!==p.p||Math.floor(t/2**p.j)!==p.t)continue;
   let Del=A[s].sub(p.X),h=p.Y.div(Bv[t]);
   assert(Del.cmp(S[p.j].pow(3).div(4))>=0&&Del.cmp(S[p.j].pow(3).div(2))<=0,"horizontal gap");
   assert(h.pow(14).cmp(S[p.j].pow(37))>=0&&h.cmp(S[p.j].pow(2))<=0,"refined vertical gap");refinedVerticalChecks++;
   let h2=h.pow(2),Dq=Del.pow(2).add(h2.pow(2)).sub(h2.mul(2)),num=Dq.add(lam2.mul(p.H.pow(2).add(p.H.pow(4))));
   assert(num.cmp(0)<0&&num.neg().div(q(1).add(p.L)).cmp(S[p.j].pow(4).mul(2))<=0,"actual canonical margin proxy");
   adaptiveMargins++;hits.push({i,Del,h,h2});actualHits++;
  }
  Qs.push({s,t,hits});
 }
 const coefBank=[v(1,0,0,0,0),v(0,1,0,0,0),v(0,0,1,0,0),v(0,0,0,1,0),v(0,0,0,0,1),v(1,-1,1,-1,1),v(-1,0,1,-1,0)];
 // These high-dynamic-range rows place candidate cancellations at selected geometric depths.
 for(let j=0;j<=d;j++)coefBank.push([S[j].pow(3).neg(),q(1),q(0),q(0),q(0)],[S[j].pow(4).neg(),q(0),q(0),q(1),q(0)],[q(1),q(-2),q(1),S[j].pow(2).neg(),q(0)]);
 for(let [aa,bb,cc,dd,ee] of (d===3?coefBank.slice(0,10):coefBank)) {
  assert([aa,bb,cc,dd,ee].map(x=>x.abs()).reduce(max).eq(q(1))||[aa,bb,cc,dd,ee].map(x=>x.abs()).reduce(max).eq(q(2)),"coefficient infinity proxy");
  const F=P.map(p=>aa.add(bb.mul(p.X)).add(cc.mul(p.X.pow(2))).add(dd.mul(p.H)).add(ee.add(cc.mul(lam2)).mul(p.H.pow(2))).add(cc.mul(lam2).mul(p.H.pow(4))));
  let Exc=[];
  for(let query of Qs){
   let a=A[query.s],b=Bv[query.t],ex=new Set();
   const C=[aa.add(bb.mul(a)).add(cc.mul(a.pow(2))),bb.add(cc.mul(a).mul(2)).neg(),cc,dd.mul(b.pow(2)),ee.add(cc.mul(lam2)).mul(b.pow(4)),cc.mul(lam2).mul(b.pow(8))];
   assert(C.map(x=>x.abs()).reduce(max).cmp(q(1,8))>=0,"uniform effective coefficient");
   for(let z of query.hits){let terms=[C[0],C[1].mul(z.Del),C[2].mul(z.Del.pow(2)),C[3].mul(z.h2),C[4].mul(z.h2.pow(2)),C[5].mul(z.h2.pow(4))];
    assert(sum(terms).eq(F[z.i]),"exact affine expansion");affineExpansions++;
    let mags=terms.map(x=>x.abs()).filter(x=>x.cmp(0)>0).sort((x,y)=>-x.cmp(y));let compare=false;
    for(let u=0;u<mags.length;u++)for(let v=u+1;v<mags.length;v++){if(mags[u].cmp(mags[v].mul(16))<=0)compare=true;ratioComparisons++}
    if(compare)ex.add(z.i);
    else{assert(mags.length>0&&F[z.i].abs().cmp(mags[0].mul(q(11,16)))>=0,"noncomparable dominance");dominanceChecks++}
   }
   assert(ex.size<=60,"absolute per-query exception count");Exc.push(ex);
  }
  // Select canonical query subsets, delete a variable prefix of deep rows, and choose weights
  // after re-normalizing by the deepest actually eligible level. The e proxy equals
  // |(1+L)J/(lambda^2 T)|/(1+L)/s_star^4, up to fixed norm/margin factors.
  for(let dep=0;dep<=d;dep++)for(let mode of (d===3?[0]:[0,1,2])){
   let admitted=Qs.map((Q,u)=>({Q,u,hits:Q.hits.filter(z=>P[z.i].j<=dep)})).filter(z=>(z.u+mode)%3!==2&&z.hits.length);
   if(!admitted.length)continue;let js=Math.max(...admitted.flatMap(z=>z.hits.map(h=>P[h.i].j)));levels.add(js);adaptiveDeepest++;
   let e=P.map((p,i)=>({num:F[i].abs(),den:q(1).add(p.L).mul(S[js].pow(4))}));
   let logE=e.map(z=>{let num=z.num.add(z.den),den=z.den;let n=Math.max(0,num.a.toString(2).length-num.b.toString(2).length-den.a.toString(2).length+den.b.toString(2).length);while(num.cmp(den.mul(q(1n<<B(n))))>0)n++;return n});
   let ec=logE.map(k=>q(1n<<B(k)));
   assert(ec.every((x,i)=>x.mul(e[i].den).cmp(e[i].num)>=0),"upward dyadic charge proxies");
   let Wts=P.map((p,i)=>p.j>dep||((i+mode)%7===6)?q(0):dyad(logE[i]+mode+ceilLog2(q(P.length))));
   let W=sum(Wts).add(q(1+mode)); // unseen padding
   const K=q(4);assert(sum(Wts.map((w,i)=>w.mul(ec[i]))).cmp(K.mul(W))<=0,"first moment on retained row stock");weightedBudgets++;
   let masses=admitted.map(z=>sum(z.hits.map(h=>Wts[h.i]))),th=[W.div(n),W.div(2*n),...masses.filter(x=>x.cmp(0)>0)];
   for(let r of [...new Map(th.map(x=>[x.str(),x])).values()]){
    const qual=admitted.filter((z,i)=>masses[i].cmp(r)>=0);if(!qual.length)continue;
    const jt=Math.max(...qual.flatMap(z=>z.hits.filter(h=>Wts[h.i].cmp(0)>0).map(h=>P[h.i].j)));let R=W.div(r);
    // The chosen common margin is no larger than s_js^4; if deepest eligible jt is
    // smaller, this only strengthens normalized residual. Check actual charge argument.
    let E=jt===0?q(1):q(1n<<B(Math.floor(19*4*8**jt/14)),512n);
    let mark=P.map((p,i)=>Wts[i].cmp(r.div(122))>=0||(jt>0&&ec[i].mul(Wts[i]).cmp(E.mul(r).div(2*jt))>=0));
    assert(q(mark.filter(Boolean).length).cmp(R.mul(q(122).add(jt===0?q(0):K.mul(2*jt).div(E))))<=0,"charge mark bound");weightedNetBounds++;
    for(let zz of qual){
     for(let h of zz.hits)if(Wts[h.i].cmp(0)>0&&P[h.i].j<jt&&!Exc[zz.u].has(h.i)){
      assert(e[h.i].num.cmp(E.mul(e[h.i].den))>=0,"actual arbitrary-affine charge lower");chargeLowerChecks++;
     }
     assert(zz.hits.some(h=>mark[h.i]),"all heavy retained canonical traces hit");heavyTracesChecked++;
    }
    querySubsetCases++;
   }
  }
 }
 banks.push({d,rows:P.length,queryPaths:Qs.length,coefficientRows:d===3?10:coefBank.length});
}
const report={exponentWindows,exponentComparisons,maxWindow,rowsChecked,actualHits,refinedVerticalChecks,affineExpansions,ratioComparisons,dominanceChecks,adaptiveMargins,adaptiveDeepest,chargeLowerChecks,weightedBudgets,heavyTracesChecked,weightedNetBounds,querySubsetCases,deepestLevels:[...levels].sort(),banks};
if(typeof console!=="undefined")console.log(JSON.stringify(report,null,2));else text(JSON.stringify(report,null,2));
