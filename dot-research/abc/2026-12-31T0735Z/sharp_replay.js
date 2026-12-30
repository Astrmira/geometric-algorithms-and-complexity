"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i);
function comb(n,k){if(k<0||k>n)return 0n;let x=1n;for(let j=1;j<=k;j++)x=x*B(n-j+1)/B(j);return x}
function cells(n,d){let s=0n;for(let k=0;k<=d;k++)s+=comb(n,k);return s}
function dir(a,b){let den=q(1).add(a.pow(2)).add(b.pow(2));return [a.mul(2).div(den),b.mul(2).div(den),q(1).sub(a.pow(2)).sub(b.pow(2)).div(den)]}
let seed=382017,rand=n=>{seed=(1664525*seed+1013904223)>>>0;return seed%n};
let banks=[],samples=0,actualQueries=0,actualPowerChecks=0,rayReferenceChecks=0,rayPrefixChecks=0,apexChecks=0,coefficientChecks=0,rangeChecks=0,rankBankChecks=0,bankCapChecks=0,regimeChecks=0,arrangementChecks=0,Dzero=0,DpositiveBoundary=0,Dnegative=0,exactPowerZeros=0,skippedRich=0;
for(let g of [3,5,8,11]){
 let U=[],rayGlobals=[],P=[];
 for(let i=0;i<g;i++){
   let u=dir(q(i+2,2*g+1),q(i*i+2,g*g+3));A(norm(u).eq(1),"unit ray");
   for(let w of U)A(!dot(u,w).abs().eq(1),"different lines");
   U.push(u);
   for(let sign of [-1,1]){
    let ray=rayGlobals.length, ur=scale(u,q(sign));rayGlobals.push([]);
    let x=q(1,1n<<B(8+rand(8)));
    for(let l=0;l<10+rand(8);l++){
      // Alternate huge multiplicative gaps, ultrafine additive gaps and moderate gaps.
      if(l%4===0)x=x.mul(q(1n<<B(1+rand(5))));
      if(l%4===1)x=x.add(q(1,1n<<B(75+rand(150))));
      if(l%4===2)x=x.add(q(1+rand(50),64));
      if(l%4===3)x=x.mul(q(1+rand(5)));
      let Y={id:P.length,ray,x,u:ur,Y:scale(ur,x)};
      // Multiplication by 1 may coincide; avoid duplicate site labels.
      if(rayGlobals[ray].length&&x.eq(rayGlobals[ray].at(-1).x))continue;
      rayGlobals[ray].push(Y);P.push(Y);
    }
   }
 }
 P.push({id:P.length,ray:-1,x:q(0),u:v(0,0,0),Y:v(0,0,0)});
 const queries=[];
 let allx=P.filter(p=>p.ray>=0).map(p=>p.x).sort((a,b)=>a.cmp(b));
 let magnitudes=allx.filter((x,i)=>i===0||!x.eq(allx[i-1]));
 // Construct true D=0, D<0, D>0 queries; including exact equality regimes.
 for(let z=0;z<75;z++){
   let c=v(rand(130)-65,rand(130)-65,rand(130)-65);
   c=scale(c,q(1,1n<<B(rand(8))));
   let c2=norm(c);
   if(c2.eq(0))continue;
   for(let d of [q(0),q(-1,1n<<B(rand(12))),q(c2).div(2)]){
       let r2=c2.sub(d);if(r2.cmp(0)>0)queries.push({c,d,r2});
   }
 }
 for(let z=0;z<100;z++){
   let p=P[rand(P.length-1)], c=scale(p.u,p.x.mul(q(5+rand(11),4)));
   if(z%2){let other=U[rand(U.length)];c=add(c,scale(other,p.x.mul(q(1,64))))}
   let c2=norm(c);
   for(let d of [p.x.pow(2),p.x.mul(q(11,10)).pow(2),p.x.mul(q(3,4)).pow(2)]){
    if(c2.cmp(d)>0)queries.push({c,d,r2:c2.sub(d)});
   }
   // Actual site boundary.
   let cdist=norm(sub(p.Y,c)), d=c2.sub(cdist);
   if(cdist.cmp(0)>0)queries.push({c,d,r2:cdist});
 }
 let stockReport={g,N:P.length,queries:queries.length,samples:[]};
 for(let si=0;si<6;si++){
  let P0=P.filter(p=>si===0||(p.ray===-1?si%2===0:rand(9)<(si+2)));
  let m=P0.length;
  if(!m)continue;samples++;
  let rays=rayGlobals.map((r,i)=>P0.filter(p=>p.ray===i).sort((a,b)=>a.x.cmp(b.x)));
  let apex=P0.find(p=>p.ray===-1);
  let xs=P0.filter(p=>p.ray>=0).map(p=>p.x).sort((a,b)=>a.cmp(b));
  xs=xs.filter((x,i)=>i===0||!x.eq(xs[i-1]));let squares=xs.map(x=>x.pow(2));
  for(let j of [1,2,4,8,16]){
   let maps=new Map(), all=new Set();
   const cache=new Map();
   const regime=d=>{
    if(d.cmp(0)<=0)return -1;
    let a=0,b=squares.length;
    while(a<b){let c=(a+b)>>1;if(squares[c].cmp(d)<0)a=c+1;else b=c}
    if(a<squares.length&&squares[a].eq(d))return 2*a+1;
    return 2*a;
   };
   const getBank=(reg,d)=>{
    if(cache.has(reg))return cache.get(reg);
    let ids=[];
    if(reg<0){if(apex)ids.push(apex.id);for(let r of rays)ids.push(...r.slice(0,j).map(p=>p.id))}
    else for(let r of rays){
      let below=r.filter(p=>p.x.pow(2).cmp(d)<0),above=r.filter(p=>p.x.pow(2).cmp(d)>0),equal=r.filter(p=>p.x.pow(2).eq(d));
      ids.push(...below.slice(-j).map(p=>p.id),...equal.map(p=>p.id),...above.slice(0,j).map(p=>p.id));
    }
    let S=new Set(ids);
    A(S.size===ids.length,"candidate labels unique");
    A(S.size<=(reg<0?2*g*j+1:2*g*(2*j+1)),"candidate bank size");
    bankCapChecks++;cache.set(reg,S);return S;
   };
   // Enumerate every possible bank regime, including exact equality.
   getBank(-1,q(0));
   if(squares.length){
    getBank(0,squares[0].div(2));
    for(let a=0;a<squares.length;a++){
     getBank(2*a+1,squares[a]);
     getBank(2*a+2,a+1<squares.length?squares[a].add(squares[a+1]).div(2):squares[a].add(1));
    }
   }else getBank(0,q(1));
   A(cache.size<=2*m+2,"total bank regimes");regimeChecks++;
   // Precompute exact powers once per stock and query, then apply rank bound at every j.
   for(let Qr of queries){
    let {c,d,r2}=Qr;
    if(j===1){
     let hits=[],powers=[];
     for(let p of P0){
      let pwr=norm(sub(p.Y,c)).sub(r2), algebra=p.x.pow(2).sub(dot(c,p.u).mul(p.x).mul(2)).add(d);
      A(pwr.eq(algebra),"actual physical ball power equals radial quadratic");
      if(pwr.cmp(0)===0)exactPowerZeros++;
      if(pwr.cmp(0)<0)hits.push(p.id);
      powers.push(pwr);actualPowerChecks++;coefficientChecks++;
     }
     Qr.memo={hits,powers};
     actualQueries++;if(d.eq(0))Dzero++;if(d.cmp(0)<0)Dnegative++;
    }
    let {hits,powers}=Qr.memo;
    if(!hits.length||hits.length>j){if(hits.length>j)skippedRich++;continue}
    let H=new Set(hits),reg=regime(d),bank=cache.get(reg);A(bank instanceof Set,"rank regime exists");
    if(d.cmp(0)>0&&reg%2===1)DpositiveBoundary++;
    for(let p of P0)if(H.has(p.id)){
       A(bank.has(p.id),"actual shallow hit contained in bank");rangeChecks++;
       if(p.ray<0){A(d.cmp(0)<0,"apex hit iff strict negative D");apexChecks++}
       else if(d.cmp(0)>0){let t=dot(c,p.u);A(t.cmp(0)>0&&t.pow(2).cmp(d)>0,"physical common radial reference");rayReferenceChecks++}
    }
    if(d.cmp(0)<=0)for(let r of rays){
      let cut=false;for(let p of r){if(!H.has(p.id))cut=true;else A(!cut,"D<=0 strict trace is ray prefix");rayPrefixChecks++}
    }
    let reconstructed=[];
    for(let i=0;i<P0.length;i++)if(bank.has(P0[i].id)&&powers[i].cmp(0)<0)reconstructed.push(P0[i].id);
    A(reconstructed.join(",")===hits.join(","),"all rank-bank signs reconstruct physical trace");rankBankChecks++;
    let sig=hits.join(",");all.add(sig);
    if(!maps.has(reg))maps.set(reg,new Set());maps.get(reg).add(sig);
   }
   for(let [reg,S] of maps){A(B(S.size)<=cells(cache.get(reg).size,4),"actual per-regime arrangement cap");arrangementChecks++}
   A(B(all.size)<=B(cache.size)*cells(2*g*(2*j+1)+1,4),"combined arrangement cap");arrangementChecks++;
   if(j===16)stockReport.samples.push({m,classes:all.size,regimes:cache.size});
  }
 }
 banks.push(stockReport);
}
let transferBanks=[],parallelPowerChecks=0,dilationSignChecks=0,concurrentSignChecks=0,strictlyBoundarySeparated=0,apexLineChecks=0,transversalStates=0,transversalChecks=0;
function tau(traces,n,r){
 let H=traces.filter(t=>t.length>=r).map(t=>t.reduce((s,i)=>s|(1<<i),0));
 let best=n;for(let mask=0;mask<(1<<n);mask++){
  let c=0,t=mask;while(t){t&=t-1;c++}if(c>=best)continue;
  transversalStates++;if(H.every(h=>(h&mask)!==0))best=c;
 }return best;
}
for(let g of [3,4,5]){
 let P=[],lines=[];
 for(let i=0;i<g;i++){
  let p=v(q(i-1,3),q((i*i)%7-3,6),0);lines.push(p);
  for(let z of [-1,0,1]){
   let zz=q(z,2).add(q((i+1)%3,8));P.push({p,z:zz,Y:add(p,v(0,0,zz))});
  }
 }
 let C=[];for(let x=-5;x<=5;x+=2)for(let y=-4;y<=4;y+=2)for(let z=-4;z<=4;z+=2)C.push(v(q(x,6),q(y,8),q(z,6)));
 // Deliberately add centers at exactly unit axial distance from sites.
 for(let p of P)C.push(add(p.Y,v(0,0,1)));
 let sig=[],dist=[];
 for(let c of C){
  let row=[],hit=[];
  for(let i=0;i<P.length;i++){let d=norm(sub(P[i].Y,c));row.push(d);parallelPowerChecks++;if(d.cmp(1)<0)hit.push(i);if(d.eq(1))strictlyBoundarySeparated++}
  sig.push(hit);dist.push(row);
 }
 let delta=q(1,8),lambda;
 while(true){lambda=q(1).add(delta);if(dist.every(row=>row.every(d=>d.cmp(1)<0?d.mul(lambda.pow(2)).cmp(1)<0:d.mul(lambda.pow(2)).cmp(1)>0)))break;delta=delta.div(2)}
 const PL=P.map(p=>({p:scale(p.p,lambda),z:p.z.mul(lambda),Y:scale(p.Y,lambda)}));
 let CL=C.map(c=>scale(c,lambda));
 for(let k=0;k<CL.length;k++)for(let i=0;i<P.length;i++){let cmp=norm(sub(PL[i].Y,CL[k])).cmp(1);A(cmp!==0&&(cmp<0)===sig[k].includes(i),"common dilation separates boundary without changing open trace");dilationSignChecks++}
 let T=q(1);
 const makeP=()=>PL.map(p=>add(scale(p.p,q(1).add(p.z.div(T))),v(0,0,p.z)));
 let PC;
 while(true){PC=makeP();if(PL.every(p=>T.cmp(p.z.abs().mul(2))>0)&&CL.every((c,k)=>PC.every((p,i)=>{let cmp=norm(sub(p,c)).cmp(1);return cmp!==0&&(cmp<0)===sig[k].includes(i)})))break;T=T.mul(2)}
 let traces2=[];
 for(let k=0;k<CL.length;k++){
  let row=[];for(let i=0;i<P.length;i++){let cmp=norm(sub(PC[i],CL[k])).cmp(1);A(cmp!==0&&(cmp<0)===sig[k].includes(i),"unchanged exact unit ball witness after concurrent tilt");if(cmp<0)row.push(i);concurrentSignChecks++}
  traces2.push(row);
 }
 for(let i=0;i<PC.length;i++){let slope=PL[i].z.add(T).div(T);A(add(PC[i],v(0,0,T)).every((x,j)=>x.eq(scale(add(PL[i].p,v(0,0,T)),slope)[j])),"image lies on line through common apex");apexLineChecks++}
 let vals=[];
 for(let r of [1,2,3,4,5,6]){let a=tau(sig,P.length,r),b=tau(traces2,P.length,r);A(a===b,"designated trace inventory has unchanged exact transversal");transversalChecks++;vals.push(a)}
 transferBanks.push({g,N:P.length,centers:C.length,lambda:lambda.str(),T:T.str(),tau:vals});
}
const result={banks,samples,actualQueries,actualPowerChecks,coefficientChecks,rayReferenceChecks,rayPrefixChecks,apexChecks,rangeChecks,rankBankChecks,bankCapChecks,regimeChecks,arrangementChecks,Dzero,DpositiveBoundary,Dnegative,exactPowerZeros,skippedRich,transferBanks,parallelPowerChecks,dilationSignChecks,concurrentSignChecks,strictlyBoundarySeparated,apexLineChecks,transversalStates,transversalChecks};
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
