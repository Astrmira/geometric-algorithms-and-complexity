function run(){const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);const det=A=>!A.length?1:A[0].reduce((s,x,j)=>s+(j%2?-1:1)*x*det(A.slice(1).map(row=>row.filter((_,i)=>i!==j))),0);
let seed=917501;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>6)%11-5};let good=0,trials=0,hist={},zeros=0,coordTests=0;while(good<180){trials++;let P=Array.from({length:7},()=>[rnd(),rnd(),rnd()]),V=P.map(p=>[1,...p,dot(p,p)]),b=0,skip=false;for(let j=0;j<7;j++){
let I=[0,1,2,3,4,5,6].filter(i=>j!==i);let u=I.map((i,k)=>(k%2?-1:1)*det(I.filter(x=>x!==i).map(x=>V[x])));if(u.some(x=>!x)){skip=true;break}
for(let k=0;k<5;k++){if(u.reduce((s,x,l)=>s+x*V[I[l]][k],0)!==0)throw Error('nullspace');coordTests++}
if(u.filter(x=>x>0).length===3)b++;
}if(skip)continue;if(!b)throw Error('no balanced circuit');hist[b]=(hist[b]||0)+1;good++}
return {sevenSiteGeneralPositionControls:good,attempts:trials,balancedDeletionCounts:hist,exactCoordinateNullTests:coordTests}
}
if(typeof module!=='undefined'&&!module.parent)console.log(JSON.stringify(run(),null,2));