'use strict';
const fs=require('fs'),crypto=require('crypto'),path=require('path');

function ck(x,s='assert'){if(!x)throw Error(s)}
function pc(m){let n=0;while(m){n++;m&=m-1}return n}
function ids(m){let z=[];for(let i=0;m;i++,m>>>=1)if(m&1)z.push(i);return z}
function sub(m,r){let z=[];for(let x=m;x;x=(x-1)&m)if(pc(x)===r)z.push(x);return z}
function det(A){let a=A.map(r=>r.slice()),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&a[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
function abs(x){return x<0n?-x:x}function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}function lcm(a,b){return a/gcd(a,b)*b}
function parseLine(s){let label=Number(s.split(':')[0]),H=[...s.matchAll(/\(([^()]+)\)/g)].map(m=>{let r=m[1].split(',').map(x=>x.trim().split('/').map(BigInt));ck(r.length===4);let q=r.reduce((s,a)=>lcm(s,a[1]||1n),1n);return [q,...r.map(([a,b])=>q/(b||1n)*a)]});return {label,H}}

function facets(H){let n=H.length,N=(1<<n)-1,sg=new Int8Array(N+1);for(let x of sub(N,5)){let z=det(ids(x).map(i=>H[i]));ck(z);sg[x]=z>0n?1:-1}return sub(N,4).filter(F=>{let O=ids(N^F),sign=i=>sg[F|1<<i]*(pc(F>>i)%2?-1:1);return O.every(j=>sign(j)===sign(O[0]))})}
function pop(x){let k=0;while(x){x&=x-1n;k++}return k}

const D=process.argv[2]||'.',W=process.argv[3]||'.',manifest=[{"name":"paths-early.json","chars":8583,"rows":460},{"name":"paths-11-00.json","chars":35642,"rows":1750},{"name":"paths-11-01.json","chars":36752,"rows":1750},{"name":"paths-11-02.json","chars":36752,"rows":1750},{"name":"paths-11-03.json","chars":36752,"rows":1750},{"name":"paths-11-04.json","chars":36752,"rows":1750},{"name":"paths-11-05.json","chars":37252,"rows":1750},{"name":"paths-11-06.json","chars":38502,"rows":1750},{"name":"paths-11-07.json","chars":37072,"rows":1685}],hashes={"8":"c070b77d60422feb085008756c1a780e945932f9","9":"be0a680cb1535d534515dcaeb10564420fff2075","10":"edd23e79293c9fede2fa52a2e6d144c7900769bb","11":"e908cc96dcf1d3a8fa24459959fbbff3522c3a59"};
let paths={};for(let [i,f] of manifest.entries()){let t=fs.readFileSync(path.join(W,f.name),'utf8');ck(t.length===f.chars);let d=JSON.parse(t);if(i===0)paths=d;else{if(!paths[11])paths[11]=[];ck(d.length===f.rows);paths[11].push(...d)}}
let stats={};function verify(H,label,w){let n=H.length,N=(1<<n)-1,F=facets(H),P=[...w].map(x=>parseInt(x,16));ck(P.length===n&&new Set(P).size===n&&P.every(x=>x>=0&&x<n),'path permutation');ck(F.length===n*(n-3)/2);ck(sub(N,2).every(e=>F.some(f=>(e&f)===e)));let E=P.slice(1).map((a,i)=>1<<a|1<<P[i]);ck(F.every(f=>E.some(e=>(f&e)===e)),'path does not meet every facet: '+label);return F.length}
for(let n=5;n<=11;n++){let P=new Map(paths[n]),f=0,count=0;if(n<=7){let H=Array.from({length:n},(_,i)=>[1n,BigInt(i),BigInt(i)**2n,BigInt(i)**3n,BigInt(i)**4n]);f+=verify(H,0,P.get(0));count++}else{let raw=fs.readFileSync(path.join(D,`neighborly${n}_4inscribed.txt`)),sha=crypto.createHash('sha1').update('blob '+raw.length+'\0').update(raw).digest('hex');ck(sha===hashes[n]);for(let line of raw.toString().trim().split('\n')){line=line.replace(/\[([0-9\-\/\s,]+)\]/g,'($1)');let {label,H}=parseLine(line);ck(H.length===n&&H.every(r=>r[0]>0n&&r[0]*r[0]===r.slice(1).reduce((s,x)=>s+x*x,0n)));f+=verify(H,label,P.get(label));count++}}ck(P.size===count);stats[n]={types:count,facets:f}}
console.log(JSON.stringify(stats,null,2));
