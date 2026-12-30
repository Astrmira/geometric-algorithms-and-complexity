
function classifyFacetBank(E,U,endpoint){
 let stats={polytopes:0,poles:0,allCovered:0,bad:0,minHist:{},goodMinHist:{},badPolys:0,nonUnitCovered:0,faceCheck:0,ridgeCheck:0};let B={}; 
 for(let [id,F] of E){assert(F.length>=5&&new Set(F).size===F.length&&F.every(m=>pc(m)===4),'facet list');let triangles=new Set,edges=new Set;for(let m of F){let A=Array.from({length:9},(_,i)=>i).filter(i=>m>>i&1);for(let J of C(4,3))triangles.add(mask(J.map(i=>A[i])));for(let J of C(4,2))edges.add(mask(J.map(i=>A[i])));}
 assert(triangles.size===2*F.length&&9-edges.size+triangles.size-F.length===0,'3-sphere f relation');for(let t of triangles){assert(F.filter(m=>(t&m)===t).length===2,'ridge incidence');stats.ridgeCheck++;}
 let polyBad=false;for(let pole=0;pole<9;pole++){let old=Array.from({length:9},(_,i)=>i).filter(i=>i!==pole),min=10,good=0;
 for(let J of C(8,5)){let A=J.map(j=>old[j]),n=0,b=0,ff=[];for(let [i,T] of U.F.entries()){let v=mask(T.map(j=>A[j]));if(triangles.has(v)){n++;b|=1<<i;ff.push(v);}}let common=ff.length===3&&(pc(ff.reduce((a,b)=>a&b))===2);let ok=n<=2||common;assert(ok===U.R[b].ok,'simple classification equivalence');stats.faceCheck++;min=Math.min(min,n);if(ok)good++;}
 stats.poles++;stats.minHist[min]=(stats.minHist[min]||0)+1;if(good){stats.allCovered++;stats.goodMinHist[min]=(stats.goodMinHist[min]||0)+1;if(id==='r355'||id==='r356')stats.nonUnitCovered++;}else{stats.bad++;polyBad=true;}
 }
 if(polyBad)stats.badPolys++;stats.polytopes++;if(endpoint.id===id)B={F,triangles};
 }
 // Negative abstract endpoint-compatible bank for one residual pointed type.
 let ids=Array.from({length:9},(_,i)=>i).filter(i=>i!==endpoint.pole),newMask=t=>mask(ids.map((x,j)=>t>>x&1?j:-1).filter(j=>j>=0));let FF=[...B.triangles].filter(t=>!(t>>endpoint.pole&1)).map(newMask).sort((a,b)=>a-b);
 assert(JSON.stringify(FF)===JSON.stringify(endpoint.F),'negative bank triangles');let TT=B.F.filter(t=>!(t>>endpoint.pole&1)).map(newMask),lookup=new Map(FF.map((t,i)=>[t,U.paths[endpoint.ans[i]]])),covered=0,endpointChecks=0;
 function local(x,t){let b=0,j=0;for(let i=0;i<8;i++)if(t>>i&1){b|=((x>>i&1)<<j);j++;}return b;}
 for(let J of C(8,5)){let M=mask(J),H=FF.filter(t=>(M&t)===t);for(let x=0;x<32;x++){let X=mask(J.filter((_,j)=>x>>j&1));assert(H.some(t=>lookup.get(t)>>local(X,t)&1),'abstract every selection contains a rainbow triple');covered++;}}
 for(let t of TT){let J=Array.from({length:8},(_,i)=>i).filter(i=>t>>i&1),H=FF.filter(m=>(m&t)===m);assert(H.length===4,'tetra all faces');let ok=false;for(let x=0;x<16;x++){let X=mask(J.filter((_,j)=>x>>j&1));if(H.every(m=>lookup.get(m)>>local(X,m)&1))ok=true;endpointChecks++;}assert(ok,'abstract common endpoint code exists');}
 return {stats,negative:{id:endpoint.id,pole:endpoint.pole,covered,endpointChecks,tetra:TT.length,triangles:FF.length}};
}