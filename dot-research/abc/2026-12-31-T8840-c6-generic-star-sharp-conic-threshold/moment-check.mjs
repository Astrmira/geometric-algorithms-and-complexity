const Z=BigInt,abs=x=>x<0n?-x:x,sg=x=>x>0n?1:x<0n?-1:0,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(cross(a,b),c),det2=(a,b)=>a[0]*b[1]-a[1]*b[0],scale=(a,t)=>a.map(x=>x*t),add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]);function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
const norm=a=>{let g=a.reduce((s,x)=>gcd(s,x),0n)||1n;return a.map(x=>x/g)},half=a=>a[1]>0n||a[1]===0n&&a[0]>=0n?0:1;
let checks=0;function ck(x,m){checks++;if(!x)throw Error(m)}
function classify(V,weak=false,omit=-1){
 let ids=V.map((_,i)=>i).filter(i=>i!==omit),rows=[];
 for(let i of ids){let v=V[i],k=v.findIndex(x=>x!==0n),[a,b]=[0,1,2].filter(j=>j!==k),
 raw=(x,y)=>{let z=[0n,0n,0n];z[a]=v[k]*x;z[b]=v[k]*y;z[k]=-v[a]*x-v[b]*y;return z};
 let R=new Map;for(let j of ids)if(j!==i){let h=[dot(raw(1n,0n),V[j]),dot(raw(0n,1n),V[j])];ck(h.some(x=>x),"nonparallel");for(let t of [1n,-1n]){let r=norm([-t*h[1],t*h[0]]);R.set(r.join(),r)}}
 let rays=[...R.values()].sort((x,y)=>half(x)-half(y)||-sg(det2(x,y)));ck(rays.length===2*(ids.length-1),"no three coplanar");
 let M=new Map;for(let j=0;j<rays.length;j++){let x=rays[j],y=rays[(j+1)%rays.length];ck(det2(x,y)>0n,"open sector");for(let q of weak?[x,add(x,y)]:[add(x,y)]){let l=norm(raw(...q)),s=V.map(w=>sg(dot(l,w)));ck(dot(l,v)===0n&&l.some(z=>z),"valid covector");if(!weak)ck(ids.every(h=>h===i||s[h]),"strict signs");M.set(s.filter((_,k)=>k!==omit).join(),{l,s})}}
 ck(M.size===(weak?2:1)*rays.length,"distinct row patterns");rows[i]=[...M.values()]
 }
 let counts=Array(ids.length+1).fill(0),A=Array(V.length),first=null;
 function dfs(k){counts[k]++;if(k===ids.length){if(!first)first=A.map(x=>x?.l.map(String)??null);return}
 let i=ids[k];for(let p of rows[i])if(ids.slice(0,k).every(j=>weak?(!p.s[j]||!A[j].s[i]||p.s[j]===A[j].s[i]):p.s[j]===A[j].s[i])){A[i]=p;dfs(k+1);A[i]=null}}
 dfs(0);return {sizes:rows.map(x=>x?.length??null),counts,first};
}
function generic(V){let vols=[];for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)for(let k=j+1;k<V.length;k++){let d=det(V[i],V[j],V[k]);if(!d)return null;vols.push(String(d))}return vols}
let seed=97531;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
let bad=null,attempts=0;
for(let k=0;k<20;k++){let V=Array.from({length:7},(_,i)=>Array.from({length:3},(_,j)=>Z(((i+1)>>j&1)*10000+(rand()%101)-50)));let vols=generic(V);if(!vols)continue;attempts++;let strict=classify(V);if(strict.counts[7]===0){let weak=classify(V,true);ck(weak.counts[7]===0,"weak also no");let omit=V.map((_,i)=>classify(V,false,i));bad={V:V.map(x=>x.map(String)),vols,strict,weak,omit};break}}
ck(bad!==null,"found generic bad seven star");
let good=[];
for(let n of [4,7,12,24]){let V=Array.from({length:n},(_,i)=>[1n,Z(i),Z(i*i)]),ell=Array.from({length:n},(_,i)=>[Z(i*i),-2n*Z(i),1n]),Q=V.map((v,i)=>cross(v,ell[i])),R=ell;
 ck(generic(V)!==null,"moment directions generic");
 let den=100000000n,eps=10000n,P=V.map((v,i)=>[-1n,0n,1n,2n].map(t=>add(add(scale(v,den*t),scale(Q[i],eps*t*t)),scale(R[i],t*t*t))));
 let minGap=null,vols=[];for(let i=0;i<n;i++){let vol=det(sub(P[i][0],P[i][1]),sub(P[i][2],P[i][1]),sub(P[i][3],P[i][1]));ck(vol!==0n,"full tet");vols.push(String(vol))}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let h=cross(V[i],V[j]);for(let z of [0,2,3])for(let g of [dot(h,P[i][z]),-dot(h,P[j][z])]){ck(g>0n,"strict pair separator");if(minGap===null||g<minGap)minGap=g}}
 good.push({n,den:String(den),minGap:String(minGap),vols,P:P.map(x=>x.map(y=>y.map(String)))})
}
console.log(JSON.stringify({attempts,bad,good,checks}));