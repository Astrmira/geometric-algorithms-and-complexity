"use strict";
function ck(v,m){if(!v)throw Error(m)}
let C={tiePairs:0,tieInv:0,cellMonotone:0,queryCells:0,partialRemoved:0,pairs:0,privateBefore:0,privateAfter:0,removedMarks:0,commonMarks:0,domainChecks:0,robustBefore:0,disjointPairs:0};
function tieControl(){let P=Array.from({length:77},(_,i)=>({i,x:(17*i+3)%11,y:(13*i+7)%9}));let X=[...P].sort((a,b)=>a.x-b.x||a.y-b.y||a.i-b.i),Y=[...P].sort((a,b)=>a.y-b.y||a.x-b.x||a.i-b.i);let xr=new Map(X.map((p,i)=>[p.i,i])),yr=new Map(Y.map((p,i)=>[p.i,i]));for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let a=P[i],b=P[j],q=(xr.get(i)-xr.get(j))*(yr.get(i)-yr.get(j))<0,inv=(a.x-b.x)*(a.y-b.y)<0;ck(q===inv,'tie orders exactly strict inversion');C.tiePairs++;if(q)C.tieInv++}}
tieControl();
let q=26,m=14,n=q*m,P=[];
for(let r=0;r<q;r++)for(let j=0;j<m;j++){let high=j%2,cl=(r+high)%q,yr=cl*m+(high?0:m/2)+Math.floor(j/2),xr=r*m+j;P.push({id:xr,x:xr,y:yr,row:r,col:cl})}
ck(new Set(P.map(p=>p.y)).size===n,'stock permutation')
let cells=[];for(let r=0;r<q;r++){cells.push([r,r]);if(r+1<q)cells.push([r,r+1])}
let ci=new Map(cells.map(([r,c],i)=>[r+'/'+c,i]));for(let p of P)p.cell=ci.get(p.row+'/'+p.col)??-1;
for(let i=0;i<cells.length;i++)for(let j=i+1;j<cells.length;j++){ck(cells[i][0]<=cells[j][0]&&cells[i][1]<=cells[j][1],'weak chain');C.cellMonotone++}
let seeds=0x9d9138a;function rng(){seeds=(Math.imul(seeds,1664525)+1013904223)>>>0;return seeds}function int(k){return rng()%k}
function make(l,u,c,d,sl,b,tag){return {l,u,c,d,sl,b,tag}}
let Q=[];
for(let i=0;i<145;i++){let a=int(q-10),b=Math.min(q-1,a+7+int(12)),c=Math.max(0,a-2+int(4)),d=Math.min(q-1,b-2+int(4));if(d<c+3)d=c+3;Q.push(make(a*m+int(5),Math.min(n-1,(b+1)*m-1-int(5)),c*m+int(5),Math.min(n-1,(d+1)*m-1-int(5)),[9,10,11][int(3)],m*(int(12)-3),'random'))}
// nonvacuous disjoint domain pair sharing one rank row across its two cell types
Q.push(make(0,13*m-1,0,12*m-1,10,2*m,'left-domain'),make(10*m,n-1,12*m,n-1,10,3*m,'right-domain'));
function prepare(Q){Q.trace=P.map(p=>p.x>=Q.l&&p.x<=Q.u&&p.y>=Q.c&&p.y<=Q.d&&10*p.y<Q.sl*p.x+Q.b);
 Q.valid=cells.map(([r,c])=>r*m>=Q.l&&(r+1)*m-1<=Q.u&&c*m>=Q.c&&(c+1)*m-1<=Q.d);
 let idx=Q.valid.map((v,i)=>v?i:-1).filter(i=>i>=0);Q.i0=idx.length?idx[0]:-1;Q.i1=idx.length?idx.at(-1):-1;for(let i=0;i<cells.length;i++)ck(Q.valid[i]===(idx.length>0&&i>=Q.i0&&i<=Q.i1),'fully-contained cells contiguous');
 Q.mark=P.filter(p=>p.cell>=0&&Q.trace[p.id]&&Q.valid[p.cell]);C.partialRemoved+=P.filter(p=>p.cell>=0&&Q.trace[p.id]&&!Q.valid[p.cell]).length;C.queryCells+=idx.length;
 let row=new Map(),col=new Map();for(let p of Q.mark){row.set(p.row,(row.get(p.row)||0)+1);col.set(p.col,(col.get(p.col)||0)+1)}Q.maxRow=Math.max(0,...row.values());Q.maxCol=Math.max(0,...col.values());return Q}
Q=Q.map(prepare).filter(x=>x.mark.length>=20);
let maxBefore=0,maxAfter=0,maxRatio=0,example=null;
function switches(A){let n=0;for(let i=1;i<A.length;i++)if(A[i].t!==A[i-1].t)n++;return n}
for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){
 let a=Q[i],b=Q[j],l=Math.max(a.i0,b.i0),h=Math.min(a.i1,b.i1),removed=new Set();
 if(l<=h){removed.add(cells[l][0]);removed.add(cells[h][0])}else{C.disjointPairs++;let A=a.i1<b.i0?a:b,B=A===a?b:a;if(cells[A.i1][0]===cells[B.i0][0])removed.add(cells[A.i1][0])}
 let marks=[];for(let [f,o,t] of [[a,b,0],[b,a,1]])for(let p of f.mark)if(!o.trace[p.id])marks.push({p,t});
 marks.sort((a,b)=>a.p.row-b.p.row||a.p.y-b.p.y||a.p.x-b.p.x||a.p.id-b.p.id);
 let cut=marks.filter(x=>!removed.has(x.p.row)),before=switches(marks),after=switches(cut),e=removed.size*Math.max(a.maxRow,b.maxRow);
 let removedA=a.mark.filter(p=>removed.has(p.row)).length,removedB=b.mark.filter(p=>removed.has(p.row)).length;ck(removedA<=removed.size*a.maxRow&&removedB<=removed.size*b.maxRow,'exception weight per side');
 C.pairs++;C.privateBefore+=before;C.privateAfter+=after;C.removedMarks+=marks.length-cut.length;maxBefore=Math.max(maxBefore,before);maxAfter=Math.max(maxAfter,after);
 // in any common retained chain cell, both clipped domains contain the full cell, so exact boundary comparison applies
 for(let z of cut){let p=z.p;if(l<=h&&p.cell>=l&&p.cell<=h){C.commonMarks++;ck(a.valid[p.cell]&&b.valid[p.cell],'common-cell both domains');ck(p.x>=a.l&&p.x<=a.u&&p.y>=a.c&&p.y<=a.d&&p.x>=b.l&&p.x<=b.u&&p.y>=b.c&&p.y<=b.d,'actual domain');C.domainChecks++;let va=a.sl*p.x+a.b,vb=b.sl*p.x+b.b;ck(z.t===0?va>vb:vb>va,'true private boundary order')}}
 ck(before<=3,'dominance-cell order no deletion needed');ck(after<=3,'affine common-domain private alternation <= one crossing plus two ends')
 // robust runs of private marks exceeding per-side exception budget cannot all disappear
 let runs=[];for(let z of marks){let last=runs.at(-1);if(last&&last.t===z.t)last.w++;else runs.push({t:z.t,w:1})}let big=runs.filter(x=>x.w>e),rw=[];for(let z of big){let last=rw.at(-1);if(last&&last.t===z.t)last.w+=z.w;else rw.push({...z})}C.robustBefore+=rw.length;ck(rw.length<=after+1,'robust alternating blocks survive deletion');if(before>after&&(!example||before-after>example.before-example.after))example={a:a.tag,b:b.tag,before,after,removedRows:[...removed],removedA,removedB,marksA:a.mark.length,marksB:b.mark.length}
}
ck(C.pairs>0&&C.commonMarks>0&&C.partialRemoved>0,'nonvacuous');
let result={checks:C,stock:{labels:n,rankGrid:q,blockSize:m,chainCells:cells.length,queries:Q.length,maxBefore,maxAfter,removedBoundaryExample:example}};
if(typeof console!=='undefined')console.log(JSON.stringify(result,null,2));result;