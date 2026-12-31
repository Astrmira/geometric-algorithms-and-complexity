let checks=0;function ck(z,m){checks++;if(!z)throw Error(m)}
function parts(n){let out=[];function rec(a,max){if(a.length===n){out.push(a);return}for(let x=0;x<=max+1;x++)rec([...a,x],Math.max(max,x))}rec([0],0);return out}
const A=parts(5),q=4,lam=4,eq=(a,b)=>a.every((x,i)=>x===b[i]),ref=(a,b)=>a.every((x,i)=>a.every((y,j)=>x!==y||b[i]===b[j]));
function canonical(a,b){return ref(a,b)&&(!a.slice(0,4).includes(a[4])||eq(a,b))}
function same(a,b,u,v){if(eq(a,b))return u.every((x,i)=>a[x]===a[v[i]]);let i=u.indexOf(4),j=v.indexOf(4);return i===j&&u.slice(0,i).every((x,k)=>a[x]===a[v[k]])&&u.slice(i+1).every((x,k)=>b[x]===b[v[i+1+k]])}
let candidates=[],good=[];for(let a of A)for(let b of A)if(canonical(a,b)){candidates.push([a,b]);let ok=true;for(let x=0;x<4;x++)for(let y=0;y<4;y++)if(x!==y){let s=[lam,x],t=[y,lam],u=[lam,lam];if(!same(a,b,s,t)&&!same(a,b,s,u)&&!same(a,b,t,u))ok=false}
 if(ok){let typ=eq(a,b)?(a.every(z=>z===a[4])?1:2):3;if(typ===2)ck(a.slice(0,4).filter(z=>z!==a[4]).length===1,"single exception");if(typ===3)ck(b.every(z=>z===b[4])&&!a.slice(0,4).includes(a[4]),"first variable canonical");good.push({a,b,typ})}}
let M=3,W=Array.from({length:4**M},(_,n)=>Array.from({length:M},(_,j)=>(n>>(2*(M-1-j)))&3)),H=[];
function lines(w=[],v=false){if(w.length===M){if(v)H.push(w);return}for(let j=0;j<=4;j++)lines([...w,j],v||j===4)}lines();
const id=x=>x.reduce((s,v)=>4*s+v,0),hist={};for(let g of good){hist[g.typ]=(hist[g.typ]||0)+1;let kind=g.typ,a=g.a,b=g.b,c=kind===2?a.slice(0,4).findIndex(z=>z!==a[4]):-1;
 function dist(u,v){if(eq(u,v))return 0;if(kind===1)return 1;if(kind===2){let f=w=>1+w.reduce((s,x,i)=>s+(x===c?0:1<<i),0);return Math.max(f(u),f(v))}let k=u.findIndex((x,i)=>x!==v[i]),p=u.slice(0,k).reduce((s,x)=>5*s+a[x],0);return (M-k)*10000+p}
 for(let i=0;i<W.length;i++)for(let j=i+1;j<W.length;j++)for(let k=j+1;k<W.length;k++){let d=[dist(W[i],W[j]),dist(W[i],W[k]),dist(W[j],W[k])].sort((x,y)=>x-y);ck(d[1]===d[2],"ultrametric")}
 let S=[];for(let f of H){let w=[0,1,2,3].map(t=>f.map(x=>x===4?t:x)),d=dist(w[0],w[1]);for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)ck(dist(w[i],w[j])===d,"line equilateral");S.push(d)}
 for(let i=0;i<H.length;i++)for(let j=i;j<H.length;j++)ck((S[i]===S[j])===same(a,b,H[i],H[j]),"canonical line equality")
}
console.log(JSON.stringify({partitions:A.length,candidates:candidates.length,good:good.length,hist,lines:H.length,words:W.length,checks,forms:good}))