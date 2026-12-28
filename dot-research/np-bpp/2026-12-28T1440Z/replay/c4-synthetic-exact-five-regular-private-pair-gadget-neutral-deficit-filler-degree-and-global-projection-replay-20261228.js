'use strict';
// Pure logical 5-regular proper 3CNF private-pair projection boundary.
function build(n,base){
 const m=base.length,C=[],groups=[],ext=n+m;let next=ext;
 function pair(){const u=next++,v=next++;return[u,v]}
 const pat=[[1,1],[1,0],[0,1],[0,0]];
 function clause(u,v,p,l){return[[u,pat[p][0]],[v,pat[p][1]],l.slice()]}
 for(let j=0;j<m;j++){const [u,v]=pair(),d=n+j,R=[clause(u,v,0,base[j][0]),clause(u,v,1,base[j][1]),clause(u,v,2,base[j][2]),clause(u,v,3,[d,0]),clause(u,v,3,[d,1])];groups.push({u,v,R,kind:'payload',j});C.push(...R)}
 const deg=Array(ext).fill(0);for(const c of C)for(const [v,s]of c)if(v<ext)deg[v]++;
 const slots=[];for(let i=0;i<ext;i++){if(deg[i]>5||!deg[i])throw Error('base assumption');for(let k=deg[i];k<5;k++)slots.push(i)}
 if(slots.length!==5*n)throw Error('deficits');
 for(let i=0;i<slots.length;i+=5){const [u,v]=pair(),used=new Map,R=[];
  for(const x of slots.slice(i,i+5)){const k=used.get(x)||0;used.set(x,k+1);R.push(clause(u,v,Math.floor(k/2),[x,k%2]))}groups.push({u,v,R,kind:'neutral'});C.push(...R)}
 if(next!==3*(n+m)||C.length!==5*(n+m))throw Error('counts');const allDeg=Array(next).fill(0),occ=Array.from({length:next},()=>[]),seen=new Set;
 for(let j=0;j<C.length;j++){const c=C[j];if(new Set(c.map(x=>x[0])).size!==3)throw Error('improper');const k=c.slice().sort((a,b)=>a[0]-b[0]).map(x=>x.join(':')).join('/');if(seen.has(k))throw Error('duplicate');seen.add(k);for(const[v,s]of c){allDeg[v]++;occ[v].push(j)}}
 if(allDeg.some(x=>x!==5))throw Error('not regular');const H=new Map;for(let i=0;i<next;i++){const k=occ[i].join(',');if(!H.has(k))H.set(k,[]);H.get(k).push(i)}
 if([...H.values()].filter(x=>x.length===2).length!==m+n||[...H.values()].some(x=>x.length>2))throw Error('twins');
 return{C,groups,next,ext}
}
function test(n,base){const b=build(n,base),lit=(l,x)=>x[l[0]]===l[1],sat=(c,x)=>c.some(l=>lit(l,x)),gOK=(G,x)=>{for(let p=0;p<4;p++){const y=x.slice();y[G.u]=p&1;y[G.v]=p>>1;if(G.R.every(c=>sat(c,y)))return true}return false};
 let groupChecks=0,projChecks=0;
 for(const G of b.groups){const V=[...new Set(G.R.map(c=>c[2][0]))];for(let q=0;q<1<<V.length;q++){const x=Array(b.next).fill(0);for(let i=0;i<V.length;i++)x[V[i]]=q>>i&1;const want=G.kind==='neutral'||sat(base[G.j],x);if(gOK(G,x)!==want)throw Error('local projection');groupChecks++}}
 for(let q=0;q<1<<b.ext;q++){const x=Array.from({length:b.next},(_,i)=>q>>i&1),want=base.every(c=>sat(c,x)),got=b.groups.every(G=>gOK(G,x));if(got!==want)throw Error('global projection');projChecks++}
 return{n,m:base.length,vars:b.next,clauses:b.C.length,pairs:b.groups.length,groupChecks,projChecks}
}
function run(){return[test(4,[[[0,1],[1,1],[2,0]],[[1,0],[2,1],[3,1]],[[0,0],[2,0],[3,1]]]),test(5,[[[0,1],[1,0],[2,1]],[[0,0],[3,1],[4,0]],[[1,1],[3,0],[4,1]],[[0,1],[2,0],[4,0]]])]}
if(typeof module!=='undefined')module.exports={run};
if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
