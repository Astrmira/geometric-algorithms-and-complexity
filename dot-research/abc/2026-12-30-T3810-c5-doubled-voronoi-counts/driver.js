
const result=[];for(let {id,raw} of inputs){let R=[];for(let pert of [false,true]){const r=allPairBank(8,pert,raw);R.push(r);
 if(pert){assert(JSON.stringify(r.allTrace)===JSON.stringify(R[0].allTrace),'same full trace catalogue after second-order perturbation');}}
 let r=R[0],P=r.macro.map(a=>a.map(BigInt)),U=r.directions.map(a=>a.map(v=>v.map(BigInt))),all=signedPairCatalog(P,U),q=sliceControl(P,U,all),T=firstOrder2(P,U,all);
 let e=all.stats.orderedCells/2,f=r.rainbow.length-q.vTotal,J=q.jTotal,u=q.uTotal,K=T.stats.K;
 let b2=[...T.T.keys()].sort((a,b)=>a-b);
 assert(2*e+f+2*J-u===r.allTrace.length&&P.length+e+J+K===b2.length,'full layer identities');assert(r.allTrace.length-2*b2.length===f-2*P.length-2*K-u,'difference identity');
 let b2audit=[];for(let z of R){let A=projectedBallCatalog(z.P,2,true);assert(JSON.stringify(A.triples)===JSON.stringify(b2),'all strict actual 2 traces exact');b2audit.push({powers:A.powers,negative:A.negative.length});}
 result.push({id,e,f,J,u,K,b2,b3:r.allTrace,safe5:r.safe5,safe6:r.safe6,slice:q,pair:T.stats,b2audit,stocks:R.map(z=>({pert:z.pert,stats:z.stats,P:z.P,D:z.D,powers:z.powers,negative:z.negative,construct:z.construct}))});
}let moments=[4,5,6,8].map(momentMacro),hulls=[];for(let r of result){let raw=inputs.find(x=>x.id===r.id).raw||macroBank().P,macro=exactHull(raw),physical=r.stocks.map(z=>exactHull(z.P));assert(physical.every(x=>x.h===macro.h+r.u),'exact hull h prime identity');hulls.push({id:r.id,macro,physical});}for(let m of moments){let macro=exactHull(m.macro),physical=[exactHull(m.raw)];assert(physical[0].h===macro.h+m.u,'exact moment hull');hulls.push({id:'moment'+m.n,macro,physical});}return {result,moments,hulls};