
function symmetricContactDirectory(input,weak,strict){
 let P=input.t.flatMap((a,i)=>a.map(t=>input.d[i].map(x=>BigInt(x*t)))),R=P.map(x=>[1n,...x]),norm=P.map(p=>dot(p,p)),M=new Map,S=new Set(strict),all=weak.T.filter(t=>!S.has(t)),plane=new Set(weak.planePlus.concat(weak.planeMinus,weak.planeZero));assert(all.every(t=>!plane.has(t)),'weak-only no recession plane');
 let independent=0;
 for(let F of C(16,4)){let D=determinant(F.map(i=>R[i]));if(!D)continue;independent++;let c=Array.from({length:4},(_,k)=>determinant(F.map(i=>R[i].map((x,j)=>j===k?norm[i]:x)))),A=c.map(x=>Q(x,D)),key=A.map(x=>x.join('/')).join(';');if(M.has(key))continue;
 let I=0,Z=0;for(let i=0;i<16;i++){let s=sg((dot(R[i],c)-norm[i]*D)*D);if(s>0)I|=1<<i;else if(!s)Z|=1<<i;}if(pc(I)<=3){let T=all.filter(t=>(t&I)===I&&(t&~(I|Z))===0);if(T.length)M.set(key,{A:A.map(x=>x.map(String)),I,Z,T,positive:pc(I),zero:pc(Z)});}}
 assert([...M.values()].length===7&&[...M.values()].every(r=>r.positive===0&&r.zero===8&&r.T.length===32),'seven eight-contact spheres');assert(all.length===224&&all.every(t=>[...M.values()].filter(r=>r.T.includes(t)).length===1),'unique vertex for every weak-only triple');
 return {strict:strict.length,weak:weak.T.length,extra:all.length,independent,centers:[...M.values()]};
}
