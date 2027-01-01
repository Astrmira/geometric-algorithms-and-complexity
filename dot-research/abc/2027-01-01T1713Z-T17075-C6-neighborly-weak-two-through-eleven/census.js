'use strict';
const fs=require('fs'),crypto=require('crypto'),path=require('path');

function ck(x,s='assert'){if(!x)throw Error(s)}
function pc(m){let n=0;while(m){n++;m&=m-1}return n}
function ids(m){let z=[];for(let i=0;m;i++,m>>>=1)if(m&1)z.push(i);return z}
function sub(m,r){let z=[];for(let x=m;x;x=(x-1)&m)if(pc(x)===r)z.push(x);return z}
function det(A){let a=A.map(r=>r.slice()),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&a[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
function abs(x){return x<0n?-x:x}function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}function lcm(a,b){return a/gcd(a,b)*b}
function parseLine(s){let label=Number(s.split(':')[0]),H=[...s.matchAll(/\(([^()]+)\)/g)].map(m=>{let r=m[1].split(',').map(x=>x.trim().split('/').map(BigInt));ck(r.length===4);let q=r.reduce((s,a)=>lcm(s,a[1]||1n),1n);return [q,...r.map(([a,b])=>q/(b||1n)*a)]});return {label,H}}

function census(H,label){let n=H.length,N=(1<<n)-1,sg=new Int8Array(N+1);for(let r of H)ck(r[0]>0n);
for(let x of sub(N,5)){let z=det(ids(x).map(i=>H[i]));ck(z,'degenerate '+label);sg[x]=z>0n?1:-1;}
let F=sub(N,4).filter(F=>{let O=ids(N^F),sign=i=>sg[F|1<<i]*(pc(F>>i)%2?-1:1),a=sign(O[0]);return O.every(j=>sign(j)===a)});
ck(F.length===n*(n-3)/2,'facets '+label);ck(sub(N,2).every(E=>F.some(L=>(L&E)===E)),'not neighborly '+label);
let alpha=0,weak2=0,witness=0,aWitness=0;for(let S=0;S<=N;S++){if(F.every(K=>(S&K)!==K)){let k=pc(S);if(k>alpha){alpha=k;aWitness=S}if(!(S&1)&&F.every(K=>((N^S)&K)!==K)){weak2++;witness=S}}}
return {label,alpha,weak2,witness,aWitness};}
const dir=process.argv[2]||'.',hashes={"8":"c070b77d60422feb085008756c1a780e945932f9","9":"be0a680cb1535d534515dcaeb10564420fff2075","10":"edd23e79293c9fede2fa52a2e6d144c7900769bb","11":"e908cc96dcf1d3a8fa24459959fbbff3522c3a59"},result={};
function row(x){return [x.label,x.alpha,x.weak2,x.witness,x.aWitness]}
for(let n=5;n<=7;n++){let H=Array.from({length:n},(_,i)=>[1n,BigInt(i),BigInt(i)**2n,BigInt(i)**3n,BigInt(i)**4n]);result[n]=[row(census(H,0))]}
for(let n=8;n<=11;n++){const raw=fs.readFileSync(path.join(dir,`neighborly${n}_4inscribed.txt`));const sha=crypto.createHash('sha1').update('blob '+raw.length+'\0').update(raw).digest('hex');ck(sha===hashes[n],'wrong Git blob '+n+': '+sha);let A=[];for(let x of raw.toString().trim().split('\n')){x=x.replace(/\[([0-9\-\/\s,]+)\]/g,'($1)');let {label,H}=parseLine(x);ck(H.length===n,'bad row '+label);ck(H.every(r=>r[0]*r[0]===r.slice(1).reduce((s,x)=>s+x*x,0n)),'not inscribed '+label);A.push(row(census(H,label)))}let expected=n===8?3:n===9?23:n===10?431:13935;ck(A.length===expected&&new Set(A.map(x=>x[0])).size===expected,'number/unique types mismatch');ck(A.every(x=>x[2]>0),'not weak2');result[n]=A}
console.log(JSON.stringify(result));
