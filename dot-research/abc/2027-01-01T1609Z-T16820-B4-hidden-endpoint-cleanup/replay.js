
"use strict";
function rng(seed){let x=seed>>>0;return n=>{x^=x<<13;x^=x>>>17;x^=x<<5;x>>>=0;return n===undefined?x/4294967296:Math.floor(x/4294967296*n)}}
function assert(x,m){if(!x)throw Error(m)}
function stock(n,w,seed){
 let R=rng(seed),m=4*n,L=Array.from({length:n},()=>+(R(25)<13)),W=[0,4225,325,3925],A=new Int32Array(3*m),split=Math.floor(n/2);
 for(let t=0;t<m;){let a=R(n),b=R(n),c=R(n);if(a===b||a===c||b===c)continue;if(w&&R(4225)>=W[L[a]+L[b]+L[c]])continue;A[3*t]=a;A[3*t+1]=b;A[3*t+2]=c;t++}
 let rec=Array(m),degree=new Int32Array(split),adj=Array.from({length:split},()=>[]),pair=Array.from({length:split},()=>[]);
 for(let t=0;t<m;t++){let M=[];for(let j=0;j<3;j++)if(A[3*t+j]<split)M.push(A[3*t+j]);rec[t]=M;if(M.length===1||M.length===2)for(let v of M){degree[v]++;adj[v].push(t)}if(M.length===2){pair[M[0]].push(M[1]);pair[M[1]].push(M[0])}}
 return{n,m,A,rec,degree,adj,pair,split,w}
}
// All selection procedures receive only public M-INTERSECTION record, not A or Q ids.
function choose(R,K,mode,seed){
 let {rec,degree,adj,pair,split}=R,U=new Set,S=new Set,rngR=rng(seed);
 if(mode==="first"){for(let t=0;t<rec.length;t++)if(rec[t].length===1||rec[t].length===2){let extra=rec[t].filter(v=>!U.has(v)).length;if(U.size+extra>K||S.size>=K)continue;S.add(t);for(let v of rec[t])U.add(v);if(U.size===K&&S.size===K)break}}
 else if(mode==="high-degree"){
  let V=Array.from({length:split},(_,i)=>i).sort((a,b)=>degree[b]-degree[a]||a-b);for(let v of V.slice(0,K))U.add(v);
  let ts=new Set;for(let v of U)for(let t of adj[v])if(rec[t].every(w=>U.has(w)))ts.add(t);
  let L=[...ts].sort((a,b)=>rec[a].length-rec[b].length||a-b);for(let t of L.slice(0,K))S.add(t)
 }else if(mode==="pair-grow"){
  let root=0;for(let i=1;i<split;i++)if(pair[i].length>pair[root].length)root=i;let Q=[root];U.add(root);for(let i=0;i<Q.length&&U.size<K;i++){let v=Q[i];for(let w of pair[v])if(!U.has(w)){U.add(w);Q.push(w);if(U.size===K)break}}
  for(let v=0;v<split&&U.size<K;v++)U.add(v);
  // Selected subset is designed to leave many internal pair slots unselected.
  let ts=new Set;for(let v of U)for(let t of adj[v])if(rec[t].every(w=>U.has(w)))ts.add(t);
  let L=[...ts].sort((a,b)=>rec[a].length-rec[b].length||a-b);for(let i=0;i<L.length&&S.size<K;i++)if(rec[L[i]].length===1||rngR(2)===0)S.add(L[i])
 }else throw Error(mode);
 assert(U.size<=K&&S.size<=K,"cap");for(let t of S)assert(rec[t].length>=1&&rec[t].length<=2&&rec[t].every(v=>U.has(v)),"nonmixed selected");return {U,S}
}
function reveal(G,R,K,mode,seed){let {U,S}=choose(R,K,mode,seed),V=new Set,leafOccurrences=0,collisions=0,selectedCovered=0;for(let t of S){for(let j=0;j<3;j++){let v=G.A[3*t+j];if(v>=G.split){leafOccurrences++;collisions+=+V.has(v);V.add(v)}}}
 let count=[0,0,0,0],candidates=[0,0,0,0],knownMMM=0;for(let t=0;t<G.m;t++){
  let M=G.rec[t];if(!M.every(v=>U.has(v)))continue;candidates[M.length]++;if(M.length===3)knownMMM++;
  let inside=true;for(let j=0;j<3;j++){let v=G.A[3*t+j];if(v>=G.split&&!V.has(v)){inside=false;break}}
  if(S.has(t)){assert(inside,"selected not contained");selectedCovered++;continue}if(inside)count[M.length]++
 }
 assert(selectedCovered===S.size&&count[3]===knownMMM,"reveal accounting");
 let mmq=candidates[2],mqq=candidates[1],maxDegree=G.degree.reduce((a,b)=>Math.max(a,b),0);
 return{mode,K,U:U.size,S:S.size,Q:V.size,leafOccurrences,collisions,mmq,mqq,maxDegree,extraQQQ:count[0],extraMQQ:count[1],extraMMQ:count[2],knownMMM,mmqBoundOK:mmq<=2*U.size,degreeBoundOK:mqq<=U.size*maxDegree}
}
function trials(n,K,rep){let out=[];for(let w of[false,true])for(let mode of["first","high-degree","pair-grow"]){let arr=[];for(let i=0;i<rep;i++){let G=stock(n,w,(0x9ea73+n*117+i*1009+Number(w)*7993)>>>0),P={rec:G.rec,degree:G.degree,adj:G.adj,pair:G.pair,split:G.split};arr.push(reveal(G,P,K,mode,(0x2ede+i*107)>>>0))}
 let s=k=>arr.reduce((a,b)=>a+b[k],0);out.push({n,K,rep,weighted:w,mode,U:s("U"),S:s("S"),leafOccurrences:s("leafOccurrences"),collisions:s("collisions"),extraQQQ:s("extraQQQ"),extraMQQ:s("extraMQQ"),extraMMQ:s("extraMMQ"),knownMMM:s("knownMMM"),maxMMQratio:Math.max(...arr.map(x=>x.mmq/Math.max(1,x.U))),maxDegree:Math.max(...arr.map(x=>x.maxDegree)),mmqBoundOK:arr.every(x=>x.mmqBoundOK),degreeBoundOK:arr.every(x=>x.degreeBoundOK),example:arr[0]})}return out}
function birthday(N,k,rep,seed){let R=rng(seed),good=0,totalCollisions=0;for(let i=0;i<rep;i++){let seen=new Set;for(let j=0;j<k;j++){let x=R(N);if(seen.has(x))totalCollisions++;seen.add(x)}if(seen.size===k)good++}
 let log=0;if(k>N)log=-Infinity;else for(let j=0;j<k;j++)log+=Math.log1p(-j/N);
 return{N,k,rep,observed:good/rep,exactFormula:Math.exp(log),poissonApprox:Math.exp(-k*(k-1)/(2*N)),totalCollisions}}
function packet(mode){
 let list=mode==="small"?[[3000,12,3],[12000,20,3]]:[[3000,12,5],[20000,30,5],[100000,60,5]],rows=[];for(let [n,k,r]of list)rows.push(...trials(n,k,r));let b=[];for(let N of(mode==="small"?[10000]:[10000,100000]))for(let c of[.5,1,2,3])b.push(birthday(N,Math.round(c*Math.sqrt(N)),mode==="small"?500:4000,(0x1bd3+N+Math.round(c*100))>>>0));return{rows,birthday:b}
}
console.log(JSON.stringify(packet(process.argv[2]||"small"),null,2))
