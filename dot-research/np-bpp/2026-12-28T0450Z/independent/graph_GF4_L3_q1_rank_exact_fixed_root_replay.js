function main(){
const L=3,k=3,N=27,id=(i,j,s)=>((i*3+j)*L+s),rows=[],baseRowTypes=[];
for(let i=0;i<3;i++){for(let s=0;s<L;s++)rows.push([id(i,0,s),id(i,1,s),id(i,2,s)]);for(let s=0;s<L;s++)rows.push([id(i,0,s),id(i,1,(s+1)%3),id(i,2,(s+2)%3)])}
let shift=[];for(let j=0;j<3;j++){shift[j]=[];for(let i=0;i<3;i++){let ex=((i===j?1:0)-[1,2,0][j]+3)%3;shift[j][i]=ex}for(let s=0;s<L;s++)rows.push(Array.from({length:3},(_,i)=>id(i,j,(s+shift[j][i])%3)))}
const masks=rows.map(r=>r.reduce((m,x)=>m|1n<<BigInt(x),0n));let piv=new Map;for(let x of masks){while(x){let j=x.toString(2).length-1;if(piv.has(j))x^=piv.get(j);else{piv.set(j,x);break}}}let ker=[];for(let f=0;f<N;f++)if(!piv.has(f)){let x=1n<<BigInt(f);for(let [j,r] of [...piv].sort((a,b)=>a[0]-b[0])){let p=x&r;let q=0;while(p){q^=1;p&=p-1n}if(q)x^=1n<<BigInt(j)}ker.push(x)}
let normal=Array.from({length:N},(_,i)=>ker.reduce((s,x,j)=>s|Number(x>>BigInt(i)&1n)<<j,0)),cls=new Map;for(let i=0;i<N;i++){let c=normal[i];if(!cls.has(c))cls.set(c,[]);cls.get(c).push(i)}let mult={};for(let row of rows){let t=row.map(i=>normal[i]).sort((a,b)=>a-b).join(",");mult[t]=(mult[t]||0)+1}
let deg=Array(N).fill(0),pairs=new Set;for(let r of rows){if(new Set(r).size!==3)throw Error("proper");for(let i of r)deg[i]++;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let p=[r[i],r[j]].sort((a,b)=>a-b).join(",");if(pairs.has(p))throw Error("linear");pairs.add(p)}}
let selected=new Set;for(let i=0;i<3;i++)for(let s=0;s<L;s++)selected.add(id(i,i,s));let W=selected.size,Q=rows.filter(r=>r.filter(v=>selected.has(v)).length!==1).length;let reach=new Set([0]),q=[0];for(let i of q)for(let r of rows)if(r.includes(i))for(let j of r)if(!reach.has(j)){reach.add(j);q.push(j)}if(deg.some(x=>x!==3)||reach.size!==N||Q||piv.size!==23||cls.size!==9||[...cls.values()].some(v=>v.length!==3))throw Error("bad");
return {N,rank:piv.size,nullity:ker.length,shifts:shift,classes:cls.size,classSizes:[...cls.values()].map(x=>x.length),rowTypeMultiplicities:Object.values(mult).sort((a,b)=>a-b),distinctPairs:pairs.size,connected:reach.size===N,exactW:W,exactQ:Q}
}
console.log(JSON.stringify(main(),null,2));
