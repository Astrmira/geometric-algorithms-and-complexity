"use strict";
const result=(()=>{
const ck=(x,m)=>{if(!x)throw Error(m)};
const C={majorityTriples:0,majorityClauseAssignments:0,cleanPatterns:0,cleanAssignments:0,cleanFeasibleStates:0,zeroSinglePatterns:0,zeroSingleAssignments:0,zeroSingleFeasibleStates:0,zeroFreePatterns:0,zeroFreeStates:0,zeroFreeShortWitnessChoices:0,zeroFreeBlockedCenters:0,zeroFreeProtectedChecks:0,zeroFreeMissingShort:0};
// Every nontrivial 2-clause is preserved by bitwise majority.
for(let f=0;f<4;f++)for(let a=0;a<4;a++)if(a!==f)for(let b=0;b<4;b++)if(b!==f)for(let c=0;c<4;c++)if(c!==f){let m=(a&b)|(a&c)|(b&c);ck(m!==f,"majority clause");C.majorityClauseAssignments++;}
for(let a=0;a<8;a++)if((a&3)===3)for(let b=0;b<8;b++)if((b&5)===5)for(let c=0;c<8;c++)if((c&6)===6){let m=(a&b)|(a&c)|(b&c);ck(m===7,"pair consistency triple");C.majorityTriples++;}
function states(gaps){
 let k=gaps.length,H=gaps.map((x,i)=>x===2?i:-1).filter(i=>i>=0),hslot=new Map(H.map((v,j)=>[v,j])),words=[],out=[];
 for(let i=0;i<k;i++)if(gaps[i]===1)words.push({kind:"short",i});else if(gaps[i]===2)words.push({kind:"long",i,side:0},{kind:"long",i,side:1});
 for(let x=0;x<(1<<k);x++){
  let q=Array.from({length:k},(_,i)=>(x>>i)&1),ok=true;
  for(let i=0;i<k;i++){let j=(i+1)%k;if(gaps[i]===2&&q[i]>q[j]||gaps[i]===0&&q[i]===q[j]){ok=false;break;}}
  if(!ok)continue;
  for(let y=0;y<(1<<H.length);y++){
   let h=Array.from({length:k},(_,i)=>hslot.has(i)?(y>>hslot.get(i))&1:0),active=[];
   for(let w=0;w<words.length;w++){let z=words[w],i=z.i,j=(i+1)%k;if(z.kind==="short"?q[i]&&!q[j]:h[i]&&(z.side===0?q[i]:!q[j]))active.push(w);}
   if(active.length<=1)out.push({q,h,active});
  }
 }
 return {states:out,words,H};
}
for(let k=1;k<=8;k++){
 let clean=Array(k).fill(2),r=states(clean);C.cleanPatterns++;C.cleanAssignments+=(1<<(2*k));C.cleanFeasibleStates+=r.states.length;
 for(let s of r.states){ck(s.q.every(x=>x===s.q[0]),"clean equality");for(let i=0;i<k;i++){let pair=s.q[i]+(1-s.q[(i+1)%k]);ck(pair===1,"semantic complementary");}}
 ck(r.words.every((w,j)=>r.states.some(s=>s.active.includes(j))),"clean local necessary witness bank");
 for(let z=0;z<k;z++){let G=clean.slice();G[z]=0;let Q=states(G);C.zeroSinglePatterns++;C.zeroSingleAssignments+=(1<<(2*k-1));C.zeroSingleFeasibleStates+=Q.states.length;ck(Q.states.every(s=>s.q[z]===1&&s.q[(z+1)%k]===0),"zero reversal one sign forced");}
}
for(let k=1;k<=7;k++)for(let m=0;m<(1<<k);m++){
 let G=Array.from({length:k},(_,i)=>(m>>i)&1?1:2),r=states(G),S=r.words.map((w,i)=>w.kind==="short"?i:-1).filter(x=>x>=0);
 C.zeroFreePatterns++;C.zeroFreeStates+=r.states.length;
 for(let s of r.states)if(!s.active.some(w=>S.includes(w)))ck(s.q.every(x=>x===s.q[0]),"no short implies chain closed");
 let choices=[];for(let w of S){let T=r.states.filter(s=>s.active.includes(w));if(!T.length){C.zeroFreeMissingShort++;continue;}for(let z of T)ck(r.H.filter(i=>z.h[i]).length<=1,"one descent one ascent in every short witness");let z=T.find(z=>r.H.some(i=>z.h[i]))||T[0];choices.push(z);C.zeroFreeShortWitnessChoices++;C.zeroFreeBlockedCenters+=r.H.filter(i=>z.h[i]).length;}
 let bad=new Set(choices.flatMap(s=>r.H.filter(i=>s.h[i])));ck(bad.size<=S.length,"protected budget");
 for(let i of r.H)if(!bad.has(i)){C.zeroFreeProtectedChecks++;for(let s of r.states)if(s.h[i]&&!s.active.some(w=>S.includes(w)))ck(s.active.some(w=>r.words[w].kind==="long"&&r.words[w].i===i),"protected center exhausts nonshort states");}
}
return C;
})();console.log(JSON.stringify(result));