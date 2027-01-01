'use strict';
const fs=require('fs');

function ck(x,s='assert'){if(!x)throw Error(s)}
function pc(m){let n=0;while(m){n++;m&=m-1}return n}
function ids(m){let z=[];for(let i=0;m;i++,m>>>=1)if(m&1)z.push(i);return z}
function sub(m,r){let z=[];for(let x=m;x;x=(x-1)&m)if(pc(x)===r)z.push(x);return z}
function det(A){let a=A.map(r=>r.slice()),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&a[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
function abs(x){return x<0n?-x:x}function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}function lcm(a,b){return a/gcd(a,b)*b}
function parseLine(s){let label=Number(s.split(':')[0]),H=[...s.matchAll(/\(([^()]+)\)/g)].map(m=>{let r=m[1].split(',').map(x=>x.trim().split('/').map(BigInt));ck(r.length===4);let q=r.reduce((s,a)=>lcm(s,a[1]||1n),1n);return [q,...r.map(([a,b])=>q/(b||1n)*a)]});return {label,H}}
function calc(H,label){let n=H.length,N=(1<<n)-1,M=new Map();for(let x of sub(N,5)){let z=det(ids(x).map(i=>H[i]));ck(z,'degenerate '+label);M.set(x,z)}
 function minor(I){let x=0,s=1n;for(let i of I){if(x>>i&1)return 0n;if(pc(x>>i)%2)s=-s;x|=1<<i}return M.get(x)*s}
 let F=sub(N,4).filter(F=>{let I=ids(F),O=ids(N^F);let a=minor([...I,O[0]]);return O.every(j=>minor([...I,j])*a>0n)});
 ck(F.length===n*(n-3)/2,'facets '+label);ck(sub(N,2).every(E=>F.some(L=>(L&E)===E)),'not neighborly');
 let out={label,n,facets:F.length,disjoint:0,bad:[],weak2:0};
 for(let L of F){let I=ids(L),O=ids(N^L),B=I.concat(O[0]),D=minor(B),times=O.map(w=>{let q=B.map((_,j)=>minor(B.map((a,k)=>j===k?w:a))),last=q.pop();ck(last*D>0n);if(last<0n){last=-last;q=q.map(x=>-x)}return {w,q,last}});
 let orders=I.map((_,j)=>times.slice().sort((a,b)=>{let v=a.q[j]*b.last-b.q[j]*a.last;ck(v);return v<0n?-1:1}).map(x=>x.w)),edges=new Set(orders.flatMap(p=>p.slice(1).map((a,j)=>(1<<a)|(1<<p[j]))));
 for(let K of F)if(!(K&L)){out.disjoint++;if(![...edges].some(e=>(e&K)===e)){out.bad.push({L:ids(L),K:ids(K),orders});return out}}
 }
 out.weak2=Array.from({length:N+1},(_,i)=>i).filter(S=>!(S>>0&1)&&F.every(K=>(S&K)!==K&&((N^S)&K)!==K)).length;return out
}
const A=JSON.parse(fs.readFileSync(process.argv[2]||'adjacency-example.json','utf8')),R=calc(A.H.map(r=>r.map(BigInt)),A.source.type);ck(R.bad.length>0);ck(JSON.stringify(R.bad[0])===JSON.stringify({L:A.L,K:A.K,orders:A.orders}));console.log(JSON.stringify(R));
