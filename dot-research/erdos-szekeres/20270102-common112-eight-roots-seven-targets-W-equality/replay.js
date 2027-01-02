
const assert=(v,m)=>{if(!v)throw Error(m||"assert")};
const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>a[0]*b[1]-a[1]*b[0],cmpSlope=(a,b)=>-Number(cross(a,b)>0n)+Number(cross(a,b)<0n);
function strictHull(P){
 if(P.length<=2)return P.length;
 const chain=Q=>{let a=[];for(let p of Q){while(a.length>1&&cross(sub(a.at(-1),a.at(-2)),sub(p,a.at(-1)))<=0n)a.pop();a.push(p)}return a};
 return chain(P).length+chain(P.slice().reverse()).length-2;
}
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
function compute(P,l,h,b){
 let n=P.length,{E,S}=events(P,l,h),rr=ranks(P,S).map(q=>q.rank),make=()=>Array.from({length:n},(_,u)=>Array.from({length:n},(_,v)=>u===v?0:-99999));
 let U=make(),D=make(),LM=make(),MC=make(),H=make(),HC=make(),alpha=Array(n).fill(0),beta=alpha.slice(),Lout=alpha.slice(),Hin=alpha.slice();
 function relax(A,i,j){for(let u=0;u<=i;u++)if(A[u][i]>=0)A[u][j]=Math.max(A[u][j],A[u][i]+1);}
 for(let {i,j,s}of E){relax(U,i,j);if(s>0)beta[i]=Math.max(beta[i],beta[j]+1);if(s===0)Lout[i]=1;if(s===2)Hin[j]=1;}
 for(let {i,j,s}of E.slice().reverse()){relax(D,i,j);if(s<2){relax(LM,i,j);alpha[j]=Math.max(alpha[j],alpha[i]+1);}if(s===1)relax(MC,i,j);if(s===2)relax(HC,i,j);}
 let HEs=E.filter(e=>e.s===2).sort((a,b)=>a.i-b.i||a.j-b.j);for(let{i,j}of HEs)relax(H,i,j);assert(String(H)===String(HC));
 let C=0,pairs=[],sources=new Set(),targets=new Set(),K=b+2;
 for(let u=0;u<n;u++)for(let z=u+1;z<n;z++)C=Math.max(C,U[u][z]+D[u][z]);
 for(let u=0;u<n;u++)for(let w=u;w<n;w++)if(H[u][w]>=0){
  let q=-99999;for(let z=w;z<n;z++)if(U[u][z]>=0&&LM[w][z]>=0)q=Math.max(q,U[u][z]+LM[w][z]);
  if(H[u][w]+q===K){pairs.push([u,w,"max"]);sources.add(u);targets.add(w);}
  if(H[u][w]+Math.max(...MC[w])+Lout[u]===b){pairs.push([u,w,"rank"]);sources.add(u);targets.add(w);}
 }
 assert(Math.max(...beta.map((v,j)=>v+Lout[j]))===rr[2]&&Math.max(...alpha.map((v,j)=>v+Hin[j]))===rr[1]);
 return{rr,C,H,alpha,beta,pairs,sources:[...sources],targets:[...targets]};
}
function check(b,mode){
 let {P,meta,r,L,H}=construct(b,mode),D=compute(P,L,H,b),n=P.length;assert(String(D.rr)===String([3,3,b,1,1,2])&&D.C===b+2);
 assert(D.sources.length===8&&D.sources.every(p=>meta[p].startsWith("U")||meta[p].startsWith("V")));
 assert(D.pairs.filter(q=>q[2]==="rank").map(q=>q[0]).reduce((S,v)=>S.add(v),new Set()).size===8);
 assert(D.targets.every(p=>meta[p].startsWith("C"+r+":")));
 let rows=[];for(let beta=2;beta<b;beta++){let R=D.beta.map((v,p)=>v===beta&&D.alpha[p]<3?p:-1).filter(p=>p>=0);if(R.length===6)rows.push(beta);}
 let cut=D.targets.slice(),cutD=compute(P.filter((p,j)=>!cut.includes(j)),L,H,b-1);assert(cutD.rr[2]===b-1&&cutD.C<=b+1);
 let interior=null;if(mode==="equality"){
  assert(n===6*b-5&&D.targets.length===6&&String(rows)===String(Array.from({length:b-2},(_,i)=>i+2)));
  // Six actual vertex-disjoint longest original rank paths (one V each, one node in every suffix group, one target each).
  let roots=D.sources.filter(p=>meta[p].startsWith("V")),paths=[];
  for(let t=0;t<6;t++){let q=[roots[t]];for(let i=1;i<r;i++)q.push(meta.indexOf("C"+i+":"+t));q.push(D.targets[t]);assert(q.length===r+1&&q.every((v,i)=>i===0||D.H[q[i-1]][v]===1)&&D.H[q[0]][q.at(-1)]===r&&D.pairs.some(([u,w,k])=>u===q[0]&&w===q.at(-1)&&k==="rank"));paths.push(q);}
  assert(new Set(paths.flat()).size===paths.flat().length);
  if(r>1){let C=meta.map((v,j)=>v.startsWith("C1:")?j:-1).filter(j=>j>=0),X=compute(P.filter((p,j)=>!C.includes(j)),L,H,b-1);assert(C.length===6&&X.C===b+1&&X.rr[2]===b-1);interior=[X.rr[2],X.C];}
 }
 if(mode==="sparse")assert(n===b+8&&D.targets.length===1);
 if(mode==="dense")assert(n===6*b-9);
 return{b,mode,n,rr:D.rr,C:D.C,deficit:6*b-5-n,roots:D.sources.map(p=>meta[p]),targets:D.targets.map(p=>meta[p]),pairs:D.pairs.length,fullRows:rows,cut:[cut.length,cutD.rr[2],cutD.C],interior};
}
function packet(mode){
 let out=[];for(let b of mode==="small"?[4,8]:[4,5,8,12,16,24])for(let t of ["sparse","dense","equality"])out.push(check(b,t));
 return{mode,out,totals:{stocks:out.length,points:out.reduce((s,x)=>s+x.n,0),rankRoots:out.reduce((s,x)=>s+x.roots.length,0)}};
}

function hybrid(b){
 let Q=construct(b,"equality"),r=Q.r,M=1000000n,D=10n**15n*8n**BigInt(b),P=[],meta=[];
 for(let j=0;j<Q.P.length;j++)if(!Q.meta[j].startsWith("C"+r+":")){P.push(Q.P[j].map(x=>x*(D/M)));meta.push(Q.meta[j]);}
 let V=[[0,0],[1,0],[2,1],[4,-10],[5,-10],[6,-11]].map(([x,y])=>[x,1000*(y-50*x)]),W=[...V,[10,10000],[1000,-400000],[1001,-400405],[1002,-400809]];
 for(let i=0;i<W.length;i++){let[x,y]=W[i].map(BigInt);P.push([D*1000n*8n**BigInt(r)+x*(D/M),D*BigInt(20+r)+y]);meta.push("T"+i);}
 return{P,meta,L:Q.L,H:Q.H};
}

function hycheck(b){
 let Q=hybrid(b),D=compute(Q.P,Q.L,Q.H,b),n=Q.P.length,r=b-3;
 assert(n===6*b-5&&String(D.rr)===String([3,3,b,1,1,2])&&D.C===b+2&&D.sources.length===8&&D.targets.length===7);
 assert(D.sources.every(p=>Q.meta[p].startsWith("U")||Q.meta[p].startsWith("V"))&&String(D.targets.map(p=>Q.meta[p]))==="T0,T1,T2,T3,T4,T5,T6");
 let ranksrc=new Set(D.pairs.filter(p=>p[2]==="rank").map(p=>p[0])),ranktar=new Set(D.pairs.filter(p=>p[2]==="rank").map(p=>p[1]));assert(ranksrc.size===8&&ranktar.size===7);
 let del=D.targets.slice(0,6),X=compute(Q.P.filter((p,j)=>!del.includes(j)),Q.L,Q.H,b-1);assert(X.rr[2]===b-1&&X.C===b+1);
 let paths=[],roots=D.sources.filter(p=>Q.meta[p].startsWith("V"));
 for(let i=0;i<6;i++){let q=[roots[i]];for(let j=1;j<r;j++)q.push(Q.meta.indexOf("C"+j+":"+i));q.push(D.targets[i]);assert(q.every((v,j)=>!j||D.H[q[j-1]][v]===1)&&D.H[q[0]][q.at(-1)]===r&&D.pairs.some(([u,w,k])=>u===q[0]&&w===q.at(-1)&&k==="rank"));paths.push(q);}
 assert(new Set(paths.flat()).size===paths.flat().length);
 let row=[];for(let j=2;j<b;j++){let R=D.beta.map((v,i)=>v===j&&D.alpha[i]<3?i:-1).filter(i=>i>=0);assert(R.length===6);row.push(j);}
 return{b,n,rr:D.rr,C:D.C,roots:D.sources.map(p=>Q.meta[p]),targets:D.targets.map(p=>Q.meta[p]),pairs:D.pairs.length,fullRows:row,cut:[del.length,X.rr[2],X.C],disjoint:paths.length};
}
function hybridPacket(mode){let out=(mode==="small"?[4,8]:[4,5,8,12,20,24]).map(hycheck);return{mode,out,totals:{stocks:out.length,points:out.reduce((s,x)=>s+x.n,0),pairs:out.reduce((s,x)=>s+x.pairs,0)}};}
if(typeof process!=="undefined")console.log(JSON.stringify(hybridPacket(process.argv[2]||"default")));
