"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)},B=BigInt,abs=x=>x<0n?-x:x;
const fastgcd=(a,b)=>{a=abs(a);b=abs(b);if(a===0n)return b;if(b===0n)return a;if((b&(b-1n))===0n){let t=a&(-a);return t<b?t:b}if((a&(a-1n))===0n){let t=b&(-b);return t<a?t:a}while(b){let x=a%b;a=b;b=x}return a};
const gcd=(a,b)=>{let g=fastgcd(a,b);assert(g!==0n&&a%g===0n&&b%g===0n,'exact gcd divisor');return g};
class Q{constructor(a,b=1n){a=B(a);b=B(b);assert(b!==0n);if(b<0n){a=-a;b=-b}let g=gcd(a,b);this.a=a/g;this.b=b/g} add(y){y=q(y);return q(this.a*y.b+y.a*this.b,this.b*y.b)}sub(y){return this.add(q(y).neg())}mul(y){y=q(y);return q(this.a*y.a,this.b*y.b)}div(y){y=q(y);return q(this.a*y.b,this.b*y.a)}neg(){return q(-this.a,this.b)}abs(){return q(abs(this.a),this.b)}pow(n){return q(this.a**B(n),this.b**B(n))}cmp(y){y=q(y);let z=this.a*y.b-y.a*this.b;return z<0n?-1:z>0n?1:0}eq(y){return this.cmp(y)===0}str(){return this.a+"/"+this.b}}
const q=(a,b=1n)=>a instanceof Q?a:new Q(a,b),add=(a,b)=>a.map((v,i)=>v.add(b[i])),sub=(a,b)=>a.map((v,i)=>v.sub(b[i])),scale=(a,c)=>a.map(v=>v.mul(c)),dot=(a,b)=>a.reduce((s,v,i)=>s.add(v.mul(b[i])),q(0)),norm=a=>dot(a,a),v=(...a)=>a.map(x=>q(x)),dyad=b=>q(1n,1n<<B(b)),max=(a,b)=>a.cmp(b)>=0?a:b;


const A=assert,range=n=>Array.from({length:n},(_,i)=>i),vecEq=(a,b)=>a.every((x,i)=>x.eq(b[i]));
const cross=(a,b)=>[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];
const d2=(a,b)=>norm(sub(a,b));


const min=(a,b)=>a.cmp(b)<=0?a:b,comb=(n,k)=>{let a=[];function f(s,I){if(I.length===k){a.push(I);return}for(let i=s;i<=n-(k-I.length);i++)f(i+1,[...I,i])}f(0,[]);return a};
function det(M){if(M.length===0)return q(1);if(M.length===1)return M[0][0];return M[0].reduce((s,x,j)=>s.add(x.mul(det(M.slice(1).map(r=>r.filter((_,k)=>k!==j)))).mul(j%2?-1:1)),q(0))}
function solve(M,b){let D=det(M);assert(!D.eq(0));return range(M.length).map(j=>det(M.map((r,i)=>r.map((x,k)=>k===j?b[i]:x))).div(D))}
const gram=rows=>rows.map(a=>rows.map(b=>dot(a,b)));
let result={models:[],independentRowChecks:0,actualLargeBallQueries:0,actualLargePowerChecks:0,nearzeroRankChecks:0,rankPlateauRepairs:0,exactRepairNormChecks:0,boundaryDiskPowerChecks:0,strictSideChecks:0,noncollinearBoundaryReps:0,collinearBoundaryReps:0,closedExactBoundary:0,robustPlaneCarriers:0,planeLabelIncidences:0,lineCarriers:0,lineLabelIncidences:0,throughQPartitionChecks:0,allSampleSubsets:0,facetLabelIncidencesTotal:0,edgeLabelIncidencesTotal:0,expectedFacetIncidence:"",expectedFacetLower:"",expectedEdgeIncidence:"",expectedEdgeLower:"",negativeAbsoluteRadius:0};
function rowBound(P){let rows=P.map(p=>[q(1),...p]),K=rows.reduce((s,l)=>max(s,l.reduce((a,x)=>a.add(x.abs()),q(0))),q(1)),b0=q(1);for(let r=1;r<=Math.min(4,P.length);r++)for(let I of comb(P.length,r)){let D=det(gram(I.map(i=>rows[i])));if(D.cmp(0)>0){b0=min(b0,min(D,q(1)).div(K.mul(2).pow(r-1)));result.independentRowChecks++}else assert(D.eq(0),'Gram determinant nonnegative')}return {rows,K,b0,F:K.mul(8).div(b0)}}
function basis(rows,I){let B=[];for(let i of I){if(B.length===4)break;let J=[...B,i];if(det(gram(J.map(j=>rows[j]))).cmp(0)>0)B=J}return B}
function repr(P,cond,c,R2,closed){let {rows,K,b0,F}=cond,gs=P.map(p=>d2(p,c).sub(R2)),hit=gs.map(x=>closed?x.cmp(0)<=0:x.cmp(0)<0);result.actualLargeBallQueries++;result.actualLargePowerChecks+=P.length;result.closedExactBoundary+=gs.filter(x=>x.eq(0)).length;if(hit.every(x=>x===hit[0]))return;
 let s=c.reduce((a,x)=>max(a,x.abs()),q(0)),t=norm(c).sub(R2),w=[t.div(s),...scale(c,q(-2).div(s))],E=P.reduce((a,p)=>max(a,norm(p).div(s)),q(0));assert(E.mul(F.pow(4)).cmp(b0.div(4))<0,'quantitative radius threshold');
 let sets=range(5).map(j=>range(P.length).filter(i=>dot(rows[i],w).abs().cmp(E.mul(F.pow(j)))<=0)),bs=sets.map(I=>basis(rows,I));assert(bs.every(I=>I.length<=3));result.nearzeroRankChecks+=5;let j=range(4).find(j=>bs[j].length===bs[j+1].length);assert(j!==undefined);let I=bs[j],v0=v(0,0,0,0);if(I.length){let rs=I.map(i=>rows[i]),a=solve(gram(rs),rs.map(l=>dot(l,w)));for(let k=0;k<rs.length;k++)v0=add(v0,scale(rs[k],a[k]));assert(norm(v0).cmp(E.mul(F.pow(j)).pow(2).mul(3).div(b0.pow(2)))<=0,'explicit min norm projection')}
 let w2=sub(w,v0),zeros=range(P.length).filter(i=>dot(rows[i],w2).eq(0));assert(sets[j+1].every(i=>zeros.includes(i))&&norm(w2).cmp(0)>0);result.rankPlateauRepairs++;result.exactRepairNormChecks++;let n=w2.slice(1),nn=norm(n);assert(nn.cmp(0)>0,'nonconstant mixed representative');let Fcen=w2[0].add(dot(n,c)),pc=sub(c,scale(n,Fcen.div(nn))),diskR2=R2.sub(Fcen.pow(2).div(nn));
 for(let i=0;i<P.length;i++){let f=dot(rows[i],w2);if(!f.eq(0)){assert((f.cmp(0)<0)===hit[i],'strict halfspace sign');result.strictSideChecks++}else{let g=d2(P[i],pc).sub(diskR2);assert(g.eq(gs[i]),'actual planar disk power equality');assert((closed?g.cmp(0)<=0:g.cmp(0)<0)===hit[i]);result.boundaryDiskPowerChecks++}}
 if(zeros.length>=2){let aa=zeros[0],bb=zeros[1],d=sub(P[bb],P[aa]);if(zeros.some(i=>norm(cross(d,sub(P[i],P[aa]))).cmp(0)>0))result.noncollinearBoundaryReps++;else result.collinearBoundaryReps++}
}
let P=[];for(let i=0;i<6;i++)P.push(v(i,0,0));for(let x of [0,2,4])for(let y of [1,2])P.push(v(x,y,0));P.push(v(2,1,1),v(2,1,-1));
function largeTests(P,name){let cond=rowBound(P),diam=P.reduce((s,p)=>max(s,norm(p)),q(1)),L=q(1);while(diam.mul(2).div(L).mul(cond.F.pow(4)).cmp(cond.b0.div(8))>=0)L=L.mul(2);let qs=[];
 for(let sg of [-1,1])for(let x of [0,2,4])for(let y of [0,1,2])for(let R2 of [q(1,2),q(1),q(5,2)])qs.push([v(x,y,L.mul(sg)),L.pow(2).add(R2)]);
 for(let sg of [-1,1])for(let x of [0,2,4])for(let z of [0,q(1,2)])qs.push([v(x,L.mul(sg),z),L.pow(2).add(q(3,2))]);
 for(let h of [0,1,2,3,4,5]){let c=v(L,L,L),T=norm(c).sub(L.mul(2*h)).add(q(1,3));qs.push([c,T])}
 for(let [c,R2] of qs)for(let closed of [false,true])repr(P,cond,c,R2,closed);result.models.push({name,N:P.length,Lpower2:L.a.toString(2).length-1,queries:2*qs.length,bLower:cond.b0.str()})
}
largeTests(P,'mixed coplanar and line-degenerate stock');largeTests(P.slice(0,12),'entire planar stock');
const pop=x=>{let c=0;while(x){x&=x-1;c++}return c},mask=I=>I.reduce((s,i)=>s|(1<<i),0),planeKey=(n,c)=>{let arr=[...n,c].map(x=>{assert(x.b===1n);return x.a}),G=arr.reduce((a,b)=>fastgcd(a,b),0n);arr=arr.map(x=>x/G);let first=arr.find(x=>x!==0n);if(first<0n)arr=arr.map(x=>-x);return arr.join(',')};
function sampling(P,k){let n=P.length,planes=new Map();for(let I of comb(n,3)){let [a,b,c]=I.map(i=>P[i]),nn=cross(sub(b,a),sub(c,a));if(norm(nn).eq(0))continue;let cc=dot(nn,a).neg(),K=planeKey(nn,cc);if(!planes.has(K))planes.set(K,{nn,cc})}
 let robust=[],lines=new Map(),lbF=q(0),lbL=q(0),p=q(1,2*k),one=q(1).sub(p);
 function offLine(A,a,b){let d=sub(P[b],P[a]);return A.filter(i=>norm(cross(d,sub(P[i],P[a]))).eq(0))}
 function addLine(E,L,side){let K=L.join(',');if(lines.has(K))return;let excl=[...side,...E.filter(i=>!L.includes(i))];assert(excl.length<3*k/4+1);lines.set(K,{L,exclMask:mask(excl),Lmask:mask(L)});let prob=p.mul(q(1).sub(one.pow(L.length-1))).mul(one.pow(excl.length));lbL=lbL.add(prob.mul(L.length));result.lineCarriers++;result.lineLabelIncidences+=L.length}
 for(let {nn,cc} of planes.values()){let vals=P.map(x=>dot(nn,x).add(cc)),E=range(n).filter(i=>vals[i].eq(0));if(E.length<k/2)continue;let L=[];for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){let Z=offLine(E,E[i],E[j]);if(Z.length>L.length)L=Z}for(let sg of [-1,1]){let side=range(n).filter(i=>vals[i].cmp(0)*sg<0);if(side.length>k/2)continue;
 if(E.length-L.length>=k/4){let triples=[];for(let I of comb(E.length,3)){let J=I.map(i=>E[i]);if(!norm(cross(sub(P[J[1]],P[J[0]]),sub(P[J[2]],P[J[0]]))).eq(0))triples.push(mask(J))}assert(triples.length);robust.push({E,Emask:mask(E),sideMask:mask(side),triples});result.robustPlaneCarriers++;result.planeLabelIncidences+=E.length;
 for(let q0 of E){let groups=[],rest=E.filter(i=>i!==q0);while(rest.length){let a=rest[0],G=offLine(rest,q0,a);groups.push(G);rest=rest.filter(i=>!G.includes(i))}let U=groups.find(g=>g.length>=k/8);if(!U){U=[];for(let g of groups){U.push(...g);if(U.length>=k/8)break}}let V=E.filter(i=>i!==q0&&!U.includes(i));assert(U.length>=k/8&&V.length>=k/8);for(let a of U)for(let b of V)assert(!norm(cross(sub(P[a],P[q0]),sub(P[b],P[q0]))).eq(0));result.throughQPartitionChecks++;lbF=lbF.add(p.mul(q(1).sub(one.pow(U.length))).mul(q(1).sub(one.pow(V.length))).mul(one.pow(side.length)))}
 }else{assert(L.length>=k/4);addLine(E,L,side)}}}
 // A true collinear-only plane y=0, not among noncollinear triple planes.
 let E=range(n).filter(i=>P[i][1].eq(0)),side=range(n).filter(i=>P[i][1].cmp(0)<0);assert(E.length===6);addLine(E,E,side);
 let exF=0n,exL=0n;for(let S=0;S<(1<<n);S++){let s=pop(S),countF=0,countL=0;for(let a of robust)if((a.sideMask&S)===0&&a.triples.some(m=>(m&S)===m))countF+=pop(a.Emask&S);for(let a of lines.values())if((a.exclMask&S)===0&&pop(a.Lmask&S)>=2)countL+=pop(a.Lmask&S);assert(countF<=6*s&&countL<=6*s,'random sample polyhedral incidence bound');let weight=BigInt(2*k-1)**BigInt(n-s);exF+=BigInt(countF)*weight;exL+=BigInt(countL)*weight;result.allSampleSubsets++;result.facetLabelIncidencesTotal+=countF;result.edgeLabelIncidencesTotal+=countL}
 let den=BigInt(2*k)**BigInt(n),EF=q(exF,den),EL=q(exL,den);assert(EF.cmp(lbF)>=0&&EL.cmp(lbL)>=0,'exact event expectation lower');assert(EF.cmp(p.mul(6*n))<=0&&EL.cmp(p.mul(6*n))<=0);result.expectedFacetIncidence=EF.str();result.expectedFacetLower=lbF.str();result.expectedEdgeIncidence=EL.str();result.expectedEdgeLower=lbL.str();
}
sampling(P,8);
function negative(){let L=q(1n<<100n),e=dyad(110),P=[v(0,0,0),v(1,1,e),v(-1,1,e.neg()),v(-1,-1,e),v(1,-1,e.neg())],c=v(0,0,L),R2=L.pow(2).add(1);assert(d2(P[0],c).cmp(R2)<0&&P.slice(1).every(p=>d2(p,c).cmp(R2)>0));assert(vecEq(scale(P.slice(1).reduce(add,v(0,0,0)),q(1,4)),P[0]),'strict interior Radon witness');for(let I of comb(5,4))assert(!det(I.map(i=>[q(1),...P[i]])).eq(0),'general position tetra negative');result.negativeAbsoluteRadius++}
negative();assert(result.rankPlateauRepairs>0&&result.robustPlaneCarriers>0&&result.lineCarriers>0&&result.negativeAbsoluteRadius>0);console.log(JSON.stringify(result,null,2));
