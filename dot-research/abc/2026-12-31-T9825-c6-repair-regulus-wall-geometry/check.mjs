let checks=0;function ck(x,m){checks++;if(!x)throw Error(m)}
const Z=BigInt,det=a=>a.length===1?a[0][0]:a[0].reduce((s,x,i)=>s+(i%2?-1n:1n)*x*det(a.slice(1).map(r=>r.filter((_,j)=>i!==j))),0n),cross=a=>Array.from({length:4},(_,i)=>(i%2?-1n:1n)*det(a.map(r=>r.filter((_,j)=>i!==j)))),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),add=(a,b)=>a.map((x,i)=>x+b[i]),mul=(A,x)=>A.map(r=>dot(r,x)),ax=i=>[0,1,2,3].map(j=>i===j?1n:0n),sg=x=>x<0n?-1:x>0n?1:0;
let seed=11707;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let summary=[];
for(let b=0;b<30;b++){let M;do{M=Array.from({length:4},()=>Array.from({length:4},()=>Z(rand(11)-5)))}while(!det(M));let d=det(M),e=[0,1,2,3].map(ax),U=[mul(M,e[0]),mul(M,e[1])],V=[mul(M,e[2]),mul(M,e[3])],W=[add(U[0],V[0]),add(U[1],V[1])];
 let C1=cross([W[0],W[1],U[0]]),C2=cross([W[0],W[1],U[1]]);ck(C1.some(x=>x!==0n)&&C2.some(x=>x!==0n),"constant planes");ck(dot(C1,W[0])===0n&&dot(C2,W[1])===0n,"line intersection");
 let hits=0,outs=0;for(let k=0;k<100;k++){let u=[Z(rand(13)-6),Z(rand(13)-6)],v=[Z(rand(13)-6),Z(rand(13)-6)];if(k%3===0)v=u.map(x=>x*Z(1+rand(5)));let X=mul(M,[...u,...v]);if(X[3]===0n)continue;let h=[U,V,W].map(A=>cross([X,...A])),q=u[0]*v[1]-u[1]*v[0],r=cross(h);ck((q===0n)===(r.every(z=>z===0n)),"three-lines regulus");let D=det([h[0],h[1],C1,C2]);ck((q===0n)===(D===0n),"two variable two constant regulus");if(q===0n)hits++;else outs++}
 summary.push({hits,outs})
}
console.log(JSON.stringify({summary,checks}))