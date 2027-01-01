function auditRP2(){
 const F=["123","126","135","145","146","234","245","256","346","356"];
 const n=17,k=11;
 const cols=Array.from({length:n},(_,i)=>Array.from({length:k},(_,r)=>r===10?(i===16?1:-1):i<6?(F[r].includes(String(i+1))?0:-1):i===6+r?17:0));
 function req(x,msg){if(!x)throw Error(msg)}
 function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){let c=a%b;a=b;b=c}return a}
 function rank(cs){let a=Array.from({length:k},(_,r)=>cs.map(i=>BigInt(cols[i][r])));let rr=0;for(let c=0;c<cs.length&&rr<k;c++){let j=rr;while(j<k&&a[j][c]===0n)j++;if(j===k)continue;[a[j],a[rr]]=[a[rr],a[j]];for(let i=rr+1;i<k;i++){if(a[i][c]===0n)continue;let p=a[rr][c],q=a[i][c];for(let d=c;d<cs.length;d++)a[i][d]=p*a[i][d]-q*a[rr][d];let g=0n;for(let d=c;d<cs.length;d++)g=gcd(g,a[i][d]);if(g>1n)for(let d=c;d<cs.length;d++)a[i][d]/=g}rr++}return rr}
 const faceMasks=F.map(s=>[...s].reduce((m,c)=>m|(1<<(Number(c)-1)),0));
 const full=[],hist={},ranks={},linkDegrees={},facetEdgeCounts={};let checks=0;
 for(const f of F)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let e=f[i]+f[j];facetEdgeCounts[e]=(facetEdgeCounts[e]||0)+1}
 req(Object.keys(facetEdgeCounts).length===15&&Object.values(facetEdgeCounts).every(x=>x===2),"edge count");
 for(let v=1;v<=6;v++){let adj={};for(const f of F.filter(s=>s.includes(String(v)))){let w=[...f].filter(c=>c!==String(v));(adj[w[0]]??=[]).push(w[1]);(adj[w[1]]??=[]).push(w[0])}let vs=Object.keys(adj),seen=new Set([vs[0]]),q=[vs[0]];for(let j=0;j<q.length;j++)for(const w of adj[q[j]])if(!seen.has(w)){seen.add(w);q.push(w)}req(vs.length===5&&seen.size===5&&vs.every(w=>adj[w].length===2),"vertex link");linkDegrees[v]=vs.length}
 for(let sm=1;sm<64;sm++){
   let xs=Array.from({length:6},(_,i)=>(sm>>i)&1),t=xs.reduce((a,b)=>a+b,0);
   let w=[...xs.map(x=>17*x),...faceMasks.map(f=>xs.reduce((a,x,i)=>a+x*(1-((f>>i)&1)),0)),22*t];
   req(w.reduce((a,b)=>a+b,0)===44*t,"depend weights sum"); checks++;
   for(let r=0;r<k;r++){req(w.reduce((a,b,i)=>a+b*cols[i][r],0)===0,"depend row");checks++}
   let cs=w.map((x,i)=>x?i:-1).filter(i=>i>=0), rr=rank(cs),def=faceMasks.filter(f=>(sm&~f)===0).length;
   req(rr===k-def,"rank defect");checks++;hist[def]=(hist[def]||0)+1;ranks[rr]=(ranks[rr]||0)+1;
   if(rr===k)full.push(cs.reduce((x,i)=>x|(1<<i),0));
 }
 const aux=((1<<17)-1)^63;let nonsp=0,sp=0;
 const signedPoints=[...Array.from({length:10},(_,r)=>[r,1]),[10,1],...Array.from({length:10},(_,r)=>[r,-1])];
 const actualTraceMasks=[];let strictMargin=Infinity;
 for(const [r,sgn] of signedPoints){let M=0;for(let i=0;i<n;i++){let dot=sgn*cols[i][r],strictPower20=2*dot-1;req((dot<=0)===(strictPower20<0),'closed vs strict actual ball incidence');checks++;strictMargin=Math.min(strictMargin,Math.abs(strictPower20));if(dot<=0)M|=1<<i}actualTraceMasks.push(M)}
 req(new Set(actualTraceMasks).size===21,'distinct maximal masks');
 for(let J=0;J<(1<<n);J++){let physical=full.some(S=>(S&J)===S),pred=(J&aux)===aux && !faceMasks.some(f=>((J&63)&~f)===0);req(physical===pred,"subset exact");req(actualTraceMasks.some(S=>(J&S)===J)===!physical,'finite ball trace nerve');checks+=2;if(physical)sp++;else nonsp++}
 const norm2=cols.map(c=>c.reduce((a,x)=>a+x*x,0));req(norm2.every(x=>x>0&&x<400),"actual center noise guard");
 return {F,n,k,cols,norm2,rankDefectHistogram:hist,rankHistogram:ranks,positiveDependenceFullRankSupports:full.length,positiveSpanningSubsets:sp,nonspanningSubsetsIncludingEmpty:nonsp,vertexLinks:linkDegrees,actualTraceMasks,strictPowerMarginTimes20:strictMargin,checks}
}

console.log(JSON.stringify(auditRP2(),null,2));
