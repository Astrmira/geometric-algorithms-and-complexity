function analyze(input,old,nodeCap){
 const {n,rows,seed}=input,counts=Array.from({length:n},()=>[0,0]);for(const row of rows)for(const[v,s]of row)counts[v][s]++;const gauge=counts.map(x=>x[0]<x[1]?0:1),roots=[],child=[],horn=[],negative=[];for(const row of rows){let p=[],m=[];for(const[v,s]of row)(s===gauge[v]?p:m).push(v);if(p.length===3)roots.push(p);else if(p.length===2)child.push([m[0],...p]);else if(p.length===1)horn.push([...m,...p]);else negative.push(m)}
 const sizes=[...roots.map(()=>3),...child.map(()=>2)],ids=[],M=old.M;let z=1;for(const size of sizes)ids.push(Array.from({length:size},(_,i)=>i===0?-1:z++));
 if(z!==M)throw Error("dimension mismatch");const mask=Array.from({length:M},(_,i)=>1n<<BigInt(i)),basis=Array(M).fill(0n),vec=p=>p.reduce((x,v,i)=>v?x|mask[ids[i][v]]:x,1n);
 let rank=0;function add(v){for(let j=M-1;j>=0;j--)if(v&mask[j]){if(basis[j])v^=basis[j];else{basis[j]=v;rank++;return true}}return false}
 for(const a of old.updates)if(!add(vec(a.p)))throw Error("old rank");
 function nullBasis(){let out=[];for(let i=0;i<M;i++)if(!basis[i]){let p=mask[i];for(let j=0;j<M;j++)if(basis[j]){let x=(p&basis[j]),par=0;while(x){par^=1;x&=x-1n}if(par)p|=mask[j];}out.push(p)}return out}
 function bits(p,g,m){return m?Number(!!(p&mask[ids[g][m]])):0}
 function pointInBox(p,A){let out=[],base=Number(!!(p&1n)),flip=null;for(let i=0;i<A.length;i++){let first=-1;for(let m=0;m<sizes[i];m++)if(A[i]>>m&1){if(first<0)first=m;else if(bits(p,i,m)!==bits(p,i,first))flip=[i,m]}out.push(first);base^=bits(p,i,first);}if(base===1)return out;if(flip){out[flip[0]]=flip[1];return out}return null}
 function upper(A,lower){let x=new Uint8Array(n),why=Array(n).fill(null);function set(v,pr){if(x[v])return false;x[v]=1;why[v]=pr;return true}
 for(let g=0;g<roots.length;g++)if(!lower||(A[g]&(A[g]-1))===0)for(let m=0;m<3;m++)if(A[g]>>m&1)set(roots[g][m],{g,m,parents:[]});
 let changed=true;while(changed){changed=false;for(let i=0;i<child.length;i++){let g=roots.length+i;if(lower&&(A[g]&(A[g]-1))!==0)continue;const [a,b,c]=child[i];if(x[a])for(let m=0;m<2;m++)if(A[g]>>m&1)changed=set(m?c:b,{g,m,parents:[a]})||changed;}
 for(const[a,b,c]of horn)if(x[a]&&x[b])changed=set(c,{parents:[a,b]})||changed}
 const conflict=negative.find(([a,b,c])=>x[a]&&x[b]&&x[c]);if(!conflict)return {q:0};let ops=new Map,seen=new Set;
 function back(v){if(seen.has(v))return;seen.add(v);const pr=why[v];if(pr.g!==undefined)ops.set(pr.g+":"+pr.m,[pr.g,pr.m]);for(const w of pr.parents)back(w)}conflict.forEach(back);return {q:negative.filter(([a,b,c])=>x[a]&&x[b]&&x[c]).length,ops:[...ops.values()]}}
 function direct(p){const A=p.map(x=>1<<x),u=upper(A,false);return u.q}
 function search(p){let nodes=0,prunedP=0,prunedUpper=0,badBoxes=0,capped=false;const stack=[sizes.map(x=>(1<<x)-1)];while(stack.length){if(nodes>=nodeCap){capped=true;break}const A=stack.pop();nodes++;let point=pointInBox(p,A);if(!point){prunedP++;continue}let u=upper(A,false);if(!u.q){prunedUpper++;continue}
 const fixed=u.ops.every(([g,m])=>A[g]===(1<<m));if(fixed){badBoxes++;let q=direct(point);if(!q)throw Error("lower witness invalid");return{nodes,prunedP,prunedUpper,badBoxes,status:"witness",point,q}}
 const [g,m]=u.ops.find(([g,m])=>A[g]!=(1<<m));let a=A.slice(),b=A.slice();a[g]=1<<m;b[g]&=~(1<<m);if(!b[g])throw Error("empty");stack.push(b,a);
 }return{nodes,prunedP,prunedUpper,badBoxes,status:capped?"unknown":"proved"}}
 const tests=[],extra=[];let testedProven=new Set,unknown=0;for(let rounds=0;rounds<=M;rounds++){let changed=false;for(let p of nullBasis()){const k=p.toString(16);if(testedProven.has(k))continue;const a=search(p);tests.push({p:k,status:a.status,nodes:a.nodes,prunedP:a.prunedP,prunedUpper:a.prunedUpper,badBoxes:a.badBoxes});if(a.status==="witness"){if(!add(vec(a.point)))throw Error("dependent witness");extra.push({p:a.point,q:a.q});changed=true;break}else if(a.status==="proved")testedProven.add(k);else unknown++;}if(!changed)break;}
 const final=nullBasis(),exact=final.every(p=>testedProven.has(p.toString(16)));return{seed,M,initialRank:old.rank,rank,kernelDim:M-rank,exactKernel:exact,nodeCap,tests,extra,provenBasis:final.filter(p=>testedProven.has(p.toString(16))).map(p=>p.toString(16)),unknown};
}

if(typeof require!=='undefined'){const f=require('fs');const src=JSON.parse(f.readFileSync(process.argv[2],'utf8')).sources;const old=JSON.parse(f.readFileSync(process.argv[3],'utf8'));console.log(JSON.stringify(src.map((s,i)=>analyze(s,old[i],25000))));}
