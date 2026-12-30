"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const sum=A=>A.reduce((s,x)=>s.add(x),q(0));


const A=assert,range=n=>Array.from({length:n},(_,i)=>i);
function isqrt(n){if(n===0n)return 0n;let x=1n<<B(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function floor(x){if(x.a>=0n)return x.a/x.b;return -((-x.a+x.b-1n)/x.b)}
function comb(n,k){if(k<0||k>n)return 0n;let x=1n;for(let j=1;j<=k;j++)x=x*B(n-j+1)/B(j);return x}
function hypercells(n,d){let s=0n;for(let k=0;k<=d;k++)s+=comb(n,k);return s}
let centers=0,actualPowerChecks=0,decompositionChecks=0,interiorIntervalChecks=0,commonSquaredBandChecks=0,absoluteBinChecks=0,candidateSignChecks=0,candidateMultiplicityChecks=0,relevantBinCountChecks=0,arrangementCountChecks=0,allFibreNearestChecks=0,nearestArrangementChecks=0,lowCodegreeFamilies=0,multiHitEdgeCharges=0,endpointDegreeChecks=0,singletonFamilyChecks=0;
const banks=[];let seed=991,rand=n=>{seed=(1664525*seed+1013904223)>>>0;return seed%n};
for(let [g,A_ratio] of [[5,1],[8,1],[12,1],[7,3]]){
 let P=[],fibres=[],u=[];
 for(let i=0;i<g;i++){let t=q(i,Math.max(1,g-1)),t2=t.pow(2),den=q(1).add(t2),
  dir=[q(4,5).mul(q(1).sub(t2)).div(den),q(4,5).mul(t).mul(2).div(den),q(3,5)];A(norm(dir).eq(1),"rational true unit fibre direction");u.push(dir);
  let a0=q(-12).add(q(1+(i%4),11)),arr=[];
  for(let j=0;j<25;j++){let x=a0;if(j>0){let gap=A_ratio===1?1:1+(i+2*j)%A_ratio;a0=a0.add(gap);x=a0}
   let p={id:P.length,i,j,x,pos:scale(dir,x)};arr.push(p);P.push(p);
  }
  fibres.push(arr);
 }
 let N=P.length;A(new Set(P.map(p=>p.pos.map(x=>x.str()).join(","))).size===N,"distinct actual concurrent-fibre sites");
 let queries=[];
 // Coaxial and small off-axis centers with exact, independently tunable common radial width.
 for(let z of range(49).map(i=>q(i-24,2)))for(let e of [q(0),q(1,64),q(1,4),q(9,16),q(9,4)]){
  let dz=z.abs().add(1),sg=(z.cmp(0)>=0?1:-1);
  for(let shift of [0,1,2]){
   let c=[q(shift,100).div(dz),q(shift*sg,200).div(dz),z],D=z.mul(q(3,5)).pow(2).sub(e),R2=norm(c).sub(D);
   if(R2.cmp(0)>0)queries.push({c,R2});
  }
 }
 // General positions and radii include nonuniform intervals, endpoints and empty fibres.
 for(let k=0;k<600;k++){let c=[q(rand(81)-40,4),q(rand(81)-40,4),q(rand(161)-80,4)],R2=q(1+rand(3000),20);queries.push({c,R2})}
 const traces=new Map,banksPer=new Map;
 // Fixed caps b=1,2,4,8; exact candidate banks by absolute-coordinate bin.
 for(let b of [1,2,4,8]){
  let W=q((b+1)*A_ratio),bins=new Map,counts=new Map;
  for(let p of P){let f=floor(p.x.abs().div(W)),used=0;
   for(let m=f-4n;m<=f+2n;m++)if(m>=0n){
    let lo=q(m-1n).mul(W),hi=q(m+3n).mul(W);if(lo.cmp(0)<0)lo=q(0);
    if(p.x.abs().cmp(lo)>=0&&p.x.abs().cmp(hi)<=0){
     let k=m.toString();if(!bins.has(k))bins.set(k,[]);bins.get(k).push(p);used++;
    }
   }
   A(used>0&&used<=5,"each actual radial label in at most five candidate bins");candidateMultiplicityChecks++;
  }
  for(let B0 of bins.values()){let fc=range(g).map(i=>B0.filter(p=>p.i===i).length);A(fc.every(x=>x<=2*(4*(b+1)*A_ratio+1)),"candidate fibre count bound");candidateMultiplicityChecks++}
  banksPer.set(b,{W,bins,counts,allCounts:new Map});
 }
 for(let {c,R2} of queries){
  centers++;let D=norm(c).sub(R2),tt=u.map(ui=>dot(c,ui)),Hs=range(g).map(()=>[]),trace=[];
  for(let p of P){let power=norm(sub(p.pos,c)).sub(R2),other=p.x.sub(tt[p.i]).pow(2).add(D).sub(tt[p.i].pow(2));
   A(power.eq(other),"exact actual concurrent fibre ball decomposition");decompositionChecks++;actualPowerChecks++;
   if(power.cmp(0)<0){Hs[p.i].push(p);trace.push(p.id)}
  }
  if(!trace.length)continue;
  let hash=trace.join(","),interior=true,maxb=0,endpoint=false,multi=false,hitFibres=0;
  for(let i=0;i<g;i++)if(Hs[i].length){
   let H=Hs[i];hitFibres++;maxb=Math.max(maxb,H.length);multi=multi||H.length>1;
   A(H[H.length-1].j-H[0].j+1===H.length,"literal contiguous fibre ball trace");
   if(H[0].j===0||H[H.length-1].j===fibres[i].length-1){interior=false;endpoint=true;continue}
   let left=fibres[i][H[0].j-1].x,right=fibres[i][H[H.length-1].j+1].x,w2=tt[i].pow(2).sub(D);
   A(w2.cmp(0)>0&&w2.mul(4).cmp(right.sub(left).pow(2))<=0&&right.sub(left).cmp(q((H.length+1)*A_ratio))<=0,"true bounded interior fibre width");interiorIntervalChecks++;
   if(H.length===1){
    A(tt[i].cmp(left.add(H[0].x).div(2))>0&&tt[i].cmp(right.add(H[0].x).div(2))<0,"actual strict nearest singleton bisectors");allFibreNearestChecks++;
   }
  }
  if(!traces.has(hash))traces.set(hash,{trace,endpoint,multi});
  if(!interior)continue;
  for(let b of [1,2,4,8])if(maxb<=b){
   let {W,bins,counts,allCounts}=banksPer.get(b),D0=D.cmp(0)>0?D:q(0),z=D0.div(W.pow(2)),m=isqrt(z.a/z.b),k=m.toString(),Cset=bins.get(k);
   A(Cset!==undefined,"actual shared magnitude candidate bin");
   let low=q(m).mul(W).pow(2),high=q(m+1n).mul(W).pow(2);A(low.cmp(D0)<=0&&high.cmp(D0)>0,"exact floor square-root bin");
   let set=new Set(Cset.map(p=>p.id));
   for(let H of Hs)if(H.length){let i=H[0].i,w2=tt[i].pow(2).sub(D);
    A(w2.cmp(0)>0&&w2.mul(4).cmp(W.pow(2))<=0,"true common squared band");commonSquaredBandChecks++;
    for(let p of H){A(set.has(p.id),"actual radial hit belongs to common candidate bin");absoluteBinChecks++}
   }
   let candTrace=Cset.filter(p=>norm(sub(p.pos,c)).cmp(R2)<0).map(p=>p.id).sort((a,b)=>a-b);
   A(candTrace.join(",")===trace.join(","),"all actual ball hits determined by this finite candidate bank");candidateSignChecks+=Cset.length;
   if(!counts.has(k))counts.set(k,new Map);counts.get(k).set(hash,trace.length);
   if(b===1&&hitFibres===g){if(!allCounts.has(k))allCounts.set(k,new Set);allCounts.get(k).add(hash);
    for(let i=0;i<g;i++){let p=Hs[i][0],cands=Cset.filter(z=>z.i===i);A(cands.every(z=>z.id===p.id||p.x.sub(tt[i]).pow(2).cmp(z.x.sub(tt[i]).pow(2))<0),"all-fibre singleton is unique nearest among candidates");allFibreNearestChecks++}
   }
  }
 }
 let bSummary=[];
 for(let [b,{bins,counts,allCounts}] of banksPer){
  for(let r of [2,3,5,8,12]){
   let relevant=[...bins].filter(([m,S])=>S.length>=r).length;A(relevant*r<=5*N,"relevant radial bins counted by real labels");relevantBinCountChecks++;
   let observed=0;for(let [k,H] of counts){let cnt=[...H.values()].filter(n=>n>=r).length;if(cnt){A(B(cnt)<=hypercells(bins.get(k).length,4),"observed true traces within affine-arrangement count");arrangementCountChecks++;observed+=cnt}}
   bSummary.push({b,r,relevant,observed});
  }
  if(b===1)for(let [k,H] of allCounts){
   let arr=bins.get(k),bisectors=range(g).reduce((s,i)=>s+Math.max(0,arr.filter(p=>p.i===i).length-1),0);
   A(B(H.size)<=hypercells(bisectors,3),"all-fibre nearest choices arrangement cap");nearestArrangementChecks++;
  }
 }
 let lowCodegrees=[];
 for(let r of [2,3,4,5,6,g])for(let C of [1,2]){
  let available=[...traces.values()].filter(E=>E.trace.length===r),pair=new Map,sel=[];
  for(let E of available){let ps=[];for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)ps.push(E.trace[i]+","+E.trace[j]);if(ps.some(k=>(pair.get(k)||0)>=C))continue;for(let k of ps)pair.set(k,(pair.get(k)||0)+1);sel.push(E)}
  let adjacent=new Map,deg=new Map;for(let E of sel){for(let id of E.trace)deg.set(id,(deg.get(id)||0)+1);if(E.multi){
   let pairKey;for(let i=0;i<E.trace.length-1;i++){let p=P[E.trace[i]],q0=P[E.trace[i+1]];if(p.i===q0.i&&q0.j===p.j+1){pairKey=p.id+","+q0.id;break}}
   A(pairKey!==undefined,"literal adjacent pair in multihit trace");adjacent.set(pairKey,(adjacent.get(pairKey)||0)+1);multiHitEdgeCharges++;
  }}
  A([...adjacent.values()].every(x=>x<=C)&&sel.filter(E=>E.multi).length<=C*N,"multi-hit trace count paid by adjacent pairs");
  for(let p of P)if(p.j===0||p.j===fibres[p.i].length-1){A((deg.get(p.id)||0)*(r-1)<=C*(N-1),"actual endpoint pair codegree degree cap");endpointDegreeChecks++}
  A(sel.filter(E=>E.endpoint).length*(r-1)<=2*g*C*(N-1),"actual low-codegree endpoint trace number cap");
  let regular=sel.filter(E=>!E.endpoint&&!E.multi);for(let E of regular){A([...banksPer.get(1).counts.values()].some(H=>H.has(E.trace.join(","))),"regular singleton low-codegree trace counted");singletonFamilyChecks++;}
  lowCodegreeFamilies++;lowCodegrees.push({r,C,available:available.length,selected:sel.length,interiorSingletons:regular.length});
 }
 banks.push({g,A:A_ratio,N,distinctActualTraces:traces.size,bSummary,lowCodegrees});
}
const result={centers,actualPowerChecks,decompositionChecks,interiorIntervalChecks,commonSquaredBandChecks,absoluteBinChecks,candidateSignChecks,candidateMultiplicityChecks,relevantBinCountChecks,arrangementCountChecks,allFibreNearestChecks,nearestArrangementChecks,lowCodegreeFamilies,multiHitEdgeCharges,endpointDegreeChecks,singletonFamilyChecks,banks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
