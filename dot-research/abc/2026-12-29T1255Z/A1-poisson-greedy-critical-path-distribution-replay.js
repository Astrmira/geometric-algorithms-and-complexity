// Exact rational algebra/replay; no floating-point Gaussian probabilities estimated.
"use strict";
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
class Q{constructor(n=0n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} sub(y){y=q(y);return new Q(this.n*y.d-y.n*this.d,this.d*y.d)} mul(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} div(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} abs(){return this.n<0n?this.neg():this} pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))} cmp(y){y=q(y);let z=this.n*y.d-y.n*this.d;return z<0n?-1:z>0n?1:0} eq(y){return this.cmp(y)==0} str(){return this.d==1n?String(this.n):this.n+"/"+this.d}}
const q=x=>x instanceof Q?x:new Q(x), z=q(0), one=q(1), sum=xs=>xs.reduce((a,b)=>a.add(b),z), prod=xs=>xs.reduce((a,b)=>a.mul(b),one), assert=(b,m)=>{if(!b)throw Error(m)}

let out={enumeratedMasks:0,exactJointPathWeights:0,exactPGFChecks:0,exactMoveMeanChecks:0,exactTerminalRankChecks:0,examples:[]};
function addM(M,key,v){M.set(key,(M.get(key)||z).add(v))}
function rec(M,p){let qs=one.sub(p),D=[null];for(let j=1;j<=M;j++){let T=new Map();addM(T,"0:"+j,qs.pow(j-1));for(let i=1;i<j;i++){let w=p.mul(qs.pow(i-1));for(let [key,v] of D[i]){let [l,r]=key.split(":").map(Number);addM(T,(l+1)+":"+r,w.mul(v))}}assert(sum([...T.values()]).eq(1),"rec sum");D.push(T)}return D}
function genFormula(j,p,t){let q0=one.sub(p),P=prod(Array.from({length:j-1},(_,l)=>one.add(t.mul(p).mul(q0.pow(l)))));return one.add(t.sub(1).mul(P)).div(t)}
function terFormula(j,r,p){let q0=one.sub(p);if(r===j)return q0.pow(j-1);if(r>j)return z;return p.mul(q0.pow(2*r-2)).mul(prod(Array.from({length:j-r-1},(_,l)=>one.add(p.mul(q0.pow(l+r))))))}
for(let [pn,pd] of [[1,2],[1,3],[2,3],[3,5]]){let p=new Q(pn,pd),q0=one.sub(p),D=rec(16,p);
 for(let j=1;j<=16;j++){let T=D[j],exp=sum([...T].map(([key,v])=>v.mul(Number(key.split(":")[0])))),pred=prod(Array.from({length:j-1},(_,l)=>one.add(p.mul(q0.pow(l))))).sub(1);assert(exp.eq(pred),"move product");out.exactMoveMeanChecks++;
 for(let t of [new Q(1,3),new Q(1,2),one,new Q(2)]){let g=sum([...T].map(([key,v])=>v.mul(t.pow(Number(key.split(":")[0])))));assert(g.eq(genFormula(j,p,t)),"PGF product");out.exactPGFChecks++}
 for(let r=1;r<=j;r++){let prob=sum([...T].filter(([key])=>Number(key.split(":")[1])===r).map(([key,v])=>v));assert(prob.eq(terFormula(j,r,p)),"terminal product");out.exactTerminalRankChecks++}}
 for(let m=2;m<=6;m++){let E=[];for(let j=2;j<=m;j++)for(let i=1;i<j;i++)E.push([i,j]);let L=E.length,edgeidx=new Map(E.map(([i,j],e)=>[i+":"+j,e])),hist=new Map(),P=BigInt(pn),Qden=BigInt(pd),powP=Array.from({length:L+1},(_,i)=>P**BigInt(i)),powF=Array.from({length:L+1},(_,i)=>(Qden-P)**BigInt(i)),den=Qden**BigInt(L);
 for(let mask=0;mask<(1<<L);mask++){let j=m,l=0;while(j>1){let found=0;for(let i=1;i<j;i++)if(mask>>edgeidx.get(i+":"+j)&1){found=i;break}if(!found)break;j=found;l++}let pop=0;for(let x=mask;x;x>>=1)pop+=x&1;let key=l+":"+j;hist.set(key,(hist.get(key)||0n)+powP[pop]*powF[L-pop]);out.enumeratedMasks++}
 for(let [key,v] of D[m]){assert(v.eq(new Q(hist.get(key)||0n,den)),"exhaust actual greedy path vs recurrence");out.exactJointPathWeights++}for(let key of hist.keys())assert(D[m].has(key),"no missing path outcome")}
 let S=terFormula(16,1,p),E=prod(Array.from({length:15},(_,l)=>one.add(p.mul(q0.pow(l))))).sub(1);out.examples.push({p:p.str(),j:16,successApprox:Number(S.n)/Number(S.d),movesApprox:Number(E.n)/Number(E.d)})
}
console.log(JSON.stringify(out,null,2));
