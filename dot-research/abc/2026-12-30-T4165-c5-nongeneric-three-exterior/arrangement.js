
function arrangementCount(A){
 let d=A[0].length,levels=Array.from({length:d+1},()=>new Map);levels[0].set('0',{r:0,rows:[],mu:1});
 function key(B){if(!B.length)return '0';let r=B.length,J=[...C(d,r)].map(I=>determinant(B.map(b=>I.map(i=>b[i]))));if(J.every(x=>!x))return null;let g=J.reduce(gcd,0n);if(J.find(x=>x)<0n)g=-g;return J.map(x=>x/g).join();}
 for(let r=1;r<=d;r++)for(let I of C(A.length,r)){let B=I.map(i=>A[i]),k=key(B);if(k!==null&&!levels[r].has(k))levels[r].set(k,{r,rows:B});}
 function inSpan(v,B){if(B.length===d)return true;return key(B.concat([v]))===null;}
 let rankMu=[1],hist=[1];
 for(let r=1;r<=d;r++){let z=0;for(let F of levels[r].values()){let t=0;for(let i=0;i<r;i++)for(let G of levels[i].values())if(G.rows.every(v=>inSpan(v,F.rows)))t+=G.mu;F.mu=-t;z+=F.mu;}rankMu.push(z);hist.push(levels[r].size);}
 let regions=rankMu.reduce((z,v,r)=>z+(r%2?-v:v),0);return {regions,rankMu,hist};
}
