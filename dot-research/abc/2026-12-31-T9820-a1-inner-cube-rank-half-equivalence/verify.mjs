
let I={positiveBanks:0,medianPenaltyRows:0,xorChecks:0,signedBanks:0,signedRankRows:0,finiteQueryTraces:0,primalWitnessSets:0,dualVertexCandidates:0,dualityFamilies:0,cubeFamilies:0,goodFamilies:0,badFamilies:0,actualBadWitnesses:0,finiteRankChecks:0,gainRateRows:0,quantileCounter:0},assertions=0;function chk(x,m){assertions++;if(!x)throw Error(m);}
const gain=A=>{let G=[typeof A[0]==="bigint"?0n:0];for(let a of A)G=G.concat(G.map(x=>x+a));return G;};
function ranks(G){let cnt=new Map;for(let x of G)cnt.set(x,(cnt.get(x)||0)+1);let mp=new Map,r=0;for(let x of [...cnt.keys()].sort((a,b)=>b-a)){mp.set(x,r);r+=cnt.get(x);}return G.map(x=>mp.get(x));}
function enumMulti(vals,d,fun,start=0,A=[]){if(A.length===d){fun(A);return;}for(let i=start;i<vals.length;i++)enumMulti(vals,d,fun,i,[...A,vals[i]]);}
function ub(A,x){let l=0,r=A.length;while(l<r){let m=(l+r)>>1;if(A[m]<=x)l=m+1;else r=m;}return l;}
for(let k=1;k<=11;k++)enumMulti([1,2,3,5,9,21],k,A=>{
 let G=gain(A),S=[...G].sort((a,b)=>a-b),m=S[S.length/2],W=A.reduce((s,a)=>s+a,0),s=W-m,D=G.indexOf(s);chk(D>=0&&m>=W/2,"median and lower witness");I.positiveBanks++;
 for(let v=0;v<G.length;v++){let w=G[v],u=G[D^v];chk(u>=s-w&&u<=m+w,"XOR central injection");I.xorChecks++;}
 // All integer and between-integer thresholds since weights are integers.
 for(let b=0;b<=2*W+1;b++){let B=b/2,C=S.length-ub(S,B),T=S.length-ub(S,B+m);chk(2*T<=C,"median residual exact");I.medianPenaltyRows++;}
});
for(let d=1;d<=8;d++)enumMulti([-5,-2,-1,0,1,2,5],d,A=>{
 let G=gain(A),R=ranks(G),r=R[0],P=A.filter(x=>x>0);I.signedBanks++;if(!P.length){chk(r===0,"no positive rank");return;}
 let S=gain(P).sort((a,b)=>a-b),m=S[S.length/2];for(let f=0;f<G.length;f++)if(G[f]>=m){chk(R[f]<=Math.floor(r/2),"actual median rank");I.signedRankRows++;}
});
const Q=(n,d=1n)=>{if(d<0n){d=-d;n=-n;}let a=n<0n?-n:n,b=d;while(b){[a,b]=[b,a%b];}return [n/a,d/a];};
const qa=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),qs=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),qm=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),qd=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),qcmp=(a,b)=>{let x=a[0]*b[1]-b[0]*a[1];return x>0n?1:x<0n?-1:0;},Z=Q(0n),O=Q(1n),Hf=Q(1n,2n);
function solve(A,b){
 let m=A.length,n=A[0].length,T=A.map((x,i)=>[...x,b[i]].map(y=>typeof y==="bigint"?Q(y):y));let r=0;
 for(let c=0;c<n;c++){let i=r;while(i<m&&!T[i][c][0])i++;if(i===m)return null;[T[r],T[i]]=[T[i],T[r]];let v=T[r][c];T[r]=T[r].map(x=>qd(x,v));for(let j=0;j<m;j++)if(j!==r&&T[j][c][0]){let v=T[j][c];T[j]=T[j].map((x,h)=>qs(x,qm(v,T[r][h])));}r++;}
 for(let j=r;j<m;j++)if(T[j][n][0])return null;return T.slice(0,n).map(x=>x[n]);
}
function combos(n,k,fn,A=[],start=0){if(A.length===k){fn(A);return;}for(let i=start;i<=n-(k-A.length);i++)combos(n,k,fn,[...A,i],i+1);}
const models=[null];
for(let m=1;m<=4;m++){
 let n=1<<m,full=(1<<(n-1))-1,good=new Uint8Array(full+1),sep=new Array(full+1),witness=[];
 // explicit Caratheodory primal certificates for the target (1/2,...,1/2).
 for(let s=1;s<=m+1;s++)combos(n,s,F=>{
  let A=[F.map(()=>1n)];for(let i=0;i<m;i++)A.push(F.map(f=>BigInt((f>>i)&1)));let b=[O,...Array(m).fill(Hf)],x=solve(A,b);
  if(x&&x.every(y=>y[0]>=0n)){let mask=0;for(let i=0;i<s;i++)if(F[i]&&x[i][0]>0n)mask|=1<<(F[i]-1);good[mask]=1;witness.push(mask);I.primalWitnessSets++;}
 });
 // Monotone closure: any superset of a witness also contains the target.
 for(let bit=1;bit<=full;bit<<=1)for(let B=0;B<=full;B++)if((B&bit)&&good[B^bit])good[B]=1;
 // Precompute dual separating vertices from any active weight-zero/support rows.
 let constraints=[];for(let i=0;i<m;i++){let V=Array(m+1).fill(0n);V[i]=1n;constraints.push(V);}
 for(let F=0;F<n;F++)constraints.push([...Array.from({length:m},(_,i)=>BigInt(-((F>>i)&1))),1n]);
 combos(constraints.length,m,J=>{
  let A=[[...Array(m).fill(1n),0n],...J.map(i=>constraints[i])],b=[1n,...Array(m).fill(0n)],x=solve(A,b);if(!x||x.some(y=>y[0]<0n)||qcmp(x[m],Hf)>=0)return;
  let mask=0;for(let F=1;F<n;F++){let g=Z;for(let i=0;i<m;i++)if((F>>i)&1)g=qa(g,x[i]);if(qcmp(g,x[m])<=0)mask|=1<<(F-1);}
  sep[mask]=x.slice(0,m);I.dualVertexCandidates++;
 });
 for(let bit=1;bit<=full;bit<<=1)for(let B=0;B<=full;B++)if(!(B&bit)&&sep[B|bit]&&!sep[B])sep[B]=sep[B|bit];
 for(let B=0;B<=full;B++){chk(!good[B]||!sep[B],"local exact target implies fractional domination");I.dualityFamilies++;}
 models.push({m,good,sep});
}
function localMask(B,M,d){
 let coords=[];for(let i=0;i<d;i++)if((M>>i)&1)coords.push(i);let L=0;
 for(let j=1;j<1<<coords.length;j++){let F=0;for(let i=0;i<coords.length;i++)if((j>>i)&1)F|=1<<coords[i];if((B>>(F-1))&1)L|=1<<(j-1);}
 return {L,coords};
}
function enumAll(vals,d,fn,A=[]){if(A.length===d){fn(A);return;}for(let v of vals)enumAll(vals,d,fn,[...A,v]);}
for(let d=1;d<=4;d++){
 let n=1<<d,full=(1<<(n-1))-1,traces=new Set();
 enumAll([-4,-3,-2,-1,0,1,2,3,4],d,A=>{let G=gain(A),R=ranks(G),r=R[0];if(!r)return;let acc=0;for(let F=1;F<n;F++)if(R[F]<=Math.floor(r/2))acc|=1<<(F-1);traces.add(acc);});
 I.finiteQueryTraces+=traces.size;
 for(let B=0;B<=full;B++){
  let bad=null,allPrimal=true;I.cubeFamilies++;for(let M=1;M<n;M++){let {L,coords}=localMask(B,M,d),model=models[coords.length];if(!model.good[L])allPrimal=false;if(model.sep[L]&&!bad)bad={coords,w:model.sep[L]};}chk(allPrimal===!bad,"all-face exact convex vs fractional duality");
  if(!bad){I.goodFamilies++;for(let acc of traces){chk((B&acc)!==0,"half cube all finite rank traces");I.finiteRankChecks++;}}
  else{
   I.badFamilies++;let W=Array(d).fill(Q(-2n));bad.coords.forEach((j,i)=>W[j]=bad.w[i]);let lcm=1n;for(let w of W){let a=lcm,b=w[1];while(b){[a,b]=[b,a%b];}lcm=lcm*w[1]/a;}let A=W.map(w=>w[0]*(lcm/w[1])),G=gain(A),r=G.filter(x=>x>0n).length,ok=false;
   for(let F=1;F<n;F++)if((B>>(F-1))&1){let rank=G.filter(g=>g>G[F]).length;if(rank<=Math.floor(r/2))ok=true;}
   chk(r>0&&!ok,"actual dual artificial rank counter-query");I.actualBadWitnesses++;
  }
 }
}
function choose(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-k+i)/BigInt(i);return r;}
function log2Big(x){let b=x.toString(2).length,s=Math.max(0,b-52);return Math.log2(Number(x>>BigInt(s)))+s;}
const ent=x=>x<=0||x>=1?0:-x*Math.log2(x)-(1-x)*Math.log2(1-x);
let rate=[];
for(let d of [20,40,80,160,320])for(let [u,v] of [[1,10],[1,4],[1,2],[3,4],[9,10]]){
 let tau=u/v,maxN=0n,maxD=1n,K=0,F=0;for(let k=1;k<=d;k++){
  let f=Math.floor(u*k/v)+1,N=choose(d,f),D=choose(k,f);chk(f<=k&&v*f>u*k,"strict gain cutoff");if(N*maxD>maxN*D){maxN=N;maxD=D;K=k;F=f;}I.gainRateRows++;
 }
 rate.push({d,tau,k:K,f:F,finiteExponent:(log2Big(maxN)-log2Big(maxD))/d,limit:Math.log2(1+2**(-ent(tau)/tau))});
}
let S=gain([100,60,1,1]),r=S.filter(x=>x>0).length,t=102,tail=S.filter(x=>x>t).length;
chk(r===15&&tail===4,"pure theta=.3 threshold");
chk(S.filter(x=>x>2).length===12&&S.filter(x=>x>104).length===4,"residual quantile negative");
let G=gain([100,60,1,1,-2,-2]);chk(G.filter(x=>x>0).length===51&&G.filter(x=>x>102).length===16,"full quantile negative");I.quantileCounter++;

let parity=[];for(let F=1;F<64;F++){
 let c=F.toString(2).split("1").length-1;
 if(c<=2)parity.push(F);
 else if(c===3&&[0,2,4].every(i=>((F>>i)&3)===1||((F>>i)&3)===2)&&[1,3,5].filter(i=>(F>>i)&1).length%2===0)parity.push(F);
}
let parityTriples=parity.filter(F=>F.toString(2).split("1").length-1===3);
chk(parityTriples.length===4,"four parity triples");for(let i=0;i<6;i++)chk(parityTriples.filter(F=>(F>>i)&1).length===2,"half marginals");
for(let M=1;M<64;M++){
 let U=parity.filter(F=>(F&M)===F);U.push(0);
 let ok=U.some(F=>U.some(G=>(F|G)===M));chk(ok===(M!==63),"all proper sets integral, full fractional only");
}
I.parityGeneratorFaces=63;
console.log(JSON.stringify({I,assertions,rate},null,2));
