const V=Array.from({length:7},(_,i)=>Array.from({length:3},(_,j)=>(i+1)>>j&1)),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),sg=Math.sign,det=(a,b)=>a[0]*b[1]-a[1]*b[0];
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
const norm=a=>{let g=a.reduce((s,x)=>gcd(s,x),0)||1;return a.map(x=>x/g)},half=a=>a[1]>0||a[1]===0&&a[0]>=0?0:1;
let rows=[],checks=0;
function ck(x,m){checks++;if(!x)throw Error(m)}
for(let i=0;i<7;i++){
 const v=V[i],k=v.indexOf(1),[a,b]=[0,1,2].filter(j=>j!==k),L=(x,y)=>{let z=[0,0,0];z[a]=x;z[b]=y;z[k]=-v[a]*x-v[b]*y;return z},S=l=>V.map(w=>sg(dot(l,w))),R=new Map;
 for(let j=0;j<7;j++)if(i!==j){let h=[dot(L(1,0),V[j]),dot(L(0,1),V[j])];ck(h.some(x=>x)&&h.every(x=>Math.abs(x)<=1),"nonzero small restriction");for(let t of [1,-1]){let q=norm([-t*h[1],t*h[0]]);R.set(q.join(),q)}}
 let rays=[...R.values()].sort((x,y)=>half(x)-half(y)||-sg(det(x,y))),M=new Map;
 for(let j=0;j<rays.length;j++){let x=rays[j],y=rays[(j+1)%rays.length];ck(det(x,y)>0,"sector acute or obtuse, never ≥π");for(let q of [x,x.map((v,k)=>v+y[k])]){ck(q.every(x=>Math.abs(x)<=2),"integer samples within [-2,2]^2");let l=L(...q),s=S(l);M.set(s.join(),{l,s})}}
 ck(M.size===2*rays.length,"each open sector and ray distinct");
 let M2=new Map;for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)if(x||y){let l=L(x,y),s=S(l);M2.set(s.join(),{l,s})}
 ck(M2.size===M.size&&[...M.keys()].every(k=>M2.has(k)),"independent bounded lattice sampling matches all arrangement signs");
 rows.push({S:i+1,rays,patterns:[...M.values()]})
}
function compatible(a,b,i,j){let x=a.s[j],y=b.s[i];return !x||!y||x===y}
function solve(order){let counts=Array(order.length+1).fill(0),chosen=Array(7),examples=[];
 function dfs(k){counts[k]++;if(k===order.length){if(examples.length<1)examples.push(chosen.map(x=>x?.l??null));return}
 let i=order[k];for(let a of rows[i].patterns)if(order.slice(0,k).every(j=>compatible(a,chosen[j],i,j))){chosen[i]=a;dfs(k+1);chosen[i]=null}}
 dfs(0);return {order:order.map(x=>x+1),counts,visited:counts.reduce((a,b)=>a+b,0),examples}}
const orders=[[6,0,1,3,2,4,5],[0,1,2,3,4,5,6],[3,0,1,6,2,4,5]],full=orders.map(solve);
for(let r of full)ck(r.counts[7]===0,"no seven-covector assignment");
let omissions=[];for(let i=0;i<7;i++){let r=solve(orders[0].filter(j=>i!==j));ck(r.counts[6]>0,"six-direction deletion sign system satisfiable");omissions.push({omitted:i+1,...r})}
console.log(JSON.stringify({sizes:rows.map(r=>r.patterns.length),rows,full,omissions,checks}));
