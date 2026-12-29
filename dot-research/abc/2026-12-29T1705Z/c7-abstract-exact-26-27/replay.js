
function liftSearch(W,delta,cap=1){
 const L=W.length, idx=[...W].map(c=>c.charCodeAt(0)-65), Z=String.fromCharCode(65+new Set(W).size);
 const M=2*L+1, masks=new Uint32Array(M*M);
 for(let p=0;p<M;p++){let x=0;const base=p*M;for(let q=p+1;q<M;q++){if(q%2===1||q===p+1)x|=1<<idx[(q-1)>>1];masks[base+q]=x;}}
 let sols=[],visits=0,chosen=new Int16Array(delta);
 function mat(P){let a=[];let k=0;for(let i=0;i<=L;i++){if(P[k]===2*i){a.push(Z);k++;}if(i<L){a.push(W[i]);if(P[k]===2*i+1){a.push(Z,W[i]);k++;}}}return a.join("");}
 for(let m=delta-2;m<=delta;m++)for(let p=0;p<M;p++){
  if(m+p%2>delta)continue;chosen[0]=p;const left=masks[p];
  function dfs(pos,depth,inside){visits++;if(depth===m){if(m+p%2+pos%2!==delta)return;if(inside&left&masks[pos*M+M-1])return;const slots=Array.from(chosen.slice(0,m));sols.push({slots,word:mat(slots)});return;}
   const b=pos*M;for(let q=pos+1;q<M;q++){if(depth+1<m&&q%2)continue;if(depth+1===m&&m+p%2+q%2!==delta)continue;const s=masks[b+q];if(s&inside)break;if(!s)continue;if(s&left&masks[q*M+M-1])continue;chosen[depth]=q;dfs(q,depth+1,inside|s);if(sols.length>=cap)return;}
  }dfs(p,1,0);if(sols.length>=cap)return {sols,visits};
 }
 return {sols,visits};
}

function canon(s){const m=new Map();return [...s].map(x=>{if(!m.has(x))m.set(x,String.fromCharCode(65+m.size));return m.get(x)}).join("");}
function check(s,n,L){
 if(s.length!==L||new Set(s).size!==n||[...s].some((x,i)=>i&&x===s[i-1]))throw new Error("invalid length alphabet adjacency");
 const a=[...new Set(s)];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  const p=[...s].filter(x=>x===a[i]||x===a[j]);
  if(p.filter((x,k)=>!k||x!==p[k-1]).length>4)throw new Error("forbidden alternation");
 }
}
const seed="ABACADAEAFAGAHAHGFEDCBIBJBKBLBLKJICMCNCOCONMIDPDQDQPIERERIRPMJFSFSJSMSPNKGTGTKTNTPTSRQOLHUHULUOUQURUSUTU",checkCounts=[1,275,76,42,10,4,1],lengths=[104,109,115,121,127,133,139],stats=[];
let C=new Set([canon(seed),canon([...seed].reverse().join(""))]);check(seed,21,104);
for(let n=22;n<=27;n++){
 const N=new Set(),gain=n===22?5:6;let visits=0;
 for(const W of C){const s=liftSearch(W,gain,1000000);if(s.sols.length>=1000000)throw new Error("cap reached");visits+=s.visits;for(const a of s.sols)N.add(canon(a.word));}
 C=N;if(C.size!==checkCounts[n-21])throw new Error("catalog size");
 for(const W of C) check(W,n,lengths[n-21]);
 stats.push({n,words:C.size,visits,length:lengths[n-21]});
 if(n>=26)console.log(JSON.stringify({n,words:[...C]},null,2));
}
console.log(JSON.stringify({stats},null,2));
