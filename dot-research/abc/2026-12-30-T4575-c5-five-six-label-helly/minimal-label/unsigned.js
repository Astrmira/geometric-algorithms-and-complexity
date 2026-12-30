function labelMinimalUnsignedMain(P0,bank0,scale){
 let S=generalStock(P0,[0,0,0]),SC=generalStock(scale.S,scale.o),hist={},stats={deletion:0,explicitMinimal:0,radialWeights:[0,0],liftedWeights:[0,0]},records=[];
 for(let m0 of bank0.negative){let m=m0[0],K=P0.map((_,i)=>i).filter(i=>m>>i&1),I=P0.map((_,i)=>i);
 function G(I,T){let q=generalRows(restrictRadial(T,I),K);assert(q.total===q.rows.length,'no duplicate row before slope filtering for this stock');let ids=q.meta.map((x,i)=>x.t===1?-1:i).filter(i=>i>=0);return {rows:ids.map(i=>q.rows[i]),meta:ids.map(i=>q.meta[i])};}
 let feasible=(I,T=S)=>clipDirection(G(I,T).rows,false).yes;
 assert(!feasible(I),'full stock unsigned absent');for(let j=0;j<I.length;){let J=I.filter((_,k)=>k!==j);stats.deletion++;if(!feasible(J))I=J;else j++;}
 assert(I.length<=6&&I.length>=2&&!feasible(I)&&!feasible(I,SC),'minimal unsigned label support <=6 at both origins');
 for(let i of I){let J=I.filter(j=>j!==i);assert(feasible(J)&&feasible(J,SC),'every one-label-deleted unsigned request feasible at both origins');stats.explicitMinimal+=2;}
 let out=[];for(let [k,T]of [S,SC].entries()){let q=G(I,T),D=positiveDependence(q.rows),w=liftedSmallCircuit(T.P,I,m,false);stats.radialWeights[k]+=D.w.length;stats.liftedWeights[k]+=w.length;out.push({radial:D.I.map(i=>[q.meta[i].t,...q.meta[i].labels]),rw:D.w,lw:w});}
 hist[I.length]=(hist[I.length]||0)+1;records.push({m,I,origins:out});
 }
 return {hist,stats,records};
}