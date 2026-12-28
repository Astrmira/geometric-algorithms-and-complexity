function main(){
const n=9,R=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)R.push([i,3+j,6+(i+j)%3]);
let adj=R.map((r,i)=>R.flatMap((s,j)=>i!==j&&r.some(v=>s.includes(v))?[j]:[])),varAdj=Array.from({length:n},(_,v)=>[...new Set(R.filter(r=>r.includes(v)).flat())].filter(x=>x!==v));let pow=3**n;
function bits(k){let a=[];for(let i=0;i<n;i++){a.push(k%3);k=Math.floor(k/3)}return a}
function bad(a,rhs){return R.flatMap((r,i)=>r.reduce((s,v)=>s+a[v],0)%3===rhs[i]?[i]:[])}
function shortest(i,targets){let q=[[i]],seen=new Set([i]);for(let p of q){let v=p[p.length-1];if(v!==i&&targets.has(v))return p;for(let u of adj[v])if(!seen.has(u)){seen.add(u);q.push(p.concat(u))}}return null}
function transport(a,rhs){a=a.slice();let count=0,maxFlat=0;while(true){let old=bad(a,rhs);if(old.length<=1)return {a,count,maxFlat,D:old.length};let p=shortest(old[0],new Set(old.slice(1)));if(!p)throw Error("connected");let flat=0,done=false;
for(let t=0;t<p.length-1;t++){let i=p[t],j=p[t+1],v=R[i].find(x=>R[j].includes(x)),B=bad(a,rhs),cur=a[v],sel=null;for(let b=0;b<3;b++)if(b!==cur){a[v]=b;let N=bad(a,rhs);if(N.length<B.length){sel=b;done=true;break}if(N.length===B.length&&!N.includes(i)&&N.includes(j)&&N.every(x=>x===j||B.includes(x)))sel=b}
if(sel===null)throw Error("transfer");a[v]=sel;count++;if(done)break;flat++}if(!done)throw Error("no drop");maxFlat=Math.max(maxFlat,flat)}}
const rhs=[0,1,2,1,0,2,2,1,0];let hist=[0,0],maxMoves=0,maxFlat=0;for(let k=0;k<pow;k++){let x=transport(bits(k),rhs);hist[x.D]++;maxMoves=Math.max(maxMoves,x.count);maxFlat=Math.max(maxFlat,x.maxFlat)}
let pre=null;for(let v=0;v<n&&!pre;v++){let rr=R.map((r,i)=>r.includes(v)?i:-1).filter(i=>i>=0);for(let i of rr)for(let j of rr)if(i<j){let P=[...new Set(R[i].concat(R[j]).filter(x=>x!==v))],S=Array.from({length:n},(_,i)=>i).filter(x=>!P.includes(x));if(P.length!==4||R.some(r=>r.every(x=>P.includes(x))))continue;let reach=[v],parent=new Map([[v,-1]]);for(let x of reach)for(let y of varAdj[x])if(S.includes(y)&&!parent.has(y)){parent.set(y,x);reach.push(y)}if(reach.length===S.length){pre={v,i,j,P,reach};break}}}
if(!pre)throw Error("no preassign");
function solve(rhs){let v=pre.v,a=Array(n).fill(-1),ok=false;for(let k=0;k<81;k++){let x=k;for(let i of pre.P){a[i]=x%3;x=Math.floor(x/3)}let fv=r=>(rhs[r]-R[r].filter(i=>i!==v).reduce((s,i)=>s+a[i],0)+6)%3;if(fv(pre.i)===fv(pre.j)){ok=true;break}}if(!ok)throw Error("align");
for(let i of pre.reach.slice().reverse()){let forbid=new Set;for(let j=0;j<R.length;j++)if(R[j].includes(i)&&R[j].filter(x=>x!==i).every(x=>a[x]>=0)){forbid.add((rhs[j]-R[j].filter(x=>x!==i).reduce((s,x)=>s+a[x],0)+6)%3)}let x=[0,1,2].find(x=>!forbid.has(x));if(x===undefined)throw Error("greedy");a[i]=x}if(bad(a,rhs).length)throw Error("bad exact");return a}
for(let k=0;k<pow;k++)solve(bits(k));return {n,rows:R,transportStarts:pow,finalDefectHistogram:hist,maxMoves,maxFlat,pre,allRHSExactChecks:pow}
}
console.log(JSON.stringify(main(),null,2));
