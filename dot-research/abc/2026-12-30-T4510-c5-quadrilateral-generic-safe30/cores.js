
function verifyRayCores(B,cores){
 const base=new Set(B.base),V=[];for(let[p,F]of B.planes.entries())for(let t of F.targets)if(!base.has(t.actual))V.push({p,t:t.actual,locks:t.constraints,index:V.length});
 let groups=new Map;for(let H of B.holes){let m=V.filter(v=>H.ts.includes(v.t)).reduce((z,v)=>z|1<<v.p,0);if(!groups.has(m))groups.set(m,[]);groups.get(m).push(H);}
 let conf=V.map(v=>{let z=0n;for(let w of V)if(w.p===v.p&&v.locks.some(([i,s])=>w.locks.some(([j,r])=>i===j&&s===-r)))z|=1n<<BigInt(w.index);return z;}),seen=new Set,stats=[],total=0,per={},conflicts=conf.reduce((z,x)=>{let n=0;while(x){n++;x&=x-1n;}return z+n;},0)/2;
 function solve(H,m,reverse){let allowed=V.reduce((z,v)=>z|(m>>v.p&1?1n<<BigInt(v.index):0n),0n),allH=(1n<<BigInt(H.length))-1n,cl=H.map(h=>V.filter(v=>h.ts.includes(v.t)).map(v=>v.index)),hit=V.map(v=>H.reduce((z,h,i)=>z|(h.ts.includes(v.t)?1n<<BigInt(i):0n),0n)),nodes=0;
 function rec(A,Z){nodes++;if(!Z)return true;let min=1e9,choice=[];for(let k=0;k<H.length;k++){let j=reverse?H.length-1-k:k;if(!(Z>>BigInt(j)&1n))continue;let L=cl[j].filter(i=>A>>BigInt(i)&1n);if(!L.length)return false;if(L.length<min){min=L.length;choice=L;if(min===1)break;}}if(reverse)choice.reverse();for(let v of choice)if(rec(A&~conf[v],Z&~hit[v]))return true;return false;}
 let sat=rec(allowed,allH);return {sat,nodes};}
 for(let c of cores){let A=groups.get(c.m);assert(A,'valid facet group');let H=c.holes.map(m=>{assert(!seen.has(m),'disjoint witness five sets');seen.add(m);let h=A.find(h=>h.m===m);assert(h,'core hole in its group');return h;});let a=solve(H,c.m,false),b=solve(H,c.m,true);assert(!a.sat&&!b.sat,'both exact finite conflict-cover searches refute');assert(a.nodes===c.nodes&&b.nodes===c.reverse,'exact branch count');per[c.m]=(per[c.m]||0)+1;total+=a.nodes+b.nodes;stats.push({m:c.m,size:H.length,forward:a.nodes,reverse:b.nodes});}
 return {groups:[...groups].map(([m,H])=>[m,H.length]),variables:V.length,conflicts,cores:cores.length,coreMasks:seen.size,per,branchNodes:total,stats};
}
