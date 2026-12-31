"use strict";const ck=(b,s)=>{if(!b)throw Error(s||"assert")};
function brRotationWitness(n,G,verifyRotation=true,learn=false){
 let {E,C,L,sign}=G,pairs=[],D=[],R=new Map,arms=new Map,oldFans=Array.from({length:n},()=>[]);let h=C.length;
 const push=(v,a,w)=>{let z=arms.get(v)||[];z.push([a,w]);arms.set(v,z)};
 for(let i=0;i<E.length;i++){let [a,b]=E[i],Q=L[i].map(k=>({v:n+k,s:C[k][0]===i?0:sign[k]}));if(!Q.length)Q.push({v:n+h++,s:0});
  let Z=[{v:a,s:0},...Q,{v:b,s:1}];oldFans[a].push([b,Z[1].v]);oldFans[b].push([a,Z[Z.length-2].v]);
  for(let j=1;j<Z.length-1;j++){let v=Z[j].v;push(v,a,Z[j-1].v);push(v,b,Z[j+1].v)}
  for(let j=1;j<Z.length;j++)D.push([Z[j-1].v,Z[j-1].s,Z[j].v,1-Z[j].s])
 }
 let N=n+h,lookup=new Map,key=(a,b)=>a<b?a+','+b:b+','+a;
 for(let e of D){let [a,p,b,q]=e,k=key(a,b);ck(!lookup.has(k));lookup.set(k,e)}
 const s=(a,b)=>{let e=lookup.get(key(a,b));ck(e);return e[0]===a?e[1]:e[3]};
 const port=(a,b)=>a<n||a>=N?'o'+a:'h'+a+':'+s(a,b),neg=x=>x.startsWith('o')?'z'+x.slice(1):x.slice(0,-1)+(x.endsWith('0')?'1':'0');
 let O=new Map;
 function arc(a,b){let z=O.get(a)||[];z.push(b);O.set(a,z)}
 for(let [a,p,b,q]of D){let u=port(a,b),v=port(b,a);arc(u,neg(v));arc(v,neg(u))}
 let H=new Set(E.map(e=>e.join(','))),reaches=0,learned=[];for(let i=0;i<n;i++){let Q=['o'+i],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}for(let j=0;j<n;j++){let got=S.has('z'+j),want=i!==j&&H.has(key(i,j));if(learn?got&&i===j:got!==want)return {ok:false,a:i,b:j,got,want};if(got&&i<j)learned.push([i,j]);reaches+=+got}}
 if(!verifyRotation)return {ok:true,hidden:h,reaches:reaches/2};
 let rot={},bd=[];
 for(let v=0;v<n;v++){let prev=N+(v+n-1)%n,next=N+v,L=oldFans[v].sort((a,b)=>((a[0]-v+n)%n)-((b[0]-v+n)%n)).map(x=>port(x[1],v));rot['o'+v]=['o'+prev,'o'+next,...L];rot['o'+next]=['o'+v,'o'+((v+1)%n)];bd.push('o'+v,'o'+next)}
 for(let v=n;v<N;v++){let L=arms.get(v).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);ck(new Set(L).size===L.length);let i=L.findIndex((w,j)=>s(v,w)===0&&s(v,L[(j+L.length-1)%L.length])===1);ck(i>=0);let B=L.slice(i).concat(L.slice(0,i)),X=B.filter(w=>s(v,w)===0),Y=B.filter(w=>s(v,w)===1);ck(X.length&&Y.length&&B.join()===X.concat(Y).join(),'noncontiguous');
  rot['h'+v+':0']=X.map(w=>port(w,v)).concat('h'+v+':1');rot['h'+v+':1']=Y.map(w=>port(w,v)).concat('h'+v+':0');pairs.push(['h'+v+':0','h'+v+':1'])
 }
 let seen=new Set,F=[],darts=0;for(let v of Object.keys(rot))for(let w of rot[v]){ck(rot[w].includes(v));darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,Z=[];do{let j=a+'>'+b;ck(!seen.has(j));seen.add(j);Z.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c}while(a+'>'+b!==k);F.push(Z)}
 ck(darts===2*(D.length+h+bd.length)&&Object.keys(rot).length-darts/2+F.length===2,'abstract flipped Euler');ck(F.some(Z=>Z.length===bd.length&&Z.every(v=>bd.includes(v))),'fixed outer');
 return {ok:true,hidden:h,reaches:reaches/2,darts,D,rot,learned}
}


function physicalFamily(n,w){
 let h=w.hidden,N=n+2*h,A=Array(N).fill(0n),E=w.D.map(([a,p,b,q])=>[a<n?a:n+2*(a-n)+p,b<n?b:n+2*(b-n)+q]);for(let i=0;i<h;i++)E.push([n+2*i,n+2*i+1]);for(let[a,b]of E){A[a]|=1n<<BigInt(b);A[b]|=1n<<BigInt(a)}
 let idx=new Map(Array.from({length:N},(_,i)=>[(1n<<BigInt(i)),i])),memo=new Map([[0n,true]]);
 function match(S){if(memo.has(S))return memo.get(S);let best=null,v=-1,k=Infinity,m=S;while(m){let bit=m&-m,i=idx.get(bit),W=A[i]&S,c=0;for(let t=W;t;t&=t-1n)c++;if(c<k){k=c;best=W;v=i;if(c<=1)break}m^=bit}
  if(!k){memo.set(S,false);return false}let T=S^(1n<<BigInt(v));for(let q=best;q;q&=q-1n){let b=q&-q;if(match(T^b)){memo.set(S,true);return true}}memo.set(S,false);return false
 }
 let I=((1n<<BigInt(N))-1n)^((1n<<BigInt(n))-1n),B=1n;for(let m=1;m<1<<n;m++)if(!(m.toString(2).replace(/0/g,'').length%2)&&match(I|BigInt(m)))B|=1n<<BigInt(m);
 return B
}

function fastBC(M){
 if(!M.length||!M[0].length)return 0;let A=M.filter(Z=>Z.some(Boolean));if(!A.length)return 0;let J=Array.from({length:M[0].length},(_,j)=>j).filter(j=>A.some(Z=>Z[j]));A=A.map(Z=>J.map(j=>Z[j]));let m=A.length,n=J.length,L=A.map(Z=>Z.indexOf(1)),R=A.map(Z=>Z.lastIndexOf(1)),D=Array.from({length:m+1},()=>new Int16Array(n+1)),U=new Int16Array(n);
 for(let i=0;i<m;i++)ck(L[i]>=0&&R[i]>=L[i]&&(!i||L[i]>=L[i-1]&&R[i]>=R[i-1])&&A[i].every((v,j)=>!!v===(L[i]<=j&&j<=R[i])));
 for(let j=0,i=0;j<n;j++){while(i<m&&R[i]<j)i++;U[j]=i}
 for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)D[i][j]=Math.max(D[i-1][j],D[i][j-1],A[i-1][j-1]?1+Math.max(D[U[j-1]][j-1],D[i-1][L[i-1]]):0);
 return D[m][n]
}
function leastDimFast(n,kind,H){
 let A=Array.from({length:n},(_,i)=>i).filter(i=>kind[i]===0),k=A.length,T=Array.from({length:n},()=>Array(n+1).fill(0)),I=[];
 for(let i=0;i<n;i++){T[i][n]=k;for(let len=1;len<n;len++){let a=[],b=[],c=0;for(let j=len;j<n;j++){let v=(i+j)%n;if(kind[v]===0)a.push(v)}for(let j=len-1;j>=0;j--){let v=(i+j)%n;if(kind[v]===1)b.push(v);else c++}T[i][len]=c+fastBC(a.map(x=>b.map(y=>+H[x][y])))}
 let S=new Set;for(let j=1;j<=n;j++)if(T[i][j]>T[i][j-1])S.add((i+j-1)%n);I.push(S)}
 let f=[];for(let i=0;i<n;i++){let X=I[i],Y=I[(i+1)%n];if(!X.has(i))f.push(i);else{let L=[...Y].filter(v=>v===i||!X.has(v));ck(L.length===1);let j=L[0];f.push(j>i?j:j+n)}}
 let inv=0;for(let i=0;i<n;i++)for(let j=i+1;j<=i+n;j++)if(f[i]>f[j%n]+(j>=n?n:0))inv++;
 return {n,k,dim:k*(n-k)-inv,inv,f}
}

function leastFromSupport(kind,E){
 let n=kind.length,A=Array.from({length:n},(_,i)=>i).filter(i=>kind[i]===0),k=A.length,H=Array.from({length:n},()=>Array(n).fill(false));for(let[a,b]of E)H[a][b]=H[b][a]=true;
 let rank=Array.from({length:n},()=>Array(n+1).fill(0)),I=[];for(let i=0;i<n;i++){rank[i][n]=k;for(let len=1;len<n;len++){let a=[],b=[],c=0;for(let j=len;j<n;j++){let u=(i+j)%n;if(kind[u]===0)a.push(u)}for(let j=len-1;j>=0;j--){let u=(i+j)%n;if(kind[u]===1)b.push(u);else c++}rank[i][len]=c+fastBC(a.map(x=>b.map(y=>+H[x][y])))}
  let v=0;for(let j=1;j<=n;j++)if(rank[i][j]>rank[i][j-1])v|=1<<((i+j-1)%n);I.push(v)
 }let bases=[];for(let m=0;m<1<<n;m++)if(m.toString(2).replace(/0/g,'').length===k){let ok=true;for(let i=0;i<n&&ok;i++){let c=0;for(let j=0;j<n;j++){c+=m>>((i+j)%n)&1;if(c>rank[i][j+1]){ok=false;break}}}if(ok)bases.push(m)}return {rank,I,bases}
}
function minorCounterExact(){
 let kind=[0,0,1,1,1,0],E=[[0,2],[0,3],[0,4],[1,2],[1,3],[5,3],[5,4]],orig=leastFromSupport(kind,E),rem=[0,2,3,4,5],kind2=rem.map(i=>kind[i]),E2=E.filter(Z=>!Z.includes(1)).map(Z=>Z.map(v=>rem.indexOf(v))),sub=leastFromSupport(kind2,E2),minor=orig.bases.filter(b=>b&2).map(b=>rem.reduce((s,v,j)=>s|((b>>v&1)<<j),0)),ex=(1<<rem.indexOf(3))|(1<<rem.indexOf(4));
 ck(minor.includes(ex)&&!sub.bases.includes(ex),'strict minor obstruction');let decode=(m,L)=>L.filter((_,i)=>m>>i&1),old=[0,1,2,3,4,5];
 return{kind,E,orig,origBasisLabels:orig.bases.map(b=>decode(b,old)),origNecklaceLabels:orig.I.map(b=>decode(b,old)),removed:1,rem,E2,sub,minor,minorBasisLabels:minor.map(b=>decode(b,rem)),leastMinorBasisLabels:sub.bases.map(b=>decode(b,rem)),leastMinorNecklaceLabels:sub.I.map(b=>decode(b,rem)),S:[3,4],origContaining:[1,3,4],actualRank:2,leastRank:sub.rank[rem.indexOf(3)][2]}
}

function indepCutLeast(n,H){
 let E=new Set(H.map(([a,b])=>Math.min(a,b)+','+Math.max(a,b))),out=[],basisByS=Array.from({length:1<<n},()=>({yes:[],no:[]}));let size=x=>x.toString(2).replace(/0/g,'').length;let bad=null;
 for(let a=1;a<(1<<n)-1;a++){if(H.some(([u,v])=>(a>>u&1)&&(a>>v&1)))continue;let kind=Array.from({length:n},(_,i)=>(a>>i&1)?0:1),cut=H.filter(([u,v])=>kind[u]!==kind[v]),P=leastFromSupport(kind,cut),F=new Set(P.bases);
  for(let s=0;s<1<<n;s++)if(size(s)===2*size(s&a)){let t=a^s,yes=F.has(t),q=basisByS[s];if(yes){if(q.no.length&&!bad)bad={S:s,A:a,C:q.no[0],kind,cut,P};q.yes.push(a)}else{if(q.yes.length&&!bad)bad={S:s,A:q.yes[0],C:a,kind,cut,P};q.no.push(a)}}
  out.push({a,kind,cut,P})
 }return{bad,out}
}

function forcedCutClosure(n,H,details=false){
 let em=Array(n).fill(0),base=1n;for(let[a,b]of H){em[a]|=1<<b;em[b]|=1<<a;base|=1n<<BigInt((1<<a)|(1<<b))}
 let M=1<<n,pop=new Uint8Array(M),PM=new Uint8Array(M),interval=[];PM[0]=1;for(let s=1;s<M;s++){pop[s]=pop[s&(s-1)]+1;if(pop[s]%2===0){let bit=s&-s,a=31-Math.clz32(bit);for(let q=em[a]&s;q;q&=q-1)if(PM[s^bit^(q&-q)]){PM[s]=1;break}}}
 for(let i=0;i<n;i++){let s=0;for(let l=1;l<n;l++){s|=1<<((i+l-1)%n);interval.push(s)}}
 let cuts=[];for(let a=1;a<M-1;a++){let ok=true;for(let q=a;q;q&=q-1){let j=31-Math.clz32(q&-q);if(em[j]&a){ok=false;break}}if(!ok)continue;
  let k=pop[a],R=new Uint8Array(interval.length),js=[];for(let z=0;z<interval.length;z++){let i=Math.floor(z/(n-1)),l=1+z%(n-1),A=[],B=[];for(let t=l;t<n;t++){let j=(i+t)%n;if(a>>j&1)A.push(j)}for(let t=l-1;t>=0;t--){let j=(i+t)%n;if(!(a>>j&1))B.push(j)}R[z]=pop[a&interval[z]]+fastBC(A.map(u=>B.map(v=>em[u]>>v&1)))}
  for(let j=0;j<M;j++)if(pop[j]===k)js.push(j);cuts.push({a,R,js})
 }
 let F=base;for(let {a,R,js}of cuts)for(let j of js)if(R.every((v,z)=>pop[j&interval[z]]<=v))F|=1n<<BigInt(a^j);let init=F,rounds=0,trace=[],added=0;while(true){let old=F;rounds++;
  for(let {a,R,js}of cuts){for(let j of js){let s=a^j;if(F>>BigInt(s)&1n)for(let z=0;z<R.length;z++)R[z]=Math.max(R[z],pop[j&interval[z]])}
   for(let j of js){let s=a^j;if(F>>BigInt(s)&1n)continue;if(!R.every((v,z)=>pop[j&interval[z]]<=v))continue;if(details)trace.push({rounds,a,j,s});added++;F|=1n<<BigInt(s);if(!PM[s])return{ok:false,s,a,j,rounds,added,trace,forced:F.toString(),cutRanks:[...R]}}
  }if(F===old)break
 }
 return{ok:true,rounds,added,trace,forced:F.toString(),init:init.toString()}
}
function cutClosureCensus(maxn=6){
 let rows=[],first=null;
 for(let n=4;n<=maxn;n++){let E=[],ix=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=ix[j][i]=E.length;E.push([i,j])}let cross=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)cross.push([(1<<ix[a][c])|(1<<ix[b][d]),(1<<ix[a][b])|(1<<ix[c][d]),(1<<ix[a][d])|(1<<ix[b][c])]);
  let st={n,local:0,rejected:0,maxRounds:0,totalAdded:0,propagatedStocks:0,firstProp:null,first:null};for(let s=0;s<1<<E.length;s++){if(cross.some(([x,y,z])=>(x&s)===x&&(y&s)!==y&&(z&s)!==z))continue;st.local++;let H=E.filter((_,i)=>s>>i&1),q=forcedCutClosure(n,H);st.maxRounds=Math.max(st.maxRounds,q.rounds);st.totalAdded+=q.added;if(q.added){st.propagatedStocks++;if(!st.firstProp)st.firstProp={H,q:forcedCutClosure(n,H,true)}}if(!q.ok){st.rejected++;if(!st.first)st.first={H,s,q:forcedCutClosure(n,H,true)}}}
  rows.push(st);if(st.first&&!first)first=st.first
 }return{rows,first}
}

function allCutPositroid(n,H,F0){
 let F=BigInt(F0),M=1<<n,pop=new Uint8Array(M);for(let s=1;s<M;s++)pop[s]=pop[s&(s-1)]+1;let count=0;
 for(let a=1;a<M-1;a++){if(H.some(([u,v])=>(a>>u&1)&&(a>>v&1)))continue;count++;
  let B=[];for(let j=0;j<M;j++)if(pop[j]===pop[a]&&(F>>BigInt(a^j)&1n))B.push(j);let S=new Set(B),R=[],I=[];
  for(let i=0;i<n;i++){let s=0,b=0,prev=0;for(let l=1;l<=n;l++){let v=(i+l-1)%n;s|=1<<v;let z=Math.max(...B.map(j=>pop[j&s]));if(z>prev)b|=1<<v;prev=z;R.push([s,z])}I.push(b)}
  for(let i=0;i<n;i++){let x=I[i],y=I[(i+1)%n];if(!S.has(x)||(!(x>>i&1)?x!==y:((x&~(1<<i))&y)!==(x&~(1<<i))))return{ok:false,count,a,B,I,i,reason:'necklace'}}
  for(let j=0;j<M;j++)if(pop[j]===pop[a]){let ok=R.every(([s,z])=>pop[j&s]<=z);if(ok!==S.has(j))return{ok:false,count,a,B,I,j,reason:'interval hull'}}
 }return{ok:true,count}
}

function strongDeltaCheck(n,F0){
 let F=BigInt(F0),X=Array.from({length:1<<n},(_,i)=>i).filter(i=>F>>BigInt(i)&1n),checks=0;for(let x of X)for(let y of X)if(x<y){let s=x^y;for(let e=s;e;e&=e-1){let a=e&-e,good=false;for(let t=s^a;t;t&=t-1){let b=t&-t;if((F>>BigInt(x^a^b)&1n)&&(F>>BigInt(y^a^b)&1n)){good=true;break}}checks++;if(!good)return{ok:false,x,y,e:a,checks}}}return{ok:true,checks}
}
const stocks=[{"n":6,"H":[[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4]],"E":[[0,4],[1,2],[1,3],[1,4],[1,5],[2,4]],"C":[[0,4],[2,5]],"L":[[0],[],[1],[],[0],[1]],"sign":[0,0]},{"n":8,"H":[[0,1],[0,2],[1,2],[1,6],[1,7],[2,4],[2,6],[2,7],[3,4],[3,6],[3,7],[4,5],[4,6],[5,6],[6,7]],"E":[[0,1],[0,2],[1,2],[1,6],[2,4],[2,7],[3,4],[3,7],[4,5],[4,6],[5,6],[6,7]],"C":[[1,3],[3,5],[3,7],[4,7]],"L":[[],[0],[],[0,1,2],[3],[1],[],[3,2],[],[],[],[]],"sign":[1,0,0,0]}];
function exactCutGlue(){
 let [w6,w8]=stocks,physical=stocks.map(w=>{let g=brRotationWitness(w.n,w,true,true);ck(g.ok&&JSON.stringify(g.learned)===JSON.stringify(w.H),'actual physical reach');let B=physicalFamily(w.n,g);return {g,B:B.toString()}});
 let q6=indepCutLeast(w6.n,w6.H),s6=51,A6=56,C6=3,P=q6.out.find(z=>z.a===A6),Q=q6.out.find(z=>z.a===C6);ck(P.P.bases.includes(A6^s6)&&!Q.P.bases.includes(C6^s6)&&(BigInt(physical[0].B)>>BigInt(s6)&1n),'independent cut inconsistency');
 let h=forcedCutClosure(w8.n,w8.H,true),F=BigInt(h.forced),init=BigInt(h.init),S=156,a=145,c=12,s1=92,s2=204,Q8=indepCutLeast(w8.n,w8.H),P8=Q8.out.find(z=>z.a===a);ck(P8.P.bases.includes(a^S),'forced pair 47');ck((F>>BigInt(S)&1n)&&!(F>>BigInt(s1)&1n)&&!(F>>BigInt(s2)&1n),'rank2 nontransitive');ck((F&~BigInt(physical[1].B))===0n,'all forced in true witness');
 let F1=F|(1n<<BigInt(s1)),F2=F|(1n<<BigInt(s2)),base=allCutPositroid(8,w8.H,F),b1=allCutPositroid(8,w8.H,F1),b2=allCutPositroid(8,w8.H,F2);
 ck(!base.ok&&b1.ok&&b2.ok,'two incompatible minimal cut repairs');ck((F1&~BigInt(physical[1].B))===0n&&(F2&~BigInt(physical[1].B))===0n,'no forbidden pair matching in repairs');
 return{physical,n6:{S:s6,A:A6,C:C6,P:P.P,Q:Q.P},n8:{S,a,c,s1,s2,leastForcing:P8.P,h,base,b1,b2,repair1:F1.toString(),repair2:F2.toString(),strongDelta1:strongDeltaCheck(8,F1),strongDelta2:strongDeltaCheck(8,F2)}}
}
const mode=typeof process==='object'?(process.argv[2]||'--exact'):'--exact';if(typeof process==='object')console.log(JSON.stringify(mode==='--exact'?exactCutGlue():mode==='--small'?cutClosureCensus(6):(()=>{throw Error(mode)})(),null,2));
