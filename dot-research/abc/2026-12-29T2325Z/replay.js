
function prove(R){
 let g=R.length,n=g+R.reduce((a,b)=>a+b,0),N=n+g,pos=[],S=[],O=[],V=0,H=0,routes=[],opp=[],forced=[];
 // sequence old0, hidden chain in gap0 (R[0] S), old1, gap1, old2, gap2
 for(let i=0;i<g;i++){
  O[i]={p:V++,pair:[]};let L=[];
  for(let j=0;j<=R[i];j++){pos[H]=V++;L.push(H++);}
  S.push(L);
 }
 // correct old position and contacts independently
 O=[];let p=0;for(let i=0;i<g;i++){O[i]={p, pair:[S[(i+g-1)%g].at(-1),S[i][0]]};p+=R[i]+2;}
 for(let i=0;i<g;i++){
  let L=S[i];if(L.length===1)continue;
  let u=routes.length;routes.push({s:L[1],o:i});routes.push({s:L[L.length-2],o:(i+1)%g});
  if(L.length===2)opp.push([u,u+1]);if(L.length===3)forced.push([L[0],L[2]]);
 }
 const adj=(a,b)=>Math.min(Math.abs(a-b),n-Math.abs(a-b))===1;
 const key=(a,b)=>a===b?-1:Math.min(a,b)*n+Math.max(a,b);
 const alt=(a,b,c,d)=>{if(new Set([a,b,c,d]).size<4)return false;let x=(b-a+N)%N,y=(c-a+N)%N,z=(d-a+N)%N;return (y<x)!==(z<x);}
 let E=new Map(),vars=0,edges=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(!adj(a,b)){E.set(key(a,b),++vars);edges.push([a,b]);}
 let e=(a,b)=>E.get(key(a,b))??0,ev=routes.map(()=>++vars),clauses=[];
 const C=L=>{L=[...new Set(L.filter(x=>x!==0))];if(L.some(x=>L.includes(-x)))return;clauses.push(L);};
 // E alternating implies one of two alternative pair conjunctions.
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++){
  let i=e(a,c),j=e(b,d);if(!i||!j)throw Error("alternating diagonals");for(let u of [e(a,b),e(c,d)])for(let v of [e(a,d),e(b,c)])C([-i,-j,u,v]);
 }
 for(let[a,b]of forced){C([-e(a,b)]);for(let s of [a,b])C([...Array(n).keys()].filter(h=>h!==a&&h!==b).map(h=>e(s,h)));}
 for(let i=0;i<routes.length;i++){
  let {s,o}=routes[i],T=O[o],opts=[...Array(n).keys()].filter(h=>!T.pair.includes(h)).map(h=>e(s,h));C([ev[i],...opts]);
  for(let h of T.pair){let k=e(s,h);if(k)C([-k,ev[i]]);}
  for(let[a,b]of edges)if(alt(pos[s],T.p,pos[a],pos[b])){
   let P=T.pair.includes(b)?0:e(s,a),Q=T.pair.includes(a)?0:e(s,b);C([-ev[i],-e(a,b),P,Q]);
  }
 }
 for(let[i,j]of opp)C([-ev[i],-ev[j]]);
 let nodes=0,models=0,examples=[];
 function rec(A){
  nodes++;
  while(true){let change=false;for(let L of clauses){let satisfied=false,un=0,last=0;for(let q of L){let v=A[Math.abs(q)];if(v===(q>0?1:-1)){satisfied=true;break;}if(!v){un++;last=q;}}if(satisfied)continue;if(!un)return;if(un===1){A[Math.abs(last)]=last>0?1:-1;change=true;}}if(!change)break;}
  let scores=Array(vars+1).fill(0),all=true;for(let L of clauses){if(L.some(q=>A[Math.abs(q)]===(q>0?1:-1)))continue;all=false;for(let q of L)if(!A[Math.abs(q)])scores[Math.abs(q)]++;}
  if(all){models++;if(examples.length<10)examples.push({E:edges.filter(([a,b])=>A[e(a,b)]===1),ext:routes.filter((r,i)=>A[ev[i]]===1)});return;}
  let v=1;for(let i=2;i<=vars;i++)if(scores[i]>scores[v])v=i;if(!scores[v])throw Error("missing var");for(let d of [-1,1]){let B=A.slice();B[v]=d;rec(B);}
 }
 rec(Array(vars+1).fill(0));
 return {R,n,vars,clauses:clauses.length,nodes,models,examples,forced,routes,pos,O};
}

let reps=new Set(),F=[];function rec(L){if(L.length===4){if(L.every(x=>!x))return;let A=[];for(let i=0;i<4;i++){let T=L.slice(i).concat(L.slice(0,i));A.push(T.join(""),T.slice().reverse().join(""));}let k=A.sort()[0];if(!reps.has(k)){reps.add(k);F.push(L.slice());}return;}for(let x of [0,1,2])rec(L.concat(x));}rec([]);
let out=[];for(let R of F)out.push(prove(R));console.log(JSON.stringify(out,null,2));