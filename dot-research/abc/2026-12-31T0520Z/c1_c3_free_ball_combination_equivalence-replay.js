"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;

const sum=A=>A.reduce((s,x)=>s.add(x),q(0));


const range=n=>Array.from({length:n},(_,i)=>i),min=(a,b)=>a.cmp(b)<=0?a:b;
const bits=z=>abs(z).toString(2).length,height=x=>Math.max(bits(x.a),bits(x.b));const bitFloor=x=>{let e=bits(x.a)-bits(x.b),p=e>=0?q(1n<<B(e)):dyad(-e);return p.cmp(x)>0?e-1:e};const pow2=e=>e>=0?q(1n<<B(e)):dyad(-e);
function solve(A,b){let n=A.length,M=A.map((r,i)=>[...r,b[i]]);
 for(let k=0;k<n;k++){let p=range(n-k).map(j=>j+k).find(i=>M[i][k].cmp(0)!==0);if(p===undefined)return null;[M[k],M[p]]=[M[p],M[k]];
  let t=M[k][k];for(let j=k;j<=n;j++)M[k][j]=M[k][j].div(t);
  for(let i=0;i<n;i++)if(i!==k&&M[i][k].cmp(0)!==0){let u=M[i][k];for(let j=k;j<=n;j++)M[i][j]=M[i][j].sub(u.mul(M[k][j]))}
 }
 return M.map(r=>r[n]);
}
function choose(n,k){let out=[];function f(a,j){if(a.length===k){out.push(a);return}for(let i=j;i<=n-k+a.length;i++)f([...a,i],i+1)}f([],0);return out}
function binom(n,k){return choose(n,k).length}
function pop(m){let c=0;while(m){m&=m-1;c++}return c}
function maskPower(points,c,r2){let m=0;for(let i=0;i<points.length;i++)if(norm(sub(points[i],c)).cmp(r2)<0)m|=1<<i;return m}
let arrangementVertices=0,neighborCells=0,strictBallSigns=0,completeTraceBanks=0,solveCalls=0,nonemptyWitnesses=0;
function strictTraces(P){
 let coef=P.map(p=>[...p.map(x=>x.mul(-2)),q(1)]),rhs=P.map(p=>norm(p).neg()),comb=choose(P.length,4),traces=new Map;
 for(let I of comb){
  let A=I.map(i=>coef[i]),z=solve(A,I.map(i=>rhs[i]));solveCalls++;if(!z)return null;
  let vals=P.map((p,i)=>dot(coef[i],z).sub(rhs[i]));if(vals.some((v,i)=>!I.includes(i)&&v.cmp(0)===0))return null;
 }
 for(let I of comb){
  let A=I.map(i=>coef[i]),z=solve(A,I.map(i=>rhs[i]));solveCalls++;arrangementVertices++;
  let vals=P.map((p,i)=>dot(coef[i],z).sub(rhs[i]));
  for(let s=0;s<16;s++){
   let inc=range(4).map(j=>q((s>>j)&1?1:-1)),d=solve(A,inc);solveCalls++;
   let eps=q(1);for(let i=0;i<P.length;i++)if(!I.includes(i)){
    let ch=dot(coef[i],d).abs();if(ch.cmp(0)>0){
     let e=pow2(bitFloor(vals[i].abs())-bitFloor(ch)-3);eps=min(eps,e);
     assert(eps.mul(ch).mul(2).cmp(vals[i].abs())<=0,"strict perturbation at arrangement vertex");
    }
   }
   let zz=add(z,scale(d,eps)),c=zz.slice(0,3),r2=norm(c).sub(zz[3]),mask=0;
   for(let i=0;i<P.length;i++){let g=dot(coef[i],zz).sub(rhs[i]);assert(g.cmp(0)!==0,"literal strict arrangement cell sign");
    if(I.includes(i))assert(g.cmp(0)===inc[I.indexOf(i)].cmp(0),"all incident perturbation signs");
    else assert(g.cmp(0)===vals[i].cmp(0),"nonincident signs preserved");
    if(g.cmp(0)<0)mask|=1<<i;strictBallSigns++;
   }
   neighborCells++;
   if(mask){assert(r2.cmp(0)>0&&maskPower(P,c,r2)===mask,"actual real open ball witness");if(!traces.has(mask))traces.set(mask,{c,r2})}
  }
 }
 let expected=0;for(let k=0;k<=4;k++)expected+=binom(P.length,k);
 assert(traces.size===expected-1,"complete generic affine cell trace count minus empty");
 completeTraceBanks++;nonemptyWitnesses+=traces.size;return traces;
}
let seed=9187,rand=n=>{seed=(1664525*seed+1013904223)>>>0;return seed%n};
function generic(n,prec){
 for(let trial=0;trial<100;trial++){
  let ints=range(n).map(()=>v(rand(61)-30,rand(61)-30,rand(61)-30)),P=ints.map((x,i)=>x.map((z,k)=>z.mul(dyad(prec)).add(q(k-1).div(3))));
  let T=strictTraces(P);if(T)return {P,T,prec};
 }
 throw Error("no general position bank");
}
let stocks=[generic(6,0),generic(7,20),generic(8,200)];
let placementSigns=0,foreignMisses=0,ownScoreChecks=0,containmentChecks=0,maxInputHeight=0,maxWitnessHeight=0,maxPlacedHeight=0,maxPlacedWitnessHeight=0,traceFamilies=[];
function place(stock,i,K,cell){
 let {P,T}=stock,all=[...P.flat(),...Array.from(T.values()).flatMap(w=>w.c)],M=all.map(z=>z.abs()).reduce(max);
 for(let w of T.values())M=max(M,w.r2.add(1));
 let bound=q(M.a/M.b+1n),lambda=q(1).div(bound.mul(100*K)),o=cell??v(i,0,0),PP=P.map(p=>add(o,scale(p,lambda))),TT=new Map;
 let ownW=0,placedB=0;
 for(let [mask,w] of T){
  let c=add(o,scale(w.c,lambda)),r2=w.r2.mul(lambda.pow(2)),maxRadius=w.r2.add(1).mul(lambda),centerd=c.map((x,j)=>x.sub(o[j]).abs()).reduce((s,x)=>s.add(x),q(0));
  assert(centerd.add(maxRadius).cmp(q(1,10*K))<0,"actual whole witness ball contained in assigned cell");containmentChecks++;
  assert(maskPower(PP,c,r2)===mask,"isolated stock exact internal trace");
  TT.set(mask,{c,r2,old:w});
  ownW=Math.max(ownW,...w.c.map(height),height(w.r2));placedB=Math.max(placedB,...c.map(height),height(r2));
 }
 maxInputHeight=Math.max(maxInputHeight,...P.flat().map(height));maxWitnessHeight=Math.max(maxWitnessHeight,ownW);
 maxPlacedHeight=Math.max(maxPlacedHeight,...PP.flat().map(height));maxPlacedWitnessHeight=Math.max(maxPlacedWitnessHeight,placedB);
 return {P:PP,T:TT,lambda,o,old:P};
}
let placed=stocks.map((S,i)=>place(S,i,stocks.length)),U=placed.flatMap(S=>S.P),offs=[0,6,13],allWitness=[];
for(let j=0;j<placed.length;j++)for(let [mask,w] of placed[j].T){
 let expected=mask<<offs[j],actual=0;
 for(let i=0;i<U.length;i++){
  let g=norm(sub(U[i],w.c)).sub(w.r2);assert(g.cmp(0)!==0,"strict transformed ball sign");if(g.cmp(0)<0)actual|=1<<i;placementSigns++;
  if(i>=offs[j]&&i<offs[j]+placed[j].P.length){let p=placed[j].old[i-offs[j]],old=norm(sub(p,w.old.c)).sub(w.old.r2);assert(g.eq(old.mul(placed[j].lambda.pow(2))),"exact similarity power equality");ownScoreChecks++}
  else{assert(g.cmp(0)>0,"foreign copy missed by isolated witness");foreignMisses++}
 }
 assert(actual===expected,"literal isolated trace on combined stock");allWitness.push(actual);
}
let branchStates=0;
function tau(edges,n){
 edges=[...new Set(edges)].filter(m=>m!==0).sort((a,b)=>pop(a)-pop(b)||a-b);
 let minimal=[];for(let m of edges)if(!minimal.some(e=>(e&m)===e))minimal.push(m);
 let best=n;
 function dfs(E,c){branchStates++;if(!E.length){best=Math.min(best,c);return}if(c>=best)return;
  let chosen=E[0];for(let e of E)if(pop(e)<pop(chosen))chosen=e;
  let packing=0,used=0;for(let e of E)if(!(e&used)){packing++;used|=e}
  if(c+packing>=best)return;
  let bits=[];for(let e=chosen;e;e&=e-1){let b=e&-e;bits.push({b,k:E.reduce((s,m)=>s+((m&b)?1:0),0)})}
  bits.sort((a,b)=>b.k-a.k);for(let {b} of bits)dfs(E.filter(e=>!(e&b)),c+1);
 }
 dfs(minimal,0);return best;
}
let mixedWitness=new Set;
for(let k=0;k<1000;k++){let c=v(q(rand(801)-200,200),q(rand(81)-40,100),q(rand(81)-40,100)),r2=q(1+rand(3000),200);
 let m=maskPower(U,c,r2);if(m)mixedWitness.add(m)}
let sumChecks=0,mixedChecks=0,thresholdProfiles=[];
for(let k=1;k<=U.length;k++){
 let sumtau=placed.reduce((s,T,i)=>s+tau([...T.T.keys()].filter(m=>pop(m)>=k),T.P.length),0),isolated=tau(allWitness.filter(m=>pop(m)>=k),U.length),mixed=tau([...allWitness,...mixedWitness].filter(m=>pop(m)>=k),U.length);
 assert(isolated===sumtau&&mixed>=sumtau,"exact separate stock transversal sum and true mixed lower");sumChecks++;mixedChecks++;thresholdProfiles.push([k,sumtau,isolated,mixed]);
}
// A finite prefix of the bounded-stage placement: re-place the same banks into shrinking,
// disjoint cells, testing every complete-stage witness on all future and partial prefixes.
let stage=[],stageChecks=0,futureMisses=0;
for(let k=0;k<stocks.length;k++){
 let S=stocks[k],base=place(S,0,1),cell=dyad(k+1),shrink=dyad(k+4),o=v(cell,0,0),PP=base.P.map(p=>add(o,scale(p,shrink))),TT=new Map;
 for(let [m,w] of base.T)TT.set(m,{c:add(o,scale(w.c,shrink)),r2:w.r2.mul(shrink.pow(2))});stage.push({P:PP,T:TT});
}
let prefixStock=stage.flatMap(S=>S.P);for(let j=0;j<stage.length;j++)for(let [m,w] of stage[j].T){
 let expected=m<<offs[j];for(let size=offs[j]+stage[j].P.length;size<=prefixStock.length;size++){assert(maskPower(prefixStock.slice(0,size),w.c,w.r2)===expected,"bounded prefix actual stage trace unaffected by partial future");stageChecks++}
 for(let i=offs[j]+stage[j].P.length;i<prefixStock.length;i++){assert(norm(sub(prefixStock[i],w.c)).cmp(w.r2)>0,"future bounded cell strict miss");futureMisses++}
}
const result={arrangementVertices,neighborCells,strictBallSigns,completeTraceBanks,solveCalls,nonemptyWitnesses,placementSigns,foreignMisses,ownScoreChecks,containmentChecks,maxInputHeight,maxWitnessHeight,maxPlacedHeight,maxPlacedWitnessHeight,mixedWitnesses:mixedWitness.size,sumChecks,mixedChecks,thresholdProfiles,branchStates,stageChecks,futureMisses,stocks:stocks.map(S=>({n:S.P.length,scalePrecision:S.prec,traces:S.T.size}))};if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));else text(JSON.stringify(result,null,2));
