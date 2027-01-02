
const assert=(v,m="assert")=>{if(!v)throw Error(m)},check=assert;
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],cross=(a,b)=>a[0]*b[1]-a[1]*b[0],cmpSlope=(a,b)=>cross(a,b)>0n?-1:cross(a,b)<0n?1:0,cmp=cmpSlope;
let rseed=0x7be119;function rand(m){rseed^=rseed<<13;rseed^=rseed>>>17;rseed^=rseed<<5;rseed>>>=0;return rseed%m;}
function binom(a,b){if(a<b||b<0)return 0;let r=1;for(let i=1;i<=b;i++)r=r*(a-i+1)/i;return Math.round(r);}
function events(P,l,h){
 let n=P.length,E=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  assert(P[i][0]<P[j][0]);
  for(let k=j+1;k<n;k++)assert(cross(sub(P[j],P[i]),sub(P[k],P[i]))!==0n);
  let e=sub(P[j],P[i]);assert(cmpSlope(e,l)!==0&&cmpSlope(e,h)!==0);let s=cmpSlope(e,l)<0?0:cmpSlope(e,h)>0?2:1;E.push({i,j,e,s});
 }
 E.sort((a,b)=>cmpSlope(a.e,b.e));
 const S=Array.from({length:6},(_,s)=>E.filter(q=>q.s===s%3).map(q=>s<3?[q.i,q.j]:[q.j,q.i]));
 return {E,S};
}
function ranks(P,S){
 function scan(start,len){
  let D=Array(P.length).fill(0),T=Array.from({length:P.length},()=>[]);
  for(let k=0;k<len;k++)for(let[i,j]of S[(start+k)%6])if(D[j]<D[i]+1){D[j]=D[i]+1;T[j]=T[i].concat([[i,j,(start+k)%6]])}
  let m=Math.max(...D);return{rank:m,path:T[D.indexOf(m)]};
 }
 return[scan(0,3),scan(2,3),scan(4,3),scan(0,1),scan(2,1),scan(4,1)]
}


function construct(b,mode){
 let M=1000000n,P=[[0n,0n],[1000n,-10n]],meta=["U0","U1"],V=[[0,0],[1,0],[2,1],[4,-10],[5,-10],[6,-11]];
 for(let i=0;i<6;i++){let[x,y]=V[i].map(BigInt);P.push([10n*M+1000n*x,10n*M+y-50n*x]);meta.push("V"+i);}
 P.push([11n*M,-M]);meta.push("p");
 let r=mode==="sparse"?b-1:b-3,W=[[0,0],[1,1],[2,4],[3,9],...V.map(([x,y])=>[x+10,y-100])];
 for(let i=1;i<=r;i++){
  let B=mode==="sparse"?[[0,0]]:i===r&&mode==="equality"?W:V;
  for(let j=0;j<B.length;j++){let[x,y]=B[j].map(BigInt);P.push([M*1000n*8n**BigInt(i)+1000n*x,M*BigInt(20+i)+y-50n*x]);meta.push("C"+i+":"+j);}
 }
 return{P,meta,r,L:[1n,-1n],H:[1n,0n]};
}
function compute(P,l,h,b,pre=null){
 let n=P.length,{E,S}=pre||events(P,l,h),rr=ranks(P,S).map(q=>q.rank),make=()=>Array.from({length:n},(_,u)=>Array.from({length:n},(_,v)=>u===v?0:-99999));
 let U=make(),D=make(),LM=make(),MC=make(),H=make(),HC=make(),alpha=Array(n).fill(0),beta=alpha.slice(),Lout=alpha.slice(),Hin=alpha.slice();
 function relax(A,i,j){for(let u=0;u<=i;u++)if(A[u][i]>=0)A[u][j]=Math.max(A[u][j],A[u][i]+1);}
 for(let {i,j,s}of E){relax(U,i,j);if(s>0)beta[i]=Math.max(beta[i],beta[j]+1);if(s===2)Hin[j]=1;}
 for(let {i,j,s}of E.slice().reverse()){relax(D,i,j);if(s<2){relax(LM,i,j);alpha[j]=Math.max(alpha[j],alpha[i]+1);}if(s===0)Lout[i]=Math.max(Lout[i],Lout[j]+1);if(s===1)relax(MC,i,j);if(s===2)relax(HC,i,j);}
 let HEs=E.filter(e=>e.s===2).sort((a,b)=>a.i-b.i||a.j-b.j);for(let{i,j}of HEs)relax(H,i,j);assert(String(H)===String(HC));
 let C=0,pairs=[],sources=new Set(),targets=new Set(),K=b+2;
 for(let u=0;u<n;u++)for(let z=u+1;z<n;z++)C=Math.max(C,U[u][z]+D[u][z]);
 for(let u=0;u<n;u++)for(let w=u;w<n;w++)if(H[u][w]>=0){
  let q=-99999;for(let z=w;z<n;z++)if(U[u][z]>=0&&LM[w][z]>=0)q=Math.max(q,U[u][z]+LM[w][z]);
  if(H[u][w]+q===K){pairs.push([u,w,"max"]);sources.add(u);targets.add(w);}
  if(H[u][w]+Math.max(...MC[w])+Lout[u]===b){pairs.push([u,w,"rank"]);sources.add(u);targets.add(w);}
 }
 assert(Math.max(...beta.map((v,j)=>v+Lout[j]))===rr[2]&&Math.max(...alpha.map((v,j)=>v+Hin[j]))===rr[1]);
 return{rr,C,H,U,D,LM,MC,Lout,Hin,alpha,beta,pairs,sources:[...sources],targets:[...targets]};
}


const OLD=[[12n,1721n],[112n,1278n],[216n,4217n],[315n,-4500n],[415n,2903n],[519n,3425n],[603n,2371n],[706n,3571n]],l=[1n,-100n],h=[1n,3n];
function stock(t){let Q=10000n*BigInt(t+1)**2n,M=101n*Q*BigInt(t+1),B=5000n,C=10000n*(B+1n)**4n*(M+1n)**2n,P=[],par=[],label=[],index=[];
 for(let i=0;i<OLD.length;i++){index.push(P.length);for(let j=0;j<=(i<2?t:0);j++){let k=BigInt(j);P.push(t===0?OLD[i]:[C*OLD[i][0]+Q*k,C*OLD[i][1]+100n*Q*k-k*k]);par.push(i);label.push(i+":"+j);}}return{P,par,label,index,Q,M,C};}
function checkPath(P,E,V,type){for(let i=1;i<V.length;i++){assert(V[i-1]<V[i]);let e=E[V[i-1]][V[i]];if(type==="H")assert(e.s===2);if(type==="LM")assert(e.s<2);if(i>1){let d=cmp(E[V[i-2]][V[i-1]].e,e.e);assert(type==="cup"?d<0:d>0);}}return V.length-1;}
function pathWitness(F){let{P,D,n,E}=F,m=()=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?[i]:null)),U=m(),L=m(),H=m();function relax(A,i,j){for(let u=0;u<=i;u++)if(A[u][i]&&(!A[u][j]||A[u][i].length+1>A[u][j].length))A[u][j]=A[u][i].concat(j);}
for(let {i,j}of F.ev.E)relax(U,i,j);for(let{i,j,s}of F.ev.E.slice().reverse())if(s<2)relax(L,i,j);for(let{i,j}of F.ev.E.filter(e=>e.s===2).sort((a,b)=>a.i-b.i||a.j-b.j))relax(H,i,j);
for(let i=0;i<n;i++)for(let j=i;j<n;j++){assert((U[i][j]?.length-1||0)===D.U[i][j]||(U[i][j]===null&&D.U[i][j]<0));assert((L[i][j]?.length-1||0)===D.LM[i][j]||(L[i][j]===null&&D.LM[i][j]<0));assert((H[i][j]?.length-1||0)===D.H[i][j]||(H[i][j]===null&&D.H[i][j]<0));}
return{U,L,H};}
function hullSize(P){if(P.length<3)return P.length;let f=P=>{let R=[];for(let p of P){while(R.length>=2&&cross(sub(R.at(-1),R.at(-2)),sub(p,R.at(-1)))<=0n)R.pop();R.push(p);}return R.length;};return f(P)+f(P.slice().reverse())-2;}
function allPaths(E,u,z,inc,lm){let W=[];function rec(V){let i=V.at(-1);if(i===z){W.push(V);return;}for(let j=i+1;j<=z;j++){if(lm&&E[i][j].s===2)continue;if(V.length>1){let d=cmp(E[V.at(-2)][i].e,E[i][j].e);if(inc?d>=0:d<=0)continue;}rec(V.concat(j));}}rec([u]);return W;}
function checkStock(t){let S=stock(t),{P,label,index,par}=S,n=P.length,b=3+t,ev=events(P,l,h),D=compute(P,l,h,b,ev),E=Array.from({length:n},()=>Array(n).fill(null));for(let e of ev.E)E[e.i][e.j]=e;assert(String(D.rr)===String([3,3,b,0,1,2])&&D.C===b+2);
 let F={P,D,n,ev,E},W=pathWitness(F),out=[],crossed=[];for(let a=0;a<2;a++)for(let c of [2,5]){let u=index[a],w=index[c],H=W.H[u][w],HH=checkPath(P,E,H,"H");let q=-1,z0=-1;
  for(let z=w;z<n;z++)if(W.U[u][z]&&W.L[w][z]){let k=W.U[u][z].length+W.L[w][z].length-2;if(k>q){q=k;z0=z;}}
  let low=W.U[u][z0],tail=W.L[w][z0],upper=H.concat(tail.slice(1)),V=[...new Set(low.concat(upper))].sort((a,b)=>a-b);assert(checkPath(P,E,low,"cup")+checkPath(P,E,upper,"cap")===b+2);checkPath(P,E,tail,"LM");assert(V.length===b+2&&hullSize(V.map(v=>P[v]))===V.length);assert(HH===t+(a===1&&c===5?2:1)&&q===(a===1&&c===5?3:4));
  out.push({a,c,H:hullLabel(H),lower:hullLabel(low),LM:hullLabel(tail),upper:hullLabel(upper),h:HH,q,z:label[z0],hull:hullLabel(V)});
  if((a===0&&c===5)||(a===1&&c===2)){let A=[];for(let z=w;z<n;z++)if(D.U[u][z]>=0&&D.LM[w][z]>=0&&D.U[u][z]+D.LM[w][z]===q)for(let L of allPaths(E,u,z,true,false))for(let R of allPaths(E,w,z,false,true))if(L.length+R.length-2===q){assert(L.length>=2&&E[L.at(-2)][z].s===2);let Rs=L.slice(0,-1);assert(Rs.some(v=>v>w));A.push({lower:hullLabel(L),tail:hullLabel(R),intrusive:Rs.filter(v=>v>w).map(v=>label[v])});}assert(A.length>0);crossed.push({a,c,choices:A});}
 }
 function hullLabel(V){return V.map(v=>label[v]);}
 let cells=out.map(q=>[q.h,q.q]),sumOriginal=cells[1][0]+cells[2][0],sumSwapped=cells[0][0]+cells[3][0];assert(sumSwapped===sumOriginal+1);
 // Actual two-wrap certificate: complementary lower+reverse LM tail of each crossed
 // polygon, followed by the swapped actual reversed H block.
 let map=new Map(label.map((v,i)=>[v,i])),route=(q,r)=>q.lower.concat(q.LM.slice().reverse().slice(1),r.H.slice().reverse().slice(1)).map(v=>map.get(v));
 let A=route(out[1],out[3]),B=route(out[2],out[0]);
 function wrap(V){let phase=0,prev=null;for(let k=1;k<V.length;k++){let a=V[k-1],b=V[k],p=a<b?0:1;assert(p>=phase);let e=E[Math.min(a,b)][Math.max(a,b)].e;if(prev&&p===phase)assert(cmp(prev,e)<0);phase=p;prev=e;}return V.length-1;}
 assert(A[0]===B.at(-1)&&B[0]===A.at(-1)&&wrap(A)+wrap(B)===2*(b+2)+1);
 // Independent min-plus contradiction at the actual two source roots.
 let source=[index[0],index[1]],term=[index[2],index[5]];assert(D.H[source[0]][source[1]]<0&&D.H[term[0]][term[1]]<0);
 return{t,n,b,K:D.C,ranks:D.rr,coords:t===0?P.map(p=>p.map(String)):undefined,source,term,cells,polygons:out,crossed,rotation:{A:hullLabel(A),B:hullLabel(B),total:A.length+B.length-2},gain:sumSwapped-sumOriginal,rankWitness:ranks(P,ev.S)[2].path.map(([i,j,k])=>[label[i],label[j],k])};
}
function packet(mode){let T=mode==="base"?[0]:mode==="small"?[0,1,4]:[0,1,2,5,12,30];return{mode,stocks:T.map(checkStock)};}
if(typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(packet(process.argv[2]||"default")));
