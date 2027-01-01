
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
function sew(rows,flag){let d=rows[0].length-1,N=rows.length,{F,normal}=facets(rows),list=[],signs=[];for(let j=0;j<flag.length;j++){let A=flag[j].filter(x=>j===0||!flag[j-1].includes(x));for(let a of A){list.push(a);signs.push(j%2?-1n:1n)}}let spare=Array.from({length:N},(_,i)=>i).find(x=>!list.includes(x));list.push(spare);signs.push(flag.length%2?-1n:1n);assert(list.length===d+1);
 let L=list.reduce((z,a)=>lcm(z,rows[a][0]),1n),R=list.map(a=>rows[a].map(x=>x*(L/rows[a][0]))),tests=[];
 for(let I of comb(N,d)){let c=support(I.map(a=>rows[a])),z=R.map((r,j)=>dot(c,r)*signs[j]);let v=z.find(x=>x!==0n);assert(v!==undefined);tests.push({z,sign:sig(v)})}
 let base=2n,ntries=0;while(!tests.every(({z,sign})=>sig(z.reduce((s,x,j)=>s+x*base**B(d-j),0n))===sign)){base*=2n;ntries++;assert(ntries<10000)}
 let p=R[0].map((_,a)=>R.reduce((s,r,j)=>s+signs[j]*r[a]*base**B(d-j),0n)),gg=p.reduce((s,x)=>gcd(s,x),0n);p=p.map(x=>x/gg);assert(p[0]>0n);
 let visible=F.filter((I,j)=>dot(p,normal[j])<0n),expected=F.filter((I,j)=>dot(p,normal[j])>0n),horizon=new Map(),S=flag[0];assert(visible.length>0&&visible.every(I=>subset(S,I)));
 let faceCount=new Map();for(let I of F)for(let a of I){let R=I.filter(x=>x!==a),k=key(R);let q=faceCount.get(k)||{R,facet:[],visible:0};q.facet.push(I);if(visible.includes(I))q.visible++;faceCount.set(k,q)}
 for(let q of faceCount.values()){assert(q.facet.length===2);if(q.visible===1){assert(S.some(a=>q.R.includes(a)));horizon.set(key(q.R),q.R);expected.push([...q.R,N])}}
 let nf=facets([...rows,p]).F;assert(nf.length===expected.length&&nf.every(I=>expected.some(J=>key(I)===key(J))));assert(Array.from({length:N+1},(_,a)=>nf.some(I=>I.includes(a))).every(Boolean));
 return {row:p,F:nf,flag,list,signs:signs.map(String),base:String(base),visible:visible.length,horizon:horizon.size,allDetChecks:tests.length,anchor:S}
}
function sewBank(d,steps,phase){let rows=Array.from({length:d+1},(_,i)=>Array.from({length:d+1},(_,j)=>B(i+1)**B(j))),color=Array.from({length:d+1},(_,i)=>i<2?0:1),history=[];assert(hyperColor(facets(rows).F,color));
 for(let j=0;j<steps;j++){let F=facets(rows).F,A=flags(F,rows.length,d);assert(A.length);let flag=A[(phase*(j+1)+j*j)%A.length],out=sew(rows,flag);
 let c=[0,1,2].find(x=>out.anchor.every(a=>color[a]!==x));color.push(c);assert(hyperColor(out.F,color));history.push({choices:A.length,flag:out.flag,base:out.base,visible:out.visible,horizon:out.horizon,allDetChecks:out.allDetChecks,newColor:c,facets:out.F.length});rows.push(out.row)}
 return {d,steps,phase,history,colors:color,rows:rows.map(r=>r.map(String))}
}
let seed=983132;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function sphereStock(N){let rows=[];while(rows.length<N){let x=[B(rnd()%31)-15n,B(rnd()%37)-18n,B(rnd()%43)-21n],q=dot(x,x),p=[q+1n,...x.map(z=>2n*z),q-1n];if(rows.some(r=>r.slice(1).every((z,j)=>z*p[0]===p[j+1]*r[0])))continue;
 if(rows.length>=4&&comb(rows.length,4).some(I=>det([...I.map(a=>rows[a]),p])===0n))continue;rows.push(p)}return rows}
function gate(F,N){let G=F.filter(I=>I.includes(N-1)).map(I=>I.filter(x=>x!==N-1));for(let k=1;k<=N-1;k++)for(let A of comb(N-1,k))if(G.every(I=>I.some(a=>A.includes(a))))return A;throw Error("no gate")}
function alpha(F,N){for(let k=N;k>=0;k--)for(let A of comb(N,k))if(!F.some(I=>subset(I,A)))return k;return 0}
function mixed(rows,perm){rows=perm.map(a=>rows[a]);let N=rows.length,fs=[],gs=[];for(let n=5;n<=N;n++){let F=facets(rows.slice(0,n)).F;fs.push(F);assert(Array.from({length:n},(_,a)=>F.some(I=>I.includes(a))).every(Boolean));if(n>5)gs.push(gate(F,n))}
 let a=alpha(fs.at(-1),N),profiles=[];
 for(let g=1;g<=5;g++){let color=[0,0,1,1,1],count=5;for(let j=0;j<gs.length;j++){let A=gs[j];if(A.length<=g){let c=Array.from({length:g+1},(_,i)=>i).find(i=>A.every(u=>color[u]!==i));assert(c!==undefined);color.push(c);count++}else color.push(-1);assert(fs[j+1].every(I=>I.some(u=>color[u]<0)||I.some(u=>color[u]!==color[I[0]])))}
 assert(count<=(g+1)*a);profiles.push({g,count,color})}
 let tau=[1,1,1,1,1,...gs.map(A=>A.length)].sort((a,b)=>a-b),sum=tau.reduce((s,x)=>s+x,0);assert(sum*a>=N*(N+1)/2-N*a);
 return {perm,alpha:a,gateSizes:gs.map(A=>A.length),gates:gs,profiles,sum}
}
let stock=sphereStock(13),perms=[];for(let p=0;p<8;p++){let A=Array.from({length:stock.length},(_,i)=>i);for(let j=A.length-1;j>0;j--){let k=rnd()%(j+1);[A[j],A[k]]=[A[k],A[j]]}perms.push(A)}
let out={sewing:[sewBank(4,6,1),sewBank(4,6,3),sewBank(6,3,2)],mixedRows:stock.map(r=>r.map(String)),mixed:perms.map(A=>mixed(stock,A))};
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(out));