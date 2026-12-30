function restrictRadial(S,I){let W=new Set(I);return {P:S.P,layers:S.layers.map(L=>({s:L.s,labels:L.labels.filter(i=>W.has(i))})).filter(L=>L.labels.length)};}
function liftedSmallCircuit(P,I,m,useGamma){
 let R=I.map(i=>{let s=(m>>i&1)?1n:-1n;return P[i].concat([-dot(P[i],P[i]),1n]).map(x=>s*x);});if(useGamma)R.push([0n,0n,0n,1n,0n]);let J=[...C(5,R.length-1)].find(J=>R.some((_,i)=>determinant(R.filter((_,k)=>k!==i).map(r=>J.map(q=>r[q])))!==0n));assert(J,'minimal lifted rank');let w=R.map((_,i)=>(i%2?-1n:1n)*determinant(R.filter((_,k)=>k!==i).map(r=>J.map(q=>r[q]))));if(w[0]<0n)w=w.map(x=>-x);w=primitiveRow(w);assert(w.every(x=>x>0n)&&[0,1,2,3,4].every(k=>R.reduce((z,r,i)=>z+w[i]*r[k],0n)===0n),'literal strictly positive lifted circuit');return w.map(String);
}
function labelMinimalMain(P0,bank0,scale){
 let S=generalStock(P0,[0,0,0]),SC=generalStock(scale.S,scale.o),hist={},stats={deletion:0,explicitMinimal:0,radialWeights:[0,0],liftedWeights:[0,0],twoSidedAbsent:0,ordinaryOrientationOnly:0,fullTwoSidedAbsent:0,fullOutsideOnly:0},records=[];
 for(let m0 of bank0.negative){let m=m0[0],K=P0.map((_,i)=>i).filter(i=>m>>i&1),I=P0.map((_,i)=>i),feasible=(I,T=S)=>clipDirection(generalRows(restrictRadial(T,I),K).rows,false).yes;
 for(let j=0;j<I.length;){let J=I.filter((_,k)=>k!==j);stats.deletion++;if(!feasible(J))I=J;else j++;}
 assert(I.length<=6&&I.length>=2&&!feasible(I)&&!feasible(I,SC),'minimal label support <=6 and both radial origins impossible');
 for(let i of I){let J=I.filter(j=>j!==i);assert(feasible(J)&&feasible(J,SC),'every one-label-deleted request feasible at both origins');stats.explicitMinimal+=2;}
 let fullG=generalRows(S,K);assert(fullG.total===fullG.rows.length,'no duplicate row before unsigned slope filtering');let fullUnsigned=clipDirection(fullG.rows.filter((_,j)=>fullG.meta[j].t!==1),false).yes;if(fullUnsigned)stats.fullOutsideOnly++;else stats.fullTwoSidedAbsent++;let out=[],useGamma=null;
 for(let [k,T]of [S,SC].entries()){let G=generalRows(restrictRadial(T,I),K);assert(G.total===G.rows.length,'no duplicate row before unsigned slope filtering');let U=G.rows.filter((_,j)=>G.meta[j].t!==1),unsigned=clipDirection(U,false).yes;if(useGamma===null)useGamma=unsigned;else assert(useGamma===unsigned,'two-sided orientation invariant');
 let D=positiveDependence(G.rows),w=liftedSmallCircuit(T.P,I,m,unsigned);assert(D.I.length<=4&&D.I.every(i=>G.meta[i].labels.every(j=>I.includes(j))),'radial small cert uses only minimal labels');stats.radialWeights[k]+=D.w.length;stats.liftedWeights[k]+=w.length;out.push({radial:D.I.map(i=>[G.meta[i].t,...G.meta[i].labels]),rw:D.w,lw:w});}
 if(useGamma){stats.ordinaryOrientationOnly++;assert(I.length<=5,'positive-gamma circuit uses at most five labels');}else stats.twoSidedAbsent++;
 let key=I.length+':'+(useGamma?'gamma':'two-sided');hist[key]=(hist[key]||0)+1;records.push({m,I,useGamma,fullUnsigned,origins:out});
 }
 let fullT=new Set(records.filter(r=>!r.fullUnsigned).map(r=>r.m)),oriented=new Set(records.filter(r=>r.fullUnsigned).map(r=>r.m)),S0=new Set(bank0.T);let safe=[];for(let K of C(16,5)){let Q=[...C(5,3)].map(J=>mask(J.map(i=>K[i])));if(Q.every(t=>!S0.has(t)))safe.push({m:mask(K),intrinsic:Q.filter(t=>fullT.has(t)).length,orientation:Q.filter(t=>oriented.has(t)).length});}
 return {hist,stats,records,safe};
}