'use strict';
const M=require('./tube_index.js');
const assert=(x,m)=>{if(!x)throw Error(m);},eq=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const sort=A=>[...A].sort((a,b)=>a-b),bi=BigInt,sg=z=>z<0n?-1:z>0n?1:0;
let tot={charts:0,anchors:0,cutCoordinates:0,irrationalCuts:0,cells:0,competitorCellChecks:0,equalityCells:0,strictPossibleNotSure:0,testedQueries:0,exactRanks:0,fullPrefixes:0,prefixFallbacks:0,outside:0};
let banks=[
 {P:[[0,0],[1,1],[1,-1],[5,1],[-4,0],[10,-2],[-5,3],[0,0]],o:[0,0],u:[1,0],r:1,d:1},
 {P:Array.from({length:12},(_,i)=>[(7*i+3)%17-8,(3*i*i+2)%19-9,(11*i+1)%13-6,(5*i*i+1)%11-5]),o:[1,-1,2,1],u:[2,1,0,-1],r:7,d:3},
 {P:Array.from({length:11},(_,i)=>[(11*i+1)%19-9,(i*i+2)%17-8,(6*i+1)%13-6,(8*i*i+4)%17-8,(i*i+5)%7-3]),o:[-1,0,1,-3,0],u:[0,2,1,-1,2],r:4,d:1},
 {P:[[0,0],[0,0],[0,1],[0,-1],[2,0],[-2,0]],o:[0,0],u:[3,0],r:0,d:1}];
function independent(T,i,t){
 let pos=[],certain=[],eqn=0;
 for(let j=0;j<T.P.length;j++)if(j!==i){
  let d=T.P[j].map((x,h)=>x-T.P[i][h]),dd=d.reduce((a,b)=>a+b*b,0n),du=d.reduce((a,b,h)=>a+b*T.u[h],0n),Z=T.g*dd-du*du;
  let G=T.g*T.D*T.D,k2=4n*T.R*T.R*Z,f=M.sub(T.F[j],T.F[i]),A=f[1],B=f[2];
  let sign=M.polySign(f,t),sq=M.polySign([G*A*A,2n*G*A*B,G*B*B-k2],t);
  let p=sign<0?-1:sq,c=sign>0?1:-sq;
  if(!p||!c)eqn++;
  if(p<0||!p&&j<i)pos.push(j);if(c<0||!c&&j<i)certain.push(j);}
 return{pos,certain,eqn};}
function brute(T,Q,m){let D=T.P.map(p=>p.reduce((a,x,h)=>a+(x*bi(m)-bi(Q[h]))**2n,0n));return D.map((_,i)=>i).sort((i,j)=>sg(D[i]-D[j])||i-j);}
for(let b of banks){let A=b.P.map((_,i)=>i),T=M.build(b.P,{origin:b.o,slope:b.u},A,b.r,b.d);tot.charts++;tot.anchors+=A.length;
 for(let i of A){let C=T.charts.get(i);tot.cutCoordinates+=C.cuts.length;tot.irrationalCuts+=C.cuts.filter(c=>c.type).length;
 for(let z of M.cutCells(C.cuts)){let t=z.pt,s=M.eventSlot(C.cuts,t),e=independent(T,i,t),P=sort(M.listAt(C.possible,s)),U=sort(M.listAt(C.uncertain,s)),Cset=new Set(e.certain);
 assert(eq(P,e.pos)&&eq(U,e.pos.filter(j=>!Cset.has(j)))&&C.pc[s]===P.length&&C.cc[s]===e.certain.length,'all-cell independent oracle');
 tot.cells++;tot.competitorCellChecks+=A.length-1;tot.strictPossibleNotSure+=U.length;if(e.eqn)tot.equalityCells++;}
 }
 let g=b.u.reduce((s,v)=>s+v*v,0);for(let z=0;z<171;z++){let m=12*g,tt=z%37-18,v=b.u.map((_,j)=>((z*(j+1)+2*j)%19)-9);
 let bit=v.reduce((s,x,j)=>s+x*b.u[j],0),noise=v.map((x,j)=>(g*x-bit*b.u[j])*(z%5===0?6:1));
 if(z%3===0)noise.fill(0);let Q=b.u.map((v,i)=>m*b.o[i]+tt*v*g+noise[i]),want=brute(T,Q,m);
 let got=M.query(T,Q,m);if(!got.inside){tot.outside++;continue;}tot.testedQueries++;
 for(let i of A){let ans=M.query(T,Q,m,i),r=want.indexOf(i)+1,U=ans.uncertain(),P=ans.possible();assert(ans.low<=r&&r<=ans.high,'interval');
 assert(ans.exactRank()===r&&ans.reads()<=(U.length?U.length+1:0),'selective rank');tot.exactRanks++;
 for(let k of [1,Math.min(3,A.length),A.length]){let rr=M.query(T,Q,m,i),a=rr.prefix(k);
 if(k<=r){assert(a.certified&&eq(a.ids,want.slice(0,k)),'certified prefix');assert(rr.reads()<=P.length+1,'prefix costs');}
 else{assert(!a.certified&&a.rank===r,'prefix not laundered');let f=rr.prefix(k,true);assert(f.full&&eq(f.ids,want.slice(0,k)),'fallback');tot.prefixFallbacks++;}
 tot.fullPrefixes++;}}
 }
}
let N=161,D=7,P=Array.from({length:N},(_,i)=>[14*i,...Array.from({length:D-1},(_,j)=>(i*(j+2)+j)%5-2)]),A=P.map((_,i)=>i).filter(i=>i%8===0);
let T=M.build(P,{origin:Array(D).fill(0),slope:[1,...Array(D-1).fill(0)]},A,3),exp={sites:N,dimension:D,anchors:A.length,storedIntervals:[...T.charts.values()].reduce((s,c)=>s+c.storedIntervals,0),queries:0,rank12WithoutSiteReads:0,exactTop1Reads:0,exactRankReads:0,maxReadsTop1:0,fullScanSiteDistances:0,candidateCountHistogram:{},uncertainCountHistogram:{}};
for(let z=0;z<1600;z++){let den=3,q=[(47*z+11)%(14*(N-1)*den),...Array.from({length:D-1},(_,j)=>(z*(j+1)+j)%5-2)],r=M.query(T,q,den),truth=brute(T,q,den);
 assert(r.inside&&r.reads()===0,'bench domain');let uc=r.uncertain().length,pc=r.possible().length;
 exp.queries++;if(r.high<=12)exp.rank12WithoutSiteReads++;exp.uncertainCountHistogram[uc]=(exp.uncertainCountHistogram[uc]||0)+1;exp.candidateCountHistogram[pc]=(exp.candidateCountHistogram[pc]||0)+1;
 assert(r.exactRank()===truth.indexOf(r.id)+1,'bench rank');exp.exactRankReads+=r.reads();let rr=M.query(T,q,den),picked=rr.prefix(1);
 assert(picked.certified&&picked.ids[0]===truth[0],'bench top1');exp.exactTop1Reads+=rr.reads();exp.maxReadsTop1=Math.max(exp.maxReadsTop1,rr.reads());exp.fullScanSiteDistances+=N;}
let m=23,L=Array.from({length:m+1},(_,i)=>Array.from({length:m+1},(_,j)=>Number(i>0&&i===j)*8)),K=M.build(L,{origin:L[0],slope:[1,...Array(m).fill(0)]},[0],5),bad=M.query(K,L[0]);
assert(bad.low===1&&bad.high===m+1&&bad.uncertain().length===m,'joint-impossibility negative');
let tie=M.build([[1,1],[0,0],[1,-1]],{origin:[0,0],slope:[1,0]},[1],1);
let a=M.query(tie,[0,1]),b=M.query(tie,[0,-1]);assert(a.high===2&&a.exactRank()===2&&b.exactRank()===1&&a.possible().includes(0)&&!a.possible().includes(2),'possible tangent equality distinguishes IDs');
console.log(JSON.stringify({complete:true,small:tot,orderedTube:exp,orthogonalNegative:{rivals:m,tubeRadius:5,actualWorstRank:2,certifiedUpperRank:bad.high},boundary:{lowerIDTangentCanOutrank:true,higherIDTangentCannotOutrank:true}},null,2));
