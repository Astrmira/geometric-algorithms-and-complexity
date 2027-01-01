const BANK=require("./stage3.json").reports;
function comb(n,k){let R=[];function go(a,S){if(S.length===k){R.push(S);return}for(let i=a;i<=n-k+S.length;i++)go(i+1,[...S,i])}go(0,[]);return R}
const K=comb(12,5),idx=new Map(K.map((T,i)=>[T.join(","),i]));
function sign(a,T){let z=0;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(T[i]>T[j])z^=1;return Number(a[idx.get(T.slice().sort((a,b)=>a-b).join(","))])^z}
function solve(a,old,x){let R=comb(old.length,4).map(I=>I.map(i=>old[i])),vis=0;
 function go(S,W){vis++;if(!S.length)return W;for(let p of old)if(!W.some(([q])=>q===p)){
  let signs=[...new Set(S.filter(T=>!T.includes(p)).map(T=>sign(a,[...T,x])^sign(a,[...T,p])))];
  if(signs.length!==1||(!W.length&&signs[0]!==0))continue;
  let sol=go(S.filter(T=>T.includes(p)),[...W,[p,signs[0]]]);if(sol)return sol;
 }return null;}
 return{vis,W:go(R,[])};}
const old=[0,1,2,4,5,6,8,9,10],X=[3,7,11];let out=[];
for(let B of BANK){let good=0,attempts=0,examples=[];
 for(let S of B.samples){let a=S.chirotope;
 function go(O,U,log){if(!U.length){examples.push({log,a});return true}for(let x of U){attempts++;let r=solve(a,O,x);if(r.W&&go([...O,x],U.filter(i=>i!==x),[...log,{x,W:r.W}]))return true}return false}
 if(go(old,X,[]))good++;
 }out.push({id:B.id,transpose:B.transpose,good,attempts,examples});
}
console.log(JSON.stringify(out));