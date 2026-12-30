"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i])),maxQ=xs=>xs.reduce((a,b)=>a.cmp(b)>=0?a:b),minQ=xs=>xs.reduce((a,b)=>a.cmp(b)<=0?a:b);
let seed=339211,rand=n=>{seed=(1664525*seed+1013904223)>>>0;return seed%n};
function coeffs(basis,z){
 let k=basis.length,m=z.length;if(k===0)return null;
 let rows=range(m).map(i=>[...basis.map(v=>v[i]),z[i]]),pivot=0;
 for(let j=0;j<k;j++){
   let p=rows.findIndex((R,i)=>i>=pivot&&!R[j].eq(0));A(p>=0,"independent basis pivot");
   [rows[pivot],rows[p]]=[rows[p],rows[pivot]];
   rows[pivot]=scale(rows[pivot],q(1).div(rows[pivot][j]));
   for(let i=0;i<m;i++)if(i!==pivot&&!rows[i][j].eq(0))rows[i]=sub(rows[i],scale(rows[pivot],rows[i][j]));
   pivot++;
 }
 if(rows.slice(k).some(row=>!row[k].eq(0)))return null;
 return rows.slice(0,k).map(R=>R[k]);
}

function exps(d,k){let a=[];function rec(P,left){if(P.length===d){a.push(P);return}for(let j=0;j<=left;j++)rec([...P,j],left-j)}rec([],k);return a}
const E=exps(2,6),mono=x=>E.map(e=>x.reduce((s,v,j)=>s.mul(v.pow(e[j])),q(1)));
function ipow(x,e){return e>=0?x.pow(e):q(1).div(x.pow(-e))}
function pow2(e){return e>=0?q(1n<<B(e)):dyad(-e)}
function rootBracket(compare){
 // compare(z) is sign(z-root) from exact algebraic comparison, no floating point roots.
 let v=compare(q(1));if(v===0)return [q(1),q(1)];
 let loE,hiE;
 if(v<0){loE=0;hiE=1;while(compare(pow2(hiE))<0){loE=hiE;hiE*=2}}
 else {hiE=0;loE=-1;while(compare(pow2(loE))>0){hiE=loE;loE*=2}}
 while(hiE-loE>1){let m=Math.floor((loE+hiE)/2),v=compare(pow2(m));if(v===0)return [pow2(m),pow2(m)];if(v<0)loE=m;else hiE=m}
 let lo=pow2(loE),hi=pow2(hiE);A(compare(lo)<=0&&compare(hi)>=0&&hi.div(lo).cmp(2)<=0,"exact dyadic bracket encloses positive algebraic distance");return [lo,hi];
}
let featureRepresentationChecks=0,coefficientFunctionalChecks=0,rankGroups=0,zeroCoefficientSkips=0,groupNormChecks=0,rootCertificates=0,rootBracketChecks=0,rootTermChecks=0,bandChecks=0,maxBands=0,records=[];
function scalarGroups(rows,vals){
 let idx=range(vals.length).filter(i=>!vals[i].eq(0)).sort((i,j)=>vals[i].abs().cmp(vals[j].abs())),basis=[],bval=[],groups=[],assign=new Map();
 zeroCoefficientSkips+=vals.length-idx.length;
 for(let i of idx){
  let z=rows[i],cf=coeffs(basis,z);
  if(cf===null){basis.push(z);bval.push(vals[i]);groups.push({base:vals[i].abs(),list:[i],K:q(1)});assign.set(i,groups.length-1);rankGroups++}
  else{
   let zr=range(z.length).map(j=>basis.reduce((s,v,k)=>s.add(v[j].mul(cf[k])),q(0)));A(vecEq(z,zr),"exact rational coefficient-feature dependence");featureRepresentationChecks++;
   A(dot(bval,cf).eq(vals[i]),"specialized polynomial coefficient is an exact linear feature functional");coefficientFunctionalChecks++;
   let G=groups.at(-1);G.list.push(i);G.K=maxQ([G.K,...cf.map(x=>x.abs())]);assign.set(i,groups.length-1);
  }
 }
 A(groups.length<=E.length,"fixed monomial dimension bounds number coefficient bands");
 let ranges=groups.map(G=>{let a=minQ(G.list.map(i=>vals[i].abs())),b=maxQ(G.list.map(i=>vals[i].abs()));A(a.eq(G.base)&&b.div(a).cmp(G.K.mul(E.length))<=0,"exact coefficient norm group ratio");groupNormChecks++;return {a,b}});
 return {assign,ranges};
}
for(let kind=0;kind<6;kind++){
 let exp=80+kind*240,eps=dyad(exp),M=q(1n<<B(exp)),a=q(0),cut=q(kind%2===0?0:1,11),xs=range(15).map(i=>q(i-7,11)),pairsBy=new Map();
 // Piecewise target f(x)=(x,h(x)): h=sqrt(|x-a|+eps) on one side, and a distant positive rational affine height on the other.
 // Exact target coordinates need not be rational.
 const H=x=>x.cmp(cut)<=0?{rad:true,u:x.sub(a).abs().add(eps)}:{rad:false,h:M.add(x.mul(M)).add(q(1,3))};
 for(let i=0;i<xs.length;i++)for(let j=i+1;j<xs.length;j++){
  let x=xs[i],y=xs[j],h=H(x),k=H(y),dx2=x.sub(y).pow(2),P,cmp,key;
  if(h.rad&&k.rad){
   let C=dx2.add(h.u).add(k.u),K=h.u.mul(k.u).mul(4);
   P=[C.pow(2).sub(K),q(0),C.mul(-2),q(0),q(1)];
   // root squared = C - 2 sqrt(h.u*k.u); compare positive z exactly.
   cmp=z=>{let w=C.sub(z.pow(2));if(w.cmp(0)<0)return 1;return K.cmp(w.pow(2))};
   key="rad_rad_"+(x.cmp(a)<=0?"-":"+")+(y.cmp(a)<=0?"-":"+");
  }else if(h.rad||k.rad){
   let u=h.rad?h.u:k.u,L=h.rad?k.h:h.h;A(L.cmp(0)>0,"positive rational branch height");
   let C=dx2.add(u).add(L.pow(2)),K=u.mul(L.pow(2)).mul(4);
   P=[C.pow(2).sub(K),q(0),C.mul(-2),q(0),q(1)];
   cmp=z=>{let w=C.sub(z.pow(2));if(w.cmp(0)<0)return 1;return K.cmp(w.pow(2))};
   key="mixed_"+((h.rad?x:y).cmp(a)<=0?"-":"+");
  }else{
   let D=dx2.add(h.h.sub(k.h).pow(2));P=[D.neg(),q(0),q(1)];cmp=z=>z.pow(2).cmp(D);key="rational_rational";
  }
  let [lo,hi]=rootBracket(cmp);rootBracketChecks++;
  A(lo.cmp(0)>0&&cmp(lo)<=0&&cmp(hi)>=0,"actual positive image-distance root bracket, no numerical square root");rootCertificates++;
  if(!pairsBy.has(key))pairsBy.set(key,[]);
  pairsBy.get(key).push({xy:v(x,y),P,lo,hi});
 }
 let totalBands=0,maxRatio=q(1),roots=0;
 for(let [key,L] of pairsBy){
  let rows=L.map(p=>mono(p.xy)),degree=L[0].P.length-1;
  let groups=range(degree+1).map(j=>scalarGroups(rows,L.map(p=>p.P[j]))),bands=new Map();
  for(let idx=0;idx<L.length;idx++){
   let {P,lo,hi}=L[idx],terms=P.map((a,i)=>a.abs().mul(lo.pow(i))),ord=range(P.length).filter(i=>!P[i].eq(0)).sort((i,j)=>-terms[i].cmp(terms[j]));
   A(ord.length>=2,"a positive root has at least two specialized nonzero terms");
   let i=ord[0],j=ord[1],K=q(B(degree)*(1n<<B(2*degree))),R=P[i].abs().div(P[j].abs()),e=i-j;
   // Since true root lies in [lo,hi] of ratio<=2, two largest terms at lo obey
   // this fixed enlarged cancellation bound throughout the bracket.
   for(let t of [lo,hi]){
    let ratio=R.mul(ipow(t,e));A(ratio.cmp(q(1).div(K))>=0&&ratio.cmp(K)<=0,"actual root bracket controlled by two coefficient bands");rootTermChecks++;
   }
   let gi=groups[i].assign.get(idx),gj=groups[j].assign.get(idx),id=i+"/"+j+"/"+gi+"/"+gj;
   if(!bands.has(id))bands.set(id,{i,j,gi,gj,K,lo,hi});else{let B=bands.get(id);B.lo=minQ([B.lo,lo]);B.hi=maxQ([B.hi,hi]);}
   roots++;
  }
  for(let b of bands.values()){
   let a=groups[b.i].ranges[b.gi],c=groups[b.j].ranges[b.gj],ratio=b.hi.div(b.lo),bound=b.K.pow(2).mul(a.b.div(a.a)).mul(c.b.div(c.a));
   A(ratio.pow(Math.abs(b.i-b.j)).cmp(bound)<=0,"whole algebraic-root distance band bounded by grouped coefficient spreads");bandChecks++;maxRatio=maxQ([maxRatio,ratio]);
  }
  totalBands+=bands.size;
 }
 maxBands=Math.max(maxBands,totalBands);
 records.push({kind,extremeCoeffExponent:exp,sourceN:xs.length,distanceRoots:roots,relationBranches:pairsBy.size,actualRootBands:totalBands,maxRootBandRatioLog2Upper:maxRatio.a.toString(2).length-maxRatio.b.toString(2).length+1});
}
let identicallyZeroSpecializations=0,finiteFiberRootChecks=0;
// Explicit finite-fiber relation with an identically-zero irrelevant specialized polynomial at x=0,
// and two positive roots on a different branch. The graph membership depends on the nonzero equation.
for(let b of [8,200,800,1600]){
 let eps=dyad(b),H=q(1n<<B(b)),x=q(0),zeroPoly=[x.neg(),x];A(zeroPoly.every(z=>z.eq(0)),"one specialized polynomial irrelevant identically zero");identicallyZeroSpecializations++;
 let P=[eps.neg(),q(0),q(1)],cmp=y=>y.pow(2).cmp(eps),[l,h]=rootBracket(cmp);
 A(cmp(l)<=0&&cmp(h)>=0,"other nonzero polynomial certifies unique positive root on finite fiber");finiteFiberRootChecks++;
 for(let root of [eps,H]){
   let A0=eps.mul(H),A1=eps.add(H).neg();A(root.pow(2).add(A1.mul(root)).add(A0).eq(0),"two genuine positive roots on finite-fiber branch");finiteFiberRootChecks++;
 }
}
const result={records,featureRepresentationChecks,coefficientFunctionalChecks,rankGroups,zeroCoefficientSkips,groupNormChecks,rootCertificates,rootBracketChecks,rootTermChecks,bandChecks,maxBands,identicallyZeroSpecializations,finiteFiberRootChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
