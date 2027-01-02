
const add=(M,k,v=1n)=>M.set(k,(M.get(k)||0n)+v),num=x=>Object.fromEntries([...x].sort((a,b)=>a[0]-b[0]).map(([k,v])=>[k,String(v)]));
const bit=(i,j)=>1<<(i*4+j);
function exceptional(){
 let slots=[];
 for(let[i,j]of[[1,1],[1,2],[2,2]])slots.push([{role:"none"},...([2,3].map(alpha=>({role:"HH",i,j,alpha,beta:"top"})))]);
 for(let j=0;j<=2;j++){let V=[{role:"none"},{role:"T",i:0,j,alpha:0,beta:"top"}];for(let i=0;i<=j;i++)V.push({role:"T",i,j,alpha:1,beta:"top"});slots.push(V);}
 for(let i=1;i<=3;i++){let V=[{role:"none"},{role:"E",i,j:3,alpha:3,beta:0}];for(let j=i;j<=3;j++)V.push({role:"E",i,j,alpha:3,beta:1});slots.push(V);}
 let hist=new Map(),byS=new Map(),count=0n;
 function dfs(k,mask,na0,nb0,e,HH,T,E){
  if(k===slots.length){if(e>10)return;add(hist,e);add(byS,[e,HH,T,E].join(","));count++;return;}
  for(let q of slots[k]){
   if(q.role==="none"){dfs(k+1,mask,na0,nb0,e,HH,T,E);continue;}
   let m=bit(q.i,q.j);if(mask&m||na0+Number(q.alpha===0)>1||nb0+Number(q.beta===0)>1)continue;
   dfs(k+1,mask|m,na0+Number(q.alpha===0),nb0+Number(q.beta===0),e+1,HH+Number(q.role==="HH"),T+Number(q.role==="T"),E+Number(q.role==="E"));
  }
 }
 dfs(0,0,0,0,0,0,0,0);return{hist,byS,count};
}
function side(){
 let hist=new Map(),slots=[];
 for(let i=1;i<=3;i++){let V=[{role:"none"},{i,j:3,beta:0}];for(let j=i;j<=3;j++)V.push({i,j,beta:1});slots.push(V);}
 function dfs(k,n0,s){if(k===slots.length){add(hist,s);return;}for(let q of slots[k]){if(q.role==="none"){dfs(k+1,n0,s);continue;}if(n0+Number(q.beta===0)>1)continue;dfs(k+1,n0+Number(q.beta===0),s+1);}}
 dfs(0,0,0);return hist;
}
function corner(){
 let hist=new Map(),chain=[];
 for(let i=0;i<=3;i++)for(let j=i;j<=3;j++)chain.push([i,j]);
 let all=[];function gen(seq){all.push(seq.slice());let p=seq.at(-1);for(let q of chain)if(!p||p[0]<q[0]&&p[1]<q[1])gen(seq.concat([q]));}gen([]);
 for(let seq of all){
  // optional (0,1), possible i0,j0..3; optional (1,0), i0..3,j3.
  for(let ja=-1;ja<=3;ja++)for(let ib=-1;ib<=3;ib++)for(let dead=0;dead<2;dead++){
   let v=seq.length+Number(ja>=0)+Number(ib>=0);if(v>4)continue;
   let labels=seq.map(q=>bit(...q));if(ja>=0)labels.push(bit(0,ja));if(ib>=0)labels.push(bit(ib,3));if(new Set(labels).size!==labels.length)continue;
   let X=(ja<0?[]:[[0,ja]]).concat(seq,ib<0?[]:[[ib,3]]);
   let ok=true;for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++)if(X[i][0]>=X[j][1])ok=false;if(!ok)continue;
   // (0,1) to (1,1) forces Low edge (target alpha<=1), so j strictly increases if left leg L/M.
   if(ja>=0&&seq.length&&ja>=seq[0][1])continue;
   // (1,1) to (1,0) forces High (source beta<=1), so i strictly increases.
   if(ib>=0&&seq.length&&seq.at(-1)[0]>=ib)continue;
   add(hist,v+dead);
  }
 }
 return hist;
}
function choose(n,k){if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r}
function packet(){
 let X=exceptional(),S=side(),C=corner(),E=new Map();
 for(let[e,a]of X.hist)for(let[s,b]of S)for(let[c,d]of C)add(E,e+s+c,a*b*d);
 let counts=[];let all=0n,def=0n,off=0n;
 for(let[e,m]of [...E].sort((a,b)=>a[0]-b[0]))if(e>=8&&e<=18){
  let d=choose(e-2,6),t=choose(e+10,18);counts.push({e,signatures:String(m),deficitPerSignature:String(d),offsetPerSignature:String(t)});all+=m;def+=m*d;off+=m*t;
 }
 return{exceptional:num(X.hist),side:num(S),corner:num(C),allRemainders:num(E),overweightCounts:counts,totalRemainderSignatures:String(all),deficitSignatures:String(def),offsetSignatures:String(off)};
}

function validException(X){
 let n=X.length,A=Array.from({length:n},()=>Array(n).fill(false));
 function ok(p,q){if(p.beta===0||q.alpha===0)return false;let hi=p.i<q.i,lo=p.j<q.j;if(!hi&&!lo)return false;if(p.beta!=="top"&&!hi)return false;if(q.alpha<=1&&!lo)return false;return true;}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let p=ok(X[i],X[j]),q=ok(X[j],X[i]);if(!p&&!q)return false;if(!q)A[i][j]=true;if(!p)A[j][i]=true;}
 for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(A[i][k])for(let j=0;j<n;j++)if(A[k][j])A[i][j]=true;
 return A.every((r,i)=>!r[i]);
}
function maximumPath(X,p,q){
 const exP=p.role!==undefined,exQ=q.role!==undefined;
 let V=[p,...X.filter(v=>v!==p&&v!==q&&p.i<=v.i&&p.j<=v.j&&v.i<=q.i&&v.j<=q.j).sort((a,b)=>a.i+a.j-b.i-b.j||a.i-b.i),q],n=V.length;
 let W=V.map((v,i)=>Number(i>0&&i<n-1||i===0&&exP||i===n-1&&exQ)),H=Array.from({length:n},()=>Array(n).fill(false)),L=H.map(r=>r.slice()),E=H.map(r=>r.slice());
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let a=V[i],b=V[j];if(a.i>b.i||a.j>b.j)continue;
  let hi=a.i<b.i,lo=a.j<b.j,equal=!hi&&!lo;
  // Middle edges are optional at a virtual endpoint; a rank/label-incompatible M edge there must be the safe exterior sector.
  // Between actual exceptional nodes an incompatible M edge cannot occur at all (the order test already rejects forced orders).
  let canM=(hi||lo)&&a.beta!==0&&b.alpha!==0&&(a.beta==="top"||hi)&&(b.alpha>=2||lo);
  let virtual=i===0&&!exP||j===n-1&&!exQ;
  if(!canM&&!virtual)continue;
  E[i][j]=true;
  if(!canM){H[i][j]=L[i][j]=true;continue;}
  H[i][j]=hi&&(!lo||a.beta!=="top");
  L[i][j]=lo&&(!hi||b.alpha<=1);
 }
 let F=Array(n).fill(-99),B=Array(n).fill(-99);F[0]=W[0];B[n-1]=W[n-1];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(H[i][j])F[j]=Math.max(F[j],F[i]+W[j]);
 for(let j=n-1;j>=0;j--)for(let i=0;i<j;i++)if(L[i][j])B[i]=Math.max(B[i],B[j]+W[i]);
 let best=Math.max(F[n-1],B[0]);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(E[i][j])best=Math.max(best,F[i]+B[j]);
 return best;
}

function patterns2(){
 let slots=[];
 for(let[i,j]of[[1,1],[1,2],[2,2]])slots.push([null,...[2,3].map(alpha=>({role:"H",i,j,alpha,beta:"top"}))]);
 for(let j=0;j<=2;j++){let V=[null,{role:"T",i:0,j,alpha:0,beta:"top"}];for(let i=0;i<=j;i++)V.push({role:"T",i,j,alpha:1,beta:"top"});slots.push(V);}
 for(let i=1;i<=3;i++){let V=[null,{role:"E",i,j:3,alpha:3,beta:0}];for(let j=i;j<=3;j++)V.push({role:"E",i,j,alpha:3,beta:1});slots.push(V);}
 let E=new Map();
 function dfs(k,mask,na0,nb0,X){
  if(k===slots.length){
   if(!validException(X))return;
   
let t=Array(3).fill(0),pi=Array(3).fill(null),xi=Array(4).fill(null),x=Array(4).fill(-1),M=Array.from({length:3},()=>Array.from({length:4},()=>Array.from({length:4},()=>[-1,-1])));
 for(let p of X)if(p.role==="T"){t[p.j]=1;pi[p.j]=p;}else if(p.role==="E"){xi[p.i]=p;x[p.i]=p.j;}
 for(let j=0;j<=2;j++)for(let i=j;i<=3;i++)for(let z=i;z<=3;z++)for(let low=0;low<2;low++){
  if(xi[i]&&xi[i].j!==z)continue;let q=xi[i]||{i,j:z,alpha:low?1:2,beta:1},best=99;
  let ps=pi[j]?[pi[j]]:Array.from({length:j+1},(_,u)=>({i:u,j,alpha:1,beta:"top"}));
  for(let p of ps)best=Math.min(best,maximumPath(X,p,q));M[j][i][z][low]=best;
 }

let N=Array.from({length:3},()=>Array.from({length:4},()=>Array(4).fill(-1)));
for(let k=0;k<3;k++){let[r,c]=[[1,1],[1,2],[2,2]][k],p={i:r,j:c,alpha:2,beta:"top"};for(let i=r;i<=3;i++)for(let z=Math.max(i,c);z<=3;z++){if(xi[i]&&xi[i].j!==z)continue;let q=xi[i]||{i,j:z,alpha:2,beta:1};N[k][i][z]=maximumPath(X,p,q);}}
let A0=X.find(q=>q.role==="T"&&q.alpha===0)?.j??-1,B0=X.find(q=>q.role==="E"&&q.beta===0)?.i??-1,aBad=Number(X.some(q=>q.role==="T"&&q.j===0&&q.alpha===1)),bBad=Number(X.some(q=>q.role==="E"&&q.i===3&&q.beta===1)),need=Number(X.some(q=>q.role==="E"&&q.i===2&&q.beta===1));
add(E,JSON.stringify([X.length,t,x,M,N,A0,B0,aBad,bBad,need]));return;
  }
  for(let q of slots[k]){if(q===null){dfs(k+1,mask,na0,nb0,X);continue;}let m=bit(q.i,q.j);if(mask&m||na0+Number(q.alpha===0)>1||nb0+Number(q.beta===0)>1)continue;dfs(k+1,mask|m,na0+Number(q.alpha===0),nb0+Number(q.beta===0),X.concat(q));}
 }
 dfs(0,0,0,0,[]);
 let S=new Map(),ss=[];
 for(let i=1;i<=3;i++){let V=[null,{i,j:3,beta:0}];for(let j=i;j<=3;j++)V.push({i,j,beta:1});ss.push(V);}
 function sd(k,n0,v,S0=-1,sbad=0,sneed=0){if(k===ss.length){add(S,JSON.stringify([v,S0,sbad,sneed]));return;}for(let q of ss[k]){if(q===null){sd(k+1,n0,v,S0,sbad,sneed);continue;}if(n0+Number(q.beta===0)>1)continue;let w=v.slice();w[q.i]=q.j;sd(k+1,n0+Number(q.beta===0),w,q.beta===0?q.i:S0,sbad||Number(q.beta===1&&q.i===3),sneed||Number(q.beta===1&&q.i===2));}}
 sd(0,0,Array(4).fill(-1));
 let C=new Map(),chain=[];for(let i=0;i<=3;i++)for(let j=i;j<=3;j++)chain.push([i,j]);
 let all=[];function gen(seq){all.push(seq.slice());let p=seq.at(-1);for(let q of chain)if(!p||p[0]<q[0]&&p[1]<q[1])gen(seq.concat([q]));}gen([]);
 for(let seq of all)for(let ja=-1;ja<=3;ja++)for(let ib=-1;ib<=3;ib++)for(let dead=0;dead<2;dead++){
  let v=seq.length+Number(ja>=0)+Number(ib>=0);if(v>4)continue;let X=(ja<0?[]:[[0,ja]]).concat(seq,ib<0?[]:[[ib,3]]);
  if(new Set(X.map(q=>bit(...q))).size!==X.length)continue;
  let ok=true;for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++)if(X[i][0]>=X[j][1])ok=false;if(!ok)continue;
  if(ja>=0&&seq.length&&ja>=seq[0][1]||ib>=0&&seq.length&&seq.at(-1)[0]>=ib)continue;
  let Ci=Array(4).fill(0),Cj=Array(4).fill(0),d=Array(4).fill(0),J=Array(4).fill(-1);for(let[i,j]of X){Ci[i]++;Cj[j]++;J[i]=Math.max(J[i],j);if(i===j)d[i]=1;}let cbadA=Number(seq.some(q=>q[1]===0)),cbadB=Number(seq.some(q=>q[0]===3)),cneed=Number(seq.some(q=>q[0]===2));add(C,JSON.stringify([v+dead,Ci,Cj,d,J,ja,ib,dead,cbadA,cbadB,cneed]));
 }
 return{E,S,C};
}

function partial3(){
 let {E,S,C}=patterns2(),by={},old=0,pass=0,defold=0,defnew=0,offold=0,offnew=0,best=-99,ex=null,cache=new Map(),raw=0,flagReject=0;
 const CN=Array.from({length:11},(_,r)=>Number(choose(r+6,6))),ON=Array.from({length:11},(_,r)=>Number(choose(r+18,18)));
 const cp=Array.from({length:11},(_,r)=>Number(choose(r+2,2)));
 function offsets(r,d){let key=r*1000000+d.slice().sort((a,b)=>a-b).reduce((v,x)=>v*10+x,0);if(cache.has(key))return cache.get(key);let D=Array(r+1).fill(0);D[0]=1;for(let min of d){let Q=Array(r+1).fill(0);for(let z=0;z<=r;z++)if(D[z])for(let x=min;x+z<=r;x++)Q[x+z]+=D[z]*cp[x];D=Q;}let val=D.reduce((a,b)=>a+b,0);cache.set(key,val);return val;}
 let EA=[...E].map(([k,v])=>[JSON.parse(k),Number(v)]),SA=[...S].map(([k,v])=>[JSON.parse(k),Number(v)]),CA=[...C].map(([k,v])=>[JSON.parse(k),Number(v)]);
 for(let[[e,t,x,M,N,A0,B0,aBad,bBad,need],ev]of EA)for(let[[Sj,S0,sbad,sneed],sv]of SA){let ns=Sj.filter(v=>v>=0).length;for(let[[nc,Ci,Cj,diag,Cmax,C01,C10,dead,cbadA,cbadB,cneed],cv]of CA){
  let n=e+ns+nc;if(n<8||n>18)continue;let mult=ev*sv*cv;raw+=mult;
  let av=aBad||cbadA,bv=bBad||sbad||cbadB,req=need||sneed||cneed,has=B0===3||S0===3||C10===3||dead;
  if((av||bv)&&!dead||av&&bv||req&&!has||aBad&&(A0>=0||C01>=0)||bBad&&(B0>=0||S0>=0||C10>=0)){flagReject+=mult;continue;}
  let d=[0,0,0,0,0,0];
  for(let j=0;j<=2;j++)for(let i=j;i<=3;i++){
   let shared=i===j?diag[i]:0,si=Number(Sj[i]>=0),xi=Number(x[i]>=0);
   d[j]=Math.max(d[j],t[j]+Cj[j]+si+xi+Ci[i]-shared-4);
   let z=xi?x[i]:si?Sj[i]:Cmax[i];if(z>=0)d[j]=Math.max(d[j],M[j][i][z][Number(!xi&&!si)]+si+Cj[j]+Ci[i]-shared-4);
  }
  let zA=Number(A0>=0),zB=Number(B0>=0),zS=Number(S0>=0),zC=Number(C10>=0),c01=Number(C01>=0),beta0count=zB+zS+zC,qi=zB?B0:zS?S0:C10,qlow=Number(!zB&&!zS);
  if(beta0count)for(let j=0;j<=2;j++){d[j]=Math.max(d[j],t[j]+Cj[j]+beta0count-4);
    if(qi>=j&&(zB||x[qi]<0))d[j]=Math.max(d[j],M[j][qi][3][qlow]+Cj[j]+zS+zC-4);
  }
  if(!dead||bv){
    let pj=zA?A0:0;if(t[0]&&!zA||aBad)throw Error("invalid guaranteed zero chain");
    for(let i=0;i<=3;i++){let si=Number(Sj[i]>=0),xi=Number(x[i]>=0),share=i===0?c01:0,qz=xi?x[i]:si?Sj[i]:Cmax[i];d[0]=Math.max(d[0],zA+c01+si+xi+Ci[i]-share-4);
      if(qz>=0&&i>=pj)d[0]=Math.max(d[0],M[pj][i][qz][Number(!xi&&!si)]+c01+si+Ci[i]-share-4);
    }
    d[0]=Math.max(d[0],zA+c01+beta0count+dead-4);
    if(beta0count&&qi>=pj&&(zB||x[qi]<0))d[0]=Math.max(d[0],M[pj][qi][3][qlow]+c01+zS+zC+dead-4);
  }
  for(let k=0;k<3;k++){let[r,c]=[[1,1],[1,2],[2,2]][k];
   for(let i=r;i<=3;i++){let si=Number(Sj[i]>=0),xi=Number(x[i]>=0),z=xi?x[i]:Sj[i];if(z>=c)d[3+k]=Math.max(d[3+k],N[k][i][z]+si-4);}
   if(zB||zS){let ii=zB?B0:S0;if(ii>=r&&(zB||x[ii]<0))d[3+k]=Math.max(d[3+k],N[k][ii][3]+zS-4);}
  }
  let ds=d.reduce((a,b)=>a+b),slack=n-8-ds,oldN=CN[n-8],newN=slack<0?0:CN[slack],oldOff=ON[n-8],newOff=slack<0?0:offsets(n-8,d);
  old+=mult;defold+=mult*oldN;offold+=mult*oldOff;if(slack>=0){pass+=mult;defnew+=mult*newN;offnew+=mult*newOff;}if(slack>best){best=slack;ex={n,e,Sj,t,x,A0,B0,S0,C01,C10,dead,Ci,Cj,diag,ds,d};}
  let q=by[n]??{old:0,pass:0,defold:0,defnew:0,offold:0,offnew:0};q.old+=mult;q.defold+=mult*oldN;q.offold+=mult*oldOff;if(slack>=0){q.pass+=mult;q.defnew+=mult*newN;q.offnew+=mult*newOff;}by[n]=q;
 }}
 if(![old,pass,defold,defnew,offold,offnew,raw,flagReject,...Object.values(by).flatMap(q=>Object.values(q))].every(Number.isSafeInteger))throw Error("integer count overflow");
 return{groups:[E.size,S.size,C.size],raw:String(raw),flagReject:String(flagReject),old:String(old),pass:String(pass),defold:String(defold),defnew:String(defnew),offold:String(offold),offnew:String(offnew),best,example:ex,by:Object.fromEntries(Object.entries(by).map(([n,q])=>[n,Object.fromEntries(Object.entries(q).map(([k,v])=>[k,String(v)]))]))};
}

if(typeof process!=="undefined")console.log(JSON.stringify(partial3()));
