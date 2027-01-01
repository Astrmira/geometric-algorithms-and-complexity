'use strict';const fs=require('fs');

function ck(x,s='assert'){if(!x)throw Error(s)}
function pc(m){let n=0;while(m){n++;m&=m-1}return n}
function ids(m){let z=[];for(let i=0;m;i++,m>>>=1)if(m&1)z.push(i);return z}
function sub(m,r){let z=[];for(let x=m;x;x=(x-1)&m)if(pc(x)===r)z.push(x);return z}
function det(A){let a=A.map(r=>r.slice()),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&a[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
function abs(x){return x<0n?-x:x}function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}function lcm(a,b){return a/gcd(a,b)*b}
function parseLine(s){let label=Number(s.split(':')[0]),H=[...s.matchAll(/\(([^()]+)\)/g)].map(m=>{let r=m[1].split(',').map(x=>x.trim().split('/').map(BigInt));ck(r.length===4);let q=r.reduce((s,a)=>lcm(s,a[1]||1n),1n);return [q,...r.map(([a,b])=>q/(b||1n)*a)]});return {label,H}}

function facets(H){let n=H.length,N=(1<<n)-1,sg=new Int8Array(N+1);for(let x of sub(N,5)){let z=det(ids(x).map(i=>H[i]));ck(z);sg[x]=z>0n?1:-1}return sub(N,4).filter(F=>{let O=ids(N^F),sign=i=>sg[F|1<<i]*(pc(F>>i)%2?-1:1);return O.every(j=>sign(j)===sign(O[0]))})}
function pop(x){let k=0;while(x){x&=x-1n;k++}return k}
function forest(H,limit){let n=H.length,N=(1<<n)-1,F=facets(H),E=sub(N,2).map(e=>{let [a,b]=ids(e);return {e,a,b,c:F.reduce((s,f,i)=>(f&e)===e?s|(1n<<BigInt(i)):s,0n)}}),FE=F.map(f=>E.map((v,j)=>j).filter(j=>(E[j].e&f)===E[j].e)),V=E.map(x=>pop(x.c)),full=(1n<<BigInt(F.length))-1n;let count=0,capped=false,answer=null,memo=new Set(),path=[];
function rec(U,deg,comp,mask){if(!U){answer=path.slice();return true}if(++count>limit){capped=true;return false}if(memo.has(mask))return false;let rest=n-1-path.length;if(!rest)return false;let feasible=E.map(({a,b})=>deg[a]<2&&deg[b]<2&&comp[a]!==comp[b]),A=E.map((x,j)=>feasible[j]?pop(x.c&U):0).sort((a,b)=>b-a).slice(0,rest);if(A.reduce((s,x)=>s+x,0)<pop(U))return false;let choices=null;for(let i=0;i<F.length;i++)if(U>>BigInt(i)&1n){let J=FE[i].filter(j=>feasible[j]);if(!J.length)return false;if(!choices||J.length<choices.length)choices=J;if(choices.length===1)break}
choices.sort((a,b)=>pop(E[b].c&U)-pop(E[a].c&U)||V[b]-V[a]);
for(let j of choices){let {a,b,c}=E[j],d=deg.slice();d[a]++;d[b]++;let co=comp.map(v=>v===comp[b]?comp[a]:v);path.push(j);if(rec(U&~c,d,co,mask|1n<<BigInt(j)))return true;path.pop();if(capped)return false}memo.add(mask);return false;
}
let ok=rec(full,Array(n).fill(0),Array.from({length:n},(_,i)=>i),0n);if(ok){let cover=answer.reduce((s,j)=>s|E[j].c,0n);ck(cover===full)}return {ok,capped,nodes:count,edges:answer?.map(j=>[E[j].a,E[j].b])}}

let data=fs.readFileSync(process.argv[2],'utf8'),out=[];for(let line of data.trim().split('\n')){line=line.replace(/\[([0-9\-\/\s,]+)\]/g,'($1)');let {label,H}=parseLine(line);out.push({label,...forest(H,1000000)})}console.log(JSON.stringify(out));
