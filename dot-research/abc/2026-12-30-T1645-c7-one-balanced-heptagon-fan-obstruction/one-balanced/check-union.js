#!/usr/bin/env node
// Independent allowed-third mask enumeration and union-find audit.
const U=127;const pop=Array.from({length:128},(_,i)=>i.toString(2).replace(/0/g,"").length),V=[],index=new Map();
const rev=x=>{let r=0;for(let k=0;k<7;k++)if(x&(1<<k))r|=1<<((7-k)%7);return r};
function sum(A,B){let r=0;for(let k=0;k<7;k++)if(A&(1<<k))r|=((B<<k)|(B>>(7-k)))&U;return r}
for(let p=0;p<128;p++)for(let m=0;m<128;m++)if(!(p&m)&&pop[p|m]===5){index.set(p*128+m,V.length);V.push([p,m])}
const n=V.length,nn=n*n,bal=i=>pop[V[i][0]]===2||pop[V[i][0]]===3;
const third=Array.from({length:16384},()=>[]);
for(let i=0;i<n;i++){let [p,m]=V[i];let q=U^p,r=U^m;
 for(let a=q;;a=(a-1)&q){for(let b=r;;b=(b-1)&r){third[(p|a)*128+(m|b)].push(i);if(!b)break}if(!a)break}
}
let tr=V.map(([p,m])=>{let out=[];for(let j=0;j<n;j++){
 let [q,r]=V[j];let f=pop[p^q],g=pop[m^r];
 if(f===1&&g===1&&(p|m)!==(q|r)&&((q&p)===q&&(m&r)===m||(q&p)===p&&(m&r)===r))out.push(j)
 }if(out.length!==10)throw Error("wall adjacency");return out});
let anti=V.map(([p,m])=>index.get(m*128+p));
function run(r){
 let ids=[],where=new Map();
 for(let a=0;a<n;a++)if(r<1||bal(a))for(let b=0;b<n;b++)if(r<2||bal(b)){
  let P=U^rev(sum(V[a][0],V[b][0])),M=U^rev(sum(V[a][1],V[b][1]));
  for(let c of third[P*128+M])if(r<3||bal(c)){
   let id=a*nn+b*n+c;where.set(id,ids.length);ids.push(id)
  }
 }
 if(where.size!==ids.length)throw Error("duplicate state");
 let par=Int32Array.from({length:ids.length},(_,i)=>i),size=new Uint32Array(ids.length);size.fill(1);
 function find(x){while(par[x]!==x){par[x]=par[par[x]];x=par[x]}return x}
 let edges=0;
 function link(i,j){if(j===undefined||j<=i)return;edges++;i=find(i);j=find(j);if(i===j)return;if(size[i]<size[j]){let t=i;i=j;j=t}par[j]=i;size[i]+=size[j]}
 let hist={},antiHits=0;
 for(let i=0;i<ids.length;i++){
  let id=ids[i],a=Math.floor(id/nn),b=Math.floor(id/n)%n,c=id%n;
  for(let x of tr[a])link(i,where.get(x*nn+b*n+c));
  for(let y of tr[b])link(i,where.get(a*nn+y*n+c));
  for(let z of tr[c])link(i,where.get(a*nn+b*n+z));
 }
 for(let i=0;i<ids.length;i++){
  let id=ids[i],a=Math.floor(id/nn),b=Math.floor(id/n)%n,c=id%n,j=where.get(anti[a]*nn+anti[b]*n+anti[c]);
  if(j===undefined)throw Error("missing opposite");
  if(find(i)===find(j))antiHits++;
  if(par[i]===i)hist[size[i]]=(hist[size[i]]||0)+1;
 }
 if(r&&antiHits)throw Error("antipode connected");
 console.log(JSON.stringify({restriction:r,baseStates:n,balancedBase:V.filter((v,i)=>bal(i)).length,validStates:ids.length,componentCount:Object.values(hist).reduce((a,b)=>a+b,0),componentHistogram:hist,edges,antipodalStatesInOwnComponent:antiHits},null,2))
}
for(let r of [1,2,3])run(r);
