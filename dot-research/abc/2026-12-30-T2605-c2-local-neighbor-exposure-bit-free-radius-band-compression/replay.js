"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


let result={stockModels:[],actualBallQueries:0,physicalPowerChecks:0,exactBoundaryPowers:0,nearestBankChecks:0,unchargedIncidences:0,chargedIncidences:0,pairCodegreeBoundChecks:0,parabolicSupportChecks:0,localDiskSupportChecks:0,centeredDiskMarginChecks:0,centeredDiskUnlimitedNestings:0,oneSidedDisplacedNestings:0,largeRadiusNestings:0,equalCardinalityBandChecks:0,oppositeNormalCounterexamples:0,displacedUltraFlatCounterexamples:0,localFatPackingChecks:0,fatUnchargedLabels:0,actualNearRadiusBandChecks:0,displacedCutoffNestings:0};
function min(a,b){return a.cmp(b)<=0?a:b}
function bank(P,p,M){let A=range(P.length).filter(i=>i!==p).map(i=>({i,D:d2(P[i],P[p])}));A.sort((a,b)=>a.D.cmp(b.D)||a.i-b.i);return {hits:A.slice(0,M).map(z=>z.i),s2:A[0].D,rho2:A[M-1].D}}
function trace(P,c,r2,closed){result.actualBallQueries++;let gs=P.map(p=>r2.sub(d2(p,c)));result.physicalPowerChecks+=P.length;result.exactBoundaryPowers+=gs.filter(x=>x.eq(0)).length;return {c,r2,gs,H:gs.map(g=>closed?g.cmp(0)>=0:g.cmp(0)>0),closed}}
function allChecks(P,M,queries){let bs=P.map((p,i)=>bank(P,i,M)),records=queries.map(q0=>trace(P,...q0)),uniq=new Map();for(let r of records)uniq.set(r.H.map(Number).join(''),r.H);
 let code=new Map(),charged=0;for(let H of uniq.values())for(let i=0;i<P.length;i++)if(H[i]){if(bs[i].hits.some(j=>H[j]))charged++;for(let j=i+1;j<P.length;j++)if(H[j]){let k=i+','+j;code.set(k,(code.get(k)??0)+1)}}let lambda=Math.max(0,...code.values());assert(charged<=lambda*P.length*M);result.pairCodegreeBoundChecks++;
 for(let r of records)for(let i=0;i<P.length;i++)if(r.H[i]){let b=bs[i],ch=b.hits.some(j=>r.H[j]);if(ch){result.chargedIncidences++;continue}if(r.H.filter(Boolean).length<2)continue;result.unchargedIncidences++;let w=sub(r.c,P[i]),L2=norm(w);for(let j=0;j<P.length;j++)if(r.H[j]&&i!==j){assert(d2(P[j],P[i]).cmp(b.rho2)>=0,'uncharged hit separation');result.nearestBankChecks++}
 if(b.s2.mul(16).cmp(b.rho2)<=0){assert(L2.mul(16).cmp(b.rho2)>=0,'center length lower');for(let j of b.hits){let v0=sub(P[j],P[i]),t2=norm(v0),D=dot(w,v0);assert(r.gs[j].cmp(0)<=0);if(D.cmp(0)>0)assert(D.pow(2).mul(b.rho2).cmp(L2.mul(4).mul(t2.pow(2)))<=0,'exact parabolic support');result.parabolicSupportChecks++}}}
 return {records,bs}
}
let r=q(1,128),alpha=q(1,4),rho=q(1);
function baseStock(displ,farSign){let rr=alpha.mul(r),P=[v(0,0,0)];for(let x of [-1,1])for(let y of [-1,1])P.push(v(rr.mul(x),rr.mul(y),displ));for(let [x,y] of [[q(3,5),q(0)],[q(-3,5),q(0)],[q(0),q(3,5)],[q(0),q(-3,5)]])P.push(v(x,y,q(4,5).mul(farSign)));return P}
function centered(){let P=baseStock(q(0),-1); // four top/far anchors below, but for negative ball sign use equatorial far anchors instead
 P=P.slice(0,5);P.push(v(1,0,0),v(-1,0,0),v(0,1,0),v(0,-1,0));
 for(let z of [-1,-2,-3,-4,-5,1,2,3,4,5])P.push(v(0,0,z)); // ties at distance rho after fixed bank
 for(let sg of [-1,1])for(let x of [-2,1,2])for(let z of [q(1,100),q(1,2),q(2)])P.push(v(x,0,z.mul(sg)));
 P.push(v(2,0,q(191,250)),v(-2,0,q(191,250)),v(2,0,q(-191,250)),v(-2,0,q(-191,250))); let qs=[];for(let sg of [-1,1])for(let L of [q(1),q(3),q(9),q(1n<<32n),q(1n<<96n)])for(let u of [-1,0,1]){let c=v(r.mul(u).div(32),r.mul(-u).div(48),L.mul(sg));for(let g of [q(0),r.pow(2).div(256)])qs.push([c,norm(c).add(g),g.eq(0)])}
 let {records,bs}=allChecks(P,8,qs);assert(bs[0].rho2.eq(1));let us=records.filter(t=>t.H[0]&&bs[0].hits.every(j=>!t.H[j])&&t.H.filter(Boolean).length>=2);
 for(let A0 of us){let L2=norm(A0.c),proj=A0.c[0].pow(2).add(A0.c[1].pow(2));assert(proj.mul(4).mul(alpha.pow(2)).cmp(r.pow(2))<=0,'centered disk projection');assert(A0.gs[0].cmp(r.pow(2))<=0);result.localDiskSupportChecks++;result.centeredDiskMarginChecks++;
 for(let B0 of us)if(norm(B0.c).cmp(L2.mul(4))>=0){let same=A0.c[2].cmp(0)===B0.c[2].cmp(0);if(same){assert(A0.H.every((x,i)=>!x||B0.H[i]),'unlimited radius centered disk nesting');result.centeredDiskUnlimitedNestings++;if(L2.cmp(q(1n<<60n))>0)result.largeRadiusNestings++;if(A0.H.filter(Boolean).length===B0.H.filter(Boolean).length)assert(A0.H.every((x,i)=>x===B0.H[i]));}else if(A0.H.some((x,i)=>x&&!B0.H[i]))result.oppositeNormalCounterexamples++}
 for(let B0 of us)if(A0.c[2].cmp(0)===B0.c[2].cmp(0)&&A0.H.filter(Boolean).length===B0.H.filter(Boolean).length&&A0.H.some((x,i)=>x!==B0.H[i])){assert(norm(B0.c).cmp(L2.mul(4))<0&&L2.cmp(norm(B0.c).mul(4))<0,'equal-cardinality shared normal band');result.equalCardinalityBandChecks++}}
 result.stockModels.push({name:'centered disk, arbitrary huge radii and sign',N:P.length,queries:records.length,unchargedAtP:us.length});
}
centered();
function displaced(){let v0=r.pow(2),P=baseStock(v0.neg(),-1),L=q(1n<<40n);P.push(v(-2,0,q(3).div(L)),v(2,0,0),v(0,0,2),v(0,0,3));
 let qs=[],cA=v(0,0,L),cB=v(L.mul(3).div(128),0,L.mul(3)),margin=r.pow(2).div(1024);qs.push([cA,norm(cA).add(margin),false],[cB,norm(cB).add(margin),false]);let {records,bs}=allChecks(P,8,qs);let [A0,B0]=records;assert(bs[0].rho2.eq(1)&&A0.H[0]&&B0.H[0]&&bs[0].hits.every(j=>!A0.H[j]&&!B0.H[j]));assert(norm(B0.c).cmp(norm(A0.c).mul(4))>0&&A0.c[2].cmp(0)>0&&B0.c[2].cmp(0)>0);assert(A0.H[9]&&!B0.H[9]&&!A0.H[10]&&B0.H[10],'displaced ultra-flat same-normal-sign nonnesting');assert(A0.H.filter(Boolean).length===B0.H.filter(Boolean).length,'displaced counterexample equal trace size');result.displacedUltraFlatCounterexamples++;
 result.stockModels.push({name:'displaced disk, ultra-flat same sign failure',N:P.length,queries:2,unchargedAtP:2});
}
displaced();
function oneSided(){let v0=r.pow(2).div(1024),P=baseStock(v0.neg(),1);for(let z of [-2,-3,-4,-6,-8,-10])P.push(v(0,0,z));let qs=[];for(let L of [q(1),q(3),q(9),q(18)]){let c=v(0,0,L.neg());qs.push([c,norm(c).add(r.pow(2).div(2048)),false])}let {records,bs}=allChecks(P,8,qs);let us=records.filter(x=>x.H[0]&&bs[0].hits.every(j=>!x.H[j])&&x.H.filter(Boolean).length>=2);for(let A0 of us)for(let B0 of us)if(norm(B0.c).cmp(norm(A0.c).mul(4))>=0){assert(A0.c[2].mul(v0.neg()).cmp(0)>=0&&B0.c[2].mul(v0.neg()).cmp(0)>=0);assert(A0.H.every((x,i)=>!x||B0.H[i]),'one-sided displaced nesting');result.oneSidedDisplacedNestings++}
 result.stockModels.push({name:'one-sided displaced disk',N:P.length,queries:records.length,unchargedAtP:us.length});
}
oneSided();
function fat(){let p=v(0,0,0),u=v(q(4,5),q(4,5),q(4,5)),P=[p,u];for(let a of [p,u])for(let j=0;j<3;j++)for(let s of [-1,1]){let b=v(0,0,0);b[j]=q(s);P.push(add(a,b))}let c=scale(u,q(1,2)),R2=q(49,100),{records,bs}=allChecks(P,6,[[c,R2,false]]),A0=records[0],fat=[];for(let i of [0,1]){assert(A0.H[i]&&bs[i].hits.every(j=>!A0.H[j])&&bs[i].rho2.eq(1),'actual uncharged fat label');let L2=d2(P[i],c),h=q(1,2);assert(L2.mul(4).mul(h.pow(2)).cmp(1)<=0,'fat support center bound');assert(R2.cmp(q(3).pow(2))<=0,'fat radius bound');fat.push(i)}assert(d2(P[0],P[1]).cmp(R2.div(9))>0);assert(fat.length<=(1+3/(1/2))**3);result.localFatPackingChecks++;result.fatUnchargedLabels+=fat.length;result.stockModels.push({name:'actual two fat uncharged labels',N:P.length,queries:1,unchargedAtP:2});
}
fat();
function cutoff(){let r=q(1,512),alpha=q(1,4),v0=r.pow(2),rr=alpha.mul(r),P=[v(0,0,0)];for(let x of [-1,1])for(let y of [-1,1])P.push(v(rr.mul(x),rr.mul(y),v0.neg()));P.push(v(q(3,5),0,q(-4,5)),v(q(-3,5),0,q(-4,5)),v(0,q(3,5),q(-4,5)),v(0,q(-3,5),q(-4,5)));for(let z of [1,2,3,4,5,8,12,20])P.push(v(0,0,z));let qs=[];for(let L of [q(1),q(3),q(6),q(12)]){let c=v(L.div(1024),0,L);qs.push([c,norm(c).add(r.pow(2).div(4096)),false])}let {records,bs}=allChecks(P,8,qs);assert(bs[0].rho2.eq(1));let us=records.filter(x=>x.H[0]&&bs[0].hits.every(j=>!x.H[j])&&x.H.filter(Boolean).length>=2),cut=alpha.div(r.mul(64));for(let A0 of us)for(let B0 of us)if(norm(A0.c).cmp(cut.pow(2))<=0&&norm(B0.c).cmp(norm(A0.c).mul(4))>=0){assert(A0.H.every((x,i)=>!x||B0.H[i]));result.displacedCutoffNestings++}
 let delta=q(1,64),sUpper=r;let generalCut=rho.div(delta.add(sUpper.mul(2)).mul(8));for(let A0 of us)for(let B0 of us)if(norm(A0.c).cmp(generalCut.pow(2))<=0&&norm(B0.c).cmp(norm(A0.c).mul(4))>=0){assert(dot(A0.c,B0.c).pow(2).eq(norm(A0.c).mul(norm(B0.c))));assert(A0.H.every((x,i)=>!x||B0.H[i]));result.actualNearRadiusBandChecks++}
 result.stockModels.push({name:'displaced small cutoff compression',N:P.length,queries:records.length,unchargedAtP:us.length});
}
cutoff();
assert(result.largeRadiusNestings>0&&result.equalCardinalityBandChecks>0&&result.oppositeNormalCounterexamples>0&&result.displacedUltraFlatCounterexamples>0&&result.fatUnchargedLabels===2&&result.oneSidedDisplacedNestings>0&&result.displacedCutoffNestings>0);
console.log(JSON.stringify(result,null,2));
