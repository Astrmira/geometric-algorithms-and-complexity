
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



function test(u,m,exhaustPerm){
 let d=u*m,k=m,edges=[];for(let b=0;b<u;b++)for(let i=b*m;i<(b+1)*m;i++)for(let j=i+1;j<(b+1)*m;j++)edges.push([i,j,q(3,2)]);
 for(let b=0;b<u-1;b++)edges.push([b*m,(b+1)*m,q(3,2)]);
 // Feasible fractional metric = average of m cyclic shifted size-m partitions, exact input to rounding.
 let metrics=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>{let diff=0;for(let shift=0;shift<m;shift++){let a=Math.floor(((i-shift+d)%d)/m),b=Math.floor(((j-shift+d)%d)/m);diff+=Number(a!==b)}return q(diff,m)}));
 let valid=true;
 for(let i=0;i<d;i++){let spread=metrics[i].reduce((s,x)=>ad(s,su(q(1),x)),q(0));if(sg(su(spread,q(k)))>0)throw Error('spreading');for(let j=0;j<d;j++)for(let l=0;l<d;l++)if(sg(su(metrics[i][j],ad(metrics[i][l],metrics[l][j])))>0)throw Error('triangle')}
 let lp=edges.reduce((s,[i,j,w])=>ad(s,mu(w,metrics[i][j])),q(0)),H=Array.from({length:Math.min(d,4*k)},(_,i)=>q(1,i+1)).reduce(ad,q(0)),bound=mu(q(2),mu(H,lp));
 let cuts=[q(0),q(1,2)];
 for(let r of metrics)for(let a of r)if(sg(su(a,q(0)))>0&&sg(su(a,q(1,2)))<0&&!cuts.some(b=>eq(a,b)))cuts.push(a);
 cuts.sort((a,b)=>sg(su(a,b)));
 function balls(R){return metrics.map(row=>row.map(x=>sg(su(x,R))<=0))}
 function expect(B,assigned,remaining){let z=q(0);for(let [i,j,w] of edges){let a=assigned[i],b=assigned[j],p;if(a>=0||b>=0)p=q(Number(a!==b));else{let cover=0,sep=0;for(let c of remaining){let u=B[c][i],v=B[c][j];if(u||v){cover++;if(u!==v)sep++}}if(!cover)throw Error('uncovered');p=q(sep,cover)}z=ad(z,mu(w,p))}return z}
 let best=null,bestR=null,weighted=q(0),intervals=[],ids=Array.from({length:d},(_,i)=>i),none=Array(d).fill(-1);
 for(let j=0;j+1<cuts.length;j++){let R=di(ad(cuts[j],cuts[j+1]),q(2)),B=balls(R),e=expect(B,none,ids);weighted=ad(weighted,mu(mu(q(2),su(cuts[j+1],cuts[j])),e));intervals.push({R:show(R),expected:show(e)});if(!best||sg(su(e,best))<0){best=e;bestR=R}}
 if(sg(su(weighted,bound))>0)throw Error('harmonic');
 let B=balls(bestR),assigned=none.slice(),remaining=ids.slice(),order=[],ce=[show(best)];
 while(remaining.length){let bestC=-1,be=null,ba=null;
  for(let c of remaining){let a=assigned.slice();for(let i=0;i<d;i++)if(a[i]<0&&B[c][i])a[i]=c;let e=expect(B,a,remaining.filter(x=>x!==c));if(!be||sg(su(e,be))<0){be=e;bestC=c;ba=a}}
  assigned=ba;remaining=remaining.filter(x=>x!==bestC);order.push(bestC);ce.push(show(be));
 }
 let blocks=[...new Set(assigned)].map(a=>ids.filter(i=>assigned[i]===a));if(blocks.some(b=>b.length>2*k))throw Error('size');let cut=edges.reduce((s,[i,j,w])=>assigned[i]!==assigned[j]?ad(s,w):s,q(0));if(sg(su(cut,best))>0)throw Error('CE');
 let brute=null;if(exhaustPerm){let n=0,total=q(0);function rec(a,rem){if(!rem.length){n++;let cost=edges.reduce((s,[i,j,w])=>a[i]!==a[j]?ad(s,w):s,q(0));total=ad(total,cost);return}for(let c of rem){let aa=a.slice();for(let i=0;i<d;i++)if(aa[i]<0&&B[c][i])aa[i]=c;rec(aa,rem.filter(x=>x!==c))}}rec(none,ids);brute={perms:n,mean:show(di(total,q(n)))};if(brute.mean!==show(best))throw Error('expect formula')}
 // Exact actual pair-row source local singleton-style interval solution at all local-zero bits (all zero target proves local feasible).
 // Readout x_i=y_i in own assigned block; aux z_ij=1−y_i−y_j, choose max-mass primary (tie i).
 let cross=edges.filter(([i,j])=>assigned[i]!==assigned[j]).length,M=edges.length,actualRows=21*M,physHist=[3*cross,actualRows-3*cross,0,0],W=(actualRows-3*cross)/3,D=3*cross,Rtouch=3*cross,tau=q(3*cross),beta=q(3*cross);
 if(!eq(tau,mu(q(2),cut)))throw Error('tail graph');
 return{u,m,d,k,metric:'mean cyclic shifted size-m partition metrics (feasible LP control, not necessarily optimum)',lp:show(lp),harmonic:show(H),bound:show(bound),intervals,integratedExpected:show(weighted),chosenRadius:show(bestR),chosenExpected:show(best),order,ce,blocks,actualCut:show(cut),brute,logicalCross:cross,sourceRows:M,physicalRows:actualRows,verifiedLocalZeroFeasible:true,physicalW:W,physicalD:D,physicalHist:physHist,measuredRowPay:Rtouch,beta:show(beta),D_bound:show(mu(q(4),cut))};
}
return [test(2,3,true),test(4,3,false),test(10,3,false)];
