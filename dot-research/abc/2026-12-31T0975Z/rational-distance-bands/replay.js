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
let controls=[],featureChecks=0,independenceChecks=0,coefficientChecks=0,basisGroupChecks=0,groupRatioChecks=0,paramRecoveryChecks=0,paramGapChecks=0,denominatorChecks=0,nearPoleDeleted=0,projectedDistanceChecks=0,projectiveGapBounds=0,combinedGroupGapChecks=0,arbitraryHugeMaps=0,maxFeatureGroups=0;
function group(features,normValues,height,lim){
 let order=range(features.length).sort((a,b)=>normValues[a].cmp(normValues[b])),basis=[],basisIdx=[],groups=[],assign=new Array(features.length),maxcoeff=q(1);
 for(let idx of order){
  let z=features[idx],c=coeffs(basis,z);
  if(c===null){
   A(!norm(z).eq(0),"nonzero independent feature");basis.push(z);basisIdx.push(idx);groups.push({first:idx,items:[idx],K:q(1)});assign[idx]=groups.length-1;independenceChecks++;
  }else{
   let zrec=range(z.length).map(i=>basis.reduce((s,b,j)=>s.add(b[i].mul(c[j])),q(0)));
   A(vecEq(zrec,z),"exact Cramer basis representation");
   let k=c.length,coeffBound=height**B(k*k+k);for(let i=2;i<=k;i++)coeffBound*=B(i);
   for(let a of c){A(a.abs().cmp(q(coeffBound))<=0,"exact rational height coefficient bound");coefficientChecks++;if(a.abs().cmp(maxcoeff)>0)maxcoeff=a.abs()}
   let G=groups.at(-1);G.items.push(idx);assign[idx]=groups.length-1;G.K=maxQ([G.K,...c.map(a=>a.abs())]);basisGroupChecks++;
  }
 }
 A(groups.length<=lim,"at most feature dimension groups");
 maxFeatureGroups=Math.max(maxFeatureGroups,groups.length);
 for(let G of groups){let low=normValues[G.first],high=maxQ(G.items.map(i=>normValues[i]));A(high.div(low).cmp(G.K.pow(2).mul(lim*lim))<=0,"actual group squared norm ratio by coefficient basis bound");groupRatioChecks++;}
 return {groups,assign,maxcoeff};
}

function exponents(d,k){let arr=[];function rec(P,left){if(P.length===d){arr.push(P);return}for(let j=0;j<=left;j++)rec([...P,j],left-j)}rec([],k);return arr}
function mono(x,E){return E.map(e=>x.reduce((s,a,i)=>s.mul(a.pow(e[i])),q(1)))}
function key(e){return e.join(",")}
function height(V){let h=1n;for(let v of V)for(let z of v)h=[h,abs(z.a),z.b].reduce((a,b)=>a>b?a:b);return h}
function square(x){return x.pow(2)}
let reports=[],pointMonomialChecks=0,denominatorValueChecks=0,antisymmetricFeatureChecks=0,physicalDistanceChecks=0,allBandsChecked=0,combinedRatioChecks=0,localGapScaleChecks=0,nonlinearMaps=0,inversionMaps=0,extremePoleChecks=0,maxDistanceBands=0;
for(let kind=0;kind<8;kind++){
 let d=kind%3===0?3:2,k=kind%4===2?3:2,exp=100+kind*160,eps=dyad(exp),huge=q(1).div(eps),NN=kind<5?14:11,EE=exponents(d,k),M=EE.length,idx=new Map(EE.map((e,i)=>[key(e),i])),P=[];
 function unitExp(i){return range(d).map(j=>i===j?1:0)}
 const basisPoly=e=>range(M).map(i=>q(i===idx.get(key(e))?1:0));
 const one=basisPoly(range(d).map(()=>0));
 const coordinate=i=>basisPoly(unitExp(i));
 function mulByCoord(c,j){let R=range(M).map(()=>q(0));for(let i=0;i<M;i++)if(!c[i].eq(0)){let e=EE[i].map((v,a)=>v+(a===j?1:0));A(idx.has(key(e)),"polynomial product stays degree bounded");let l=idx.get(key(e));R[l]=R[l].add(c[i])}return R}
 for(let i=0;i<NN;i++){
  let x=[q(i%5-2,7),q(Math.floor(i/5)-1,3)];
  if(d===3)x.push(q((i*i)%11-5,7));
  // Distinct points even when x1/x2 coordinates share a row/column.
  P.push(x);
 }
 let features=P.map(x=>mono(x,EE));pointMonomialChecks+=features.length;
 let coeff0,Fs=[],label="rational";
 if(kind%4===0){
  // Extreme inversion pole produces huge distances for one site, bounded source height.
  let o=add(P[0],range(d).map(j=>j===0?eps:q(0)));coeff0=scale(one,norm(o));
  for(let j=0;j<d;j++){let e=unitExp(j).map(x=>2*x);coeff0=add(coeff0,add(basisPoly(e),scale(coordinate(j),o[j].mul(-2))))}
  Fs=range(d).map(j=>sub(coordinate(j),scale(one,o[j])));label="inversion";inversionMaps++;extremePoleChecks++;
 }else if(kind%4===1||kind%4===2){
  // A genuinely nonlinear triangular rational encoding into R^3; retains x1,x2 as exact image coordinates.
  if(k===3){
    coeff0=add(mulByCoord(coordinate(0),1),add(scale(coordinate(0),P[0][1].neg()),scale(coordinate(1),P[0][0].neg())));
    coeff0=add(coeff0,scale(one,P[0][0].mul(P[0][1]).add(eps)));
  }else coeff0=add(add(scale(coordinate(0),huge),scale(coordinate(1),q(3,7))),scale(one,huge.mul(P[0][0]).add(P[0][1].mul(q(3,7))).neg().add(eps)));
  Fs=[mulByCoord(coeff0,0),mulByCoord(coeff0,1)];
  let h=add(scale(basisPoly(unitExp(0).map(x=>2*x)),huge),scale(basisPoly(unitExp(1).map(x=>2*x)),q(1,11)));
  h=add(h,d===3?coordinate(2):scale(one,q(1,7)));Fs.push(h);nonlinearMaps++;extremePoleChecks++;
 }else{
  // Rational scalar re-encoding of arbitrary points onto one target line, preserving distinct labels.
  let L=add(coordinate(0),scale(coordinate(1),q(100)));if(d===3)L=add(L,scale(coordinate(2),q(10000)));
  coeff0=add(scale(L,huge),scale(one,dot(L,features[0]).mul(huge).neg().add(eps)));
  Fs=[one,scale(one,q(0)),scale(one,q(0))];label="line";
 }
 let den=features.map(z=>dot(coeff0,z)),F=features.map(z=>Fs.map(c=>dot(c,z))),Y=F.map((x,i)=>{A(!den[i].eq(0),"nonzero arbitrary small rational denominator");denominatorValueChecks++;return scale(x,q(1).div(den[i]))});
 for(let i=0;i<Y.length;i++)for(let j=i+1;j<Y.length;j++)A(norm(sub(Y[i],Y[j])).cmp(0)>0,"injective actual rational encoding");
 let gDen=group(features,den.map(z=>z.pow(2)),height(features),M),pairs=[],wedges=[],uNorm=[];
 let Wdim=M*(M-1)/2;
 let coeffU=Fs.map(f=>{let c=[];for(let i=0;i<M;i++)for(let j=i+1;j<M;j++)c.push(f[i].mul(coeff0[j]).sub(f[j].mul(coeff0[i])));return c});
 for(let i=0;i<NN;i++)for(let j=i+1;j<NN;j++){
  let U=sub(scale(F[i],den[j]),scale(F[j],den[i])),z=[];
  for(let a=0;a<M;a++)for(let b=a+1;b<M;b++)z.push(features[i][a].mul(features[j][b]).sub(features[i][b].mul(features[j][a])));
  A(z.length===Wdim&&vecEq(coeffU.map(c=>dot(c,z)),U),"actual numerator equals linear antisymmetric monomial feature");antisymmetricFeatureChecks++;
  let d2=norm(sub(Y[i],Y[j]));A(d2.eq(norm(U).div(den[i].pow(2).mul(den[j].pow(2))))&&d2.cmp(0)>0,"actual arbitrary rational-map Euclidean distance factorization");physicalDistanceChecks++;
  pairs.push({i,j,d2});wedges.push(z);uNorm.push(norm(U));
 }
 let gU=group(wedges,uNorm,height(wedges),Wdim),bands=new Map();
 for(let t=0;t<pairs.length;t++){
   let {i,j}=pairs[t],di=gDen.assign[i],dj=gDen.assign[j],key=gU.assign[t]+"/"+Math.min(di,dj)+"/"+Math.max(di,dj);if(!bands.has(key))bands.set(key,[]);bands.get(key).push(t);
 }
 A(bands.size<=M*M*Wdim,"constant number of actual pairwise distance bands");maxDistanceBands=Math.max(maxDistanceBands,bands.size);
 let worst=q(1);
 for(let [key,H] of bands){let numerator=maxQ(H.map(i=>uNorm[i])).div(minQ(H.map(i=>uNorm[i]))),denprod=H.map(t=>den[pairs[t].i].pow(2).mul(den[pairs[t].j].pow(2))),denRatio=maxQ(denprod).div(minQ(denprod)),distRatio=maxQ(H.map(t=>pairs[t].d2)).div(minQ(H.map(t=>pairs[t].d2)));
  A(distRatio.cmp(numerator.mul(denRatio))<=0,"exact combined band squared-distance ratio by grouped denominator and numerator factors");combinedRatioChecks++;allBandsChecked++;if(distRatio.cmp(worst)>0)worst=distRatio;
 }
 if(label==="line"){
  // Every local maximum scalar gap really equals a member of one of the all-pair bands.
  let order=range(NN).sort((a,b)=>Y[a][0].cmp(Y[b][0]));
  for(let i=1;i+1<order.length;i++){
    let a=order[i-1],b=order[i],c=order[i+1],w=maxQ([Y[a][0].sub(Y[b][0]).abs(),Y[b][0].sub(Y[c][0]).abs()]);
    A(pairs.some(p=>p.d2.eq(w.pow(2))),"local line maximum neighboring gap belongs to distance band inventory");localGapScaleChecks++;
  }
 }
 reports.push({kind,d,k,N:NN,type:label,coeffExponent:exp,mFeatures:M,wedgeFeatures:Wdim,denGroups:gDen.groups.length,numeratorGroups:gU.groups.length,actualDistanceBands:bands.size,maxBandSquaredRatioLog2Upper:worst.a.toString(2).length-worst.b.toString(2).length+1});
}
const result={reports,pointMonomialChecks,denominatorValueChecks,antisymmetricFeatureChecks,physicalDistanceChecks,allBandsChecked,combinedRatioChecks,localGapScaleChecks,nonlinearMaps,inversionMaps,extremePoleChecks,maxDistanceBands,independenceChecks,coefficientChecks,basisGroupChecks,groupRatioChecks,maxFeatureGroups};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
