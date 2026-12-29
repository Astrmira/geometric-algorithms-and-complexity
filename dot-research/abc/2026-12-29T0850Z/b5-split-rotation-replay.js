/* Matched splitting: three-split minimal obstruction in a depth-one contact graph. */
const ck=(x,m)=>{if(!x)throw Error(m)},und=(a,b)=>a<b?a+','+b:b+','+a;
let arcs=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)arcs.push([i,j]);
let physical=[];for(let i=0;i<3;i++)physical.push([6+2*i,7+2*i]);
for(let k=0;k<arcs.length;k++){let [i,j]=arcs[k];physical.push([k,6+2*i],[k,7+2*j])}
let G=Array(12).fill(0);for(let [a,b] of physical){G[a]|=1<<b;G[b]|=1<<a}
let left=Array.from({length:3},(_,i)=>1<<(6+2*i)),right=Array.from({length:3},(_,j)=>1<<(7+2*j));
for(let k=0;k<arcs.length;k++)left[arcs[k][0]]|=1<<k;
const branches=left.concat(right);let used=0;
for(let b of branches){ck(b>0&&!(used&b),'minor branches disjoint');used|=b;let R=b&-b,old;do{old=R;for(let i=0;i<12;i++)if(R&(1<<i))R|=G[i]&b}while(R!==old);ck(R===b,'minor branch connected')}
for(let a of left)for(let b of right){let yes=false;for(let i=0;i<12;i++)if((a&(1<<i))&&(G[i]&b))yes=true;ck(yes,'K33 adjacency')}
let cases=[];
for(let split=0;split<8;split++){
 if(split===7){cases.push({split,planar:false,minor:branches});continue}
 let k=0;while(split&(1<<k))k++;
 // Suppress six degree-two old sites. The K33 contact core with just
 // matching pair k contracted is a wheel W4; further pair contractions
 // and restoring the subdivided spokes preserve plane realizability.
 let labels=Array.from({length:6},(_,i)=>i);labels[2*k+1]=2*k;
 const E=new Set();
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  let a=labels[2*i],b=labels[2*j+1];if(a!==b)E.add(und(a,b))
 }
 let center=2*k,outer=[...new Set(labels)].filter(x=>x!==center),a=outer.filter(x=>x%2===0),b=outer.filter(x=>x%2===1);
 ck(outer.length===4&&E.size===8&&outer.every(x=>E.has(und(x,center))),'wheel spokes');
 for(let x of a)for(let y of b)ck(E.has(und(x,y)),'outer four-cycle');
 cases.push({split,planar:true,contractedPair:k,wheelCenter:center,wheelOuter:[a[0],b[0],a[1],b[1]]})
}
// Exact depth-one old projection: identical contact sign cannot produce
// a conflict; a shared pair with complementary signs produces one.
let proj=[];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(arcs[i][0]===arcs[j][1]||arcs[i][1]===arcs[j][0])proj.push([i,j]);
const P=new Set(proj.map(([a,b])=>und(a,b)));
const idx=(a,b)=>arcs.findIndex(([x,y])=>x===a&&y===b);
const C=[idx(0,1),idx(1,2),idx(2,0)],D=[idx(1,0),idx(2,1),idx(0,2)];
for(let i=0;i<3;i++){ck(P.has(und(C[i],D[i])),'opposite arc matching');for(let j=i+1;j<3;j++){ck(P.has(und(C[i],C[j]))&&P.has(und(D[i],D[j])),'two triangles')}}
ck(P.size===9,'exact triangular prism');
console.log(JSON.stringify({arcs,physical,branches,cases,projectedEdges:proj,triangles:[C,D]},null,2));