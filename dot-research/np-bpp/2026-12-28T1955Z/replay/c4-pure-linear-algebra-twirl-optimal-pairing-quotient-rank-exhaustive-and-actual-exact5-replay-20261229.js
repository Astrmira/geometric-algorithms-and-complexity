
function run(){
function ok(x,m){if(!x)throw Error(m)}
let seed=981473;function rnd(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296}
function geom(d){
let N=1<<d;function extend(M,v){let A=M;for(let x=0;x<N;x++)if(M>>x&1)A|=1<<(x^v);return A}
let S=[1],ID=new Map([[1,0]]);for(let i=0;i<S.length;i++)for(let v=1;v<N;v++){let m=extend(S[i],v);if(!ID.has(m)){ID.set(m,S.length);S.push(m)}}
let rk=S.map(m=>Math.log2(m.toString(2).replace(/0/g,"").length)),J=S.map(a=>S.map(b=>{let c=a;for(let v=1;v<N;v++)if(b>>v&1)c=extend(c,v);return ID.get(c)})),I=S.map(a=>S.map(b=>ID.get(a&b)));
const sp=A=>ID.get(A.reduce(extend,1)),join=A=>A.reduce((a,b)=>J[a][b],0),sub=(a,b)=>(S[a]&S[b])===S[a];return {S,rk,J,I,sp,join,sub}
}
function matrices(r){let G=geom(r),out=[];function go(A){if(A.length===r){out.push(A);return}for(let x=1;x<1<<r;x++)if(G.rk[G.sp([...A,x])]===A.length+1)go([...A,x])}go([]);return out}
const GL={2:matrices(2),3:matrices(3)};
function pairing(i,N){if(!i.length)return[{P:[],Q:[]}];let a=i[0],out=pairing(i.slice(1),N).map(t=>({P:t.P,Q:[a,...t.Q]}));for(let j=1;j<i.length;j++)for(let t of pairing(i.filter((_,k)=>k!==0&&k!==j),N))out.push({P:[[a,i[j]],...t.P],Q:t.Q});return out}
let familyCount=0,pairChecks=0,quotientChecks=0,localMinChecks=0,mapTests=0,maxSavings=0;
for(let d of[2,3,4])for(let ell of[2,3])for(let t=0;t<24;t++){
let G=geom(d),n=2+t%5,C=Array.from({length:n},()=>Array.from({length:ell},()=>Math.floor(rnd()*(1<<d)))),U=C.map(G.sp),V=G.join(U),D=G.rk[V],Wopts=G.S.map((_,i)=>i).filter(w=>G.sub(w,V)),E=new Map;
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
let rest=G.join(U.filter((_,k)=>k!==i&&k!==j)),S=G.J[U[i]][U[j]],ri=G.rk[G.J[U[i]][rest]]-G.rk[rest],rj=G.rk[G.J[U[j]][rest]]-G.rk[rest],rs=G.rk[G.J[S][rest]]-G.rk[rest],min=rs-Math.min(ri,rj),best=99,delta=null;
for(let T of GL[ell]){let X=C[i].map((a,k)=>a^C[j].reduce((s,b,l)=>s^((T[k]>>l&1)?b:0),0)),F=G.sp(X),v=G.rk[G.J[F][rest]]-G.rk[rest];if(v<best){best=v;delta=F}mapTests++}ok(best===min,"local invertible min rank");localMinChecks++;E.set(i+","+j,{rest,S,ri,rj,reward:Math.min(ri,rj),delta})
}
function valid(W,P,Q){if(Q.some(i=>!G.sub(U[i],W)))return false;let count=0;for(let[i,j]of P){let a=G.J[U[i]][W],b=G.J[U[j]][W];if(a!==b)return false;count+=G.rk[a]-G.rk[W]}return count===D-G.rk[W]}
let best=99,reward=0;for(let {P,Q}of pairing(Array.from({length:n},(_,i)=>i),n)){
let es=P.map(([i,j])=>E.get(i+","+j)),w0=G.join([...es.map(e=>G.I[e.S][e.rest]),...Q.map(i=>U[i])]),pred=D-es.reduce((s,e)=>s+e.reward,0);
for(let e of es)ok(G.I[w0][e.S]===G.I[e.S][e.rest],"W0 exact local intersection");
ok(es.reduce((s,e)=>s+G.rk[G.J[e.S][w0]]-G.rk[w0],0)===D-G.rk[w0],"W0 quotient directness");
let W=G.join([w0,...es.map(e=>e.delta)]);ok(valid(W,P,Q)&&G.rk[W]===pred,"constructed global optimum");
let brute=99;for(let X of Wopts){if(valid(X,P,Q))brute=Math.min(brute,G.rk[X]);quotientChecks++}ok(brute===pred,"exhaustive W optimum");best=Math.min(best,brute);reward=Math.max(reward,D-pred);pairChecks++}
ok(best===D-reward,"global pairing max weight");familyCount++;maxSavings=Math.max(maxSavings,reward)
}
function gf3lines(){let xyz=i=>[i%3,Math.floor(i/3)%3,Math.floor(i/9)],id=a=>a[0]+3*a[1]+9*a[2],dirs=[[1,0,0],[0,1,0],[0,0,1],[1,1,0],[1,0,1]],R=[];for(let v of dirs){let seen=new Set;for(let i=0;i<27;i++)if(!seen.has(i)){let a=xyz(i),S=[0,1,2].map(t=>id(a.map((x,j)=>(x+t*v[j])%3)));S.forEach(x=>seen.add(x));R.push(S)}}return R}
let R=gf3lines(),n=27,m=R.length;ok(m===45&&Array.from({length:n},(_,i)=>R.filter(v=>v.includes(i)).length).every(d=>d===5),"actual exact5 line stocks");let Adj=R.map((A,i)=>R.map((B,j)=>i!==j&&A.some(a=>B.includes(a))));for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)ok(R[i].filter(v=>R[j].includes(v)).length<=1,"linear distinct scopes");
let mate=Array(m).fill(-1);function match(i,j){mate[i]=j;mate[j]=i}for(let i=0;i<m;i++)if(mate[i]<0)for(let j=i+1;j<m;j++)if(mate[j]<0&&Adj[i][j]){match(i,j);break}
while(true){let U=mate.map((x,i)=>x<0?i:-1).filter(i=>i>=0),change=false;outer:for(let u of U)for(let v of U)if(u<v){if(Adj[u][v]){match(u,v);change=true;break outer}for(let a=0;a<m;a++){let b=mate[a];if(b>=0&&Adj[u][a]&&Adj[v][b]){match(u,a);match(v,b);change=true;break outer}}}if(!change)break}
let pairs=mate.map((j,i)=>j>i?[i,j]:null).filter(Boolean);ok(pairs.length===22,"maximum overlap matching realized");let seen=new Set;for(let[i,j]of pairs){ok(Adj[i][j]&&!seen.has(i)&&!seen.has(j),"actual matching");seen.add(i);seen.add(j)}let conn=new Set([0]);while(true){let k=conn.size;for(let i of conn)for(let j=0;j<m;j++)if(Adj[i][j])conn.add(j);if(conn.size===k)break}ok(conn.size===m,"incidence connected");
return {familyCount,pairChecks,quotientChecks,localMinChecks,mapTests,maxSavings,exact5:{n,m,D_OR:3*m-n,maximumPairRewardOR:pairs.length,W_OR:3*m-n-pairs.length,D_NAE:3*m-n-m+1,maximumPairRewardNAE:0,W_NAE:3*m-n-m+1,distinctScopes:m,linear:true,pairs,unmatched:mate.findIndex(x=>x<0)}}
}

console.log(JSON.stringify(run(),null,2));
