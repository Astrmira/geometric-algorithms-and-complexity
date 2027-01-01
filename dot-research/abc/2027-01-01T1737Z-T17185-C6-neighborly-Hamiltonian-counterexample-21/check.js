'use strict';const fs=require('fs'),path=require('path');

function ck(x,s='assert'){if(!x)throw Error(s)}
function pc(m){let n=0;while(m){n++;m&=m-1}return n}
function ids(m){let z=[];for(let i=0;m;i++,m>>>=1)if(m&1)z.push(i);return z}
function* choose(a,k,i=0,p=[]){if(!k){yield p;return}for(let j=i;j<=a.length-k;j++)yield*choose(a,k-1,j+1,[...p,a[j]])}
function pairs(n){return Array.from(choose(Array.from({length:n},(_,i)=>i),2)).map(([a,b])=>1<<a|1<<b)}
function combMask(m,k){return Array.from(choose(ids(m),k)).map(P=>P.reduce((s,i)=>s|1<<i,0))}
function degData(F,n){let D=new Map(pairs(n).map(e=>[e,0]));for(let f of F)for(let e of combMask(f,2))D.set(e,D.get(e)+1);return D}
function check(F,n){ck(new Set(F).size===F.length&&F.length===n*(n-3)/2,'facet count');let T=new Map();for(let f of F)for(let t of combMask(f,3))T.set(t,1+(T.get(t)||0));ck([...T.values()].every(x=>x===2),'triangles');ck([...degData(F,n).values()].every(x=>x>=3),'complete edges')}
function sew(F,n,e,keep){let [u,v]=ids(e),out=F.filter(f=>(f&e)!==e||f===keep),p=1<<n,removed=F.filter(f=>(f&e)===e&&f!==keep);ck(removed.length===n-3);for(let f of removed){out.push(p|(f^(1<<u)),p|(f^(1<<v)))}for(let a of ids(keep^e))out.push(p|e|1<<a);check(out,n+1);return out}
function goodApex(F,n){let G=Array.from({length:n},()=>new Set());for(let f of F)for(let v of ids(f))for(let e of combMask(f^(1<<v),2))G[v].add(e);let bad=Array(n).fill(0);for(let f of F){let E=combMask(f,2);for(let v=0;v<n;v++)if(!(f>>v&1)&&!E.some(e=>G[v].has(e)))bad[v]++}return bad}
function ratio(F,n){let D=degData(F,n),X=0;for(let v=0;v<n;v++){let a=[...D].filter(([e,d])=>e>>v&1).map(([e,d])=>d).sort((x,y)=>y-x);X+=a[0]+a[1]}return X/(2*F.length)}

function det(A){let a=A.map(r=>r.slice()),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&a[j][i]===0n)j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
function mask(I){return I.reduce((s,i)=>s|1<<i,0)}function range(n){return Array.from({length:n},(_,i)=>i)}
function minor(M,I){let m=0,s=1;for(let i of I){if(m>>i&1)return 0;if(pc(m>>i)%2)s=-s;m|=1<<i}ck(M.has(m),'missing basis');return s*M.get(m)}
function faces(M,n){let N=(1<<n)-1,F=[];for(let I of choose(range(n),4)){let f=mask(I),O=ids(N^f),s=minor(M,[...I,O[0]]);if(O.every(j=>minor(M,[...I,j])===s))F.push(f)}check(F,n);return F}
function lex(M,n,e,k){let [u,v]=e,[w,x]=k.filter(i=>!e.includes(i)),y=range(n).find(i=>!k.includes(i)),I=[u,v,w,x,y],sg=[1,1,-1,-1,1],C=new Map(M),hist=[0,0,0,0,0];for(let J of choose(range(n),4)){let D=I.map((h,j)=>sg[j]*minor(M,[...J,h])),r=D.findIndex(s=>s);ck(r>=0);hist[r]++;C.set(mask(J)|1<<n,D[r])}let F=faces(M,n),next=faces(C,n+1),want=sew(F,n,mask(e),mask(k)),S=new Set(want);ck(next.length===want.length&&next.every(f=>S.has(f)),'actual lex symbolic facet mismatch');return {C,next,lex:I,hist}}

function popBig(x){let n=0;while(x){x&=x-1n;n++}return n}
function maskPairs(n){let a=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)a.push({a:i,b:j,m:1<<i|1<<j});return a}
function verifyProof(F,n,mode,trace){let E=maskPairs(n),m=F.length,full=(1n<<BigInt(m))-1n;for(let e of E)e.cv=F.reduce((s,f,i)=>(f&e.m)===e.m?s|1n<<BigInt(i):s,0n);let FE=F.map(f=>E.map((e,j)=>j).filter(j=>(E[j].m&f)===E[j].m)),memo=new Set,ptr=0,count=0,leaf={m:0,c:0,z:0,x:0,b:0};
function walk(U,deg,comp,S,num){ck(U,'certificate contains complete solution');count++;let t=trace[ptr++];ck(t&&t in leaf,'bad token');leaf[t]++;if(t==='m'){ck(memo.has(S),'unverified memo');return}let rest=(mode==='path'?n-1:n)-num;if(t==='z'){ck(rest<=0,'wrong edge budget');return}ck(rest>0,'budget exhausted');let feasible=E.map(({a,b})=>deg[a]<2&&deg[b]<2&&(comp[a]!==comp[b]||(mode==='even'&&comp.filter(x=>x===comp[a]).length%2===0))),cov=E.map((e,j)=>feasible[j]?popBig(e.cv&U):0);if(t==='c'){ck(cov.slice().sort((a,b)=>b-a).slice(0,rest).reduce((s,x)=>s+x,0)<popBig(U),'bad coverage bound');return}
let i=parseInt(trace.slice(ptr,ptr+2),36);ptr+=2;ck(i>=0&&i<m&&(U>>BigInt(i)&1n),'not uncovered facet');let J=FE[i].filter(j=>feasible[j]);if(t==='x'){ck(!J.length,'available pair');return}ck(t==='b'&&J.length,'branch missing');J.sort((a,b)=>cov[b]-cov[a]||popBig(E[b].cv)-popBig(E[a].cv)||a-b);for(let j of J){let e=E[j],d=deg.slice(),co=comp.map(v=>v===comp[e.b]?comp[e.a]:v);d[e.a]++;d[e.b]++;walk(U&~e.cv,d,co,S|1n<<BigInt(j),num+1)}memo.add(S)}
walk(full,Array(n).fill(0),Array.from({length:n},(_,i)=>i),0n,0);ck(ptr===trace.length,'trailing proof tokens');return {mode,count,leaf,memo:memo.size}}

const dir=process.argv[2]||'.',A=JSON.parse(fs.readFileSync(path.join(dir,'bank.json'),'utf8')),manifest=JSON.parse(fs.readFileSync(path.join(dir,'manifest.json'),'utf8'));
let H=A.seedH.map(r=>r.map(BigInt)),M=new Map(),n=11;
ck(H.every(r=>r[0]>0n&&r[0]*r[0]===r.slice(1).reduce((s,x)=>s+x*x,0n)));
for(let J of choose(range(11),5)){let d=det(J.map(i=>H[i]));ck(d);M.set(mask(J),d>0n?1:-1)}
let F=faces(M,n);ck(F.length===44);for(let s of A.steps){let w=lex(M,n,s.e,s.k),P=[...w.C.values()].filter(x=>x===1).length;ck(JSON.stringify(w.lex)===JSON.stringify(s.lex));ck(JSON.stringify(w.hist)===JSON.stringify(s.leadingCount));ck(w.next.length===s.facets&&P===s.positive&&w.C.size-P===s.negative);M=w.C;F=w.next;n++}
ck(n===21&&F.length===189&&M.size===20349);let E0=new Set(A.facets.map(mask));ck(F.every(f=>E0.has(f))&&E0.size===F.length);ck([...M].sort((a,b)=>a[0]-b[0]).map(x=>x[1]>0?'+':'-').join('')===A.signWord);
let N=(1<<n)-1,S=A.weakMask;ck(mask(A.weak)===S&&F.every(f=>(f&S)!==f&&(f&(N^S))!==f),'weak2 witness');let best=0,kmax=0;for(let p=0;p<=N;p++){let a=pc(p);if(a<best)continue;if(F.every(f=>(p&f)!==f)){if(a>best){best=a;kmax=0}kmax++}}ck(best===A.alpha.alpha&&kmax===A.alpha.maxCount&&pc(A.alpha.Sbest)===best&&F.every(f=>(f&A.alpha.Sbest)!==f));
let G=Array.from({length:n},()=>[]),C=A.degree2Cover.map(e=>{let [u,v]=e;G[u].push(v);G[v].push(u);return mask(e)});ck(G.every(a=>a.length<=2)&&new Set(C).size===C.length&&F.every(f=>C.some(e=>(f&e)===e)),'positive 2matching');let seen=new Set(),odd=0;for(let i=0;i<n;i++)if(!seen.has(i)){let Q=[i],num=0,cyc=true;seen.add(i);while(Q.length){let j=Q.pop();num++;if(G[j].length!==2)cyc=false;for(let k of G[j])if(!seen.has(k)){seen.add(k);Q.push(k)}}if(cyc&&num%2)odd++}ck(odd===1);
let trace=manifest.map(P=>{let t=P.files.map(f=>{let s=fs.readFileSync(path.join(dir,f.name),'utf8');ck(s.length===f.chars);return s}).join('');ck(t.length===P.chars);return verifyProof(F,n,P.mode,t)});
console.log(JSON.stringify({n,facets:F.length,edges:pairs(n).length,bases:M.size,alpha:best,maxIndependentSets:kmax,weakPartitionSizes:[pc(S),n-pc(S)],coverDegree:Math.max(...G.map(a=>a.length)),oddCycles:odd,trace},null,2));
