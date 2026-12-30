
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

const abs=x=>sg(x)<0?ng(x):x,max=(a,b)=>sg(su(a,b))>=0?a:b,min=(a,b)=>sg(su(a,b))<=0?a:b,dist=x=>min(abs(x),abs(su(x,q(1)))),nearest=x=>sg(su(abs(x),abs(su(x,q(1)))))<=0?0:1;
function test(k,m,negative){
 let d=m+(negative?0:1),rows=[],rowType=[],labels=[],aff=[],push=(name,a,v)=>{let i=labels.length;labels.push(name);aff.push([a,...v]);return i},constant=(name,a)=>push(name,q(a),zero(d)),bit=(name,j)=>push(name,q(0),zero(d).map((_,i)=>q(Number(i===j)))),addrow=(r,t)=>{rows.push(r);rowType.push(t)};
 let P=constant('P',1),F=constant('F',0),G=constant('G',0),H=constant('H',0);addrow([P,F,G],'force');addrow([P,G,H],'force');addrow([P,H,F],'force');
 let x=negative?constant('x',0):bit('x',0),p=x,lastA=null,coarse=aff.map(()=>q(0));
 function addr(name,a){let i=push(name,a[0],a.slice(1));return i}
 const one=[q(1),...zero(d)];
 for(let s=1;s<=k;s++){
  let a=sc(vs(one,aff[p]),q(1,3)),u=sc(a,q(2)),v=vs(one,u),bar=vs(one,a);
  let i1=addr('a'+s+'1',a),i2=addr('a'+s+'2',a),i3=addr('a'+s+'3',a),U=addr('u'+s,u),V=addr('v'+s,v),B=addr('B'+s,bar);
  coarse[i1]=coarse[i2]=coarse[i3]=coarse[B]=q(1,3n**BigInt(s));coarse[U]=coarse[V]=q(2,3n**BigInt(s));
  addrow([p,i1,U],'stage'+s+'-1');addrow([U,V,F],'stage'+s+'-2');addrow([V,i2,i3],'stage'+s+'-3');for(let i of [i1,i2,i3])addrow([i,B,F],'stage'+s+'-eq');p=B;lastA=i1;
 }
 for(let j=0;j<m;j++){let y=bit('y'+j,j+(negative?0:1));coarse[y]=q(0);let z=addr('z'+j,vs(vs(one,aff[y]),aff[lastA]));coarse[z]=negative?q(1,3n**BigInt(k)):q(1,2n*3n**BigInt(k));addrow([y,lastA,z],'cross')}
 if(negative)addrow([x,P,F],'force-x0');
 let n=labels.length,M=rows.length;
 for(let r of rows){let a=zero(d+1);for(let i of r)a=va(a,aff[i]);if(!same(a,one))throw Error('logical real identities')}
 // independently verify rational & GF2 original homogeneous rank BEFORE force pins
 let equations=rows.map(r=>[r.map(i=>[i,q(1)]),q(0)]),rr=lin(n,equations).rank,brank=0,basis=new Map();
 for(let r of rows){let B=r.reduce((s,i)=>s^(1n<<BigInt(i)),0n);while(B){let j=B.toString(2).length-1;if(!basis.has(j)){basis.set(j,B);brank++;break}B^=basis.get(j)}}
 if(n-rr!==d+1||n-brank!==d+1)throw Error('rank equality');
 let primary=[],epsilon=[],fbase=[],delta=[],localb=[],y0=Array.from({length:d},(_,j)=>negative?(j%2):j===0?0:(j%2)),real=[],bits=[];
 for(let i=0;i<n;i++){
  let a=aff[i],p=0;for(let j=1;j<d;j++)if(sg(su(abs(a[j+1]),abs(a[p+1])))>0)p=j;
  primary.push(p);let tail0=q(0),off=a[0];
  for(let j=0;j<d;j++)if(j!==p){tail0=ad(tail0,abs(a[j+1]));off=ad(off,di(a[j+1],q(2)))}
  let ep=di(tail0,q(2)),f0=off,f1=ad(off,a[p+1]),de=max(ep,max(dist(f0),dist(f1))),fv=ad(off,mu(q(y0[p]),a[p+1])),w=nearest(fv);
  epsilon.push(ep);fbase.push(off);delta.push(de);bits.push(w);let rv=ad(a[0],dot(a.slice(1),y0.map(v=>q(v))));real.push(rv);
  if(sg(su(abs(su(fv,q(w))),de))>0)throw Error('local constraint')
 }
 function bound(row,ds){let z=row.reduce((s,i)=>ad(s,ds[i]),q(0));for(let j=0;j<d;j++){let v=q(0);for(let i of row)if(primary[i]!==j)v=ad(v,aff[i][j+1]);z=ad(z,di(abs(v),q(2)))}return z}
 let paid=[],paidCoarse=[],rowCounts=[0,0,0,0];
 rows.forEach((r,j)=>{let b=bound(r,delta),c=bound(r,coarse),w=r.reduce((s,i)=>s+bits[i],0);rowCounts[w]++;if(sg(su(b,q(1)))>=0)paid.push([j,rowType[j],show(b)]);else if(w!==1)throw Error('row bound');if(sg(su(c,q(1)))>=0)paidCoarse.push([j,rowType[j],show(c)])});
 // physical occurrence cloud with actual real and canonical Boolean high readout backfill
 let phys=[],physW=[],occ=Array.from({length:n},()=>[]),pr=[];
 for(let r of rows)for(let rep=0;rep<3;rep++)pr.push(r.map(i=>{let j=phys.length;phys.push(real[i]);physW.push(bits[i]);occ[i].push(j);return j}));
 for(let i=0;i<n;i++){let a=occ[i],L=a.length;if(!L||L%3)throw Error('degree');for(let s of [0,1])for(let j=0;j<L;j+=3){let b=phys.length;phys.push(q(0),su(q(1),real[i]));physW.push(0,1-bits[i]);for(let z=0;z<3;z++)pr.push([a[(j+s+z)%L],b,b+1])}}
 let N=phys.length,deg=Array(N).fill(0),seen=new Set(),hist=[0,0,0,0];for(let r of pr){if(new Set(r).size!==3)throw Error('improper');let st=r.slice().sort((a,b)=>a-b).join(',');if(seen.has(st))throw Error('repeat');seen.add(st);r.forEach(i=>deg[i]++);let rv=r.reduce((s,i)=>ad(s,phys[i]),q(0));if(!eq(rv,q(1)))throw Error('real physical');hist[r.reduce((s,i)=>s+physW[i],0)]++}
 let W=physW.reduce((s,v)=>s+v,0),D=hist[0]+hist[2];
 if(N!==21*M||pr.length!==N||deg.some(v=>v!==3)||W>N/3||D>2*3*paid.length)throw Error('physical');
 return{k,m,negative,logicalLabels:n,logicalRows:M,freeBeforePins:n-rr,realRank:rr,GF2Rank:brank,freeAfterPins:d,coarsePaid:paidCoarse,measuredPaid:paid,crossBound:show(bound(rows.find((r,j)=>rowType[j]==='cross'),delta)),logicalHist:rowCounts,N,physicalW:W,physicalHist:hist,D,measuredPhysicalTouchBound:3*paid.length,legalBound:6*paid.length,actualExactYES:!negative};
}
return [test(2,10,false),test(3,30,false),test(3,30,true)];
