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
for(let kind=0;kind<9;kind++){
 let d=3+kind%4,g=12+kind*2,eps=dyad(80+kind*120),huge=q(1).div(eps),parts=[],aStar=q(1),srcHeight=1n;
 for(let i=0;i<g;i++){
  let p=range(d).map(j=>q(rand(50)-25,1+rand(13))),v0=range(d).map(j=>q(rand(40)-20,1+rand(11)));
  if(i%5===0)v0=range(d).map(j=>q(j===0?1:0));
  if(i%5===1)v0=range(d).map(j=>q(j===1?1:0));
  if(norm(v0).eq(0))v0[0]=q(1);
  let ts=[q(0),q(1,17+i),q(1,3),q(1,2),q(1,2).add(q(1,10000+7*i)),q(4,5),q(1)];
  let x=ts.map(t=>add(p,scale(v0,t))),j=v0.findIndex(z=>!z.eq(0));
  for(let k=0;k<x.length;k++){A(x[k][j].sub(p[j]).div(v0[j]).eq(ts[k]),"rational endpoint parameter recovered");paramRecoveryChecks++;
   for(let z of x[k])srcHeight=[srcHeight,abs(z.a),z.b].reduce((a,b)=>a>b?a:b);
   if(k){let gap=ts[k].sub(ts[k-1]);A(gap.cmp(0)>0,"positive original affine parameter gap");paramGapChecks++;if(gap.cmp(aStar)<0)aStar=gap}
  }
  parts.push({i,p,v0,ts,x});
 }
 let M=range(3).map(i=>range(d).map(j=>q(rand(25)-12,1+rand(7)))),a=v(q(1,2),q(-3,7),q(2,5)),b=range(d).map(j=>q(rand(15)-7,1+rand(5))),beta=q(2,3);
 if(kind%3===0){
  M=range(3).map(i=>range(d).map(j=>i===j?q(1):q(0)));M[1]=scale(M[1],eps);M[2]=scale(M[2],huge);b=range(d).map(()=>q(0));beta=q(1);
 }else if(kind%3===1){M[0][0]=huge;M[1][1]=eps;b[0]=huge;beta=dot(b,parts[3].x[2]).neg().add(eps)}
 else{M[0][0]=eps;M[1][1]=huge;b[2]=huge;beta=dot(b,parts[5].x[5]).neg().add(eps)}
 let Wf=[],Sf=[],Wnorm=[],Snorm=[],data=[],Wheight=1n,Sheight=1n;
 for(let L of parts){
  let {p,v0}=L,U=M.map(row=>dot(row,v0)),V=add(M.map(row=>dot(row,p)),a),alpha=dot(b,v0),gamma=dot(b,p).add(beta),W=sub(scale(U,gamma),scale(V,alpha)),S=maxQ([gamma.abs(),gamma.add(alpha).abs()]);
  A(norm(W).cmp(0)>0&&S.cmp(0)>0,"all tested genuine line images have nonzero projective direction/endpoint denominator");
  let wz=[...v0,...v0.flatMap(z=>p.map(y=>z.mul(y)))],sz=[...p,q(1),...add(p,v0),q(1)];
  let Wrec=M.map((row,k)=>dot(sub(scale(row,beta),scale(b,a[k])),v0).add(v0.reduce((tot,x,i)=>tot.add(p.reduce((ss,y,j)=>ss.add(x.mul(y).mul(row[i].mul(b[j]).sub(row[j].mul(b[i])))),q(0))),q(0))));
  A(vecEq(Wrec,W),"exact degree-two feature-linear W identity");featureChecks++;
  let d0=dot([...b,beta,...range(d+1).map(()=>q(0))],sz),d1=dot([...range(d+1).map(()=>q(0)),...b,beta],sz);
  A(d0.eq(gamma)&&d1.eq(gamma.add(alpha)),"exact endpoint feature-linear S identity");featureChecks++;
  for(let z of wz)Wheight=[Wheight,abs(z.a),z.b].reduce((a,b)=>a>b?a:b);
  for(let z of sz)Sheight=[Sheight,abs(z.a),z.b].reduce((a,b)=>a>b?a:b);
  Wf.push(wz);Sf.push(sz);Wnorm.push(norm(W));Snorm.push(S.pow(2));data.push({...L,U,V,alpha,gamma,W,S,eff2:norm(W).div(S.pow(4))});
 }
 let Wg=group(Wf,Wnorm,Wheight,d*d+d),Sg=group(Sf,Snorm,Sheight,2*(d+1)),groups=new Map();
 for(let i=0;i<g;i++){let key=Wg.assign[i]+"/"+Sg.assign[i];if(!groups.has(key))groups.set(key,[]);groups.get(key).push(data[i]);}
 A(groups.size<=(d*d+d)*2*(d+1),"common refinement bounded by fixed feature dimensions");
 function f(x){let den=dot(b,x).add(beta);A(!den.eq(0),"finite projected point");return scale(add(M.map(row=>dot(row,x)),a),q(1).div(den))}
 let retained=0,totalRemoved=0;
 for(let [key,H] of groups){
   let gapLow=null,gapHigh=q(0),effMin=minQ(H.map(L=>L.eff2)),effMax=maxQ(H.map(L=>L.eff2)),Wup=maxQ(H.map(L=>norm(L.W))).div(minQ(H.map(L=>norm(L.W)))),Sup=maxQ(H.map(L=>L.S.pow(2))).div(minQ(H.map(L=>L.S.pow(2))));
   A(effMax.div(effMin).cmp(Wup.mul(Sup.pow(2)))<=0,"combined effective scale ratio controlled by both grouped norm ratios");combinedGroupGapChecks++;
   for(let L of H){
     let den=L.ts.map(t=>L.alpha.mul(t).add(L.gamma));A(den.every(x=>!x.eq(0)),"actual finite stock denominators");
     for(let ds of den){A(ds.abs().cmp(L.S)<=0,"actual endpoint denominator maximum");denominatorChecks++}
     let idx=range(L.ts.length).filter(i=>den[i].abs().mul(8).cmp(L.S.mul(aStar))>=0);A(idx.length>=L.ts.length-2,"at most two near-pole labels removed");nearPoleDeleted+=L.ts.length-idx.length;totalRemoved+=L.ts.length-idx.length;retained+=idx.length;
     for(let i of idx)for(let j of idx)if(i<j){
       let y=f(L.x[i]),z=f(L.x[j]),dd=sub(z,y),rhs=scale(L.W,L.ts[j].sub(L.ts[i]).div(den[i].mul(den[j]))),sq=norm(dd);
       A(vecEq(dd,rhs),"actual exact arbitrary projective label distance vector");projectedDistanceChecks++;
       A(sq.cmp(L.eff2.mul(aStar.pow(2)))>=0&&sq.cmp(L.eff2.mul(4096).div(aStar.pow(4)))<=0,"all retained pair gaps controlled by projected effective scale");projectiveGapBounds++;
       gapLow=gapLow===null||sq.cmp(gapLow)<0?sq:gapLow;gapHigh=maxQ([gapHigh,sq]);
     }
   }
   if(gapLow){A(gapHigh.div(gapLow).cmp(effMax.div(effMin).mul(4096).div(aStar.pow(6)))<=0,"full combined-group actual scalar spread bound");combinedGroupGapChecks++}
 }
 arbitraryHugeMaps++;
 controls.push({kind,sourceDim:d,N:parts.reduce((s,L)=>s+L.ts.length,0),carriers:g,sourceHeightBits:srcHeight.toString(2).length,projectiveCoeffExp:80+kind*120,WGroups:Wg.groups.length,SGroups:Sg.groups.length,combinedGroups:groups.size,retained,removed:totalRemoved});
}
const result={controls,featureChecks,independenceChecks,coefficientChecks,basisGroupChecks,groupRatioChecks,paramRecoveryChecks,paramGapChecks,denominatorChecks,nearPoleDeleted,projectedDistanceChecks,projectiveGapBounds,combinedGroupGapChecks,arbitraryHugeMaps,maxFeatureGroups};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
