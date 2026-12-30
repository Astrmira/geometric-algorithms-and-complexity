
function radonObstructions(A,targets){
 let T=targets.map(t=>({t,sets:[]})),count=0,part={};
 for(let W of C(A.n,6)){let I=W.map((_,k)=>A.ids[mask(W.filter((_,i)=>i!==k))]),s=I.map((i,k)=>A.signs[i]*(k%2?-1:1)),pos=mask(W.filter((_,i)=>s[i]>0)),neg=mask(W.filter((_,i)=>s[i]<0)),m=pos|neg,k=Math.min(pc(pos),pc(neg));part[k]=(part[k]||0)+1;assert(k>=2,'convex 17 lifted points no singleton Radon circuit');count++;
 for(let q of T){let t=q.t&m;if(t===pos||t===neg)q.sets.push({W,indices:I});}}
 return {count,part,T};}
