
let seed=0x913b747;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function stage(P){let n=P.length,O=[0,1,2].map(r=>Array.from({length:n},(_,i)=>i).sort((a,b)=>{let f=p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1];return f(P[a])-f(P[b]);})),I=O.map(p=>{let q=Array(n);p.forEach((x,i)=>q[x]=i);return q;});return {O,I};}
function stock(n){for(;;){let P=Array.from({length:n},()=>[rand(100001),rand(100001),0]);if([0,1,2].every(r=>new Set(P.map(p=>r===0?p[0]:r===1?p[1]-p[0]:-p[1])).size===n))return P;}}
function table(O,I,r,w){let n=w.length,q=(r+1)%3,L=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++){let d=Array(n).fill(0);for(let i=a;i<n;i++){let x=O[r][i],b=I[q][x],v=w[x];for(let j=a;j<i;j++)if(I[q][O[r][j]]<b)v=Math.max(v,w[x]+d[j]);d[i]=v;L[a][b]=Math.max(L[a][b],v);}for(let b=1;b<n;b++)L[a][b]=Math.max(L[a][b],L[a][b-1]);}return L;}
function planeBoxes(P,O,T){
 let n=P.length,V=P.map(p=>[p[0],p[1]-p[0],-p[1]]),F=O.map((v,r)=>{let W=[];for(let k=0;k<n;k++)W.push({lo:V[v[k]][r],hi:V[v[k]][r],inc:true,L:k,U:k});for(let k=0;k<=n;k++)W.push({lo:k?V[v[k-1]][r]:-Infinity,hi:k<n?V[v[k]][r]:Infinity,inc:false,L:k,U:k-1});return W;}),G=new Map;
 for(let a of F[0])for(let b of F[1])for(let c of F[2]){let lo=a.lo+b.lo+c.lo,hi=a.hi+b.hi+c.hi;if(lo>0||hi<0||(lo===0||hi===0)&&!(a.inc&&b.inc&&c.inc))continue;let A=[a,b,c],g=A.map((p,r)=>p.L<n&&A[(r+1)%3].U>=0?T[r][p.L][A[(r+1)%3].U]:0);G.set(g.join(),g);}
 return maximal([...G.values()]);
}
function maximal(A){let M=new Map(A.map(x=>[x.join(),x]));let B=[...M.values()];return B.filter(x=>!B.some(y=>x!==y&&y.every((v,i)=>v>=x[i])));}
function project(B,mask){return maximal(B.map(x=>x.map((v,r)=>mask>>r&1?v:0)));}
function cells(B,mask=7){let S=new Set;for(let b of B){let L=b.map((v,r)=>mask>>r&1?v:1);for(let x=1;x<=L[0];x++)for(let y=1;y<=L[1];y++)for(let z=1;z<=L[2];z++)S.add([x,y,z].map((v,r)=>mask>>r&1?v:0).join());}return S;}
function equal(A,B){return A.size===B.size&&[...A].every(x=>B.has(x));}
function pairB(O,T,r){let n=O[0].length,q=(r+1)%3,B=[];for(let i=0;i<n;i++){let x=[0,0,0];x[r]=T[r][0][i];x[q]=T[q][i][n-1];B.push(x);}return maximal(B);}


function arcs(P,W){let n=P.length,{O,I}=stage(P),T=W.map((w,r)=>table(O,I,r,w)),E=[];
for(let r=0;r<3;r++){let H=[];for(let i=0;i<n;i++)for(let j=0;j<n;j++){let p=(i,j)=>i>=n||j<0?0:T[r][i][j]-((i+1<n)?T[r][i+1][j]:0),m=p(i,j)-p(i,j-1);if(m<0)throw Error("negative");if(m)H.push([i,j,m,O[r][i],O[(r+1)%3][j]]);}E.push(H);}return {E,O,I,T};}

function pop(x){let n=0;for(;x;x&=x-1)n++;return n;}
function inspect(P){let n=P.length,S=P.map(p=>[p[0],p[1]-p[0],-p[1]]),W=[0,1,2].map(()=>Array(n).fill(1)),{E,O,I,T}=arcs(P,W),N=E[2].filter(e=>e[3]!==e[4]);if(N.length!==1)return null;
 let e=N[0],D=S[e[3]][2],A=S[e[4]][0],loops=E[2].filter(f=>f[3]===f[4]),loopMask=loops.reduce((m,f)=>m|(1<<f[3]),0),up=P.map((v,x)=>P.reduce((m,w,y)=>I[2][y]>=I[2][x]&&I[0][y]<=I[0][x]?m|(1<<y):m,0)),R=(1<<n)-1;
 for(let m=0;m<1<<n;m++){let z=0;for(let x=0;x<n;x++)if(m>>x&1)z|=up[x];if(z!==m)continue;let H=Array(n).fill(0);for(let i=0;i<n;i++){let x=O[2][i];if(!(m>>x&1))continue;H[x]=1;for(let j=0;j<i;j++){let y=O[2][j];if((m>>y&1)&&I[0][y]<I[0][x])H[x]=Math.max(H[x],1+H[y]);}}if(Math.max(...H)-pop(m&loopMask)===1)R&=m;}
 let C=O[2].filter(x=>(R>>x&1)&&!P.some((p,y)=>y!==x&&(R>>y&1)&&(up[y]>>x&1))),Z=loops.filter(f=>R>>f[3]&1).map(f=>f[3]);
 if(C.length!==Z.length+1||C[0]!==e[3]||C[C.length-1]!==e[4])throw Error("boundary");
 for(let i=0;i<Z.length;i++)if(!(up[C[i]]>>Z[i]&1)||!(up[C[i+1]]>>Z[i]&1))throw Error("bridge");
 let pair=[];for(let x of E[0])for(let y of E[1]){let ai=S[x[3]][0],co=S[x[4]][1],ci=S[y[3]][1],d=S[y[4]][2];if(co<=ci)pair.push([Math.max(d,-ai-ci),Math.min(ai,-co-d),x[2]*y[2]]);}
 let V=(D,A)=>pair.reduce((v,p)=>v+(p[0]<=D&&p[1]>=A?p[2]:0),0);
 if(V(D,A)<1)throw Error("e singleton");
 let payment=V(D,A);for(let z of Z){let v=V(S[z][2],S[z][0]);if(v<2)throw Error("z two charge");payment+=v;}
 let inverts=loops.filter(f=>S[f[3]][2]>D&&S[f[4]][0]<A),other=loops.filter(f=>!(S[f[3]][2]>D&&S[f[4]][0]<A));
 if(other.some(f=>S[f[3]][2]<D&&S[f[4]][0]>A))throw Error("backward inversion");
 let DD=D,newArcs=other.map(f=>[S[f[3]][2],S[f[4]][0]]),old=V(D,A)+loops.reduce((v,f)=>v+V(S[f[3]][2],S[f[4]][0]),0),delta=0,wins=0,zero=0,physical=0,outside=0;
 for(let f of inverts){let D2=S[f[3]][2],A1=S[f[4]][0],q=pair.reduce((v,p)=>v+(DD<p[0]&&p[0]<=D2&&A1<=p[1]&&p[1]<A?p[2]:0),0),q2=V(DD,A)+V(D2,A1)-V(DD,A1)-V(D2,A);if(q!==q2)throw Error("delta");if(q===0)zero++;wins++;delta+=q;newArcs.push([DD,A1]);physical+=S.filter(v=>DD<v[2]&&v[2]<=D2&&A1<=v[0]&&v[0]<A).length;DD=D2;}
 newArcs.push([DD,A]);newArcs.sort((x,y)=>x[0]-y[0]);if(newArcs.some((x,i)=>i&&x[1]<newArcs[i-1][1]))throw Error("not sorted");
 let newValue=newArcs.reduce((v,e)=>v+V(e[0],e[1]),0);
 if(old-newValue!==delta||old!==cells(planeBoxes(P,O,T)).size)throw Error("total");
 for(let s of S.map(v=>v[2]))for(let t of S.map(v=>v[0])){let l=E[2].filter(f=>S[f[3]][2]>=s&&S[f[4]][0]<=t).length,l2=newArcs.filter(f=>f[0]>=s&&f[1]<=t).length,yes=0,prev=D;for(let f of inverts){let d=S[f[3]][2],a=S[f[4]][0];if(prev<s&&s<=d&&a<=t&&t<A)yes++;prev=d;}if(l-l2!==yes||yes>1)throw Error("window");}
 return {boundary:C.length,loopInside:Z.length,inversions:inverts.length,wins,zero,physical,delta,old,newValue,payment};
}
let Q={banks:0,eligible:0,boundary:0,loopInside:0,inversions:0,wins:0,zero:0,physical:0,delta:0,old:0,newValue:0,payment:0,extraLoops:0,maxBoundary:0,counter:null};
for(let t=0;t<5000;t++){let P=stock(3+rand(9)),v=inspect(P);Q.banks++;if(!v)continue;Q.eligible++;if(v.inversions>v.loopInside)Q.extraLoops++;Q.maxBoundary=Math.max(Q.maxBoundary,v.boundary);for(let k of Object.keys(v))Q[k]+=v[k];}
let P=[[69684,2048],[93542,7840],[14908,60950],[12375,72604],[39805,52687],[61203,57744],[63766,68743],[63290,26543],[55854,71496],[79842,18752],[84432,75377],[27491,73512]],v=inspect(P);if(!v||!v.zero||!v.physical||v.delta!==0)throw Error("zero window witness");Q.counter={P,...v};console.log(JSON.stringify(Q,null,2));