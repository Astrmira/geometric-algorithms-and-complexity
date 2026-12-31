
const B=x=>BigInt(x);
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b];}return a;}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,k)=>a.map(x=>x*k),norm=a=>dot(a,a),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function prim(a,sg=false){let g=a.reduce(gcd,0n);if(!g)return a;if(sg&&a.find(x=>x!==0n)<0n)g=-g;return a.map(x=>x/g);}
function Q(v,d=1n){if(d<0n){d=-d;v=scale(v,-1n);}let g=v.reduce(gcd,d);return {v:v.map(x=>x/g),d:d/g};}
function qkey(q){return q.v.join(",")+"/"+q.d;}
function step(q,v,a,b=1n){return Q(add(scale(q.v,b),scale(v,a*q.d)),q.d*b);}
const sgn=x=>x>0n?1:x<0n?-1:0;
function uniq(A,key=x=>x.join(",")){let M=new Map;for(let x of A)M.set(key(x),x);return [...M.values()];}
const I={planar:0,sphere:0,stocks:0,queries:0,tieQueries:0,lineFaces:0,planeSectors:0,signPatterns:0,closedBlockerUpdates:0,orderPairs:0,tangentChecks:0,tangentBlockers:0,orderBounds:0,rankRows:0,acceptedEdges:0,netBands:0,maskCandidates:0,exactGlobalOpt:0,graphBuilds:0,hops:0,walks:0,maxHops:0,lowerStocks:0,lowerIntervals:0,sphereLowerChecks:0},records=[];let assertions=0;
function chk(x,msg){assertions++;if(!x)throw Error(msg);}
function perturb(q,n,L,cfn){
 let a=1n,b=1n;
 for(const l of L){const z=cfn(l,q),s=dot(l.n,n);if(z===0n||s===0n)continue;const aa=abs(z),bb=2n*abs(s)*q.d;if(aa*b<a*bb){a=aa;b=bb;}}
 return [step(q,n,a,b),step(q,n,-a,b)];
}
function planeQueries(P){
 const L=[];
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
  let a=prim([...scale(sub(P[j],P[i]),2n),norm(P[j])-norm(P[i])],true);
  L.push({n:a.slice(0,2),c:a[2],key:a.join(",")});
 }
 const lines=uniq(L,x=>x.key),A=[];
 for(let i=0;i<lines.length;i++){
  let l=lines[i],[a,b]=l.n,c=l.c,vec=[-b,a],V=[];
  for(let j=0;j<lines.length;j++)if(j!==i){
   let m=lines[j],[e,f]=m.n,g=m.c,D=a*f-b*e;if(!D)continue;
   let q=Q([c*f-b*g,a*g-c*e],D);V.push(q);A.push(q);
  }
  V=uniq(V,qkey).sort((u,v)=>sgn(dot(vec,u.v)*v.d-dot(vec,v.v)*u.d));
  let F=[];
  if(!V.length)F.push(a?Q([c,0n],a):Q([0n,c],b));
  else{
   F.push(step(V[0],vec,-1n));for(let j=1;j<V.length;j++){let u=V[j-1],v=V[j];F.push(Q(add(scale(u.v,v.d),scale(v.v,u.d)),2n*u.d*v.d));}
   F.push(step(V.at(-1),vec,1n));
  }
  for(let q of F){chk(dot(l.n,q.v)===l.c*q.d,"line sample");const cfn=(m,q)=>dot(m.n,q.v)-m.c*q.d;
   chk(lines.filter(m=>cfn(m,q)===0n).length===1,"isolated line face");A.push(q,...perturb(q,l.n,lines,cfn));I.lineFaces++;
  }
 }
 if(!A.length)A.push(Q([0n,0n]));
 return uniq(A,qkey);
}
function sphereQueries(P){
 const L=[];
 for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let n=prim(sub(P[j],P[i]),true);L.push({n,key:n.join(",")});}
 const planes=uniq(L,x=>x.key),A=[Q([0n,0n,0n])];
 for(let i=0;i<planes.length;i++){
  let n=planes[i].n;let a=cross(n,[1n,0n,0n]);if(!norm(a))a=cross(n,[0n,1n,0n]);let b=cross(n,a),V=[];
  for(let j=0;j<planes.length;j++)if(j!==i){let v=prim(cross(n,planes[j].n));if(!norm(v))continue;V.push(v,scale(v,-1n));}
  V=uniq(V);const half=v=>{let x=dot(v,a),y=dot(v,b);return y>0n||(y===0n&&x>=0n)?0:1;};
  V.sort((u,v)=>half(u)-half(v)||-sgn(dot(u,a)*dot(v,b)-dot(u,b)*dot(v,a)));
  for(let v of V)A.push(Q(v));
  let F=[];
  if(!V.length)F.push(prim(a));
  else for(let j=0;j<V.length;j++){
   let u=V[j],v=V[(j+1)%V.length],f=prim(add(u,v));if(!norm(f))f=prim(cross(n,u));F.push(f);
  }
  for(let v of F){let q=Q(v),cfn=(m,q)=>dot(m.n,q.v);chk(cfn(planes[i],q)===0n,"sphere plane sample");chk(planes.filter(m=>cfn(m,q)===0n).length===1,"isolated sphere sector");A.push(q,...perturb(q,n,planes,cfn));I.planeSectors++;}
 }
 return uniq(A,qkey);
}
function scores(P,q){return P.map(x=>norm(x)*q.d-2n*dot(x,q.v));}
function ranks(S){return S.map(x=>S.filter(y=>y<x).length);}
function signature(S){return ranks(S).join(",");}
function bitcount(x){let c=0;while(x){x&=x-1;c++;}return c;}
function maskFor(P,p,k){let M=0;for(let j=0;j<P.length;j++)if(j!==p&&P[p][j]<=k)M|=1<<j;return M;}
function minhit(rows,allowed,n){
 rows=uniq(rows,x=>x).sort((a,b)=>bitcount(a)-bitcount(b));let req=[];
 for(let r of rows){chk((r&allowed)===r,"allowed complete range");if(!req.some(s=>(s&r)===s))req.push(r);}
 if(!req.length)return 0;let best=allowed,k=bitcount(best);
 for(let m=allowed;;m=(m-1)&allowed){if(bitcount(m)<k&&req.every(r=>(r&m)!==0)){best=m;k=bitcount(m);}I.maskCandidates++;if(!m)break;}
 return best;
}
let seed=8259485;
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
function randomPlane(n){let A=[];while(A.length<n){let a=[B(rnd(25)-12),B(rnd(25)-12)];if(!A.some(x=>x.join()==a.join()))A.push(a);}return A;}
function sphereStock(raw){let W=raw.map(([a,b,c])=>{a=B(a);b=B(b);c=B(c);return Q([2n*a*c,2n*b*c,c*c-a*a-b*b],a*a+b*b+c*c);});let d=W.reduce((a,q)=>a*q.d/gcd(a,q.d),1n);return W.map(q=>scale(q.v,d/q.d));}
function randomSphere(n){let raw=[],seen=new Set;while(raw.length<n){let a=rnd(9)-4,b=rnd(9)-4;let k=a+","+b;if(!seen.has(k)){seen.add(k);raw.push([a,b,3]);}}return sphereStock(raw);}
const theta=[[1,2],[1,3],[1,5],[1,10],[1,25]];
function analyze(P,sphere,label){
 const n=P.length,Qall=sphere?sphereQueries(P):planeQueries(P),M=new Map;I.stocks++;I[sphere?"sphere":"planar"]++;
 for(let q of Qall){let S=scores(P,q),R=ranks(S),k=R.join(",");if(!M.has(k))M.set(k,{q,S,R});}
 let A=[...M.values()];I.queries+=Qall.length;I.signPatterns+=A.length;
 let C=Array.from({length:n},()=>Array(n).fill(n));let tied=0;
 for(let {S,R,q} of A){
  if(new Set(R).size<n){I.tieQueries++;tied++;}
  for(let p=0;p<n;p++)for(let y=p+1;y<n;y++)if(S[p]===S[y]){let c=S.filter(s=>s<=S[p]).length-2;if(c<C[p][y]){C[p][y]=C[y][p]=c;I.closedBlockerUpdates++;}}
 }
 for(let p=0;p<n;p++)for(let y=p+1;y<n;y++){chk(C[p][y]<=n-2,"pair center exists");I.orderPairs++;}
 for(let {S,R,q} of A){
  for(let p=0;p<n;p++)for(let y=0;y<n;y++)if(R[y]<R[p]){
   // independent exact contraction witness
   let v=sub(P[y],P[p]),a=sub(q.v,scale(P[p],q.d)),den=2n*dot(a,v),num=norm(v)*q.d;
   chk(den>num&&num>0n,"strict contraction parameter");
   let c=Q(add(scale(P[p],den),scale(a,norm(v))),den);
   let W=scores(P,c);chk(W[p]===W[y],"contracted equal");
   let blockers=0;for(let j=0;j<n;j++)if(j!==p&&j!==y&&W[j]<=W[p]){chk(S[j]<S[p],"blocker strictly inside original");blockers++;I.tangentBlockers++;}
   chk(blockers<=R[p]-1&&C[p][y]<=blockers,"exact order bound");I.tangentChecks++;
  }
 }
 for(let k=0;k<n;k++){let e=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(C[i][j]<=k)e++;chk(e<=18*n*(k+1),"shallow edge absolute bound");I.orderBounds++;}
 let rec={label,n,faces:Qall.length,weakOrders:A.length,tied,theta:[]};
 for(let [u,v] of theta){
  const out=Array(n).fill(0),global=Array(n).fill(0),allMask=(1<<n)-1;
  let rows=Array.from({length:n},()=>new Map);
  for(let {R} of A)for(let p=0;p<n;p++)if(R[p]>0){
   let r=R[p],k=2**Math.floor(Math.log2(r)),h=Math.floor(u*r/v),a=0;
   for(let y=0;y<n;y++)if(R[y]<=h){a|=1<<y;chk(R[y]<r,"strict accepted rank");I.acceptedEdges++;}
   chk(bitcount(a)>=h+1,"complete plateau cardinality");let cand=maskFor(C,p,2*k);chk((a&cand)===a,"net candidate covers whole trace");if(!rows[p].has(k))rows[p].set(k,new Set);rows[p].get(k).add(a);I.rankRows++;
  }
  for(let p=0;p<n;p++){
   for(let [k,R] of rows[p]){let Ck=maskFor(C,p,2*k);let m=minhit([...R],Ck,n);out[p]|=m;I.netBands++;}
   global[p]=minhit([...rows[p].values()].flatMap(x=>[...x]),allMask^(1<<p),n);chk(bitcount(global[p])<=bitcount(out[p]),"global minimum vs dyadic");I.exactGlobalOpt++;
  }
  let mh=0;for(let {R,S} of A)for(let p=0;p<n;p++){
   let cur=p,steps=0;
   while(R[cur]>0){let y=-1;for(let j=0;j<n;j++)if(out[cur]&(1<<j))if(y<0||S[j]<S[y])y=j;
    chk(y>=0&&R[y]<=Math.floor(u*R[cur]/v),"all query strict rank greedy");cur=y;steps++;I.hops++;
   }
   let b=0,r=n-1;while(r>0){r=Math.floor(u*r/v);b++;}
   chk(steps<=b,"hop bound");mh=Math.max(mh,steps);I.walks++;
  }
  I.maxHops=Math.max(I.maxHops,mh);I.graphBuilds++;rec.theta.push({theta:u+"/"+v,edges:out.reduce((s,x)=>s+bitcount(x),0),opt:global.reduce((s,x)=>s+bitcount(x),0),maxHops:mh});
 }
 records.push(rec);
}
const stocks=[];
for(let i=0;i<12;i++)stocks.push([randomPlane(6+i%4),false,"random-plane-"+i]);
stocks.push([[0,1,2,3,4,5,7,11].map(x=>[B(x),0n]),false,"collinear"]);
stocks.push([[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2],[1,2],[2,2]].map(x=>x.map(B)),false,"grid"]);
stocks.push([[[5,0],[3,4],[-3,4],[-5,0],[-3,-4],[3,-4],[0,5],[0,-5]].map(x=>x.map(B)),false,"cocircular"]);
for(let i=0;i<8;i++)stocks.push([randomSphere(5+i%4),true,"random-sphere-"+i]);
stocks.push([[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(x=>x.map(B)),true,"octahedron"]);
stocks.push([sphereStock([[0,0,1],[1,0,2],[2,0,1],[-1,0,2],[-2,0,1],[3,0,1]]),true,"great-circle"]);
for(let s of stocks)analyze(...s);
function ceildiv(a,b){return Math.floor((a+b-1)/b);}
for(let n of [64,101,256,511,1024,4096])for(let [u,v] of [[1,2],[1,4],[1,5],[1,11],[1,27],[1,101],[1,n],[1,2*n]]){
 let T=Math.floor(n/4),ts=[];
 if(u*4<=v){for(let K=4;2*K<=T;K*=4){let L=ceildiv(5*u*K+3*v,v);for(let t=K;t<2*K;t+=L)ts.push(t);}}
 else for(let t=4;t<=T;t*=4)ts.push(t);
 let right=-1,p=Math.floor(n/2);
 for(let t of ts){let h=Math.floor(u*(2*t-1)/v),a=Math.floor((h+1)/2),left=p+t-a,R=p+t+a;
   chk(left>right,"disjoint lower intervals");right=R;
   chk(p+2*t-1<=n&&p>=1,"unclipped original rank");
   // exact closed formula rank by integer line distances
   for(let y of [left-1,left,left+1,R-1,R,R+1,p,p+t])if(y>=1&&y<=n){
    let d=Math.abs(y-p-t),r=d===0?0:Math.max(0,Math.min(n,p+t+d-1)-Math.max(1,p+t-d+1)+1);chk((r<=h)===(y>=left&&y<=R),"integer interval rank");
   }I.lowerIntervals++;
 }I.lowerStocks++;
}
// equal-angle rational unit-circle rotation, no floating trigonometry.
for(let n of [8,16,24,32]){
 let m=B(2*n),a=m*m-1n,b=2n*m,D=m*m+1n,x=1n,y=0n,A=[];
 for(let j=0;j<n;j++){A.push([x*D**B(n-1-j),y*D**B(n-1-j),0n]);[x,y]=[a*x-b*y,b*x+a*y];}
 chk(A.every(p=>norm(p)===norm(A[0])),"unit radius common denominator");
 for(let p of A){let r=ranks(A.map(q=>norm(sub(p,q)))),idx=A.indexOf(p),s=ranks(A.map((q,j)=>B(Math.abs(j-idx))));
  chk(r.join()==s.join(),"exact equal-angle ordering");I.sphereLowerChecks++;}
}
const result={I,assertions,records};console.log(JSON.stringify(result,null,2));
