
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

function asymmetric(m,e1Extra=10,pShift=0){let B=8n,L=4*m+18,T=B**BigInt(L),P=[],meta=[],add=(x,y,k)=>P.push({v:[x,y],name:k});
 for(let i=0;i<=m;i++){add(B**BigInt(4*i),-(B**BigInt(L-4*i-2)),"A"+i);add(B**BigInt(4*i+6),-(B**BigInt(L-4*i)),"B"+i);}
 // B0 clone with tiny H cap, low auxiliary p after it; two late targets E2,E1.
 let X=B**6n,D=10n**8n;P=P.map(q=>({v:q.v.map(x=>x*D),name:q.name}));
 add(X*D+1000n,-T*D+T,"B0c");add(X*D+10000n+BigInt(pShift),-3n*T*D,"p");
 add(B**BigInt(4*m+8)*D,-2n*T*D,"E2");
 add(B**BigInt(8*m+e1Extra)*D,-T*D/2n,"E1");
 P.sort((a,b)=>a.v[0]<b.v[0]?-1:1);return{P:P.map(x=>x.v),meta:P.map(x=>x.name),l:[1n,-(B**BigInt(L+20))*D],h:[1n,0n]};}

function auditAsym(m){let Q=asymmetric(m),n=Q.P.length,ev=events(Q.P,Q.l,Q.h),rr=ranks(Q.P,ev.S).map(x=>x.rank),b=m+2,D=compute(Q.P,Q.l,Q.h,b,ev),ix=new Map(Q.meta.map((x,i)=>[x,i])),I=x=>ix.get(x),U=[I("A0"),I("B0")],V=[I("A"+m),I("B"+m)],H=U.map(u=>V.map(w=>D.H[u][w])),Q0=U.map(u=>V.map(w=>Math.max(...D.U[u].map((x,z)=>D.LM[w][z]>=0&&x>=0?x+D.LM[w][z]:-99999)))),pairs=D.pairs.map(([u,w,k])=>[Q.meta[u],Q.meta[w],k,D.H[u][w]]);
 assert(String(rr)===String([3,3,m+2,0,1,2])&&D.C===m+4&&String(H)===String([[m,m],[m,m+1]])&&String(Q0)===String([[4,4],[4,3]])&&pairs.length===7);
 let expected=[["A0","A"+m,"max"],["A0","A"+m,"rank"],["A0","B"+m,"max"],["B0","A"+m,"max"],["B0","A"+m,"rank"],["B0","B"+m,"max"],["B0","B"+m,"rank"]];assert(pairs.every(p=>expected.some(q=>String(q)===String(p.slice(0,3)))));
 // Check base asymmetric H order and all actual maximum prefix variants independently.
 for(let i=0;i<=m;i++)for(let j=0;j<=m;j++){assert((D.H[I("A"+i)][I("B"+j)]>=1)===(j>=i+1));assert((D.H[I("B"+i)][I("A"+j)]>=1)===(j>=i+2));}
 function pathgen(u,w){let out=[],h=D.H[u][w];function rec(V){let v=V.at(-1);if(v===w){assert(V.length===h+1);out.push(V.slice());return;}for(let q=v+1;q<=w;q++)if(D.H[v][q]===1&&D.H[q][w]>=0&&V.length+D.H[q][w]===h)rec(V.concat(q));}rec([u]);return out;}
 let F=U.map(u=>V.map(w=>pathgen(u,w))),W=F.flat(2),count=F.map(row=>row.map(P=>P.length));assert(String(count)===String([[1,m],[m-1,1]]));let act=[...new Set(W.flat())].sort((a,b)=>a-b),names=act.map(v=>Q.meta[v]);assert(names.length===2*m+3&&names.every(x=>!["p","E1","E2"].includes(x)));
 let internal=act.filter(v=>D.Hin[v]&&D.H[v].some(x=>x>=1)),central=internal.filter(v=>Math.max(...D.H.map(x=>x[v]))>=3&&Math.max(...D.H[v])>=3);
 function hit(C){let S=new Set(C);return W.every(P=>P.some(v=>S.has(v)));}
 function convex(C){let S=new Set(C);return C.every(p=>C.every(q=>D.H[p][q]<1||act.every(v=>D.H[p][v]<1||D.H[v][q]<1||S.has(v))));}
 let min2=0;for(let u of internal){assert(!hit([u]));for(let v of internal)if(u<v){min2++;assert(!hit([u,v]));}}
 let C=[I("A1"),I("A2"),I("B1")];assert(C.every(v=>internal.includes(v))&&hit(C)&&convex(C));let C0=[I("A0"),I("B0")];assert(hit(C0)&&convex(C0)&&!hit([C0[0]])&&!hit([C0[1]]));
 let cc=null;if(m>=7){let i=3;cc=[I("A"+i),I("A"+(i+1)),I("B"+i)];assert(cc.every(v=>central.includes(v))&&hit(cc)&&convex(cc));let Z=compute(Q.P.filter((_,v)=>!cc.includes(v)),Q.l,Q.h,b-1);assert(Z.rr[2]===b-1&&Z.C===b+1);}
 // Exact fractional offsets (0,-1/2). Verify all original true edge scores and each layer's singleton obstructions.
 let s0=[0,-1],F0=Array.from({length:n},(_,v)=>Math.max(...U.map((u,i)=>D.H[u][v]>=0?s0[i]+2*D.H[u][v]:-99999)));for(let i=0;i<2;i++)for(let j=0;j<2;j++){let h=H[i][j],err=F0[V[j]]-s0[i]-2*h;assert(err>=0&&err<=1);}
 let layers=[];for(let k=1;k<=m-2;k++){let layer=new Set();for(let i=0;i<2;i++)for(let j=0;j<2;j++){let u=U[i],w=V[j],h=H[i][j];for(let v of act)if(D.H[u][v]>=0&&D.H[v][w]>=0&&D.H[u][v]+D.H[v][w]===h&&Math.floor(s0[i]/2)+D.H[u][v]===k)layer.add(v);}
  let L=[...layer],X=[I("A"+k),I("A"+(k+1)),I("B"+k)];assert(L.length===3&&X.every(v=>layer.has(v))&&hit(L)&&convex(L));
  let singleton={};for(let v of L){let P=W.find(P=>P.filter(w=>layer.has(w)).length===1&&P.includes(v));assert(P);singleton[Q.meta[v]]=P.map(w=>Q.meta[w]);}
  layers.push({k,cut:L.map(v=>Q.meta[v]),allMandatory:true,singleton:m<=8?singleton:undefined,central:L.every(v=>central.includes(v))});
 }
 return{m,n,b,ranks:rr,polygon:D.C,H,Q:Q0,pairs,active:names,pathCounts:count,allCut:C0.map(v=>Q.meta[v]),internalCut:C.map(v=>Q.meta[v]),centralCut:cc&&cc.map(v=>Q.meta[v]),min2,layers};}

function temporalOne(m,kind){let A=asymmetric(m),B0=asymmetric(m),P0=A.P,ix0=new Map(A.meta.map((s,i)=>[s,i])),ix1=new Map(B0.meta.map((s,i)=>[s,i])),X0=P0.at(-1)[0],minY=P0.reduce((s,p)=>p[1]<s?p[1]:s,P0[0][1]),maxY=B0.P.reduce((s,p)=>p[1]>s?p[1]:s,B0.P[0][1]),x=ix0.get("B"+m),u=ix1.get("A0"),v=ix1.get("B0"),p=ix1.get("p"),e2=ix1.get("E2"),e1=ix1.get("E1"),z=ix1.get("A1"),gap=10n**7n,dx=X0+gap;
 let dy=minY-maxY-10n**7n;if(kind==="steep"){let edge=sub(B0.P[v],B0.P[u]),r=[B0.P[u][0]+dx-P0[x][0],0n];dy=P0[x][1]-B0.P[u][1]+10n*edge[1]*r[0]/edge[0];}
 if(kind==="H")dy=P0[x][1]-B0.P[u][1]+10n**8n;
 let P=P0.concat(B0.P.map(q=>[q[0]+dx,q[1]+dy]));let shift=P0.length;u+=shift;v+=shift;p+=shift;e2+=shift;e1+=shift;z+=shift;
 // Add a harmless generic integer translation tweak if a mixed triple or a tie occurs.
 let ev=null,L=null;
 for(let j=0;j<20;j++){let T=P.map((q,i)=>i<shift?q:[q[0],q[1]+BigInt(j)]),Y=T.reduce((s,q)=>s>(q[1]<0n?-q[1]:q[1])?s:(q[1]<0n?-q[1]:q[1]),0n);try{L=[1n,-3n*Y-1n];ev=events(T,L,[1n,0n]);P=T;break;}catch(e){}}
 assert(ev);let rr=ranks(P,ev.S).map(q=>q.rank),r=sub(P[u],P[x]),a=sub(P[v],P[u]),rp=sub(P[p],P[v]);assert(cmpSlope(rp,a)<0&&cmpSlope(a,[1n,0n])<0);
 let branch=cmpSlope(r,[1n,0n])>0?"H":cmpSlope(r,a)<0?"cup":"rank";
 if(branch==="cup")assert(rr[0]>=4);else if(branch==="rank"){assert(rr[5]>=2);if(rr[4]<=1)assert(rr[2]>=m+3);}else assert(rr[4]>=2||rr[2]>=m+3);
 // Also check true local source motif and high H-in using the actual point coordinates.
 assert(cmpSlope(sub(P[v],P[u]),sub(P[e2],P[v]))<0&&cmpSlope(sub(P[e2],P[v]),sub(P[e1],P[e2]))<0);
 assert(cmpSlope(sub(P[z],P[u]),[1n,0n])>0);
 return{m,kind,branch,ranks:rr,originalB:m+2,vertices:P.length};
}
function packet(mode){return{mode,out:(mode==="small"?[3,5]:[3,4,5,8,12]).flatMap(m=>["mild","steep","H"].map(k=>temporalOne(m,k)))};}
if(typeof module!=="undefined"&&require.main===module){console.log(JSON.stringify(packet(process.argv[2]||"default")));}
