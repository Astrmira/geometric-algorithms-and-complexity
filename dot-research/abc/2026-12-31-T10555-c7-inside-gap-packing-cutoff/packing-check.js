const U=[0,1,4,8,12,17,22,27,32,37,42,47,53,58,64,69,75,81,86,92,98,104,109,115,121,127,133,139,144,150,156,163];
function legal(w){let n=Math.max(-1,...w)+1;for(let i=1;i<w.length;i++)if(w[i]===w[i-1])return false;for(let x=0;x<n;x++)for(let y=0;y<x;y++){let z=-1,k=0;for(let a of w)if((a===x||a===y)&&a!==z){k++;z=a;}if(k>4)return false;}return true;}
function comp(w,l,r){let last=new Map();for(let i=l;i<=r;i++)last.set(w[i],i);let cuts=[],top=-1;for(let i=l;i<=r;i++){top=Math.max(top,last.get(w[i]));if(top===i&&i<r)cuts.push(i);}return cuts;}
function vertices(w){let last=[],a=[];for(let j=0;j<w.length;j++){let x=w[j],i=last[x];if(i!==undefined)for(let k of comp(w,i+1,j-1))a.push({x,l:i,r:j,t:k});last[x]=j;}return a;}
function conflict(A,B){if(A.x===B.x)return false;if(A.x>B.x)[A,B]=[B,A];return A.l<B.l&&B.l<=A.t&&A.t<B.t&&B.t<A.r&&A.r<B.r;}
function insert(w,V){let by=new Map();for(let a of V){if(!by.has(a.t))by.set(a.t,[]);by.get(a.t).push(a.x);}let q=[];for(let i=0;i<w.length;i++){q.push(w[i]);if(by.has(i))q.push(...by.get(i).sort((a,b)=>b-a));}return q;}
function stateCheck(w,used){let last=Array(used).fill(-1),first=Array.from({length:used},()=>new Set()),one=Array(used).fill(false),seen=Array.from({length:used},()=>new Set()),empty=Array(used).fill(true),checked=0;
 for(let i=0;i<w.length;i++){let y=w[i];for(let x=0;x<used;x++)if(last[x]>=0&&x!==y){if(empty[x]){empty[x]=false;one[x]=true;seen[x].add(y);first[x].add(y);}
   else {seen[x].add(y);if(first[x].has(y)){one[x]=true;first[x]=new Set(seen[x]);}else one[x]=false;}
   let G=w.slice(last[x]+1,i+1),C=comp(w,last[x]+1,i),end=C[0]===undefined?i:C[0],F=new Set(w.slice(last[x]+1,end+1));
   if(one[x]!==!C.length||F.size!==first[x].size||[...F].some(a=>!first[x].has(a)))throw Error('first component state');checked++;
  }
  if(last[y]>=0){let C=comp(w,last[y]+1,i-1);if(one[y]!==!C.length)throw Error('closure');}
  last[y]=i;empty[y]=true;one[y]=false;first[y]=new Set();seen[y]=new Set();
 }return checked;
}
function run(n,maxLen,subsets){let words=0,verts=0,pairs=0,conf=0,sameSlot=0,sets=0,okSets=0,near=0,nearCandidates=0,state=0,maxV=0;
 const w=[];
 function check(used){if(!w.length)return;words++;let V=vertices(w);verts+=V.length;maxV=Math.max(maxV,V.length);state+=stateCheck(w,used);
  for(let a of V)if(!legal(insert(w,[a])))throw Error('single');
  let bad=Array.from({length:V.length},()=>Array(V.length).fill(false));
  for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let a=conflict(V[i],V[j]),b=!legal(insert(w,[V[i],V[j]]));if(a!==b)throw Error('pair '+JSON.stringify({w,V,i,j,a,b}));bad[i][j]=bad[j][i]=a;pairs++;conf+=a?1:0;sameSlot+=V[i].t===V[j].t?1:0;}
  if(w.length===U[used]-1){near++;nearCandidates+=V.length;for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++)if(!bad[i][j])throw Error('near clique');
   let P=V.slice().sort((a,b)=>a.r-b.r);for(let i=1;i<P.length;i++)if(!(P[i].x>P[i-1].x&&P[i].l>P[i-1].l&&P[i].t>P[i-1].t&&P[i].l<=P[0].t&&P[i].t<P[0].r))throw Error('near incremental');
  }
  if(w.length===U[used]&&V.length)throw Error('max');
  if(subsets){if(V.length>20)throw Error('subsets cap');for(let k=0;k<2**V.length;k++){let A=[];for(let i=0;i<V.length;i++)if(k>>i&1)A.push(i);let a=A.every((i,j)=>A.slice(0,j).every(h=>!bad[i][h])),q=insert(w,A.map(i=>V[i])),b=legal(q);if(a!==b)throw Error('subset');sets++;okSets+=a?1:0;if(a&&q.length>U[used])throw Error('upper');}}
 }
 function rec(used){check(used);if(w.length===maxLen)return;for(let x=0;x<Math.min(n,used+1);x++){if(w.at(-1)===x)continue;let ok=true;for(let y=0;y<used;y++)if(y!==x){let z=-1,k=0;for(let a of w)if((a===x||a===y)&&a!==z){k++;z=a;}if(k+(z!==x)>4){ok=false;break;}}if(ok){w.push(x);rec(Math.max(used,x+1));w.pop();}}}
 rec(0);return{n,maxLen,words,verts,pairs,conf,sameSlot,sets,okSets,near,nearCandidates,state,maxV};
}
console.log(JSON.stringify([run(4,12,true),run(5,17,true),run(6,12,false)],null,2));