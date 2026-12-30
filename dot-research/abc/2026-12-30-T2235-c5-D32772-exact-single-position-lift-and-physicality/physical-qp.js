
function frac(n,d=1n){assert(d,'den');if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
function fsub(a,b){return frac(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);}
function fmul(a,b){return frac(a[0]*b[0],a[1]*b[1]);}
function solveExact(A,b){let n=A.length,M=A.map((r,i)=>r.concat(b[i])),prev=1n;for(let k=0;k<n-1;k++){let j=k;while(j<n&&!M[j][k])j++;if(j===n)return null;if(j!==k)[M[j],M[k]]=[M[k],M[j]];let p=M[k][k];for(let i=k+1;i<n;i++){for(let j=k+1;j<=n;j++){let z=M[i][j]*p-M[i][k]*M[k][j];assert(z%prev===0n,'Bareiss');M[i][j]=z/prev;}M[i][k]=0n;}prev=p;}if(!M[n-1][n-1])return null;let x=Array(n);for(let i=n-1;i>=0;i--){let q=[M[i][n],1n];for(let j=i+1;j<n;j++)q=fsub(q,fmul([M[i][j],1n],x[j]));x[i]=frac(q[0],q[1]*M[i][i]);}return x;}
function fValue(v,Q,N){return frac(Q.reduce((s,q,i)=>s+q*v.p[i]*v.p[i],0n)-N*v.p[3]*v.d,v.d*v.d);}
function qMin(V,rows,base,strict,Q,N,stats){let ids=Array.from({length:base},(_,i)=>i).concat([...new Set(strict)]),seen=new Set;
for(let v of V)for(let k=1;k<=4;k++)for(let F of comb(v.A.length,k)){let J=F.map(i=>v.A[i]).sort((a,b)=>a-b),key=J.join(',');if(seen.has(key)||!J.some(j=>rows[j].n[3]))continue;seen.add(key);let M=Array.from({length:4+k},(_,i)=>Array(4+k).fill(0n)),b=Array(4+k).fill(0n);for(let i=0;i<3;i++)M[i][i]=2n*Q[i];b[3]=N;for(let [h,j] of J.entries()){let R=rows[j];for(let t=0;t<4;t++)M[4+h][t]=M[t][4+h]=R.n[t];b[4+h]=R.b;}
stats.qpSystems++;let x=solveExact(M,b);if(!x)continue;stats.qpNonsingular++;if(x.slice(4).some(q=>q[0]<0n))continue;let d=x.slice(0,4).map(q=>q[1]).reduce((s,z)=>s/gcd(s,z)*z,1n),p=x.slice(0,4).map(([n,z])=>n*(d/z)),u=vNorm(p,d);let ok=true;for(let j of ids){stats.qpSigns++;if(val(rows[j],u)<0n){ok=false;break;}}if(!ok)continue;
for(let j=0;j<4+k;j++){let q=[0n,1n];for(let i=0;i<4+k;i++)q=fsub(q,fmul([-M[j][i],1n],x[i]));assert(q[0]===b[j]*q[1],'KKT residual');}return {v:u,active:J,lambda:x.slice(4).map(q=>q.map(String))};}
throw Error('no KKT minimizer');}
function physicalBranch(V,rows,base,strict,Q,N,stats){let positive=null,negative=null,zero=[];
for(let v of V){let f=fValue(v,Q,N)[0];stats.qVertices++;if(f>0n)positive=v;else if(f<0n)negative=v;else zero.push(v);}
const S=v=>strict.every(j=>val(rows[j],v)>0n);
if(!positive){let witness=zero.find(S);if(witness)return {yes:true,kind:'maxzero',witness};return {yes:false,kind:zero.length?'max0strict':'maxnegative'};}
if(negative)return {yes:true,kind:'cross',positive,negative};
let q=qMin(V,rows,base,strict,Q,N,stats),f=fValue(q.v,Q,N)[0];if(f<0n)return {yes:true,kind:'crossKKT',positive,negative:q.v,KKT:q};
if(f>0n)return {yes:false,kind:'minpositive',KKT:q};
return S(q.v)?{yes:true,kind:'minzero',witness:q.v,KKT:q}:{yes:false,kind:'min0strict',KKT:q};}
function averageV(V){let D=V.map(v=>v.d).reduce((s,d)=>s/gcd(s,d)*d,1n),p=[0n,0n,0n,0n];for(let v of V)for(let i=0;i<4;i++)p[i]+=v.p[i]*(D/v.d);return vNorm(p,D*BigInt(V.length));}
function blendV(a,b,t,d){return vNorm(a.p.map((x,j)=>x*b.d*(d-t)+b.p[j]*a.d*t),a.d*b.d*d);}
function trueAt(v,clauses,rows,Q,N){let q=Q.reduce((s,w,j)=>s+w*v.p[j]*v.p[j],0n),p=v.p.slice(0,3).map(x=>x*v.d*N).concat(q),d=v.d*v.d*N,z=vNorm(p,d);return clauses.every(A=>A.some(j=>val(rows[j],z)>0n))?z:null;}
function witnessCross(R,V,clauses,rows,strict,Q,N){if(R.witness){let w=trueAt(R.witness,clauses,rows,Q,N);assert(w,'literal physical equality');return w;}let mid=averageV(V),plus=R.positive,minus=R.negative,d=2n;while(fValue(blendV(plus,mid,1n,d),Q,N)[0]<=0n)d*=2n;plus=blendV(plus,mid,1n,d);d=2n;while(fValue(blendV(minus,mid,1n,d),Q,N)[0]>=0n)d*=2n;minus=blendV(minus,mid,1n,d);assert(strict.every(j=>val(rows[j],plus)>0n&&val(rows[j],minus)>0n),'strict endpoints');
let lo=0n,hi=1n,z=1n;for(let t=0;t<256;t++){let d=z*2n,k=lo+hi,v=blendV(minus,plus,k,d),w=trueAt(v,clauses,rows,Q,N);if(w)return w;let s=fValue(v,Q,N)[0];if(s<0n){lo=k;hi*=2n;}else {hi=k;lo*=2n;}z=d;}return null;}
function physicalCNF(C,cl,B,cap=2000){let clauses=activeClauses(C,cl,B),P=liftedBox(C,B),base=P.rows.length,rows=P.rows,L=clauses.map(A=>A.map(P.literal)),rankCache=new Map,stats={nodes:0,signs:0,pairs:0,ranks:0,newVerts:0,maxV:P.V.length,qpSystems:0,qpNonsingular:0,qpSigns:0,qVertices:0},W=B.H.map((x,j)=>x-B.L[j]),Q=W.map(x=>x*x),N=Q.reduce((s,x)=>s+x,0n),hist={},union=new Map,unknown=false,term=0,physical=0,witness=null;
function go(V,active,strict){if(++stats.nodes>cap){unknown=true;return;}stats.maxV=Math.max(stats.maxV,V.length);let best=null,remaining=[];
for(let A of active){let L=[],sat=false;for(let j of A){if(strict.includes(j)){sat=true;break;}let pos=false,all=true;for(let v of V){let q=val(rows[j],v);stats.signs++;if(q>0n)pos=true;else all=false;}if(all){sat=true;break;}if(pos)L.push(j);}if(sat)continue;if(!L.length)return;remaining.push(L);if(!best||L.length<best.length)best=L;}
if(!best){term++;let R=physicalBranch(V,rows,base,strict,Q,N,stats);hist[R.kind]=(hist[R.kind]||0)+1;if(R.yes){physical++;for(let v of V){let key=v.p.concat(v.d).join(',');if(!union.has(key))union.set(key,{p:v.p,d:v.d});}if(!witness){let w=witnessCross(R,V,L,rows,strict,Q,N);if(w){let D=2n*B.d,x=B.L.map((v,i)=>(v+B.H[i])*w.d+W[i]*w.p[i]),d=D*w.d;witness={x:x.map(String),d:String(d)};}}}return;}
for(let j of best){if(unknown)return;let U=clipPoly(V,rows,j,strict,rankCache,stats);if(U.length)go(U,remaining.filter(A=>A!==best),strict.concat(j));}}
go(P.V,L,[]);return {unknown,stats,term,physical,hist,witness,V:[...union.values()].map(v=>({p:v.p.map(String),d:String(v.d)}))};}
