"use strict";
let seed=538921;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;seed>>>=0;return seed%n;}function sh(a){for(let i=a.length-1;i>0;i--){let j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const ck=(x,m)=>{if(!x)throw Error(m);};
const S={randomBanks:0,nonpureRandomBanks:0,afterFilteringBanks:0,matchingFamilies:0,wordPairs:0,statesChecked:0,residualStates:0,parityClasses:0,distinctThresholdPairs:0,zeroPathCases:0,onePathCases:0,fullSignedCeilingChecks:0,maxRatio:0,structuredFamilies:0};
function check(t,W,E){
 // E supplied as a directed physical matching after variable flips,
 // requiring bit a=1,b=0. W is arbitrary signed majority-closed bank.
 let out=Array(t).fill(-1),inc=Array(t).fill(-1);S.matchingFamilies++;
 for(let [a,b]of E){ck(a!==b&&out[a]===-1&&inc[b]===-1,"not literal matching");out[a]=b;inc[b]=a;ck(W.some(x=>(x>>a&1)&&!(x>>b&1)),"empty mixed word");}
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let [a,b]=E[i],[c,d]=E[j];ck(!W.some(x=>(x>>a&1)&&!(x>>b&1)&&(x>>c&1)&&!(x>>d&1)),"not clique");S.wordPairs++;}
 let paths=[],cycles=[],used=new Set();
 for(let i=0;i<t;i++)if(inc[i]===-1){let a=[];for(let j=i;j!==-1;j=out[j]){a.push(j);ck(!used.has(j),"repeat");used.add(j);}paths.push(a);}
 for(let i=0;i<t;i++)if(!used.has(i)){let a=[],j=i;do{a.push(j);ck(!used.has(j),"repeat cycle");used.add(j);j=out[j];}while(j!==i);cycles.push(a);}
 let k=paths.length;ck(k===t-E.length,"path count");
 let layer=new Map(),n=0;
 for(let x of W){S.statesChecked++;if(E.some(([a,b])=>(x>>a&1)&&!(x>>b&1)))continue;S.residualStates++;n++;
  let cuts=paths.map(A=>{let j=A.findIndex(i=>x>>i&1);if(j<0)j=A.length;ck(A.every((i,k)=>Number(!!(x>>i&1))===Number(k>=j)),"not cut");return j;});
  let bits=cycles.map(A=>{let b=x>>A[0]&1;ck(A.every(i=>(x>>i&1)===b),"not cyclic constant");return b;});
  let key=cuts.map(x=>x%2).join(""),V=bits.slice();
  for(let i=0;i<paths.length;i++)for(let j=cuts[i]%2;j+2<=paths[i].length;j+=2)V.push(Number(cuts[i]>=j+2));
  let L=layer.get(key)||[];L.push(V);layer.set(key,L);
 }
 let sum=0;for(let [key,L]of layer){
  S.parityClasses++;let d=L[0].length;ck(new Set(L.map(v=>v.join(""))).size===L.length,"encoding not injective");
  for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){let pat=0;for(let v of L)pat|=1<<(2*v[i]+v[j]);ck(pat!==15,"shattered pair");S.distinctThresholdPairs++;}
  // Independent elementary VC1 cardinality test.
  function vc1(A,d){if(d===0){ck(A.length<=1,"VC0");return;}let M=new Map();for(let a of A){let q=a.slice(0,-1).join("");M.set(q,(M.get(q)||0)|(1<<a[d-1]));}let both=[...M.values()].filter(x=>x===3).length;ck(both<=1,"duplicated prefix pair");vc1([...M.keys()].map(s=>[...s].map(Number)),d-1);ck(A.length<=d+1,"VC1 count");}
  vc1(L,d);sum+=d+1;
 }
 let cap=k?2**(k-1)*(t-k+2):Math.floor(t/2)+1;ck(n<=sum&&sum<=cap,"residual count");S.maxRatio=Math.max(S.maxRatio,n/cap);
 if(k===0)S.zeroPathCases++;if(k===1)S.onePathCases++;if(k<=1){ck(E.length+n<=2*t,"signed matching ceiling");S.fullSignedCeilingChecks++;}
}
// Random arbitrary 2CNF sign banks and saturating greedy contact matchings.
// Select actual physical negative literal pairs (a variable and its
// required bit); afterward normalize only their alternating M/S supports.
for(let t=2;t<=11;t++)for(let z=0;z<250;z++){
 let clauses=[];for(let i=0;i<t;i++)for(let j=i+1;j<t;j++)if(rnd(5)===0)clauses.push([i,rnd(2),j,rnd(2)]);
 let W=[];for(let x=0;x<1<<t;x++)if(clauses.every(([a,p,b,q])=>(x>>a&1)!==p||(x>>b&1)!==q))W.push(x);
 S.randomBanks++;if(!W.length)continue;S.afterFilteringBanks++;let all=(1<<t)-1;if(!W.some(x=>W.includes(x^all)))S.nonpureRandomBanks++;
 let candidates=[];for(let a=0;a<2*t;a++)for(let b=a+1;b<2*t;b++)if((a>>1)!==(b>>1)){
  let T=W.filter(x=>(x>>(a>>1)&1)===(a&1)&&(x>>(b>>1)&1)===(b&1));if(T.length)candidates.push({a,b,T:new Set(T)});
 }
 for(let k=0;k<3;k++){
  sh(candidates);let E=[],P=new Set(),states=new Set();
  for(let e of candidates){if(P.has(e.a)||P.has(e.b)||[...e.T].some(x=>states.has(x)))continue;E.push([e.a,e.b]);P.add(e.a);P.add(e.b);for(let x of e.T)states.add(x);}
  // 2-color actual M+selected-S union (alternating path or even cycle).
  let G=Array.from({length:2*t},()=>[]),color=Array(2*t).fill(-1);function edge(a,b){G[a].push(b);G[b].push(a);}for(let i=0;i<t;i++)edge(2*i,2*i+1);for(let [a,b]of E)edge(a,b);
  for(let i=0;i<2*t;i++)if(color[i]===-1){color[i]=0;let Q=[i];for(let j=0;j<Q.length;j++)for(let b of G[Q[j]])if(color[b]===-1){color[b]=color[Q[j]]^1;Q.push(b);}else ck(color[b]!==color[Q[j]],"not bipartite");}
  let flip=0;for(let i=0;i<t;i++)if(color[2*i]!==0)flip|=1<<i;
  check(t,W.map(x=>x^flip),E.map(([a,b])=>color[a]?[a>>1,b>>1]:[b>>1,a>>1]));
 }
}
// Exact signed controls with k=0,1 and arbitrary one-degree cuts:
// start from structured pure support cycles/paths with mutually exclusive
// old words and then independently add arbitrary extra forbidden pairs.
for(let t=2;t<=14;t++)for(let z=0;z<120;z++){
 let rest=t,cs=[];
 while(rest){let s=1+rnd(Math.min(6,rest));cs.push({s,c:(s===2||s===3)&&rnd(2)===0});rest-=s;}
 let E=[],D=[...Array(t)].map((_,i)=>1<<i),v=0;
 for(let {s,c}of cs){for(let i=0;i+1<s;i++)E.push([v+i,v+i+1]);if(c)E.push([v+s-1,v]);if(!c)for(let i=0;i<s;i++)for(let j=i+3;j<s;j++)D[v+i]|=1<<(v+j);for(let a=v;a<v+s;a++)for(let b=v+s;b<t;b++)D[a]|=1<<b;v+=s;}
 for(let j=0;j<t;j++)for(let i=0;i<t;i++)if(D[i]>>j&1)D[i]|=D[j];
 let W=[];for(let x=0;x<1<<t;x++)if(D.every((m,i)=>!(x>>i&1)||(x&m)===m))W.push(x);
 for(let i=0;i<2*t;i++){let a=rnd(t),b=rnd(t),p=rnd(2),q=rnd(2);if(a===b)continue;let R=W.filter(x=>(x>>a&1)!==p||(x>>b&1)!==q);if(R.length&&E.every(([u,v])=>R.some(x=>(x>>u&1)&&!(x>>v&1))))W=R;}
 S.structuredFamilies++;check(t,W,E);
}
console.log(JSON.stringify(S,null,2));