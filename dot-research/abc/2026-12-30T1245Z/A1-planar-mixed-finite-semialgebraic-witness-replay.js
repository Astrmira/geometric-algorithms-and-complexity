'use strict';
// Independent arithmetic replay. Run: node A1-volume-ellipsoid-query-batch-compression-replay.js
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>[a[0]<0n?-a[0]:a[0],a[1]];
const eq=(a,b)=>cmp(a,b)===0,Z=Q(0),ONE=Q(1),HALF=Q(1,2),minQ=(a,b)=>cmp(a,b)<=0?a:b;
function assert(x,msg){if(!x)throw Error(msg);}
function solve(A,B){let n=A.length,M=A.map((a,i)=>a.concat(B[i])),b=B[0].length;
 for(let j=0;j<n;j++){let k=j;while(k<n&&eq(M[k][j],Z))k++;assert(k<n,'singular');[M[k],M[j]]=[M[j],M[k]];
 let p=M[j][j];for(let i=j;i<n+b;i++)M[j][i]=div(M[j][i],p);
 for(let r=0;r<n;r++)if(r!==j&&!eq(M[r][j],Z)){p=M[r][j];for(let i=j;i<n+b;i++)M[r][i]=sub(M[r][i],mul(p,M[j][i]));}}
 return M.map(a=>a.slice(n));}
function psdRank(G){let A=G.map(r=>r.slice()),n=G.length,rank=0;
 for(let i=0;i<n;i++){let p=A[i][i];assert(cmp(p,Z)>=0,'not PSD');if(eq(p,Z)){for(let j=i+1;j<n;j++)assert(eq(A[i][j],Z),'zero diag nonzero row');continue;}rank++;
 for(let j=i+1;j<n;j++)for(let k=j;k<n;k++)A[j][k]=A[k][j]=sub(A[j][k],div(mul(A[i][j],A[i][k]),p));}return rank;}

const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const scale=(a,s)=>a.map(x=>mul(x,s)),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),plus=(a,b)=>a.map((x,i)=>add(x,b[i]));
const ident=r=>Array.from({length:r},(_,i)=>Array.from({length:r},(_,j)=>Q(i===j?1:0)));
const sq=x=>mul(x,x);

const dist=(a,b)=>dot(minus(a,b),minus(a,b));
function criterion(D,w){
 const n=D[0].length,failGroups=[],chosen=[];
 for(let i=0;i<n;i++){
  let M=new Map();for(let q=0;q<D.length;q++){const key=D[q][i].join('/');if(!M.has(key))M.set(key,[]);M.get(key).push(q);}
  let obstruction=null;
  for(let [response,group] of M){
    let pairs=[],safe=-1;
    for(let j=0;j<n;j++)if(j!==i){let witness=null;
      for(let a=0;a<group.length&&!witness;a++)for(let b=a+1;b<group.length;b++){
        let x=group[a],y=group[b];if(w[x]!==w[y]&&eq(D[x][j],D[y][j])){witness=[x,y];break;}
      }
      if(!witness){safe=j;break;}pairs.push({j,q:witness});
    }
    if(safe<0&&n>1){obstruction={i,response,pairs};break;}
  }
  if(!obstruction)return {bad:false,first:i};
  failGroups.push(obstruction);for(let v of obstruction.pairs)chosen.push(...v.q);
 }
 return {bad:true,failGroups,chosen:[...new Set(chosen)]};
}
function brute(D,w){
 const n=D[0].length;
 function can(Q,depth,allowed){
  if(Q.every(i=>w[i]===w[Q[0]]))return true;if(!depth)return false;
  for(let a of allowed){let M=new Map();for(let i of Q){let key=D[i][a].join('/');if(!M.has(key))M.set(key,[]);M.get(key).push(i);}
   if([...M.values()].every(R=>can(R,depth-1,allowed.filter(j=>j!==a))))return true;}
  return false;
 }
 return !can(D.map((_,i)=>i),2,D[0].map((_,i)=>i));
}
function verify(D,w,result){if(!result.bad)return 0;
 let n=D[0].length;assert(result.failGroups.length===n&&result.chosen.length<=2*n*(n-1),'finite witness cap');let cnt=0;
 for(let {i,response,pairs} of result.failGroups){assert(pairs.length===n-1,'all second choices');for(let {j,q:[u,v]} of pairs){
  assert(i!==j&&D[u][i].join('/')===response&&D[v][i].join('/')===response&&eq(D[u][j],D[v][j])&&w[u]!==w[v],'adaptive exact witness');cnt++;}}
 let DD=result.chosen.map(i=>D[i]),WW=result.chosen.map(i=>w[i]);assert(brute(DD,WW),'extracted subbank still bad');return cnt;
}
let seed=819809;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
function grid(){
 let stats={banks:0,nonempty:0,strictCases:0,tieCases:0,bad:0,good:0,witnessPairs:0,retainedQueries:0,totalQueries:0};
 for(let z=0;z<160;z++){let n=3+rnd(5),P=[],count=0;
 while(P.length<n&&count++<1000){let p=[Q(rnd(9)-4,2),Q(rnd(9)-4,2)];if(P.every(x=>cmp(dist(x,p),ONE)>=0))P.push(p);}
 if(P.length<n)continue;
 let Qq=[];for(let x=-9;x<=9;x++)for(let y=-9;y<=9;y++)if(rnd(3)!==0)Qq.push([Q(x,4),Q(y,4)]);
 let D=Qq.map(q=>P.map(p=>dist(p,q)));
 for(let unique of [false,true]){let DD=[],w=[];
 for(let row of D){let a=row.map((x,i)=>({x,i})).sort((a,b)=>cmp(a.x,b.x)||a.i-b.i);
   if(cmp(a[0].x,ONE)>0||unique&&eq(a[0].x,a[1].x))continue;DD.push(row);w.push(a[0].i);}
 if(!DD.length)continue;stats.nonempty++;if(unique)stats.strictCases++;else stats.tieCases++;
 let result=criterion(DD,w);assert(result.bad===brute(DD,w),'exact game equivalence');stats.totalQueries+=DD.length;
 if(result.bad){stats.bad++;stats.witnessPairs+=verify(DD,w,result);stats.retainedQueries+=result.chosen.length;}else stats.good++;}
 stats.banks++;
 }
 return stats;
}
function lowbank(){
 const unit=t=>{let den=add(ONE,sq(t));return [div(sub(ONE,sq(t)),den),div(mul(Q(2),t),den)];};
 const reflect=(q,a,b)=>{let v=minus(b,a);return minus(plus(a,scale(v,mul(Q(2),div(dot(minus(q,a),v),dot(v,v))))),minus(q,a));};
 const P=[[Z,Z],[ONE,Z],unit(Q(56712818196177n,10000000000000n))],q1=unit(sub(Q(5773502691896n,10000000000000n),Q(1,10000000000n))),q2=unit(add(Q(11917535925942n,10000000000000n),Q(1,10000000000n))),q1p=reflect(q1,P[0],P[2]),q2p=reflect(q2,P[0],P[1]),q0a=reflect(q2,P[1],P[2]),q0b=reflect(q1,P[1],P[2]),Qq=[q1,q2,q1p,q2p,q0a,q0b],D=Qq.map(q=>P.map(p=>dist(q,p))),w=D.map(row=>row.map((x,i)=>({x,i})).sort((a,b)=>cmp(a.x,b.x))[0].i);
 assert(w.join(',')==='1,2,0,0,0,0','known actual lower');
 let c=criterion(D,w);assert(c.bad&&brute(D,w),'known lower obstruction');
 
 let transformed={banks:0,witnessPairs:0,queries:0,retainedQueries:0,commonReportChecks:0};
 function perm(a){let v=a.slice();for(let i=v.length-1;i>0;i--){let j=rnd(i+1);[v[i],v[j]]=[v[j],v[i]];}return v;}
 for(let k=0;k<72;k++){let u=unit(Q(3+k,17+k)),shift=[Q(rnd(17)-8,7),Q(rnd(17)-8,9)],T=p=>plus([sub(mul(u[0],p[0]),mul(u[1],p[1])),add(mul(u[1],p[0]),mul(u[0],p[1]))],shift);
  const PP=perm(P.map(T)),QQ=perm(Qq.concat(Qq.map(q=>scale(q,Q(999,1000))),Qq.map(q=>scale(q,Q(998,1000)))).map(T)),DD=QQ.map(q=>PP.map(p=>dist(p,q))),ww=DD.map(row=>row.map((x,i)=>({x,i})).sort((a,b)=>cmp(a.x,b.x))[0].i);
  let cc=criterion(DD,ww);assert(cc.bad&&brute(DD,ww),'transformed superset still bad');transformed.witnessPairs+=verify(DD,ww,cc);transformed.banks++;transformed.queries+=QQ.length;transformed.retainedQueries+=cc.chosen.length;
  for(let i=0;i<PP.length;i++){let vals=DD.map(d=>d[i]).sort(cmp),m=vals[0],M=vals.at(-1),b=Q(3,5),v=sub(sub(M,m),sq(b));assert(cmp(v,Z)<=0||cmp(sq(v),mul(Q(4),mul(sq(b),m)))<=0,'common actual additive report');transformed.commonReportChecks++;}
 }
 return {witnessPairs:verify(D,w,c),chosen:c.chosen,failGroups:c.failGroups,transformed};
}
function packing(){
 let L=Q(1532088886238n,1000000000000n),n1=sq(add(mul(Q(2),L),ONE)),n2=sq(add(mul(Q(2),L),Q(3)));
 assert(cmp(n1,Q(16))>0&&cmp(n1,Q(17))<0&&cmp(n2,Q(36))>0&&cmp(n2,Q(37))<0,'area floor bounds');return {possibleWinnersArea:n1.join('/'),convexRegionArea:n2.join('/'),caps:[16,36],certificateSizes:[2*16*15,2*36*35]};
}
function run(){return {packing:packing(),grid: grid(),lower:lowbank()};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
