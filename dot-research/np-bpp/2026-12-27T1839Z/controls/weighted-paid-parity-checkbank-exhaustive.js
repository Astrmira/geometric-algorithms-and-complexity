'use strict';
// Weighted full-rank retention vs dummy-unit basis, actual 3 blocks of 4 parity bits.
const B=3,p=4,r=4,weights=[[1,3,4,7],[2,2,5,9],[1,4,6,8]],A=[14,13,11,7],ext=Array.from({length:4},(_,j)=>Array.from({length:B},(_,b)=>[4*b+(j+b)%4,(j+b)%2]));
function rank(xs,w=8){let a=xs.slice(),r=0;for(let j=0;j<w;j++){let i=r;while(i<a.length&&!(a[i]&(1<<j)))i++;if(i===a.length)continue;[a[i],a[r]]=[a[r],a[i]];for(let k=r+1;k<a.length;k++)if(a[k]&(1<<j))a[k]^=a[r];r++}return r}
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n},cols=Array.from({length:4},(_,j)=>A.reduce((s,v,i)=>s|(((v>>j)&1)<<i),0));let min=Infinity,best=null,checks=0;
for(let choice=0;choice<3**4;choice++){let t=choice,S=[];for(let j=0;j<4;j++){S.push(ext[j][t%3]);t=Math.floor(t/3)}let cost=0,masks=[];
 for(let b=0;b<B;b++){let used=0;for(const[v]of S)if(Math.floor(v/4)===b)used|=1<<(v%4);const unused=15^used;let bestCost=Infinity,bestR=0;
  for(let R=0;R<16;R++){const dropped=15^R,k=pop(R),kept=A.filter((_,i)=>R&(1<<i)),full=rank(kept.map(x=>x&unused),4)===k;let dummy=false;
   for(let J=0;J<16;J++)if(!(J&used)&&pop(J)===k){const basis=cols.filter((_,i)=>J&(1<<i)).concat(Array.from({length:r},(_,i)=>1<<i).filter((_,i)=>dropped&(1<<i)));if(rank(basis,4)===4)dummy=true}
   if(full!==dummy)throw Error("dummy equivalence");checks++;if(!full)continue;
   let v=weights[b].reduce((s,w,i)=>s+((dropped&(1<<i))?w:0),0);if(v<bestCost){bestCost=v;bestR=R}
  }cost+=bestCost;masks.push(bestR)
 }if(cost<min){min=cost;best={S,masks}}
}
const rhs=[0,0,0],assignment=[];let paidChecks=0,actualWeightedViolation=0;
for(let b=0;b<B;b++){const R=best.masks[b];paidChecks+=r-pop(R);let word=-1;for(let x=0;x<16;x++){if(!best.S.every(([v,s])=>Math.floor(v/4)!==b||((x>>(v%4))&1)===s))continue;if(A.every((a,i)=>!(R&(1<<i))||pop(x&a)%2===((rhs[b]>>i)&1))){word=x;break}}if(word<0)throw Error("no backfill");for(let j=0;j<4;j++)assignment.push((word>>j)&1);for(let i=0;i<r;i++)if(pop(A[i]&word)%2!==((rhs[b]>>i)&1))actualWeightedViolation+=weights[b][i]}
const rows=ext.map(r=>r.map(x=>x.slice()));for(let b=0;b<B;b++)for(let i=0;i<r;i++){const vs=Array.from({length:p},(_,j)=>j).filter(j=>A[i]&(1<<j)).map(j=>b*p+j);for(let z=0;z<8;z++)if(pop(z)%2!==((rhs[b]>>i)&1))rows.push(vs.map((v,j)=>[v,1-((z>>j)&1)]))}
const bad=rows.filter(row=>!row.some(([v,s])=>assignment[v]===s)).length; if(actualWeightedViolation>min||bad>paidChecks||ext.some(row=>!row.some(([v,s])=>assignment[v]===s)))throw Error("physical defect bound");
const out={portChoices:3**4,retainedSubsetEquivalenceChecks:checks,minimumWeightedPaid:min,paidChecks,actualWeightedViolation,actualRawBadClauses:bad,rawClauses:rows.length,rawVariables:assignment.length,selected:best.S,retainedMasks:best.masks,rows,assignment,allPass:true};if(typeof console!=="undefined")console.log(JSON.stringify(out,null,2));out;
