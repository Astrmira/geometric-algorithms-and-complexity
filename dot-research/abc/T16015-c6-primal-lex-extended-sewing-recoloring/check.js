
"use strict";
function assert(x,msg="assert"){if(!x)throw Error(msg)}
const B=x=>BigInt(x),abs=x=>x<0n?-x:x,sig=x=>x>0n?1:x<0n?-1:0;
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0n)}
function comb(n,k){let S=[];function go(i,a){if(a.length===k){S.push(a.slice());return}for(let j=i;j<=n-k+a.length;j++){a.push(j);go(j+1,a);a.pop()}}go(0,[]);return S}
function det(M){if(!M.length)return 1n;let A=M.map(x=>x.slice()),n=A.length,sign=1n,old=1n;for(let k=0;k<n-1;k++){let p=k;while(p<n&&A[p][k]===0n)p++;if(p===n)return 0n;if(p!==k){[A[p],A[k]]=[A[k],A[p]];sign=-sign}let z=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let t=A[i][j]*z-A[i][k]*A[k][j];assert(t%old===0n);A[i][j]=t/old}for(let i=k+1;i<n;i++)A[i][k]=0n;old=z}return sign*A[n-1][n-1]}
function kerRows(A){return A.map((_,i)=>(i%2?-1n:1n)*det(A.filter((_,j)=>j!==i)))}
function support(A){let n=A[0].length;return Array.from({length:n},(_,j)=>(j%2?-1n:1n)*det(A.map(r=>r.filter((_,k)=>k!==j))))}
function key(a){return a.join(",")}
function Pset(n,m){let parts=[];function go(A,blocks){if(!A.length){parts.push(blocks.slice());return}for(let I of comb(A.length-1,m-1)){let S=[A[0],...I.map(i=>A[i+1])];blocks.push(S);go(A.filter(a=>!S.includes(a)),blocks);blocks.pop()}}go(Array.from({length:n},(_,i)=>i),[]);return parts}

function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function lcm(a,b){return abs(a/gcd(a,b)*b)}
function facets(rows){let d=rows[0].length-1,N=rows.length,F=[],normal=[];for(let I of comb(N,d)){let c=support(I.map(a=>rows[a])),s=rows.filter((_,j)=>!I.includes(j)).map(r=>sig(dot(r,c)));assert(s.every(x=>x!==0),"nongp");if(s.every(x=>x===s[0])){if(s[0]<0)c=c.map(x=>-x);F.push(I);normal.push(c)}}return {F,normal}}
function subset(A,B0){return A.every(a=>B0.includes(a))}
function universal(F,N,d,A){let r=(d-A.length)/2;if(r===0)return F.some(I=>subset(A,I));let rest=Array.from({length:N},(_,i)=>i).filter(x=>!A.includes(x));return comb(rest.length,r).every(I=>F.some(J=>subset([...A,...I.map(x=>rest[x])],J)))}
function flags(F,N,d){let all=comb(N,2).filter(A=>universal(F,N,d,A)).map(A=>[A]);for(let l=4;l<=d;l+=2){let Q=[];for(let seq of all){let A=seq.at(-1);for(let I of comb(N,l)){if(subset(A,I)&&universal(F,N,d,I))Q.push([...seq,I])}}all=Q}return all}
function hyperColor(F,color){return F.every(I=>I.some(a=>color[a]!==color[I[0]]))}

function lexInsert(rows,list,signs){let d=rows[0].length-1,N=rows.length,{F,normal}=facets(rows);assert(list.length===d+1&&signs[0]===1n&&new Set(list).size===d+1);
 let L=list.reduce((z,a)=>lcm(z,rows[a][0]),1n),R=list.map(a=>rows[a].map(x=>x*(L/rows[a][0]))),tests=[];
 for(let I of comb(N,d)){let c=support(I.map(a=>rows[a])),z=R.map((r,j)=>dot(c,r)*signs[j]);let v=z.find(x=>x!==0n);assert(v!==undefined);tests.push({z,sign:sig(v)})}
 let base=2n,ntries=0;while(!tests.every(({z,sign})=>sig(z.reduce((s,x,j)=>s+x*base**B(d-j),0n))===sign)){base*=2n;ntries++;assert(ntries<10000)}
 let p=R[0].map((_,a)=>R.reduce((s,r,j)=>s+signs[j]*r[a]*base**B(d-j),0n)),gg=p.reduce((s,x)=>gcd(s,x),0n);p=p.map(x=>x/gg);assert(p[0]>0n);
 let visible=F.filter((I,j)=>dot(p,normal[j])<0n),retained=F.filter((I,j)=>dot(p,normal[j])>0n);
 let expected=retained.slice(),horizon=[],x=list[0],y=list[1];assert(visible.every(I=>I.includes(x)));if(signs[1]>0n)assert(visible.every(I=>I.includes(y)));else assert(retained.every(I=>!I.includes(x)||I.includes(y)));
 if(!visible.length)return null;let faceCount=new Map();for(let I of F)for(let a of I){let R=I.filter(u=>u!==a),k=key(R),q=faceCount.get(k)||{R,n:0,v:0};q.n++;if(visible.includes(I))q.v++;faceCount.set(k,q)}
 for(let q of faceCount.values()){assert(q.n===2);if(q.v===1){horizon.push(q.R);expected.push([...q.R,N])}}
 let nf=facets([...rows,p]).F;assert(nf.length===expected.length&&nf.every(I=>expected.some(J=>key(I)===key(J))));
 if(!Array.from({length:N+1},(_,a)=>nf.some(I=>I.includes(a))).every(Boolean))return null;
 let g=0,gate;for(let k=1;k<=N;k++){gate=comb(N,k).find(A=>horizon.every(I=>I.some(a=>A.includes(a))));if(gate){g=k;break}}
 return {row:p,F:nf,base:String(base),visible:visible.length,horizon:horizon.length,allDetChecks:tests.length,gate,g,list,signs:signs.map(String)}
}
function flagList(rows,flag){let N=rows.length,d=rows[0].length-1,list=[],signs=[];for(let j=0;j<flag.length;j++)for(let a of flag[j])if(!j||!flag[j-1].includes(a)){list.push(a);signs.push(j%2?-1n:1n)}let rest=Array.from({length:N},(_,i)=>i).find(x=>!list.includes(x));list.push(rest);signs.push(flag.length%2?-1n:1n);assert(list.length===d+1);return [list,signs]}
function neighborly(F,N,d){return comb(N,d/2).every(I=>F.some(J=>subset(I,J)))}
function update(color,out){let x=out.list[0],y=out.list[1],c0=color[x],c1=color[y],next;
 if(out.signs[1]==="1"){next=[0,1,2].find(c=>c!==c0&&c!==c1);color.push(next);return {next,recolored:null}}
 else{color.push(c0);next=[0,1,2].find(c=>c!==c0&&c!==c1);color[x]=next;return {next:c0,recolored:[x,c0,next]}}
}
function extBank(d,steps,phase){let rows=Array.from({length:d+1},(_,i)=>Array.from({length:d+1},(_,j)=>B(i+1)**B(j))),color=Array.from({length:d+1},(_,i)=>i<2?0:1),history=[];
 for(let j=0;j<steps;j++){let F=facets(rows).F,N=rows.length,T=flags(F,N,d),U=T[(phase*(j+1)+j*j)%T.length],flag=[];let A=U[0];if(j%3!==0)flag.push([A[(j+phase)%2]]);flag.push(A);for(let l=1;l<U.length;l++){let Q=U[l].filter(x=>!U[l-1].includes(x));if((j+l)%2===0)flag.push([...U[l-1],Q[(j+l+phase)%2]].sort((a,b)=>a-b));flag.push(U[l])}let [list,sg]=flagList(rows,flag),out=lexInsert(rows,list,sg);assert(out,"extended fail");assert(neighborly(out.F,N+1,d));
 let info=update(color,out);assert(hyperColor(out.F,color));history.push({flag,list,signs:out.signs,base:out.base,visible:out.visible,horizon:out.horizon,gateNumber:out.g,gate:out.gate,allDetChecks:out.allDetChecks,facets:out.F.length,...info});rows.push(out.row)}
 return {d,steps,phase,history,color,rows:rows.map(r=>r.map(String))}
}
let seed=778193;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function arbitraryBank(d,steps){let rows=Array.from({length:d+1},(_,i)=>Array.from({length:d+1},(_,j)=>B(i+1)**B(j))),color=Array.from({length:d+1},(_,i)=>i<2?0:1),history=[];
 for(let j=0;j<steps;j++){let N=rows.length,out=null,attempts=0;while(!out){let A=Array.from({length:N},(_,i)=>i);for(let i=N-1;i>0;i--){let z=rnd()%(i+1);[A[i],A[z]]=[A[z],A[i]]}let list=A.slice(0,d+1),sg=list.map((_,i)=>i===0?1n:i===1?(j%2?-1n:1n):(rnd()%2?1n:-1n));attempts++;assert(attempts<1000);out=lexInsert(rows,list,sg)}
 let info=update(color,out);assert(hyperColor(out.F,color));history.push({list:out.list,signs:out.signs,base:out.base,visible:out.visible,horizon:out.horizon,gateNumber:out.g,gate:out.gate,facets:out.F.length,allDetChecks:out.allDetChecks,attempts,...info});rows.push(out.row)}
 return {d,steps,history,color,rows:rows.map(r=>r.map(String))}
}
let out={extended:[extBank(4,8,1),extBank(4,8,3),extBank(6,4,2)],arbitrary:[arbitraryBank(4,8),arbitraryBank(3,6)]};
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(out));