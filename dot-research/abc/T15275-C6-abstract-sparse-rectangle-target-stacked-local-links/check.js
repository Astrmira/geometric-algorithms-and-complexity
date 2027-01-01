// Exact exhaustive small C4-cycle-link checks and cyclic K_(2,s) positive controls.
// Node.js, no dependencies.
const A=(x,m)=>{if(!x)throw Error(m)};
let graphs=0,rootChecks=0,linkEdges=0,deletedRoots=0,remainingRoots=0,remainingLinkEdges=0,triangles=0,pairLinkEdges=0,remainingRectangles=0,cyclicTetra=0,cyclicSigns=0;
function present(mask,m,a,b){return (mask>>>(a*m+b))&1;}
function rects(mask,m){
  const R=[];
  for(let a=0;a<m;a++)for(let c=a+1;c<m;c++)for(let b=0;b<m;b++)for(let d=b+1;d<m;d++){
    if(present(mask,m,a,b)&&present(mask,m,a,d)&&present(mask,m,c,b)&&present(mask,m,c,d))R.push([a*m+b,a*m+d,c*m+b,c*m+d]);
  }
  return R;
}
function base(mask,m,a,b){
  let parent=Array.from({length:2*m},(_,i)=>i);
  function find(x){while(parent[x]!==x){parent[x]=parent[parent[x]];x=parent[x];}return x;}
  let count=0,cycle=false;
  const L=[],R=[],opposite=new Set();
  for(let c=0;c<m;c++)if(c!==a&&present(mask,m,c,b))L.push(c);
  for(let d=0;d<m;d++)if(d!==b&&present(mask,m,a,d))R.push(d);
  for(const c of L)for(const d of R)if(present(mask,m,c,d)){
    count++;
    const x=find(c),y=find(m+d);
    if(x===y)cycle=true;else parent[x]=y;
    A(!opposite.has(c*m+d)&&c!==a&&d!==b,"unique opposite corner");
    opposite.add(c*m+d);
  }
  return {count,cycle,linkV:L.length+R.length+opposite.size};
}
for(const m of [3,4]){
 const limit=1<<(m*m);
 for(let mask=0;mask<limit;mask++){
   graphs++;
   let R=rects(mask,m),counts=new Uint8Array(m*m);
   for(const T of R)for(const e of T)counts[e]++;
   let keep=mask;
   for(let a=0;a<m;a++)for(let b=0;b<m;b++)if(present(mask,m,a,b)){
     let r=base(mask,m,a,b);rootChecks++;linkEdges+=r.count;
     A(r.count===counts[a*m+b],"root link edges match actual cycle count");
     if(r.cycle){keep&=~(1<<(a*m+b));deletedRoots++;}
   }
   R=rects(keep,m);remainingRectangles+=R.length;counts=new Uint8Array(m*m);
   const tr=new Set(),pairLinks=new Map();
   for(const T of R){
     for(const e of T)counts[e]++;
     for(let i=0;i<4;i++){
       let k=T.filter((x,j)=>j!==i).join(",");
       A(!tr.has(k),"no duplicate triangles");tr.add(k);triangles++;
       for(let j=i+1;j<4;j++){
         let key=T[i]+","+T[j],others=T.filter((x,k)=>k!==i&&k!==j);
         if(!pairLinks.has(key))pairLinks.set(key,new Set());
         let s=pairLinks.get(key);
         for(const w of others){A(!s.has(w),"edge link matching");s.add(w);}
         pairLinkEdges++;
       }
     }
   }
   for(let a=0;a<m;a++)for(let b=0;b<m;b++)if(present(keep,m,a,b)){
     let r=base(keep,m,a,b);remainingRoots++;remainingLinkEdges+=r.count;
     A(!r.cycle&&r.count===counts[a*m+b],"after deletion all root base links forest");
   }
 }
}
for(let s=2;s<=10;s++)for(let a=0;a<s;a++)for(let b=a+1;b<s;b++){
 const T=[2*a,2*a+1,2*b,2*b+1];cyclicTetra++;
 for(let t=0;t<2*s;t++)if(!T.includes(t)){
   let p=1n;for(const r of T)p*=BigInt(t-r);
   A(p>0n,"strict cyclic rectangle support");cyclicSigns++;
 }
}
console.log(JSON.stringify({graphs,rootChecks,linkEdges,deletedRoots,remainingRoots,remainingLinkEdges,remainingRectangles,triangles,pairLinkEdges,cyclicTetra,cyclicSigns},null,2));
