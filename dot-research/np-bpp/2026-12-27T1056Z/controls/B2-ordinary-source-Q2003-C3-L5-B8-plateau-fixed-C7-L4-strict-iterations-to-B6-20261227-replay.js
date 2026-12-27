/* Predeclared fixed L4 continuation from C3 fixed L5 B8 plateau.
Usage: node replay.js <public Q2003 source replay.js> <plateau B8 word.json>
No target, no tuning, repeats identical re-pair rule only while actual B strictly decreases.
*/
const fs=require("fs"),vm=require("vm");
const core=fs.readFileSync(process.argv[2],"utf8");
const lib=vm.runInNewContext(core+"\n;({makeStock,rep,stats})",{console});
const initial=JSON.parse(fs.readFileSync(process.argv[3],"utf8"));
const raw=lib.makeStock(),history=[];
let w=initial.word;
function actualbad(w){let B=[];raw.rows.forEach((r,i)=>{if(!r.some(([v,b])=>w[v]===b))B.push(i)});return B}
if(actualbad(w).length!==initial.bad)throw Error("fixed actual plateau mismatch");
for(let j=0;j<=initial.bad;j++){
  const before=actualbad(w),s0=lib.stats(raw,w),r=lib.rep(raw,w,4),s1=lib.stats(raw,r.word);
  history.push({round:j+1,before:before.length,beforeBad:before,after:r.bad.length,afterBad:r.bad,initialQ1:s0.q1,initialE:s0.E,initialEc:s0.Ec,h:r.h,paired:r.pairedRows,pairedOld1:r.pairedOld1,U1:r.U1,boundary:r.boundary,coarseMargin:r.coarseMargin,boundaryMargin:r.boundaryMargin,trialSum:r.trialSum,segments:r.trials.length,positive:r.positive.length,positiveGain:r.positive.reduce((s,x)=>s+x[1],0),accepted:r.accepted.length,acceptedGain:r.accepted.reduce((s,x)=>s+x[1],0),acceptedFlips:r.accepted.reduce((s,x)=>s+x[2].length,0),afterQ1:s1.q1,afterE:s1.E,afterEc:s1.Ec,stages:r.stages});
  w=r.word;if(r.bad.length>=before.length||r.bad.length===0)break;
}
console.log(JSON.stringify({n:raw.n,m:raw.m,L:4,history,finalWord:w,finalBad:actualbad(w)}));
