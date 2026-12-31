// d-wise exact projections and face-line worst-ratio threshold controls.
let seed=937512,assertions=0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function ck(x,m){assertions++;if(!x)throw Error(m)}
let stats={banks:0,d2:0,d3:0,d4:0,d5:0,projections:0,kkt:0,groupsVisited:0,groupsCertified:0,leafExact:0,prunedMembers:0,directLeafChecks:0,witnessReplays:0,reuseChecks:0,maxGroup:0,coarseRejectedButAllSafe:0,allRowsSafe:0,dualChecks:0,zeroGroup:0,equalityThresholds:0};
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]}
const Z=q(0),O=q(1);
function add(a,b){return q(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}function neg(a){return[-a[0],a[1]]}function sub(a,b){return add(a,neg(b))}function mul(a,b){return q(a[0]*b[0],a[1]*b[1])}function div(a,b){return q(a[0]*b[1],a[1]*b[0])}function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x>0n?1:x<0n?-1:0}function eq(a,b){return cmp(a,b)===0}
function dot(a,b){return a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z)}function vadd(a,b){return a.map((x,i)=>add(x,b[i]))}function vsub(a,b){return a.map((x,i)=>sub(x,b[i]))}function scale(a,t){return a.map(x=>mul(x,t))}function zero(n){return Array(n).fill(Z)}function feasible(C,x){return C.every(c=>cmp(dot(c.u,x),c.b)<=0)}
function solve(A,b){let n=A.length;if(!n)return[];let T=A.map((a,i)=>a.slice().concat([b[i]]));for(let i=0;i<n;i++){let j=T.findIndex((a,k)=>k>=i&&!eq(a[i],Z));if(j<0)return null;[T[i],T[j]]=[T[j],T[i]];let p=T[i][i];T[i]=T[i].map(x=>div(x,p));for(let k=0;k<n;k++)if(k!==i){let c=T[k][i];if(!eq(c,Z))T[k]=T[k].map((x,t)=>sub(x,mul(c,T[i][t])))} }return T.map(a=>a[n])}
function gram(A){return A.map(a=>A.map(b=>dot(a.u,b.u)))}
function combo(A,c,d){let z=zero(d);for(let i=0;i<A.length;i++)z=vadd(z,scale(A[i].u,c[i]));return z}
function subsets(C){let out=[];for(let mask=0;mask<(1<<C.length);mask++)out.push(C.filter((_,i)=>mask&(1<<i)));return out}
function project(C,a){
 stats.projections++;if(feasible(C,a))return{d2:Z,size:0,x:a,A:[],lam:[]};
 let d=a.length;
 for(let A of subsets(C)){if(!A.length||A.length>d)continue;let G=gram(A),rhs=A.map(c=>sub(dot(c.u,a),c.b)),lam=solve(G,rhs);if(!lam||lam.some(x=>cmp(x,Z)<0))continue;
 let x=vsub(a,combo(A,lam,d));if(!feasible(C,x))continue;
 ck(A.every(c=>eq(dot(c.u,x),c.b)),"active equality");ck(vsub(a,x).every((u,i)=>eq(u,combo(A,lam,d)[i])),"KKT");stats.kkt++;
 return {d2:dot(vsub(a,x),vsub(a,x)),size:A.length,x,A,lam}
 }
 throw Error("no projection active witness")
}
function halfspace(v,eta=Z){return{u:scale(v,q(2)),b:add(dot(v,v),eta)}}
function disk(p,r){let a=scale(p,div(r,sub(r,O))),r2=mul(div(r,mul(sub(r,O),sub(r,O))),dot(p,p));return{a,r2}}
function dotThreshold(C,p,r){let D=disk(p,r),v=project(C,D.a).d2;if(eq(v,D.r2))stats.equalityThresholds++;return cmp(v,D.r2)<0}let I={banks:0,sourceRows:0,subsetRows:0,badWitnessRows:0,strictWitnessRows:0,collectiveBanks:0,collectiveRows:0,separatedStocks:0,outsideWitnessRows:0,genericStocks:0,genericWitnessRows:0,latticeBanks:0,latticeInterior:0,latticeContacts:0,rootCount:0};
function vec(a){return a.map(x=>q(x));}
function dist(a,b){return dot(vsub(a,b),vsub(a,b));}
function actualBad(s,p,Q,r){return cmp(dist(Q,s),mul(r,dist(Q,p)))>0;}
function makeWitness(P,s,M,r){let ids=P.map((_,i)=>i).filter(i=>i!==s),R=ids.filter((_,j)=>M>>j&1),C=R.map(i=>halfspace(vsub(P[i],P[s])));
 for(let i of ids){if(R.includes(i))continue;let p=vsub(P[i],P[s]),D=disk(p,r),z=project(C,D.a);
  if(cmp(z.d2,D.r2)<0){let Q=vadd(P[s],z.x);ck(actualBad(P[s],P[i],Q,r),"actual bad projection witness");
   for(let j of R)ck(cmp(dist(Q,P[j]),dist(Q,P[s]))>=0,"actual closed sink");
   for(let b=1;b<=60;b++){let u=q(1,2n**BigInt(b)),Q2=vadd(scale(Q,sub(O,u)),scale(P[s],u));if(actualBad(P[s],P[i],Q2,r)&&R.every(j=>cmp(dist(Q2,P[j]),dist(Q2,P[s]))>0))return{s,i,R,Q:Q2};}
   throw Error("failed strict interpolation");
  }
 }return null;
}
function bank(P,l){let r=mul(l,l),N=P.length,W=[],minSum=0;
 for(let s=0;s<N;s++){let records=[],opt=N-1,missing=0;
  for(let m=0;m<1<<(N-1);m++){let w=makeWitness(P,s,m,r);I.subsetRows++;if(w){W.push(w);records.push(m);I.badWitnessRows++;I.strictWitnessRows++;}else{let n=m.toString(2).replaceAll("0","").length;opt=Math.min(opt,n);}}
  for(let j=0;j<N-1;j++)if(records.includes(((1<<(N-1))-1)^(1<<j)))missing++;
  if(opt>missing){I.collectiveRows++;}
  minSum+=opt;I.sourceRows++;
 }
 I.banks++;return{P,r,W,minSum};
}
let B=[];for(let n=3;n<=5;n++)for(let b=0;b<7;b++){let P=[],d=2;while(P.length<n){let v=vec([rnd(13)-6,rnd(13)-6]);if(P.every(x=>!eq(dist(x,v),Z)))P.push(v);}let x=bank(P,b%2?q(2):q(100));B.push(x);}
function cycle(){let E=q(1,20),x=[[q(7,20),Z],[q(-7,40),q(303,1000)],[q(-7,40),q(-303,1000)]],w=[...x.map(v=>[...scale(v,E),O]),...x.map(v=>[...scale(v,mul(q(2),E)),sub(O,mul(q(39,100),mul(E,E)))])],P=[zero(3),...w.map(v=>scale(v,div(O,dot(v,v))))],l=add(O,div(mul(E,E),q(2)));let x0=bank(P,l);I.collectiveBanks++;return x0;}
let cy=cycle();B.push(cy);
function bound(x){let z=O;for(let p of x.P.concat(x.W.map(w=>w.Q)))for(let v of p){let a=cmp(v,Z)<0?neg(v):v;if(cmp(a,z)>0)z=a;}return z;}
for(let i=0;i<B.length-1;i++){let A=B[i],C=B[(i+1)%(B.length-1)];if(!eq(A.r,C.r))C=A;let d=A.P[0].length,G=mul(q(100*d),add(bound(A),bound(C))),sh=[G,...Array(d-1).fill(Z)],P=A.P.concat(C.P.map(x=>vadd(x,sh)));
 for(let w of A.W){let ds=dist(w.Q,P[w.s]);for(let j=A.P.length;j<P.length;j++){ck(cmp(dist(w.Q,P[j]),ds)>0,"separation protects arbitrary failed subset witness");I.outsideWitnessRows++;}}
 for(let w of C.W){let Q=vadd(w.Q,sh),ds=dist(Q,P[A.P.length+w.s]);for(let j=0;j<A.P.length;j++){ck(cmp(dist(Q,P[j]),ds)>0,"reverse separation protects every witness");I.outsideWitnessRows++;}}
 I.separatedStocks++;
}
// A combined actual cycle double stock preserves collective failures and not just mandatory rows.
{let A=cy,d=3,G=mul(q(100*d),add(bound(A),bound(A))),sh=[G,Z,Z],N=A.P.length;
 for(let w of A.W){let ds=dist(w.Q,A.P[w.s]);for(let x of A.P){ck(cmp(dist(w.Q,vadd(x,sh)),ds)>0,"cycle arbitrary collective failed subset remains failing in separated copy");I.outsideWitnessRows++;}}I.separatedStocks++;}
for(let A of B){let ok=false;for(let iter=0;iter<30&&!ok;iter++){let den=10n**BigInt(iter+8),P=A.P.map(v=>v.map(x=>add(x,q(rnd(201)-100,den)))),seen=new Set;ok=true;
 for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){let s=dist(P[i],P[j]).join("/");if(seen.has(s))ok=false;seen.add(s);}
 for(let w of A.W){let ds=dist(w.Q,P[w.s]);if(!actualBad(P[w.s],P[w.i],w.Q,A.r)||!w.R.every(j=>cmp(dist(w.Q,P[j]),ds)>0))ok=false;}
 }ck(ok,"generic stock preserves every failed outgoing subset");I.genericStocks++;I.genericWitnessRows+=A.W.length;}
function normA2(x,y){return x*x+x*y+y*y;}
for(let t=1;t<=8;t++){let inside=0,edges=0,roots=[];for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)if(normA2(x,y)===1)roots.push([x,y]);ck(roots.length===6,"triangular contact degree");
 for(let x=-t;x<=t;x++)for(let y=-t;y<=t;y++){let c=0;for(let r of roots)if(Math.abs(x+r[0])<=t&&Math.abs(y+r[1])<=t)c++;if(Math.abs(x)<t&&Math.abs(y)<t){ck(c===6,"actual triangular interior contact");inside++;}edges+=c;}I.latticeBanks++;I.latticeInterior+=inside;I.latticeContacts+=edges;}
for(let d=3;d<=4;d++)for(let t=1;t<=5;t++){let roots=[],P=[];for(let i=0;i<d;i++)for(let j=0;j<i;j++)for(let x of [-1,1])for(let y of [-1,1]){let z=Array(d).fill(0);z[i]=x;z[j]=y;roots.push(z);}
 function rec(a){if(a.length===d){if(a.reduce((s,x)=>s+x,0)%2===0)P.push(a);return;}for(let x=-t;x<=t;x++)rec([...a,x]);}rec([]);
 let edges=0,inter=0;for(let x of P){let c=0;for(let r of roots)if(x.every((y,j)=>Math.abs(y+r[j])<=t))c++;if(x.every(y=>Math.abs(y)<t)){ck(c===2*d*(d-1),"actual Dd lattice interior nearest degree");inter++;}edges+=c;}
 I.latticeBanks++;I.latticeInterior+=inter;I.latticeContacts+=edges;
}
console.log(JSON.stringify({I,assertions,projectionStats:stats},null,2));