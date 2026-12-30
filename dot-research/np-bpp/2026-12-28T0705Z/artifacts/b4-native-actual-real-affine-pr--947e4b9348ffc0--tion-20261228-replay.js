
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
function model(name,d,aff,rows,fixed,measured,exhaust){
 let n=aff.length,eps=[],delta=[],unary=Array.from({length:n},()=>zero(d)),deg=Array(n).fill(0),weights=new Map(),baseline=q(0);
 for(let a of aff){let ee=[],dd=[];for(let b=0;b<d;b++){let tail=q(0),off=a[0];for(let j=0;j<d;j++)if(j!==b){tail=ad(tail,abs(a[j+1]));off=ad(off,di(a[j+1],q(2)))}let e=di(tail,q(2)),de=measured?max(e,max(dist(off),dist(ad(off,a[b+1])))):e;ee.push(e);dd.push(de)}eps.push(ee);delta.push(dd)}
 for(let row of rows){
  row.forEach(i=>deg[i]++);
  for(let b=0;b<d;b++){
   let pos=row.filter(i=>sg(aff[i][b+1])>0),neg=row.filter(i=>sg(aff[i][b+1])<0);
   let P=pos.reduce((s,i)=>ad(s,aff[i][b+1]),q(0)),Q=neg.reduce((s,i)=>ad(s,ng(aff[i][b+1])),q(0));if(!eq(P,Q))throw Error('row not real');
   baseline=ad(baseline,P);
   for(let i of pos)for(let j of neg){let w=min(aff[i][b+1],ng(aff[j][b+1])),key=[Math.min(i,j),Math.max(i,j),b].join(',');weights.set(key,ad(weights.get(key)||q(0),w))}
  }
 }
 for(let i=0;i<n;i++)for(let b=0;b<d;b++)unary[i][b]=mu(q(deg[i]),su(delta[i][b],eps[i][b]));
 let es=[...weights].map(([key,w])=>({ijb:key.split(',').map(Number),w}));if(!eq(es.reduce((s,e)=>ad(s,e.w),q(0)),baseline))throw Error('baseline');
 function direct(g){let z=q(0),pay=0;for(let row of rows){let c=row.reduce((s,i)=>ad(s,delta[i][g[i]]),q(0));for(let b=0;b<d;b++)c=ad(c,di(abs(row.reduce((s,i)=>g[i]!==b?ad(s,aff[i][b+1]):s,q(0))),q(2)));z=ad(z,c);if(sg(su(c,q(1)))>=0)pay++}return{z,pay}}
 function formula(g){let z=q(0);for(let {ijb:[i,j,b],w} of es)if(g[i]!==b||g[j]!==b)z=ad(z,w);for(let i=0;i<n;i++)z=ad(z,unary[i][g[i]]);return z}
 let greedy=aff.map(a=>{let b=0;for(let j=1;j<d;j++)if(sg(su(abs(a[j+1]),abs(a[b+1])))>0)b=j;return b});for(let [i,b] of fixed)greedy[i]=b;
 let gdir=direct(greedy);if(!eq(gdir.z,formula(greedy)))throw Error('formula');
 let best=null,bestg=null,checked=0;
 if(exhaust){let free=Array.from({length:n},(_,i)=>i).filter(i=>!fixed.has(i)),g=greedy.slice();
  function rec(j){if(j===free.length){let a=direct(g),b=formula(g);if(!eq(a.z,b))throw Error('identity exhaustive');checked++;if(best===null||sg(su(b,best))<0){best=b;bestg=g.slice()}return}for(let i=0;i<d;i++){g[free[j]]=i;rec(j+1)}}
  rec(0)
 }
 // exact feasible p from mixture of greedy label and uniform (fixed basis kept); LP z=min.
 let p=Array.from({length:n},(_,i)=>fixed.has(i)?zero(d).map((_,j)=>q(Number(j===fixed.get(i)))):Array.from({length:d},(_,j)=>ad(q(1,2*d),q(Number(j===greedy[i]),2))));
 if(name==='pair triangle exact LP optimum')for(let i=d;i<n;i++){let s=aff[i].slice(1).map((v,j)=>sg(v)?j:-1).filter(j=>j>=0);p[i]=zero(d);for(let j of s)p[i][j]=q(1,2)}
 function cost(p,lp=false){let z=q(0);for(let {ijb:[i,j,b],w} of es)z=ad(z,mu(w,su(q(1),lp?min(p[i][b],p[j][b]):mu(p[i][b],p[j][b]))));for(let i=0;i<n;i++)z=ad(z,dot(unary[i],p[i]));return z}
 let LP=cost(p,true),expected=cost(p),qv=p.map(v=>v.slice()),g=[];
 if(sg(su(expected,mu(q(2),LP)))>0)throw Error('factor2');
 for(let i=0;i<n;i++){let bestVal=null,bestB=-1,old=qv[i].slice();for(let b=0;b<d;b++)if(sg(old[b])){qv[i]=zero(d).map((_,j)=>q(Number(j===b)));let z=cost(qv);if(bestVal===null||sg(su(z,bestVal))<0){bestVal=z;bestB=b}}qv[i]=zero(d).map((_,j)=>q(Number(j===bestB)));g.push(bestB)}
 let result=direct(g);if(!eq(result.z,cost(qv))||sg(su(result.z,expected))>0)throw Error('CE');
 
 let w=aff.map((a,i)=>{let f=a[0];for(let j=0;j<d;j++)if(j!==g[i])f=ad(f,di(a[j+1],q(2)));let bit=sg(su(abs(f),abs(su(f,q(1)))))<=0?0:1;if(sg(su(dist(f),delta[i][g[i]]))>0)throw Error('local zero assignment');return bit;});
 let localHist=[0,0,0,0];for(let row of rows)localHist[row.reduce((s,i)=>s+w[i],0)]++;
 let Nphys=21*rows.length,physHist=localHist.map((v,j)=>3*v+(j===1?18*rows.length:0)),physW=physHist.reduce((s,v,j)=>s+j*v,0)/3,physD=physHist[0]+physHist[2],Q=physHist[0]+physHist[2]+physHist[3];
 if(Q>3*result.pay)throw Error('near bound');
 return{name,localHist,physicalHist:physHist,physicalW:physW,physicalD_before_trim:physD,legalUpperAfterTrim:2*Q,d,n,rows:rows.length,weights:es.length,greedy:show(gdir.z),greedyPay:gdir.pay,checked,integralOpt:best?show(best):null,optLabels:bestg,feasibleLP:show(LP),roundExpectation:show(expected),rounded:show(result.z),roundedPay:result.pay,roundedLabels:g};
}
function pair(){let d=3,aff=[[q(0),q(1),q(0),q(0)],[q(0),q(0),q(1),q(0)],[q(0),q(0),q(0),q(1)]],rows=[];for(let i=0;i<d;i++)for(let j=i+1;j<d;j++){let z=aff.length,v=zero(d+1);v[0]=q(1);v[i+1]=q(-1);v[j+1]=q(-1);aff.push(v);rows.push([i,j,z])}return model('pair triangle exact LP optimum',d,aff,rows,new Map([[0,0],[1,1],[2,2]]),false,true)}
function atten(k,m,exhaust){let d=1+m,aff=[],rows=[],id=v=>{let j=aff.length;aff.push(v);return j},one=[q(1),...zero(d)],p=id(one),f=id(zero(d+1)),g=id(zero(d+1)),h=id(zero(d+1));rows.push([p,f,g],[p,g,h],[p,h,f]);let x=id([q(0),q(1),...zero(d-1)]),fixed=new Map([[x,0]]),j0=x,last;
 for(let s=1;s<=k;s++){let a=sc(vs(one,aff[j0]),q(1,3)),u=sc(a,q(2)),v=vs(one,u),B=vs(one,a),A1=id(a),A2=id(a),A3=id(a),U=id(u),V=id(v),BB=id(B);rows.push([j0,A1,U],[U,V,f],[V,A2,A3],[A1,BB,f],[A2,BB,f],[A3,BB,f]);j0=BB;last=A1}
 for(let j=1;j<=m;j++){let a=zero(d+1);a[j+1]=q(1);let y=id(a);fixed.set(y,j);let z=id(vs(vs(one,a),aff[last]));rows.push([y,last,z])}
 return model('factor3 attenuation '+k+' stages '+m+' crosses',d,aff,rows,fixed,true,exhaust)}
return [pair(),atten(1,1,true),atten(3,30,false)];
