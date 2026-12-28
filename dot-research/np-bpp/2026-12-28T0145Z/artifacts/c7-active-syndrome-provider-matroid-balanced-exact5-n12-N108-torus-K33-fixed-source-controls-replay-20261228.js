// Fixed actual signed source parity/component controls; no search.
function bits(x){const a=[];let i=0;while(x){if(x&1n)a.push(i);x>>=1n;i++}return a}
const bit=i=>1n<<BigInt(i),par=x=>bits(x).length&1;
function rref(rows,n){let a=rows.slice(),k=0,p=[];for(let j=0;j<n;j++){let i=k;while(i<a.length&&!(a[i]&bit(j)))i++;if(i===a.length)continue;[a[i],a[k]]=[a[k],a[i]];for(let t=0;t<a.length;t++)if(t!==k&&(a[t]&bit(j)))a[t]^=a[k];p.push(j);k++;}return{a:a.slice(0,k),p,rank:k}}
function nullspace(rows,n){let {a,p,rank}=rref(rows,n),P=new Set(p),out=[];for(let j=0;j<n;j++)if(!P.has(j)){let x=bit(j);for(let i=0;i<rank;i++)if(a[i]&bit(j))x|=bit(p[i]);out.push(x)}return out}
function transpose(rows,n){return Array.from({length:n},(_,j)=>rows.reduce((v,r,i)=>r&bit(j)?v|bit(i):v,0n))}
function basisRepresent(cols){let M=new Map(),B=[];for(let i=0;i<cols.length;i++){let v=cols[i],c=bit(i);while(v){let p=bits(v)[0];if(M.has(p)){let t=M.get(p);v^=t[0];c^=t[1]}else{M.set(p,[v,c]);B.push(i);break}}}function repr(v){let c=0n;while(v){let p=bits(v)[0];if(!M.has(p))throw Error("out of span");let t=M.get(p);v^=t[0];c^=t[1]}return c}return {B,repr}}
function analyze(rows,chosen,target){let labels=[...new Set(rows.flat().map(x=>x[0]))],id=new Map(labels.map((x,i)=>[x,i])),n=labels.length,m=rows.length;
const A=rows.map(r=>r.reduce((s,[v])=>s|bit(id.get(v)),0n)),b=rows.reduce((s,r,i)=>((1+r.filter(x=>x[1]===-1).length)&1)?s|bit(i):s,0n);
const K=nullspace(A,n),H=nullspace(transpose(A,n),m),HC=transpose(H,m),s=H.reduce((z,h,i)=>par(h&b)?z|bit(i):z,0n),{B,repr}=basisRepresent(HC);
let P=Array.from({length:m},(_,i)=>i);function find(i){while(P[i]!==i){P[i]=P[P[i]];i=P[i]}return i}function join(i,j){i=find(i);j=find(j);if(i!==j)P[i]=j}
HC.forEach((v,i)=>bits(repr(v)).forEach(j=>join(i,j)));let active=new Set(bits(repr(s)).map(find)),rActive=B.filter(i=>active.has(find(i))).length,components=new Set(P.map((_,i)=>find(i))).size;
let pp=Array(n).fill(0),nn=Array(n).fill(0),rowKeys=new Set(),proper=true;for(let r of rows){if(new Set(r.map(a=>a[0])).size!==3)proper=false;rowKeys.add(r.map(([v,sg])=>v+":"+sg).sort().join("|"));for(let[v,sg]of r)(sg===1?pp:nn)[id.get(v)]++}
let incident=Array.from({length:n},()=>[]);rows.forEach((r,i)=>r.forEach(([v])=>incident[id.get(v)].push(i)));let VV=new Set([0]),RR=new Set(),queue=[0];for(let h=0;h<queue.length;h++){for(let r of incident[queue[h]])if(!RR.has(r)){RR.add(r);for(let[v]of rows[r]){let j=id.get(v);if(!VV.has(j)){VV.add(j);queue.push(j)}}}}
let z=labels.reduce((s,v,i)=>target(v)?s|bit(i):s,0n),truth=r=>r.map(([v,sg])=>Boolean(Number(Boolean(z&bit(id.get(v))))^(sg===-1?1:0))),bad=rows.filter(r=>!truth(r).some(Boolean)).length,even=rows.reduce((s,r,i)=>truth(r).filter(Boolean).length%2===0?s|bit(i):s,0n);
let chosenMask=chosen.reduce((s,[i])=>s|bit(i),0n),hot=chosen.map(([i,v])=>K.reduce((s,k,j)=>k&bit(id.get(v))?s|bit(j):s,0n));
return {n,m,rankA:n-K.length,d:K.length,rankH:H.length,components,activeRank:rActive,balance:pp.every((x,i)=>x===2&&nn[i]===3),proper,distinct:rowKeys.size===m,connected:VV.size===n&&RR.size===m,bad,evenRows:bits(even),chosenRows:chosen.map(x=>x[0]),chosenHRank:rref(chosen.map(([i])=>HC[i]),H.length).rank,providerRank:rref(hot,K.length).rank,chosenSolvesS:H.reduce((z,h,i)=>par(h&chosenMask)?z|bit(i):z,0n)===s,evenEqualsChosen:even===chosenMask}}
function pos(k){let M=k*k,rows=[],chosen=[];let id=(i,v)=>i+":"+v;let shift=(i,dx,dy)=>(((Math.floor(i/k)+dy+k)%k)*k+(i%k+dx+k)%k);
for(let i=0;i<M;i++){function add(v,sg){rows.push(v.map((a,j)=>[a.includes(":")?a:id(i,a),sg[j]]))}
const A=[["e1","u1","u2"],["e6","u2","u3"],["e2","e3","u1"],["e4","e5","u3"]];
for(let j=0;j<4;j++){add(A[j],j===0?[1,1,1]:[-1,1,1]);add(A[j],[-1,-1,-1]);if(j===0)chosen.push([rows.length-1,id(i,"u1")]);}
const B=[["e1","e2","v1"],["e3","e4","v2"],["e5","e6","v3"]];for(let q of B)for(let sg of [[1,1,1],[-1,1,-1],[-1,-1,1]])add(q,sg);
add(["u1",id(shift(i,-1,0),"v1"),"v3"],[-1,-1,-1]);add(["u2",id(shift(i,0,-1),"v1"),"v2"],[-1,-1,-1]);add(["u3","v2","v3"],[-1,-1,-1]);
}return analyze(rows,chosen,v=>["e1","e4","e5"].includes(v.split(":")[1]))}
function neg(t){let rows=[];for(let i=0;i<t;i++){let e=Array.from({length:t},(_,j)=>"e"+i+","+j);if(t!==3)throw Error("fixed K33 only");rows.push(e.map(v=>[v,1]),e.map(v=>[v,-1]))}for(let j=0;j<t;j++){let e=Array.from({length:t},(_,i)=>"e"+i+","+j);for(let sg of [[1,-1,-1],[-1,1,-1],[-1,-1,1]])rows.push(e.map((v,i)=>[v,sg[i]]))}return analyze(rows,[],v=>{let[a,b]=v.slice(1).split(",");return a===b})}
let result={positiveSmall:pos(1),positiveTorus:pos(3),negativeK33:neg(3)};
console.log(JSON.stringify(result,null,2));