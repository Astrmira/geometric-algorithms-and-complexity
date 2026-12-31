const U=[0,1,4,8,12,17,22,27,32,37,42,47,53,58,64,69,75,81,86,92,98,104,109,115,121,127,133,139,144,150,156,163];
function pairSignatures(w,used){let P=[];for(let x=0;x<used;x++)for(let y=0;y<x;y++){let z=-1,s='';for(let a of w)if((a===x||a===y)&&a!==z){s+=a;z=a;}P.push(s);}return P;}
function legal(w,used){for(let i=1;i<w.length;i++)if(w[i]===w[i-1])return false;return pairSignatures(w,used).every(p=>p.length<=4);}
function vertices(w,used){let last=Array(used).fill(-1),V=[];for(let r=0;r<w.length;r++){let x=w[r],l=last[x];if(l>=0){let M=new Map();for(let i=l+1;i<r;i++)M.set(w[i],i);let h=-1;for(let t=l+1;t<r-1;t++){h=Math.max(h,M.get(w[t]));if(h===t)V.push({x,l,r,t});}}last[x]=r;}return V;}
function conflict(A,B){if(A.x===B.x)return false;if(A.x>B.x)[A,B]=[B,A];return A.l<B.l&&B.l<=A.t&&A.t<B.t&&B.t<A.r&&A.r<B.r;}
function insert(w,V){let by=new Map();for(let a of V){if(!by.has(a.t))by.set(a.t,[]);by.get(a.t).push(a.x);}let out=[];for(let i=0;i<w.length;i++){out.push(w[i]);if(by.has(i))out.push(...by.get(i).sort((a,b)=>b-a));}return out;}
function run(n,maxLen,fullSets){let w=[],words=0,sets=0,nonempty=0,budget=0,near=0,nearDef=0,nearCuts=0,both=0;
 function check(used){if(!w.length)return;words++;let L=Array(used).fill(-1),ind=Array(used).fill(0),out=Array(used).fill(0);w.forEach((x,i)=>L[x]=i);let sig=pairSignatures(w,used),k=0;for(let x=0;x<used;x++)for(let y=0;y<x;y++)if(sig[k++].length===4){ind[x]++;out[y]++;}
  let S=[],T=[],D=[];for(let x=0;x<used;x++){if(x&&!ind[x])S.push(x);if(x!==w.at(-1)&&!out[x])T.push(x);}for(let x of S)if(T.includes(x)&&!L.some((l,y)=>y<x&&l>L[x]))D.push(x);
  let pre=S.slice().reverse(),post=T.filter(x=>!S.includes(x)||D.includes(x)).sort((a,b)=>L[b]-L[a]),E=new Set([...S,...T]).size+D.length,V=vertices(w,used);
  if(w.length===U[used]-1){near++;nearDef+=E?1:0;nearCuts+=V.length?1:0;if(E&&V.length)throw Error('near combined');}
  function one(A){let q=insert(w,A);if(JSON.stringify(pairSignatures(q,used))!==JSON.stringify(sig))throw Error('run map');let z=[...pre,...q,...post];if(z.length!==w.length+E+A.length||!legal(z,used)||z.length>U[used])throw Error('combined');sets++;nonempty+=A.length?1:0;both+=E&&A.length?1:0;budget+=E+A.length;}
  if(fullSets){for(let b=0;b<2**V.length;b++){let A=V.filter((_,i)=>b>>i&1);if(A.every((a,i)=>A.slice(0,i).every(c=>!conflict(a,c))))one(A);}}
  else {one([]);for(let a of V)one([a]);}
 }
 function rec(used){check(used);if(w.length===maxLen)return;for(let x=0;x<Math.min(n,used+1);x++){if(w.at(-1)===x)continue;let ok=true;for(let y=0;y<used;y++)if(y!==x){let z=-1,k=0;for(let a of w)if((a===x||a===y)&&a!==z){k++;z=a;}if(k+(z!==x)>4){ok=false;break;}}if(ok){w.push(x);rec(Math.max(used,x+1));w.pop();}}}
 rec(0);return{n,maxLen,words,sets,nonempty,budget,near,nearDef,nearCuts,both};
}
console.log(JSON.stringify([run(4,12,true),run(5,17,true),run(6,11,false)],null,2));