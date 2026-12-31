function controls(){
 const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a||1n},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],min=(a,b)=>cmp(a,b)<=0n?a:b,max=(a,b)=>cmp(a,b)>=0n?a:b,ar=a=>R(abs(a[0]),a[1]),one=R(1),zero=R(0),mid=(a,b)=>times(A(a,b),1,2),times=(a,n,d=1n)=>M(a,R(n,d)),uniq=X=>(X.sort((a,b)=>cmp(a,b)<0n?-1:cmp(a,b)>0n?1:0),X.filter((x,i)=>!i||cmp(x,X[i-1])!==0n));
 let rng=0x728146ac,rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng},ri=n=>rand()%n,stats={lineStocks:0,lineGroups:0,coincidentGroups:0,lineProfileCells:0,lineFullCells:0,linePathEvents:0,lineTerminalEvents:0,lineBenign:0,signedCancellation:0,splitExample:0,circleStocks:0,circleBoundaries:0,circleActivePath:0,circleActiveTerminal:0,circleMismatchIntervals:0,circleAngleChecks:0,checks:0};
 function C(b,w){stats.checks++;if(!b)throw Error(w)}
 let P=[];for(let a=-65;a<=65;a++)for(let b=-65;b<=65;b++)if(a*a+b*b===4225)P.push([a,b]);
 function sample(n){let X=[];while(X.length<n){let p=P[ri(P.length)];if(!X.includes(p))X.push(p)}return X}
 function graph(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>j).filter(j=>j!==i&&ri(100)<60))}
 function path(G,score,s){let p=[s];while(true){let b=s;for(let j of G[s])if(score[j]>score[b]||(b!==s&&score[j]===score[b]&&j<b))b=j;if(b===s)return p;C(score[b]>score[s]&&p.length<G.length,'strict finite path');p.push(b);s=b}}
 function comparePath(p,q){return p.join(',')!==q.join(',')}
 function line(X,G,start,errors){
  let n=X.length,aa=X.map(p=>R(3*p[0])),bb=X.map(p=>R(5*p[1])),E=errors.map(x=>R(x)),lo=R(-3,4),hi=R(3,4),groups=new Map(),constSafe=one;
  for(let i=0;i<n;i++)for(let j=0;j<i;j++){let a=S(aa[i],aa[j]),b=S(bb[i],bb[j]),d=S(E[i],E[j]);if(!b[0]){if(d[0])constSafe=min(constSafe,D(ar(a),times(ar(d),4)));continue}let x=D(N(a),b),u=D(N(d),b),key=x.join(',');if(!groups.has(key))groups.set(key,{x,shifts:[]});groups.get(key).shifts.push(u)}
  let all=[...groups.values()].sort((a,b)=>cmp(a.x,b.x)<0n?-1:1);if(all.some(g=>cmp(g.x,lo)===0n||cmp(g.x,hi)===0n))return null;
  let sep=R(100),maxu=one,positions=uniq([lo,hi,...all.map(g=>g.x)]);for(let i=1;i<positions.length;i++)sep=min(sep,S(positions[i],positions[i-1]));for(let g of all)for(let u of g.shifts)maxu=max(maxu,ar(u));let eps=min(constSafe,D(sep,times(maxu,10)));eps=min(eps,R(1,100));
  function out(x,pert){let Q=aa.map((a,i)=>A(A(a,M(bb[i],x)),pert?M(eps,E[i]):zero));let den=Q.reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n),v=Q.map(x=>x[0]*(den/x[1]));return path(G,v,start)}
  let pred=[zero,zero,zero,zero],full=[zero,zero,zero,zero],generic=true;
  function accumulate(outv,p,q,w){let pathDiff=comparePath(p,q),term=p.at(-1)!==q.at(-1);if(pathDiff)outv[0]=A(outv[0],w);if(term)outv[1]=A(outv[1],w);if(pathDiff&&!term)outv[2]=A(outv[2],w);outv[3]=A(outv[3],times(w,q.length-p.length))}
  for(let g of all)if(cmp(lo,g.x)<0n&&cmp(g.x,hi)<0n){stats.lineGroups++;if(g.shifts.length>1){stats.coincidentGroups++;generic=false}let cuts=uniq([zero,...g.shifts]);for(let i=0;i+1<cuts.length;i++){let u=mid(cuts[i],cuts[i+1]),x=A(g.x,M(eps,u));let p=out(x,false),q=out(x,true);accumulate(pred,p,q,S(cuts[i+1],cuts[i]));stats.lineProfileCells++}}
  let cuts=[lo,hi];for(let g of all){if(cmp(lo,g.x)<0n&&cmp(g.x,hi)<0n)cuts.push(g.x);for(let u of g.shifts){let t=A(g.x,M(eps,u));if(cmp(lo,t)<0n&&cmp(t,hi)<0n)cuts.push(t)}}cuts=uniq(cuts);
  for(let j=0;j+1<cuts.length;j++){let x=mid(cuts[j],cuts[j+1]),p=out(x,false),q=out(x,true);accumulate(full,p,q,S(cuts[j+1],cuts[j]));if(comparePath(p,q))stats.linePathEvents++;if(p.at(-1)!==q.at(-1))stats.lineTerminalEvents++;if(comparePath(p,q)&&p.at(-1)===q.at(-1))stats.lineBenign++;stats.lineFullCells++}
  for(let i=0;i<4;i++)C(cmp(M(pred[i],eps),full[i])===0n,'exact local split-interface coefficient matches full partition probability');
  return {generic,pred,eps}
 }
 for(let t=0;t<400;t++){let n=4+ri(6),X=sample(n),G=graph(n),start=ri(n),e=X.map(()=>ri(21)-10),r=line(X,G,start,e);if(!r)continue;stats.lineStocks++;if(r.generic){let s=line(X,G,start,e.map(x=>-x));C(s&&s.generic&&cmp(A(r.pred[3],s.pred[3]),zero)===0n,'signed work cancels centered noise');stats.signedCancellation++}}
 // exact simple class split example: −x,0,x with middle bumped by eps.
 let e=R(1,10),cuts=[R(-1),N(e),zero,e,R(1)],w=zero;for(let i=0;i+1<cuts.length;i++){let x=mid(cuts[i],cuts[i+1]);let orig=0,score=[N(x),e,x],best=0;for(let j=1;j<3;j++)if(cmp(score[j],score[best])>0n)best=j;if(best===1)w=A(w,S(cuts[i+1],cuts[i]))}C(cmp(w,times(e,2))===0n,'coincident class split positive strip');stats.splitExample++;

 // Exact circular arrangement control for actual normalized stocks.
 const cross=(a,b)=>a[0]*b[1]-a[1]*b[0],dotB=(a,b)=>a[0]*b[0]+a[1]*b[1],sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],perp=a=>[-a[1],a[0]],mul=(a,t)=>[a[0]*t,a[1]*t],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],halfPlane=a=>a[1]>0n||a[1]===0n&&a[0]>=0n?0:1;
 const EPSDEN=1000000000n;
 for(let it=0;it<500&&stats.circleStocks<150;it++){let n=4+ri(3),X=sample(n).map(p=>p.map(BigInt)),G=graph(n),start=ri(n),E=X.map(()=>[BigInt(ri(15)-7),BigInt(ri(15)-7)]),pairs=[];
 for(let i=0;i<n;i++)for(let j=0;j<i;j++)pairs.push({i,j,N:sub(X[i],X[j]),D:sub(E[i],E[j])});
 if(pairs.some((p,k)=>cross(p.N,p.D)===0n||pairs.slice(0,k).some(o=>cross(o.N,p.N)===0n)))continue;
 let Xeps=X.map((p,i)=>add(mul(p,EPSDEN),E[i])),rays=[],predictP=new Set(),predictT=new Set();
 function out(q,pert){return path(G,(pert?Xeps:X).map(x=>dotB(x,q)),start)}
 for(let j=0;j<pairs.length;j++){let {N:n0,D:d0}=pairs[j],n1=add(mul(n0,EPSDEN),d0);for(let sign of [-1n,1n]){
 let r=mul(perp(n0),sign),s=mul(perp(n1),sign),tag=j+','+sign;let p=out(add(mul(r,EPSDEN),n0),false),q=out(sub(mul(r,EPSDEN),n0),false);
 for(let l=0;l<pairs.length;l++)if(l!==j){let z=dotB(pairs[l].N,r),a=dotB(pairs[l].N,add(mul(r,EPSDEN),n0)),b=dotB(pairs[l].N,sub(mul(r,EPSDEN),n0));C(z*a>0n&&z*b>0n,'exact isolated interface side rays')}
 if(comparePath(p,q)){predictP.add(tag);stats.circleActivePath++}if(p.at(-1)!==q.at(-1)){predictT.add(tag);stats.circleActiveTerminal++}
 rays.push({r,tag,pert:false,j},{r:s,tag,pert:true,j});stats.circleBoundaries++;
 }}
 rays.sort((a,b)=>halfPlane(a.r)!==halfPlane(b.r)?halfPlane(a.r)-halfPlane(b.r):cross(a.r,b.r)>0n?-1:cross(a.r,b.r)<0n?1:0);
 let actualP=new Set(),actualT=new Set();
 for(let k=0;k<rays.length;k++){let a=rays[k],b=rays[(k+1)%rays.length];C(cross(a.r,b.r)>0n,'nondegenerate combined ray cells');let q=add(a.r,b.r),p=out(q,false),r=out(q,true),pd=comparePath(p,r),td=p.at(-1)!==r.at(-1);if(pd||td){C(a.tag===b.tag&&a.pert!==b.pert,'true mismatch cell is isolated rotated interface');C(dotB(a.r,b.r)>0n,'actual short angular strip');let {N:n0,D:d0}=pairs[a.j],det=abs(cross(n0,d0)),nn=dotB(n0,n0),nd=abs(dotB(n0,d0)),t=R(abs(cross(a.r,b.r)),dotB(a.r,b.r)),lead=R(det,EPSDEN*nn),err=ar(S(t,lead));let bound=R(2n*det*nd,EPSDEN*EPSDEN*nn*nn);C(cmp(err,bound)<=0n&&cmp(t,times(lead,2))<=0n&&cmp(t,one)<0n,'exact arctan input Taylor order bound');stats.circleAngleChecks++;
    if(pd)actualP.add(a.tag);if(td)actualT.add(a.tag);stats.circleMismatchIntervals++
 }}
 C(actualP.size===predictP.size&&[...actualP].every(x=>predictP.has(x)),'full circle path interface attribution');C(actualT.size===predictT.size&&[...actualT].every(x=>predictT.has(x)),'full circle terminal attribution');stats.circleStocks++;
 }
 return stats
}
console.log(JSON.stringify(controls(),null,2))