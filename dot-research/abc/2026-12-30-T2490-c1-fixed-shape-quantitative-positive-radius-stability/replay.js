"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const comb=(n,k)=>{let a=[];function f(s,I){if(I.length===k){a.push(I);return}for(let i=s;i<=n-(k-I.length);i++)f(i+1,[...I,i])}f(0,[]);return a};
function det(M){if(M.length===1)return M[0][0];return M[0].reduce((s,x,j)=>s.add(x.mul(det(M.slice(1).map(r=>r.filter((_,k)=>k!==j)))).mul(j%2?-1:1)),q(0))}
function solve(M,b){let D=det(M);assert(!D.eq(0),'nonnull solve');return range(M.length).map(j=>det(M.map((r,i)=>r.map((x,k)=>k===j?b[i]:x))).div(D))}
const min=(a,b)=>a.cmp(b)<=0?a:b;
let result={models:[],sites:0,exactDetChecks:0,mixedActualQueries:0,trivialActualQueries:0,actualPowerChecks:0,normalizedErrorChecks:0,nearzeroIncidences:0,maxNearzero:0,explicitRepairs:0,coefficientNormChecks:0,strictRepairedSigns:0,exactPhysicalZeroLabels:0,fixedNonzeroRadiusOffsets:0,repairsWithThreeLabels:0};
function model(name,k1,k2,R){let H=p=>k1.mul(p[0].pow(2)).add(k2.mul(p[1].pow(2))),Q=(p,sg)=>p[0].pow(2).add(p[1].pow(2)).sub(R.mul(H(p)).mul(sg));let P=[],seed=119;function rng(){seed=(1664525*seed+1013904223)>>>0;return seed}
 for(let a=0;a<10000&&P.length<8;a++){let p=v((rng()%11)-5,(rng()%13)-6),I=P.length;if(P.some(z=>vecEq(p,z)))continue;let arr=[...P,p];if(comb(I,2).some(J=>det([...J,I].map(i=>[q(1),...arr[i]])).eq(0)))continue;if([1,-1].some(sg=>comb(I,3).some(J=>det([...J,I].map(i=>[q(1),...arr[i],Q(arr[i],sg)])).eq(0))))continue;P.push(p)}assert(P.length===8);
 let rows=[1,-1].map(sg=>P.map(p=>[q(1),...p,Q(p,sg)])),Delta=null,K=q(1),Hm=q(0);for(let p of P)Hm=max(Hm,H(p).abs());for(let rs of rows){for(let l of rs)K=max(K,l.reduce((s,z)=>s.add(z.abs()),q(0)));for(let I of comb(P.length,4)){let D=det(I.map(i=>rs[i])).abs();assert(D.cmp(0)>0);Delta=Delta===null?D:min(Delta,D);result.exactDetChecks++}}
 let b0=Delta.div(K.mul(2).pow(3)),E0=b0.pow(2).div(K.mul(16)),eta=min(R.div(8),E0.div(Hm.add(1).mul(16)));assert(eta.cmp(0)>0&&Hm.mul(eta).cmp(E0.div(2))<0);
 let e=q(1),bits=0,S,Bf,omega,Ec,Bc;function graph(x,y){return k1.mul(x.pow(2)).add(k2.mul(y.pow(2))).div(2).add(x.pow(3).div(17)).sub(x.pow(2).mul(y).div(31)).add(y.pow(4).div(7))}
 for(let attempt=0;attempt<300;attempt++,bits+=8,e=e.div(256)){S=P.map(p=>{let x=e.mul(p[0]),y=e.mul(p[1]);return v(x,y,graph(x,y))});if(S.some(p=>norm(p).cmp(1)>=0))continue;Bf=S.reduce((s,p)=>max(s,p[2].abs().div(e.pow(2))),q(0));omega=S.reduce((s,p,i)=>max(s,p[2].div(e.pow(2)).sub(H(P[i]).div(2)).abs()),q(0));Bc=R.add(eta).add(1);Ec=Hm.mul(eta.add(e.pow(2).mul(2).div(R)).add(e.mul(2))).add(Bc.mul(2).mul(omega)).add(Bf.pow(2).mul(e.pow(2)));if(Ec.cmp(E0)<0)break}
 assert(bits<2400,'explicit epsilon radius bound');let queries=[];
 for(let sg of [1,-1])for(let I of comb(P.length,3)){let [C,L,M]=solve(I.map(i=>[q(1),...P[i]]),I.map(i=>Q(P[i],sg).neg())),a=L.neg().div(2),bb=M.neg().div(2);for(let side of [-1,0,1]){let r=R.add(eta.mul(side).div(2)),T=r.mul(sg).add(e.pow(2).mul(C.sub(a.pow(2)).sub(bb.pow(2))).div(r.mul(2).mul(sg))),c=v(e.mul(a),e.mul(bb),T);queries.push({r,c})}}
 for(let i=0;i<P.length;i++)for(let side of [-1,1]){let r=R.add(eta.mul(side).div(2));queries.push({r,c:add(S[i],v(r,0,0))},{r,c:add(S[i],v(0,0,r))})}
 let stats0={near:result.nearzeroIncidences,rep:result.explicitRepairs,mixed:result.mixedActualQueries};
 for(let {r,c} of queries){if(!r.eq(R))result.fixedNonzeroRadiusOffsets++;let gs=S.map(p=>d2(p,c).sub(r.pow(2))),t=norm(c).sub(r.pow(2)),s=max(max(t.abs(),e.mul(max(c[0].abs(),c[1].abs()))),e.pow(2)),a=gs.map(g=>g.div(s)),sg=c[2].cmp(0)>=0?1:-1,rs=rows[sg===1?0:1],w=v(t.div(s),e.mul(c[0]).mul(-2).div(s),e.mul(c[1]).mul(-2).div(s),e.pow(2).div(s)),f=rs.map(l=>dot(l,w));assert(norm(w).cmp(1)>=0);
 for(let closed of [false,true]){result.actualPowerChecks+=P.length;let hit=a.map(x=>closed?x.cmp(0)<=0:x.cmp(0)<0);if(hit.every(x=>x===hit[0])){result.trivialActualQueries++;continue}result.mixedActualQueries++;assert(norm(c).cmp(Bc.pow(2))<=0);for(let i=0;i<P.length;i++){assert(a[i].sub(f[i]).abs().cmp(Ec)<=0,'uniform normalized error');result.normalizedErrorChecks++}
 let I=range(P.length).filter(i=>f[i].abs().cmp(Ec.mul(K).mul(4).div(b0))<=0);assert(I.length<=3);result.nearzeroIncidences+=I.length;result.maxNearzero=Math.max(result.maxNearzero,I.length);if(I.length===3)result.repairsWithThreeLabels++;result.exactPhysicalZeroLabels+=a.filter(x=>x.eq(0)).length;
 let J=[...I];for(let i=0;i<P.length&&J.length<4;i++)if(!J.includes(i))J.push(i);
 let dif=J.map(i=>I.includes(i)?(a[i].eq(0)?Ec.mul(hit[i]?-1:1):a[i]).sub(f[i]):q(0));let v0=solve(J.map(i=>rs[i]),dif);assert(norm(v0).cmp(Ec.pow(2).mul(12).div(b0.pow(2)))<=0,'explicit repair norm');result.coefficientNormChecks++;
 let w2=add(w,v0);for(let i=0;i<P.length;i++){assert(dot(rs[i],w2).cmp(0)===(hit[i]?-1:1),'strict repair true ball');result.strictRepairedSigns++}result.explicitRepairs++;
 }}
 result.sites+=P.length;result.models.push({name,eta:eta.str(),epsilonPower2:bits,bLower:b0.str(),K:K.str(),nearZeroLabels:result.nearzeroIncidences-stats0.near,exactRepairs:result.explicitRepairs-stats0.rep,mixedQueries:result.mixedActualQueries-stats0.mixed});
}
model('focal_nonumbilic',q(2),q(1,3),q(1,2));model('near_umbilic',q(1),q(1).sub(dyad(30)),q(1));model('nonfocal_saddle',q(2),q(-3),q(3,2));assert(result.repairsWithThreeLabels>0&&result.exactPhysicalZeroLabels>0&&result.fixedNonzeroRadiusOffsets>0);console.log(JSON.stringify(result,null,2));
