"use strict";
function gpAudit(n){
 function comb(n,k){let R=[];function f(s,a){if(a.length===k){R.push(a);return}for(let i=s;i<n;i++)f(i+1,[...a,i]);}f(0,[]);return R;}
 const mask=I=>I.reduce((a,b)=>a|1<<b,0),Q=comb(n,4).map(mask),I=new Map(Q.map((q,i)=>[q,i])),M=Q.length,allowed=Array(M).fill(null),forbid=new Set(),pair=(i,j)=>Math.min(i,j)*M+Math.max(i,j),ok=(b,m)=>{if(!b)throw Error(m)},cyc=i=>(i+n)%n;
 let relations=0;
 for(let S of comb(n,2)){
  let sm=mask(S),O=Array.from({length:n},(_,i)=>i).filter(i=>!(sm&(1<<i)));
  for(let T of comb(O.length,4)){
   let [a,b,c,d]=T.map(i=>O[i]),q=(i,j)=>I.get(sm|(1<<i)|(1<<j)),terms=[[q(a,b),q(c,d)],[q(a,c),q(b,d)],[q(a,d),q(b,c)]],six=terms.flat();relations++;
   for(let x of terms[1]){let set=new Set(six.filter(y=>x!==y));allowed[x]=allowed[x]===null?set:new Set([...allowed[x]].filter(y=>set.has(y)));}
   for(let x of terms[0])for(let y of terms[2])forbid.add(pair(x,y));
  }
 }
 const W=Array.from({length:n},(_,i)=>I.get(mask([0,1,2,3].map(k=>cyc(i+k))))),window=new Set(W),predicted=new Set();
 for(let i=0;i<n;i++){
  for(let j=i+1;j<n;j++)if((j-i)!==1&&(j-i)!==n-1)predicted.add(pair(W[i],W[j]));
  let left=I.get(mask([-1,1,2,3].map(k=>cyc(i+k)))),right=I.get(mask([0,1,2,4].map(k=>cyc(i+k))));
  predicted.add(pair(W[i],left));predicted.add(pair(W[i],right));
 }
 let pass=[],counts={bothWindow:0,oneWindow:0,neither:0};for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){
  let good=(allowed[i]===null||allowed[i].has(j))&&(allowed[j]===null||allowed[j].has(i))&&!forbid.has(pair(i,j));
  ok(good===predicted.has(pair(i,j)),"classification mismatch "+n+" "+Q[i]+" "+Q[j]);
  if(good){pass.push([Q[i],Q[j]]);counts[window.has(i)&&window.has(j)?"bothWindow":window.has(i)||window.has(j)?"oneWindow":"neither"]++;}
 }
 ok(pass.length===n*(n+1)/2,"count");return {n,bases:M,allPairs:M*(M-1)/2,relations,counts,allowedPairs:pass.length,...(n===13?{pairs:pass}:{})};
}
if(typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify([7,8,9,10,13,16,20].map(gpAudit),null,2));
