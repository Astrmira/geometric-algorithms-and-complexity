// 297: independent exact support enumeration of colorful-core endpoints and actual true-ball powers.
let assertions=0,banks=0,fullBanks=0,planeBanks=0,colorfulTuples=0,lpSupports=0,feasibleSupports=0,endpointChecks=0,queries=0,transverseOpen=0,transverseClosed=0,partialTransverse=0,boundaryTransverse=0,globalGuards=0,globalQueries=0,globalHighRank=0,physicalPowers=0;
function ok(x,m){assertions++;if(!x)throw Error(m);}
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c;}return a||1n;}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let v=a[0]*b[1]-a[1]*b[0];return v<0n?-1:v>0n?1:0;};
const z=R(0),one=R(1),sum=a=>a.reduce(add,z),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i]))),scale=(a,t)=>a.map(x=>mul(x,t)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),norm=a=>dot(a,a),distance=(a,b)=>norm(minus(a,b)),zero=d=>Array(d).fill(z),unit=(d,i)=>Array.from({length:d},(_,j)=>R(i===j?1:0)),lift=p=>[...p,norm(p)];
function* choose(n,k,i=0,a=[]){if(!k){yield a;return;}for(let j=i;j<=n-k;j++)yield*choose(n,k-1,j+1,[...a,j]);}
function solve(A,b){let M=A.map((row,i)=>[...row,b[i]]),n=b.length;for(let i=0;i<n;i++){let j=i;while(j<n&&cmp(M[j][i],z)===0)j++;if(j===n)return null;[M[i],M[j]]=[M[j],M[i]];let q=M[i][i];M[i]=M[i].map(x=>div(x,q));for(let j=0;j<n;j++)if(j!==i){let t=M[j][i];if(cmp(t,z))M[j]=M[j].map((x,k)=>sub(x,mul(t,M[i][k])));}}return M.map(r=>r[n]);}
function rank(A){let M=A.map(a=>a.slice()),r=0;for(let i=0;i<M[0].length&&r<M.length;i++){let j=r;while(j<M.length&&cmp(M[j][i],z)===0)j++;if(j===M.length)continue;[M[j],M[r]]=[M[r],M[j]];let q=M[r][i];for(let j=r+1;j<M.length;j++){let t=div(M[j][i],q);M[j]=M[j].map((x,k)=>sub(x,mul(t,M[r][k])));}r++;}return r;}
function bary(points,u){let b=[one,...u],A=b.map((_,i)=>points.map(p=>i===0?one:p[i-1]));return solve(A,b);}
function* tuples(C,i=0,P=[]){if(i===C.length){yield P;return;}for(const x of C[i])yield*tuples(C,i+1,[...P,x]);}
function guard(E,clusters){
 const d=E[0].length,P=clusters.flat(),L=E.map(lift),full=rank(E.map(p=>[one,...p]))===d+1;let I;
 if(full)I=Array.from({length:d},(_,i)=>i);
 else for(let ix of choose(d+1,d)){if(rank(L.map(p=>[one,...ix.map(j=>p[j])]))===d+1){I=ix;break;}}
 ok(!!I,"independent coarse projected simplex");const lost=Array.from({length:d+1},(_,i)=>i).find(i=>!I.includes(i)),proj=p=>I.map(i=>lift(p)[i]),obj=p=>lift(p)[lost],u=I.map(i=>div(sum(L.map(p=>p[i])),R(E.length)));
 for(let Y of tuples(clusters)){let b=bary(Y.map(x=>proj(x.p)),u);ok(b&&b.every(x=>cmp(x,z)>0),"common projected core in every true colorful tuple");colorfulTuples++;}
 let lo=null,hi=null;
 for(let ids of choose(P.length,d+1)){
  let T=ids.map(i=>P[i]),a=bary(T.map(x=>proj(x.p)),u);lpSupports++;if(!a||a.some(x=>cmp(x,z)<0))continue;feasibleSupports++;
  let f=sum(a.map((x,i)=>mul(x,obj(T[i].p))));if(lo===null||cmp(f,lo.f)<0)lo={f,a,T};if(hi===null||cmp(f,hi.f)>0)hi={f,a,T};
 }
 ok(lo&&hi,"LP endpoints exist");
 for(let end of [lo,hi]){ok(cmp(sum(end.a),one)===0,"convex weights");for(let i=0;i<d;i++)ok(cmp(sum(end.T.map((x,j)=>mul(end.a[j],proj(x.p)[i]))),u[i])===0,"exact endpoint projection");endpointChecks++;}
 return {ids:new Set([...(lo.T.filter((_,i)=>cmp(lo.a[i],z)>0).map(x=>x.id)),...(!full?hi.T.filter((_,i)=>cmp(hi.a[i],z)>0).map(x=>x.id):[])]),full,lo,hi,P};
}
let seed=98434131;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function makeClouds(E,size){let id=0;return E.map((p,i)=>Array.from({length:size+(i%2===1&&size<3?1:0)},(_,j)=>({id:id++,c:i,p:p.map((x,l)=>add(x,R((rnd()%41)-20+(l===0?41*j:0),1000000)))})));}
function queryTest(E,C,g,centers){
 const d=E[0].length,P=C.flat(),ids=g.ids;ok(ids.size<=(g.full?d+1:2*(d+1)),"constant guard size");
 for(let c of centers){let val=P.map(x=>distance(x.p,c)),unique=[...new Map(val.map(x=>[x.join("/"),x])).values()].sort(cmp);let levels=unique.flatMap((x,i)=>i+1<unique.length?[x,div(add(x,unique[i+1]),R(2))]:[x,add(x,one)]);
 for(let rr of levels)for(let closed of [false,true]){
  if(cmp(rr,z)<=0)continue;let hit=P.filter((x,i)=>{physicalPowers++;let a=cmp(val[i],rr);return closed?a<=0:a<0;});queries++;
  if(new Set(hit.map(x=>x.c)).size!==E.length)continue;
  if(closed)transverseClosed++;else transverseOpen++;
  if(C.every(K=>hit.filter(x=>x.c===K[0].c).length<K.length))partialTransverse++;
  if(val.some(x=>cmp(x,rr)===0))boundaryTransverse++;
  ok(hit.some(x=>ids.has(x.id)),"actual transverse true open/closed ball caught by fixed core guard");
 }
 }
}
for(let d=2;d<=5;d++)for(let j=0;j<3;j++){
 let E=[zero(d),...Array.from({length:d},(_,i)=>unit(d,i))],C=makeClouds(E,d===5?2:3),g=guard(E,C),base=Array(d).fill(R(1,2)),centers=Array.from({length:12},()=>base.map(x=>add(x,R((rnd()%101)-50,200000))));
 queryTest(E,C,g,centers);fullBanks++;banks++;
 let P=[zero(d),...Array.from({length:d-1},(_,i)=>unit(d,i)),scale(unit(d,0),R(2))],D=makeClouds(P,d===5?2:3),h=guard(P,D);
 let cc=Array.from({length:12},(_,i)=>Array.from({length:d},(_,l)=>l===d-1?R((i%2?1:-1)*(30000+rnd()%70000)):R((rnd()%101)-50,100)));
 queryTest(P,D,h,cc);planeBanks++;banks++;
}
// Union guard of every linearly independent four-parent lift subset; actual mixed 3D queries.
const E=[zero(3),unit(3,0),unit(3,1),scale(unit(3,0),R(2)),unit(3,2),plus(unit(3,0),unit(3,1)),scale(unit(3,1),R(2))],C=makeClouds(E,2),P=C.flat(),G=new Set();
for(let ids of choose(E.length,4)){
 let EE=ids.map(i=>E[i]);if(rank(EE.map(x=>[one,...lift(x)]))!==4)continue;
 let g=guard(EE,ids.map(i=>C[i]));g.ids.forEach(x=>G.add(x));globalGuards++;
}
const cc=Array.from({length:80},(_,i)=>i<30?Array.from({length:3},(_,j)=>R((rnd()%31)-15,10)):[R((rnd()%21)-10,10),R((rnd()%21)-10,10),R((i%2?1:-1)*(10000+rnd()%100000))]);
for(let c of cc){
 let vals=P.map(x=>distance(x.p,c)),u=[...new Map(vals.map(x=>[x.join("/"),x])).values()].sort(cmp);
 for(let h of u)for(let closed of [true,false]){
  if(cmp(h,z)<=0)continue;let H=P.filter((x,i)=>{physicalPowers++;return closed?cmp(vals[i],h)<=0:cmp(vals[i],h)<0;});globalQueries++;
  let J=[...new Set(H.map(x=>x.c))];if(J.length<4)continue;
  let r=rank(J.map(i=>[one,...lift(E[i])]));if(r>=4){globalHighRank++;ok(H.some(x=>G.has(x.id)),"union coarse quadruple guard catches every high-rank parent trace");}
 }
}
ok(partialTransverse>0&&boundaryTransverse>0&&globalHighRank>0,"nontrivial partial/tie and global guard coverage");
console.log(JSON.stringify({scope:"297 actual colorful-core guards via exact rational LP supports",banks,fullBanks,planeBanks,colorfulTuples,lpSupports,feasibleSupports,endpointChecks,queries,transverseOpen,transverseClosed,partialTransverse,boundaryTransverse,globalGuards,globalQueries,globalHighRank,physicalPowers,assertions}));
