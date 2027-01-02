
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
 return{rr,C,H,U,D,LM,MC,Lout,Hin,alpha,beta,pairs,sources:[...sources],targets:[...targets]};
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


function phaseStock(m){
 let B=8n,L=8*m+60,centers=[];
 const add=(name,r,s,type,k)=>centers.push({name,r:10+r,s:10+s,type,k});
 add("X",-6,-1,"single",1);add("Btop",-4,7,"single",1);add("XA",2,5,"deepcup",3);
 for(let i=0;i<=m;i++){add("A"+i,4*i+6,4*i+6,i===m?"endCup":i===0?"A0mid":"cap",i===0?2:i===m-1?1:3);add("B"+i,4*i,4*i+8,i===m?"terminal":i===0?"Lcap":"cup",3);}
 let P=centers.map(q=>({...q,p:[B**BigInt(q.r),-(B**BigInt(L-q.s))]}));let Z=1n+P.flatMap(q=>q.p).reduce((x,y)=>x>(y<0n?-y:y)?x:(y<0n?-y:y)),S=100n*Z,Q=10000n*Z**3n,local=[];let pa=P.find(q=>q.name==="A0").p,pb=P.find(q=>q.name==="B0").p,pc=P.find(q=>q.name==="B1").p,e=sub(pa,pc),f=sub(pa,pb),ym=(e[1]*f[0]+f[1]*e[0])*Q/(2n*e[0]*f[0]);
 for(let q of P){
   let v=[];
   for(let j=0;j<q.k;j++){let k=BigInt(j),y=-16n*k+(q.type==="cap"?-1n:1n)*k*k;
     if(q.type==="A0mid")y=ym*k;if(q.type==="deepcup")y=-S*Q*k+k*k;if(q.type==="Lcap")y=-3n*S*Q*k-k*k;
     if(q.type==="terminal")y=j===0?0n:j===1?-S*Q:-5n*S*Q;if(q.type==="endCup")y=j===0?0n:j===1?-4n*S*Q:-4n*S*Q-16n;
     v.push([Q*k,y]);}
   local.push(v);
 }
 let M=1n+local.flat(2).reduce((x,y)=>x>(y<0n?-y:y)?x:(y<0n?-y:y)),C=1000000n*(Z+1n)**6n*(M+1n)**2n*(S+1n)**2n;
 let Y=[];for(let i=0;i<P.length;i++)for(let j=0;j<local[i].length;j++)Y.push({p:P[i].p.map((x,u)=>C*x+local[i][j][u]),name:P[i].name+":"+j});
 Y.sort((a,b)=>a.p[0]<b.p[0]?-1:1);
 return{A:3,a:3,b:m+3,d:2,P:Y.map(v=>v.p.map(String)),l:["1",String(-2n*S)],h:["1","0"],meta:Y.map(v=>v.name),m};
}

function binom(n,k){if(n<k)return 0;k=Math.min(k,n-k);let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return Math.round(r);}

function localRanks(P){
 let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push({i,j,e:sub(P[j],P[i])});E.sort((a,b)=>cmpSlope(a.e,b.e));let B=Array(n).fill(0),C=B.slice(),A=B.slice(),D=B.slice();
 for(let{i,j}of E){A[j]=Math.max(A[j],A[i]+1);D[i]=Math.max(D[i],D[j]+1);}
 for(let{i,j}of E.slice().reverse()){B[j]=Math.max(B[j],B[i]+1);C[i]=Math.max(C[i],C[j]+1);}
 return{capIn:B,cupOut:C,cup:Math.max(0,...A),cap:Math.max(0,...B)};
}
function binom(n,k){if(n<k)return 0;k=Math.min(k,n-k);let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return Math.round(r);}
function debt(R,p,q){let L=localRanks(R),m=R.length;assert(L.cup<=p&&L.cap<=q);let A=L.capIn.filter(v=>v===q).length,B=L.cupOut.filter(v=>v===p).length;
 assert(L.capIn.every((v,i)=>v!==q||L.cupOut[i]!==p));let low=L.capIn.filter((v,i)=>v<q&&L.cupOut[i]<p).length;assert(low<=binom(p+q,p)-m);return{L,low};
}
function check(P,l,h,b,label){
 let D=compute(P,l,h,b),n=P.length,E=events(P,l,h).E,T=Array.from({length:n},()=>Array(n).fill(-1));for(let e of E)T[e.i][e.j]=e.s;
 let stat={label,n,rows:0,Tpoints:0,Ipoints:0,lower3:0,Lend:0,rowSubsets:0,xGate:0,layerPoints:0,lowRoots:0,absorbed:0,debtBound:0,nonHGate:0,nonHRoots:0,maxMixed:0,net2:0};
 assert(String(D.rr)===String([3,3,b,1,1,2])&&D.C===b+2);
 const rankRoots=D.sources.filter(u=>D.beta[u]+D.Lout[u]===b);
 for(let beta=3;beta<b;beta++){
  let R=D.beta.map((v,p)=>v===beta&&D.alpha[p]<3?p:-1).filter(p=>p>=0);
  if(!R.length)continue;let {L}=debt(R.map(p=>P[p]),2,2);
  if(R.length!==6)continue;stat.rows++;
  let A=R.filter((p,j)=>L.capIn[j]===2),B=R.filter((p,j)=>L.cupOut[j]===2);assert(A.length===3&&B.length===3&&A.every(p=>D.alpha[p]===2)&&B.every(p=>D.alpha[p]<2));
  stat.Tpoints+=B.length;stat.Ipoints+=A.length;
  for(let p of B)for(let z=R.at(-1)+1;z<n;z++)if(T[p][z]===2){assert(D.U[p][z]===3);stat.lower3++;}
  for(let p of A)for(let z=p+1;z<n;z++)if(T[p][z]===0){assert(D.alpha[z]===3&&!D.Hin[z]);stat.Lend++;}
  for(let mask=1;mask<64;mask++){debt(R.filter((p,i)=>mask>>i&1).map(p=>P[p]),2,2);stat.rowSubsets++;}
 }
 // all actual beta=b lower1 exposed x,z, not relying on one selected critical witness
 for(let x of rankRoots.filter(p=>D.beta[p]===b))for(let z=x+1;z<n;z++)if(T[x][z]===2&&D.U[x][z]===1&&D.D[x][z]>=b+1){
  let R=D.beta.map((v,r)=>v===b-1&&r<z&&D.alpha[r]<3&&T[r][z]===2?r:-1).filter(r=>r>=0);
  if(!R.length)continue;let {L}=debt(R.map(r=>P[r]),2,2);stat.xGate++;stat.layerPoints+=R.length;let count=0;
  for(let j=0;j<R.length;j++){let r=R[j];if(!D.Lout[r]||D.U[r][z]>2)continue;stat.lowRoots++;
   assert(L.cupOut[j]<=1);if(L.capIn[j]>=2){assert(E.filter(e=>e.i===r&&e.s===0).every(e=>e.j===x));stat.absorbed++;}
   else count++;
  }assert(count<=6-R.length);stat.debtBound+=count;
 }
 // fixed non-H allowed exposure for genuine polygon u H→z, lower3, beta<=b−1
 for(let [u,w,k]of D.pairs)if(k==="max"&&D.beta[u]<=b-1)for(let z=w+1;z<n;z++)if(T[u][z]===2&&D.U[u][z]===3&&D.H[u][w]+D.U[u][z]+D.LM[w][z]===b+2){
  let R=rankRoots.filter(r=>D.H[r][w]>=0&&D.H[r][w]+D.LM[w][z]>=D.beta[r]+1);if(!R.length)continue;
  let A=R.filter(r=>D.beta[r]===b),B=R.filter(r=>D.beta[r]===b-1),N=B.filter(r=>T[r][z]!==2),H=B.filter(r=>T[r][z]===2);
  assert(A.length<=1&&A.every(r=>T[r][z]===2)&&B.length<=4&&N.length<=3&&H.length<=3&&R.length<=5);
  for(let r of N)assert(r<u&&T[r][u]===1);
  stat.nonHGate++;stat.nonHRoots+=N.length;stat.maxMixed=Math.max(stat.maxMixed,R.length);
 }
 for(let[u,w,k]of D.pairs)if(k==="max"&&D.beta[u]<=b-1)for(let z=w+1;z<n;z++)if(T[u][z]===2&&D.U[u][z]<=2&&D.H[u][w]+D.U[u][z]+D.LM[w][z]===b+2){let R=rankRoots.filter(r=>D.H[r][w]>=0&&D.H[r][w]+D.LM[w][z]>=D.beta[r]+2);assert(R.length<=1&&R.every(r=>D.beta[r]===b-1&&T[r][z]===2));stat.net2+=R.length;}
 return stat;
}
function packet(mode){
 let out=[];
 for(let b of mode==="small"?[4,8]:[4,6,10,14]){
  let Q=construct(b,"equality");out.push(check(Q.P,Q.L,Q.H,b,"root8eq-"+b));Q=hybrid(b);out.push(check(Q.P,Q.L,Q.H,b,"hybrid-"+b));}
 for(let m of mode==="small"?[6]:[6,10,14]){let Q=phaseStock(m);out.push(check(Q.P.map(p=>p.map(BigInt)),Q.l.map(BigInt),Q.h.map(BigInt),Q.b,"phase-"+m));}
 let stats={};for(let k of Object.keys(out[0]))if(k!=="label")stats[k]=k.startsWith("max")?Math.max(...out.map(q=>q[k])):out.reduce((s,x)=>s+x[k],0);
 // random actual six-point stocks satisfying ordinary cup/cap2, all subsets.
 let seed=91821,rnd=m=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>12)%m,full=0,subs=0,counts={};
 for(let k=0;k<(mode==="small"?5000:40000);k++){let P=Array.from({length:6},(_,i)=>[BigInt(i),BigInt(rnd(100000))]),gp=true;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let t=j+1;t<6;t++)if(cross(sub(P[j],P[i]),sub(P[t],P[i]))===0n)gp=false;if(!gp)continue;
  let L=localRanks(P);if(L.cup>2||L.cap>2)continue;let R=debt(P,2,2);assert(R.low===0);full++;counts[R.L.capIn.join("")+":"+R.L.cupOut.join("")]=(counts[R.L.capIn.join("")+":"+R.L.cupOut.join("")]||0)+1;
  for(let mask=1;mask<64;mask++){debt(P.filter((p,i)=>mask>>i&1),2,2);subs++;}
 }
 return{mode,out,stats,Pascal:{full,subs,counts}};
}
if(typeof process!=="undefined")console.log(JSON.stringify(packet(process.argv[2]||"default")));
