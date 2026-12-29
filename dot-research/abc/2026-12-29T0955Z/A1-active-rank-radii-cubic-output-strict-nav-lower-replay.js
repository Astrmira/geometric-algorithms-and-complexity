// Strict all-ordered navigable sparse R^4 graph; physical queries on an actual R^3 subspace.
// Every label is tested under both tie policies, at a minimum-radius corner and a cell interior.
"use strict";
const ok=(x,m)=>{if(!x)throw Error(m)},dist=(a,b)=>a.reduce((r,x,i)=>r+(x-b[i])**2n,0n);
function stock(h){let H=BigInt(h+1),scale=2n*H**7n,P=[],G=[],z=[];function v(x,y,w,l,prio){let i=P.length;P.push([x,y,w,l]);G.push(new Set());z.push(prio);return i}const edge=(a,b)=>{if(a!==b)G[a].add(b)},both=(a,b)=>{edge(a,b);edge(b,a)};
 const X=i=>2n*BigInt(h-i)*H**6n,Y=i=>2n*BigInt(h-i)*H**4n,Z=i=>2n*BigInt(h-i)-1n,lev=i=>2n*BigInt(h-i);
 let s=[v(0n,BigInt(1100*h)*scale,0n,0n,1)],d=[],a=[v(0n,0n,BigInt(110*h)*scale,0n,1)],r=[],c=[],t=[];
 for(let i=0;i<h;i++){let sy=BigInt(1000*h+10*(h-i-1))*scale;s.push(v(X(i)-scale,sy,0n,0n,1));d.push(v(X(i)+scale,sy,0n,0n,0));let az=BigInt(100*h+10*(h-i-1))*scale;a.push(v(0n,Y(i)-scale,az,0n,1));r.push(v(0n,Y(i)+scale,az,0n,0))}
 const Rs=BigInt(10*h+10)*scale;for(let i=0;i<=h;i++){c.push(v(0n,0n,lev(i),Rs,2));t.push(v(0n,0n,lev(i),-Rs,-h+i))}
 // Stage 1: two vertices per y-level, both directions between successive levels.
 let L=[[s[0]],...d.map((u,i)=>[s[i+1],u])];for(let i=0;i<L.length;i++){for(let x of L[i])for(let y of L[i])both(x,y);if(i+1<L.length)for(let x of L[i])for(let y of L[i+1])both(x,y)}
 for(let i=0;i<h;i++)edge(d[i],a[0]);edge(s[h],r[0]);
 // Stage 2: y decision chain + a separate nominal r suffix (do not add lower a-edge to r).
 for(let i=0;i<h;i++){edge(a[i],a[i+1]);edge(a[i],r[i]);edge(a[i+1],a[i]);both(a[i+1],r[i]);edge(r[i],i+1<h?r[i+1]:c[0]);edge(r[i],i?r[i-1]:a[0])}
 edge(a[h],c[0]);for(let x of [...a,...r])edge(x,s[h]);
 // Stage 3: two mirrors of an ordered z-line; actual 4D targets navigate within their mirror.
 for(let i=0;i<=h;i++){both(c[i],t[i]);if(i<h){both(c[i],c[i+1]);both(t[i],t[i+1])}for(let x of [c[i],t[i]]){edge(x,s[h]);edge(x,a[h])}}
 const maxDegree=Math.max(...G.map(x=>x.size));ok(maxDegree<=7,"constant degree");ok(new Set(P.map(p=>p.join(","))).size===P.length,"distinct actual sites");
 function run(q,strict){let path=[s[0]],D=P.map(p=>dist(p,q));for(;;){let x=path.at(-1),y=x;for(let v of G[x])if(D[v]<D[y]||D[v]===D[y]&&(z[v]<z[y]||z[v]===z[y]&&v<y))y=v;if(y===x||strict&&D[y]===D[x])return path;path.push(y);ok(path.length<=P.length,"cycle")}}
 function allRows(){let D=P.map(x=>P.map(y=>dist(x,y))),rows=0;for(let x=0;x<P.length;x++)for(let y=0;y<P.length;y++)if(x!==y){ok([...G[x]].some(v=>D[y][v]<D[y][x]),"strict navigability "+[h,x,y]);rows++}return rows}
 function label(path,nom){let i=0;while(i<path.length&&i<nom.length&&path[i]===nom[i])i++;if(i===nom.length&&i===path.length)return[-1,-1,path.at(-1)];let r=-1;for(let j=i;j<path.length;j++)if(nom.includes(path[j])){r=path[j];break}return[nom[i-1],r,path.at(-1)]}
 return {X,Y,Z,scale,s,d,a,r,c,t,P,G,run,allRows,label,maxDegree}}
let dat={banks:0,labelsPerPolicy:0,distinctRadiiPerPolicy:0,cornerWalks:0,interiorWalks:0,actualNavigationRows:0,maxSites:0,maxArcs:0,maxDegree:0};
for(let h of [2,3,4,8,16,32]){let Q=stock(h),{X,Y,Z,scale,s,d,a,r,c,t,run,label}=Q,K=new Set(),Rad=new Set();dat.maxSites=Math.max(dat.maxSites,Q.P.length);dat.maxArcs=Math.max(dat.maxArcs,Q.G.reduce((a,b)=>a+b.size,0));dat.maxDegree=Math.max(dat.maxDegree,Q.maxDegree);dat.actualNavigationRows+=Q.allRows();
for(let strict of [false,true]){let nom=s.concat(r,c,strict?[]:[t[h]]);ok(run([0n,0n,0n,0n],strict).join(",")===nom.join(","),"nominal route");for(let i=0;i<h;i++)for(let j=0;j<h;j++)for(let k=0;k<h;k++){let corner=[X(i),Y(j),Z(k)],inside=corner.map((u,d)=>(u+(d===0?(i?X(i-1):scale):d===1?(j?Y(j-1):scale):(k?Z(k-1):scale)))/2n),path0=s.slice(0,i+1).concat([d[i]],a.slice(0,j+1),r.slice(j),c.slice(0,k+1),strict?[]:[t[k]]);
 for(let[which,q]of [["cornerWalks",corner],["interiorWalks",inside]]){let path=run(q.concat([0n]),strict);ok(path.join(",")===path0.join(","),"active physical route "+[h,i,j,k,strict,which]);let tag=label(path,nom),term=strict?c[k]:t[k];ok(tag.join(",")===[s[i],r[j],term].join(","),"first divergence reunion terminal labels");dat[which]++}
 K.add(i+","+j+","+k);Rad.add(String(corner.reduce((a,b)=>a+b*b,0n)))
}}ok(K.size===h**3&&Rad.size===h**3,"all independent labels and radii");dat.labelsPerPolicy+=K.size;dat.distinctRadiiPerPolicy+=Rad.size;dat.banks++}
console.log(JSON.stringify(dat,null,2));