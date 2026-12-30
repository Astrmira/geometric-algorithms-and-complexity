
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(!d)throw Error('zero');if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},ad=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),ng=a=>q(-a[0],a[1]),su=(a,b)=>ad(a,ng(b)),mu=(a,b)=>q(a[0]*b[0],a[1]*b[1]),di=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,eq=(a,b)=>sg(su(a,b))===0,show=a=>a[1]===1n?String(a[0]):String(a[0])+'/'+String(a[1]);
const zero=n=>Array.from({length:n},()=>q(0)),dot=(a,b)=>a.reduce((s,x,i)=>ad(s,mu(x,b[i])),q(0)),va=(a,b)=>a.map((x,i)=>ad(x,b[i])),vs=(a,b)=>a.map((x,i)=>su(x,b[i])),sc=(a,t)=>a.map(x=>mu(x,t)),mm=(A,B)=>A.map(r=>B[0].map((_,j)=>dot(r,B.map(b=>b[j])))),mv=(A,x)=>A.map(r=>dot(r,x)),same=(a,b)=>a.every((x,i)=>eq(x,b[i])),matSame=(a,b)=>a.every((r,i)=>same(r,b[i]));
function solve(A,b){let n=A.length,M=A.map((r,i)=>[...r,b[i]]);for(let j=0;j<n;j++){let k=j;while(k<n&&!sg(M[k][j]))k++;if(k===n)throw Error('singular');[M[j],M[k]]=[M[k],M[j]];let p=M[j][j];M[j]=M[j].map(x=>di(x,p));for(let i=0;i<n;i++)if(i!==j&&sg(M[i][j])){let f=M[i][j];M[i]=M[i].map((x,l)=>su(x,mu(f,M[j][l])));}}return M.map(r=>r[n]);}
function psdRank(A){let M=A.map(r=>r.slice()),rank=0;
 while(M.length){if(M.some((r,i)=>sg(r[i])<0))return{psd:false,rank};let j=M.findIndex((r,i)=>sg(r[i])>0);if(j<0){if(M.some(r=>r.some(sg)))return{psd:false,rank};return{psd:true,rank}}
 [M[0],M[j]]=[M[j],M[0]];for(let r of M)[r[0],r[j]]=[r[j],r[0]];let p=M[0][0];M=M.slice(1).map((r,i)=>r.slice(1).map((x,k)=>su(x,di(mu(r[0],M[0][k+1]),p))));rank++;}
 return{psd:true,rank};}
function monomials(n,k){let a=[[]];for(let i=0;i<n;i++){let old=a.slice();for(let x of old)if(x.length<k)a.push([...x,i]);}return a.sort((a,b)=>a.length-b.length||a.join(',').localeCompare(b.join(',')))}

const tr=A=>A[0].map((_,j)=>A.map(r=>r[j])),mi=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>q(Number(i===j)))),mz=(m,n)=>Array.from({length:m},()=>zero(n)),ms=(A,B)=>A.map((r,i)=>vs(r,B[i])),ma=(A,B)=>A.map((r,i)=>va(r,B[i])),mzero=A=>A.every(r=>!r.some(sg)),solvem=(A,B)=>tr(tr(B).map(b=>solve(A,b))),cat=(A,B)=>A.map((r,i)=>[...r,...B[i]]);
function rank(A){let M=A.map(r=>r.slice()),r=0;for(let j=0;j<M[0].length;j++){let i=r;while(i<M.length&&!sg(M[i][j]))i++;if(i===M.length)continue;[M[i],M[r]]=[M[r],M[i]];let p=M[r][j];M[r]=M[r].map(x=>di(x,p));for(let k=r+1;k<M.length;k++)if(sg(M[k][j])){let f=M[k][j];M[k]=M[k].map((x,l)=>su(x,mu(f,M[r][l])));}r++;if(r===M.length)break;}return r}


function lin(N, equations){
 let piv=new Map();
 for(let [a,b] of equations){
  let row=new Map();for(let [j,x] of a)if(sg(x))row.set(j,ad(row.get(j)||q(0),x));for(let [j,x] of [...row])if(!sg(x))row.delete(j);
  for(let j of [...piv.keys()].sort((a,b)=>a-b)){let f=row.get(j);if(!f||!sg(f))continue;let [p,c]=piv.get(j);for(let [l,v] of p){let w=su(row.get(l)||q(0),mu(f,v));if(sg(w))row.set(l,w);else row.delete(l)}b=su(b,mu(f,c));}
  if(!row.size){if(sg(b))return {consistent:false,rank:piv.size};continue}
  let j=Math.min(...row.keys()),f=row.get(j);for(let [l,v] of row)row.set(l,di(v,f));piv.set(j,[row,di(b,f)]);
 }
 let free=Array.from({length:N},(_,i)=>i).filter(i=>!piv.has(i));
 function back(freeIndex){let x=zero(N);if(freeIndex!=null)x[freeIndex]=q(1);for(let j of [...piv.keys()].sort((a,b)=>b-a)){let [r,b]=piv.get(j);let rhs=freeIndex==null?b:q(0);for(let [i,v] of r)if(i!==j)rhs=su(rhs,mu(v,x[i]));x[j]=rhs;}return x}
 return {consistent:true,rank:piv.size,part:back(null),kernel:free.map(back)};
}

const abs=x=>sg(x)<0?ng(x):x,max=(a,b)=>sg(su(a,b))>=0?a:b,min=(a,b)=>sg(su(a,b))<=0?a:b,dist=x=>min(abs(x),abs(su(x,q(1))));

function control(k,m,allProduct=false){
 let d=m+1,aff=[],rows=[],types=[],id=v=>{let j=aff.length;aff.push(v);return j},one=[q(1),...zero(d)],p=id(one),f=id(zero(d+1)),g=id(zero(d+1)),h=id(zero(d+1));
 function row(r,t){rows.push(r);types.push(t)}
 row([p,f,g],'force');row([p,g,h],'force');row([p,h,f],'force');
 let x=id([q(0),q(1),...zero(d-1)]),fixed=new Map([[x,0]]),j0=x,last;
 for(let s=1;s<=k;s++){let a=sc(vs(one,aff[j0]),q(1,3)),u=sc(a,q(2)),v=vs(one,u),B=vs(one,a),A1=id(a),A2=id(a),A3=id(a),U=id(u),V=id(v),BB=id(B);row([j0,A1,U],'stage');row([U,V,f],'stage');row([V,A2,A3],'stage');row([A1,BB,f],'stage');row([A2,BB,f],'stage');row([A3,BB,f],'stage');j0=BB;last=A1}
 for(let j=1;j<=m;j++){let a=zero(d+1);a[j+1]=q(1);let y=id(a);fixed.set(y,j);let z=id(vs(vs(one,a),aff[last]));row([y,last,z],'cross')}
 let n=aff.length,eps=[],delta=[];
 for(let a of aff){let ee=[],dd=[];for(let b=0;b<d;b++){let tail=q(0),off=a[0];for(let j=0;j<d;j++)if(j!==b){tail=ad(tail,abs(a[j+1]));off=ad(off,di(a[j+1],q(2)))}let e=di(tail,q(2)),de=max(e,max(dist(off),dist(ad(off,a[b+1]))));ee.push(e);dd.push(de)}eps.push(ee);delta.push(dd)}
 let menus=[],defs=[],rowTests=0;
 for(let rr=0;rr<rows.length;rr++){let row=rows[rr],ids=[...new Set(row)],domains=ids.map(i=>fixed.has(i)?[fixed.get(i)]:Array.from({length:d},(_,b)=>b)),good=[],proj=ids.map(()=>new Set());
  let lab=Array(ids.length).fill(0);function rec(j){if(j<ids.length){for(let b of domains[j]){lab[j]=b;rec(j+1)}return}
   rowTests++;let gs=new Map(ids.map((i,k)=>[i,lab[k]])),z=row.reduce((s,i)=>ad(s,delta[i][gs.get(i)]),q(0));for(let b=0;b<d;b++)z=ad(z,di(abs(row.reduce((s,i)=>gs.get(i)!==b?ad(s,aff[i][b+1]):s,q(0))),q(2)));if(sg(su(z,q(1)))<0){good.push(lab.slice());lab.forEach((b,i)=>proj[i].add(b))}}
  rec(0);let product=good.length>0&&proj.reduce((s,x)=>s*x.size,1)===good.length;
  if(types[rr]==='cross'){if(!product||proj[2].size!==1||!proj[2].has(fixed.get(row[0]))||proj[1].size!==d)throw Error('cross menu')}
  if(!product)defs.push(rr);else menus.push({rr,ids,proj,good:good.length});
 }
 // robust keep cross-only (all other rows paid); no conflict, measured exact intersections
 let keep=allProduct?menus:menus.filter(x=>types[x.rr]==='cross'),allowed=Array.from({length:n},(_,i)=>new Set(fixed.has(i)?[fixed.get(i)]:Array.from({length:d},(_,j)=>j)));
 for(let x of keep)x.ids.forEach((i,j)=>{allowed[i]=new Set([...allowed[i]].filter(v=>x.proj[j].has(v)))});
 if(allowed.some(s=>!s.size))throw Error('intersection');
 let gsel=allowed.map(s=>Math.min(...s)),pay=0,betaTotal=q(0),bits=[];
 for(let i=0;i<n;i++){let a=aff[i],b=gsel[i],off=a[0];for(let j=0;j<d;j++)if(j!==b)off=ad(off,di(a[j+1],q(2)));bits.push(sg(su(abs(off),abs(su(off,q(1)))))<=0?0:1)}
 let hist=[0,0,0,0];
 rows.forEach(row=>{let z=row.reduce((s,i)=>ad(s,delta[i][gsel[i]]),q(0));for(let b=0;b<d;b++)z=ad(z,di(abs(row.reduce((s,i)=>gsel[i]!==b?ad(s,aff[i][b+1]):s,q(0))),q(2)));betaTotal=ad(betaTotal,z);if(sg(su(z,q(1)))>=0)pay++;let j=row.reduce((s,i)=>s+bits[i],0);if(sg(su(z,q(1)))<0&&j!==1)throw Error('cert');hist[j]++});
 let N=21*rows.length,physHist=hist.map((v,j)=>3*v+(j===1?18*rows.length:0)),W=physHist.reduce((s,x,j)=>s+x*j,0)/3,D=physHist[0]+physHist[2];
 return{k,m,allProduct,d,n,rows:rows.length,rowTests,productRows:menus.length,nonproductOrEmpty:defs.length,crossProductRows:keep.filter(x=>types[x.rr]==='cross').length,allCrossConflictFree:true,paidRobust:rows.length-keep.length,actualMeasuredPay:pay,totalBeta:show(betaTotal),actualLogicalHist:hist,N,physicalW:W,physicalD_beforeTrim:D,coarseLP_lower:show(q(m,4n*3n**BigInt(k)))};
}

let out=[control(2,4),control(2,10),control(2,4,true),control(2,10,true)];
let sets=[[1,2],[2,3],[1,3]],edges=[];
for(let mask=1;mask<8;mask++){let inter=[1,2,3].filter(a=>sets.every((s,i)=>!(mask>>i&1)||s.includes(a)));if(!inter.length)edges.push(mask)}
out.push({abstractRank3Conflict:sets,emptyIntersectionSubsets:edges,pairConflictCount:edges.filter(a=>[3,5,6].includes(a)).length,vertexCoverMinimum:1,rank3LPUniform:'1/3 each',thresholdSelection:3});
return out;

