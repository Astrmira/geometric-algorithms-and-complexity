"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const comb=(n,k)=>{let out=[];function f(s,a){if(a.length===k){out.push(a);return}for(let i=s;i<=n-(k-a.length);i++)f(i+1,[...a,i])}f(0,[]);return out};
function det(M){if(M.length===1)return M[0][0];return M[0].reduce((s,x,j)=>s.add(x.mul(det(M.slice(1).map(r=>r.filter((_,k)=>k!==j)))).mul(j%2?-1:1)),q(0))}
function solve(M,b){let D=det(M);assert(!D.eq(0),'nonnull solve');return range(M.length).map(j=>det(M.map((r,i)=>r.map((x,k)=>k===j?b[i]:x))).div(D))}
function orth(rows){return range(rows[0].length).map(k=>det(rows.map(r=>r.filter((_,j)=>j!==k))).mul(k%2?-1:1))}
const min=(a,b)=>a.cmp(b)<=0?a:b;
let result={models:[],stockSites:0,genericityDeterminants:0,arrangementExtremeRays:0,arrangementAssignments:0,explicitPlanarWitnesses:0,allPencilTraces:0,boundedIntervalTraces:0,fixedRadiusTraces:0,physicalLowerQueries:0,physicalLowerPowerChecks:0,unrestrictedUpperQueries:0,intervalUpperQueries:0,fixedUpperQueries:0,upperPowerChecks:0,exactBoundaryPowerChecks:0,hugeCenterQueries:0,hugeNormalBoundaryCases:0};
function enumerate(base,extra){let n=base.length,d=base[0].length,rows=[...base,...extra],bank=new Map();
 for(let I of comb(rows.length,d)){assert(!det(I.map(i=>rows[i])).eq(0),'augmented general position');result.genericityDeterminants++}
 for(let I of comb(rows.length,d-1)){let ray=orth(I.map(i=>rows[i]));assert(norm(ray).cmp(0)>0);let nr=rows.map(l=>dot(l,ray)),zeros=range(rows.length).filter(i=>nr[i].eq(0));assert(zeros.length===d-1,'exact central extreme ray');let j=range(rows.length).find(i=>!I.includes(i));let M=[...I,j].map(i=>rows[i]);
 for(let sg of [-1,1]){result.arrangementExtremeRays++;let w0=scale(ray,sg),values=nr.map(x=>x.mul(sg));for(let a=0;a<2**I.length;a++){let desired=values.map(x=>x.cmp(0));I.forEach((i,k)=>desired[i]=(a>>k)&1?1:-1);result.arrangementAssignments++;if(desired.slice(n).some(x=>x!==1))continue;let mask=range(n).reduce((s,i)=>s|(desired[i]<0?2**i:0),0);if(bank.has(mask))continue;let dv=solve(M,[...I.map(i=>q(desired[i])),q(0)]),dh=rows.map(l=>dot(l,dv)),step=q(1);for(let i=0;i<rows.length;i++)if(!values[i].eq(0)&&!dh[i].eq(0))step=min(step,values[i].abs().div(dh[i].abs().mul(2)));let w=add(w0,scale(dv,step));assert(rows.every((l,i)=>dot(l,w).cmp(0)===desired[i]),'explicit strict cone witness');bank.set(mask,w);result.explicitPlanarWitnesses++}}
 }
 return bank
}
function run(name,k1,k2,point){let H=p=>k1.mul(p[0].pow(2)).add(k2.mul(p[1].pow(2))),Q0=p=>norm(p),R=q(1,2),lo=q(1,2),hi=q(3,2),Q=(p,T)=>Q0(p).sub(T.mul(H(p)));
 let P=[],seed=9981;function rng(){seed=(1664525*seed+1013904223)>>>0;return seed}
 let T0=[lo,hi,lo.neg(),hi.neg()];
 for(let it=0;it<10000&&P.length<8;it++){let p=v((rng()%17)-8,(rng()%19)-9),N=P.length;if(P.some(z=>vecEq(z,p)))continue;let A=[...P,p];if(comb(N,2).some(I=>det([...I,N].map(i=>[q(1),...A[i]])).eq(0)))continue;if(comb(N,3).some(I=>det([...I,N].map(i=>[q(1),...A[i],H(A[i])])).eq(0)||T0.some(T=>det([...I,N].map(i=>[q(1),...A[i],Q(A[i],T)])).eq(0))))continue;if(comb(N,4).some(I=>det([...I,N].map(i=>[q(1),...A[i],Q0(A[i]),H(A[i]).neg()])).eq(0)))continue;P.push(p)}assert(P.length===8);
 let rows=P.map(p=>[q(1),...p,Q0(p),H(p).neg()]),all=enumerate(rows,[v(0,0,0,1,0)]);
 let interval=new Map(),fixed=new Map();for(let [a,b] of [[lo,hi],[hi.neg(),lo.neg()]]){let fam=enumerate(rows,[v(0,0,0,a.neg(),1),v(0,0,0,b,-1)]);for(let [m,w] of fam)if(!interval.has(m))interval.set(m,w)}
 for(let T of [R,R.neg()]){let fam=enumerate(P.map(p=>[q(1),...p,Q(p,T)]),[v(0,0,0,1)]);for(let [m,w] of fam)if(!fixed.has(m))fixed.set(m,{w,T})}
 assert([...interval.keys(),...fixed.keys()].every(m=>all.has(m)));result.allPencilTraces+=all.size;result.boundedIntervalTraces+=interval.size;result.fixedRadiusTraces+=fixed.size;
 let eps=dyad(60),S=P.map(p=>point(eps.mul(p[0]),eps.mul(p[1]))),N=P.length,full=2**N-1;
 function mask(c,r2,closed=false){return S.reduce((s,p,i)=>{let x=d2(c,p).sub(r2).cmp(0);if(x===0)result.exactBoundaryPowerChecks++;return s|((closed?x<=0:x<0)?2**i:0)},0)}
 function make(w,kind,T0){let a=w[3];assert(a.cmp(0)>0);let C=w[0].div(a),L=w[1].div(a),M=w[2].div(a),T=kind==='fixed'?T0:w[4].div(a),x=eps.mul(L).neg().div(2),y=eps.mul(M).neg().div(2),c,r2;
 if(kind==='fixed'){let d=C.sub(L.pow(2).add(M.pow(2)).div(4)).div(T.mul(2));c=v(x,y,T.add(eps.pow(2).mul(d)));r2=R.pow(2)}else{c=v(x,y,T);r2=norm(c).sub(eps.pow(2).mul(C))}
 return {c,r2}}
 for(let [bank,kind] of [[all,'all'],[interval,'interval'],[fixed,'fixed']])for(let [m,z] of bank){let q0=kind==='fixed'?make(z.w,kind,z.T):make(z,kind);if(m===0&&((q0.r2.cmp(0)<=0)||(kind==='interval'&&(q0.r2.cmp(lo.pow(2))<0||q0.r2.cmp(hi.pow(2))>0))))q0={c:v(100,0,0),r2:R.pow(2)};assert(q0.r2.cmp(0)>0,'real lower ball');if(kind==='interval')assert(q0.r2.cmp(lo.pow(2))>=0&&q0.r2.cmp(hi.pow(2))<=0,'bounded actual radius');if(kind==='fixed')assert(q0.r2.eq(R.pow(2)));assert(mask(q0.c,q0.r2)===m&&mask(q0.c,q0.r2,true)===m,'exact lower '+name+' '+kind+' '+m);result.physicalLowerQueries++;result.physicalLowerPowerChecks+=2*N}
 function check(bank,c,r2,kind){assert(r2.cmp(0)>0);if(kind==='all')result.unrestrictedUpperQueries++;if(kind==='interval')result.intervalUpperQueries++;if(kind==='fixed')result.fixedUpperQueries++;for(let closed of [false,true]){assert(bank.has(mask(c,r2,closed)),'physical upper containment '+name+' '+kind);result.upperPowerChecks+=N}}
 // Unbounded normal centers whose limit lies in the H subsystem and vanishes at three exact labels.
 for(let sg of [-1,1])for(let I of comb(N,3)){let [C,L,M]=solve(I.map(i=>[q(1),...P[i]]),I.map(i=>H(P[i]).mul(sg)));for(let exponent of [64,256]){let T=q(1n<<BigInt(exponent)).mul(sg),A=T.abs(),c=v(eps.mul(A).mul(L).neg().div(2),eps.mul(A).mul(M).neg().div(2),T),r2=norm(c).sub(eps.pow(2).mul(A).mul(C));check(all,c,r2,'all');result.hugeCenterQueries++;result.hugeNormalBoundaryCases++}}
 for(let exponent of [64,256])for(let x of [-2,-1,0,1,2])for(let y of [-2,-1,0,1,2]){if(x===0&&y===0)continue;let A=q(1n<<BigInt(exponent)),c=v(A.mul(x),A.mul(y),A.div(3));for(let z of [-8,0,8]){let r2=norm(c).sub(A.mul(eps).mul(z));check(all,c,r2,'all');result.hugeCenterQueries++}}
 // Exact fixed and bounded interval actual samples from both normal directions and boundary contacts.
 for(let r of [lo,q(1),hi])for(let sg of [-1,1])for(let I of comb(N,3)){let T=r.mul(sg),[C,L,M]=solve(I.map(i=>[q(1),...P[i]]),I.map(i=>Q(P[i],T).neg())),c=v(eps.mul(L).neg().div(2),eps.mul(M).neg().div(2),T.add(eps.pow(2).mul(C.sub(L.pow(2).add(M.pow(2)).div(4))).div(T.mul(2))));check(interval,c,r.pow(2),'interval');if(r.eq(R))check(fixed,c,r.pow(2),'fixed')}
 for(let i=0;i<N;i++)for(let r of [lo,q(1),hi])for(let d of [v(r,0,0),v(0,0,r)]){let c=add(S[i],d);check(interval,c,r.pow(2),'interval');if(r.eq(R))check(fixed,c,r.pow(2),'fixed')}
 result.models.push({name,N,all:all.size,interval:interval.size,fixed:fixed.size,epsilonPower2:60});result.stockSites+=N;
}
function graph(k1,k2){return (x,y)=>v(x,y,k1.mul(x.pow(2)).add(k2.mul(y.pow(2))).div(2).add(x.pow(3).div(17)).sub(x.pow(2).mul(y).div(31)).add(y.pow(4).div(7)))}
run('nonumbilic_saddle_graph',q(2),q(-1,3),graph(q(2),q(-1,3)));
run('true_ellipsoid',q(2),q(1,2),(X,Y)=>{let a=q(1),b=q(2),cc=q(2),s=X.div(a.mul(2)),t=Y.div(b.mul(2)),d=s.pow(2).add(t.pow(2)),D=q(1).add(d),p=v(a.mul(2).mul(s).div(D),b.mul(2).mul(t).div(D),cc.mul(2).mul(d).div(D));assert(p[0].div(a).pow(2).add(p[1].div(b).pow(2)).add(p[2].sub(cc).div(cc).pow(2)).eq(1));return p});
assert(result.hugeCenterQueries>0&&result.exactBoundaryPowerChecks>0&&result.fixedRadiusTraces>0);console.log(JSON.stringify(result,null,2));
