function verify(){
 let seed=0x71d232ab;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
 let assertions=0;const chk=(b,w)=>{assertions++;if(!b)throw Error(w)},abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},lcm=(a,b)=>a/gcd(a,b)*b;
 function det(A){let n=A.length;if(!n)return 1n;let D=A.map(r=>r.slice()),sgn=1n,prev=1n;for(let k=0;k<n-1;k++){let p=k;while(p<n&&!D[p][k])p++;if(p===n)return 0n;if(p!==k){let r=D[p];D[p]=D[k];D[k]=r;sgn=-sgn}let q=D[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let x=D[i][j]*q-D[i][k]*D[k][j];chk(x%prev===0n,'exact Bareiss division');D[i][j]=x/prev}for(let i=k+1;i<n;i++)D[i][k]=0n;prev=q}return sgn*D[n-1][n-1]}
 function rank(A,N){let D=A.map(r=>r.slice()),i=0;for(let j=0;j<N&&i<D.length;j++){let p=i;while(p<D.length&&!D[p][j])p++;if(p===D.length)continue;[D[i],D[p]]=[D[p],D[i]];for(let q=i+1;q<D.length;q++)if(D[q][j]){let a=D[i][j],b=D[q][j];for(let k=j;k<N;k++)D[q][k]=a*D[q][k]-b*D[i][k];let g=D[q].reduce((s,x)=>gcd(s,x),0n);if(g>1n)D[q]=D[q].map(x=>x/g)}i++}return i}
 function combos(n,k){let O=[];function r(A,i){if(A.length===k){O.push(A);return}for(let j=i;j<=n-(k-A.length);j++)r(A.concat(j),j+1)}r([],0);return O}
 function sphere(d){let m=BigInt(1+rng(15)),a=Array.from({length:d-1},()=>BigInt(rng(31)-15)),s=dot(a,a);return{D:m*m+s,P:[m*m-s,...a.map(x=>2n*m*x)]}}
 function hull(P){let n=P.length,d=P[0].length,F=[];for(let I of combos(n,d)){let A=I.slice(1).map(i=>sub(P[i],P[I[0]])),v=Array.from({length:d},(_,j)=>(j%2?-1n:1n)*det(A.map(r=>r.filter((_,k)=>k!==j))));if(!dot(v,v))continue;let sign=P.map(p=>dot(v,sub(p,P[I[0]]))),pos=sign.some(x=>x>0n),neg=sign.some(x=>x<0n);if(pos&&neg)continue;if(sign.filter(x=>!x).length!==d)return null;if(pos)v=mul(v,-1n);F.push({I,v})}if(!F.length)return null;let EMap=new Map();for(let f of F)for(let [i,j]of combos(f.I.length,2)){let u=f.I[i],v=f.I[j],k=u+','+v;if(!EMap.has(k))EMap.set(k,[u,v])}return{F,E:[...EMap.values()]}}
 function rows(P,E){let n=P.length,d=P[0].length,A=[];for(let [i,j]of E){let e=sub(P[i],P[j]);for(let a=0;a<d;a++)for(let b=a+1;b<d;b++){let r=Array(n*d).fill(0n);r[i*d+a]=e[b];r[j*d+a]=-e[b];r[i*d+b]=-e[a];r[j*d+b]=e[a];A.push(r)}}let tangent=P.map((p,i)=>Array.from({length:n*d},(_,k)=>Math.floor(k/d)===i?p[k%d]:0n));return{A,tangent}}
 function parallel(a,b){for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]*b[j]!==a[j]*b[i])return false;return true}
 function best(P,w){let a=P.map(p=>dot(p,w)),v=a.reduce((s,x)=>x>s?x:s);return a.map((x,i)=>x===v?i:-1).filter(i=>i>=0).join(',')}
 let physicalBanks=0,degenerateSkip=0,facets=0,edges=0,rankChecks=0,edgeCoreChecks=0,edgeMotionWitness=0,largestD=0,dualConnected=0;
 for(let d=3;d<=5;d++)for(let z=0;z<25;z++){
  let n=d+3+rng(3),S=Array.from({length:n},()=>sphere(d)),D=S.reduce((a,x)=>lcm(a,x.D),1n),P=S.map(x=>mul(x.P,D/x.D));
  if(new Set(P.map(x=>x.join(','))).size!==n||rank(P.slice(1).map(p=>sub(p,P[0])),d)!==d){degenerateSkip++;continue}let H=hull(P);if(!H){degenerateSkip++;continue}let {F,E}=H;chk(P.every(p=>dot(p,p)===D*D),'actual normalized unit stock');let R=rows(P,E);
  chk(rank(R.A,n*d)===n*d-d-1,'parallel edge rigidity translation + one scale');chk(rank(R.A.concat(R.tangent),n*d)===n*d,'unit tangent rigidity rank full');rankChecks+=2;
  let seen=new Set([0]),Q=[0];for(let k=0;k<Q.length;k++)for(let f=0;f<F.length;f++)if(!seen.has(f)&&F[Q[k]].I.filter(i=>F[f].I.includes(i)).length>=d-1){seen.add(f);Q.push(f)}chk(seen.size===F.length,'actual ridge-adjacent facet system connected');dualConnected++;
  // Actual rational rotation of a single item, tiny angle; witness a physical probe where moved edge boundary changes winner.
  let L=1000000000n,rd=L*L+1n,rc=L*L-1n,rs=2n*L,Qp=P.map(p=>mul(p,rd)),u=z%n,Q0=Qp[u];Q0[0]=P[u][0]*rc-P[u][1]*rs;Q0[1]=P[u][0]*rs+P[u][1]*rc;chk(dot(Q0,Q0)===(D*rd)*(D*rd),'actual unit rotation');
  for(let [i,j]of E){let w=Array(d).fill(0n);for(let f of F)if(f.I.includes(i)&&f.I.includes(j))w=w.map((x,k)=>x+f.v[k]);let h=dot(P[i],w);chk(h===dot(P[j],w)&&P.every((p,k)=>k===i||k===j||dot(p,w)<h),'true exposed pair core margin');edgeCoreChecks++;
   if(i===u||j===u){let e=sub(P[i],P[j]),f=sub(Qp[i],Qp[j]),a=dot(w,f),b=dot(e,f);if(a!==0n&&b!==0n){let den=2n*abs(b),num=-(b>0n?a:-a),v=w.map((x,k)=>den*x+num*e[k]);let p=best(P,v),q=best(Qp,v);if((p===String(i)||p===String(j))&&(q===String(i)||q===String(j))){chk(p!==q,'actual interface moved decision witness');edgeMotionWitness++}}}
  }
  physicalBanks++;facets+=F.length;edges+=E.length;largestD=Math.max(largestD,d);
 }
 let boxBanks=0,boxTangentModes=[];
 for(let d=2;d<=5;d++){let P=Array.from({length:1<<d},(_,s)=>Array.from({length:d},(_,i)=>(s>>i&1?1n:-1n))),E=[];for(let i=0;i<P.length;i++)for(let j=0;j<d;j++)if(!(i>>j&1))E.push([i,i|(1<<j)]);let R=rows(P,E),N=P.length*d,r1=rank(R.A,N),r2=rank(R.A.concat(R.tangent),N);chk(N-r1===2*d&&N-r2===d-1,'unit box exact parallel deformation dimensions');boxTangentModes.push({d,parallelDim:N-r1,unitTangentDim:N-r2});boxBanks++}
 let planarBanks=0,evenModes=0,oddRigid=0,planarQueries=0,planarEdgeChecks=0;
 for(let n=3;n<=20;n++){
  let U=Array.from({length:n},(_,i)=>{let t=BigInt(i-Math.floor(n/2));return{D:1n+t*t,P:[1n-t*t,2n*t]}}),D=U.reduce((a,x)=>lcm(a,x.D),1n),P=U.map(x=>mul(x.P,D/x.D)),E=Array.from({length:n},(_,i)=>[i,(i+1)%n]),R=rows(P,E),rk=rank(R.A.concat(R.tangent),2*n);chk(rk===2*n-(n%2===0?1:0),'circle unit tangent midpoint parity rank');
  let L=BigInt(10000*n*n),rd=L*L+1n,rc=L*L-1n,rs=2n*L,Q=P.map((p,i)=>{let s=i%2?1n:-1n;return[p[0]*rc-s*p[1]*rs,s*p[0]*rs+p[1]*rc]});chk(Q.every(v=>dot(v,v)===(D*rd)*(D*rd)),'actual rational alternating unit circle rotation');
  for(let [i,j]of E){let a=sub(P[i],P[j]),b=sub(Q[i],Q[j]);if(n%2===0||j!==0)chk(parallel(a,b)&&dot(a,b)>0n,'actual parallel oriented edge');else chk(!parallel(a,b),'odd cycle closing edge not invariant');planarEdgeChecks++}
  if(n%2===0){evenModes++;for(let t=0;t<150;t++){let w=[BigInt(rng(101)-50),BigInt(rng(101)-50)];if(dot(w,w)){chk(best(P,w)===best(Q,w),'actual same circle decision map samples');planarQueries++}}}else oddRigid++;
  planarBanks++;
 }
 return{status:'MATCH',physicalSimplicialUnitBanks:physicalBanks,degenerateSkips:degenerateSkip,actualFacets:facets,actualEdges:edges,exactParallelRankChecks:rankChecks,actualConnectedFacetBanks:dualConnected,exactEdgeCoreMarginChecks:edgeCoreChecks,actualMovedDecisionWitnesses:edgeMotionWitness,largestAmbientDimension:largestD,unitBoxBanks:boxBanks,boxTangentModes,actualPlanarBanks:planarBanks,evenAlternatingDeformations:evenModes,oddRigidBanks:oddRigid,actualPlanarDecisionQueries:planarQueries,actualPlanarEdgeChecks:planarEdgeChecks,assertions}
}
console.log(JSON.stringify(verify(),null,2));