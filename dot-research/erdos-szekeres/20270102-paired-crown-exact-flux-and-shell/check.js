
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


const score=p=>[p[0],p[1]-p[0],-p[1]];
function get(P){let W=[0,1,2].map(()=>P.map(()=>1)),{O,I,T,E}=arcs(P,W),Z=P.map(score),B=planeBoxes(P,O,T);let A=E.map((H,r)=>H.map(e=>[Z[e[3]][r],Z[e[4]][(r+1)%3],e[3],e[4]]));let slots=[];for(let x of A[0])for(let y of A[1])for(let z of A[2]){let e=[x,y,z],lo=e.map((_,r)=>e[(r+2)%3][1]),hi=e.map(v=>v[0]);if(lo.every((v,r)=>v<=hi[r])&&lo.reduce((a,b)=>a+b,0)<=0&&hi.reduce((a,b)=>a+b,0)>=0)slots.push(e);}if(slots.length!==cells(B).size)throw Error('V');return {E:A,O,I,Z,B,slots};}
function dom(Z,x,y,r){let q=(r+1)%3;return Z[x][r]>=Z[y][r]&&Z[x][q]<=Z[y][q];}
function comps(R,r){let M=new Set(R.O[0]),Cs=[];while(M.size){let a=M.values().next().value,C=[a];M.delete(a);for(let i=0;i<C.length;i++)for(let b of M)if(dom(R.Z,C[i],b,r)||dom(R.Z,b,C[i],r)){C.push(b);M.delete(b);}Cs.push(C);}return Cs;}
function match(Adj,m){let I=Array(m).fill(-1);function dfs(j,H){for(let k of Adj[j])if(!H.has(k)){H.add(k);if(I[k]<0||dfs(I[k],H)){I[k]=j;return true;}}return false;}return Adj.every((_,j)=>dfs(j,new Set));}

function v(P,E){let Z=P.map(score),A=E.map((H,r)=>H.map(e=>[Z[e[3]][r],Z[e[4]][(r+1)%3]])),c=0;for(let x of A[0])for(let y of A[1])for(let z of A[2]){let e=[x,y,z],lo=e.map((_,r)=>e[(r+2)%3][1]),hi=e.map(v=>v[0]);if(lo.every((v,r)=>v<=hi[r])&&lo.reduce((a,b)=>a+b,0)<=0&&hi.reduce((a,b)=>a+b,0)>=0)c++;}return c;}
function crown(P,r){let n=P.length,Z=P.map(score),A=[],Z1=[],q=(r+1)%3,t=(r+2)%3;for(let x=0;x<n;x++){if(!Z.some((p,y)=>p[r]<Z[x][r]&&p[q]<Z[x][q]))A.push(x);if(!Z.some((p,y)=>p[q]>Z[x][q]&&p[t]>Z[x][t]))Z1.push(x);}let X=new Set([...A,...Z1]),W=[0,1,2].map(()=>P.map(()=>1)),M=W.map(x=>x.slice()),U=W.map(x=>x.map((_,i)=>X.has(i)?0:1));for(let x of A)M[r][x]=0;for(let x of Z1)M[q][x]=0;let vs=v(P,arcs(P,W).E),vm=v(P,arcs(P,M).E),vb=v(P,arcs(P,U).E);return{r,A,Z1,size:X.size,vs,vm,vb,mix:vs-vm-X.size,full:vs-vb-X.size};}

function proj(P,r,role2) {
let C=crown(P,r), q=(r+1)%3,p=(r+2)%3,Z=P.map(score),W=[0,1,2].map(()=>P.map(()=>1)),M=W.map(x=>x.slice());
for(let x of C.A)M[r][x]=0;for(let x of C.Z1)M[q][x]=0;
let old=arcs(P,W),ne=arcs(P,M),F=old.E.map((A,r)=>A.map(e=>[Z[e[3]][r],Z[e[4]][(r+1)%3],e[3],e[4]])),G=ne.E.map((A,r)=>A.map(e=>[Z[e[3]][r],Z[e[4]][(r+1)%3],e[3],e[4]])),sum=0,events=0,terms=[0,0],retained=0,gain=0,removed=0,pointwiseBad=0, X=new Set([...C.A,...C.Z1]);
function K(E,f,g){if(f[1]>g[0])return 0;let D=Math.max(g[1],-f[0]-g[0]),A=Math.min(f[0],-f[1]-g[1]);return E.filter(h=>h[0]>=D&&h[1]<=A).length;}
for(let e of F[p]){let [D,A]=e,us=H=>H.filter(f=>f[0]>=A).map(f=>Math.max(f[1],-f[0]-D)),vs=H=>H.filter(g=>g[1]<=D).map(g=>Math.min(g[0],-A-g[1])),u=us(F[r]),v=vs(F[q]),u1=us(G[r]),v1=vs(G[q]);let cs=[...new Set([...u,...v,...u1,...v1])].sort((a,b)=>a-b),K0=0,K1=0,F0=0,F1=0;for(let c of cs){let x=u.filter(t=>t<=c).length,y=v.filter(t=>t>=c).length,xx=u1.filter(t=>t<=c).length,yy=v1.filter(t=>t>=c).length,dx=u.filter(t=>t===c).length,dy=v.filter(t=>t===c).length,dxx=u1.filter(t=>t===c).length;if(x-xx<0||x-xx>1||y-yy<0||y-yy>1)throw Error("unit trim");K0+=dx*y;K1+=dxx*yy;F0+=(x-xx)*dy;F1+=dxx*(y-yy);events++;}
 if(K0-K1!==F0+F1)throw Error("flux");
 // independent direct cut box
 let U0=0,U1=0;for(let f of F[r])for(let g of F[q])if(f[0]>=A&&g[1]<=D&&Math.max(f[1],-f[0]-D)<=Math.min(g[0],-A-g[1]))U0++;for(let f of G[r])for(let g of G[q])if(f[0]>=A&&g[1]<=D&&Math.max(f[1],-f[0]-D)<=Math.min(g[0],-A-g[1]))U1++;
 if(U0!==K0||U1!==K1)throw Error("pairs");sum+=F0+F1;terms[0]+=F0;terms[1]+=F1;
}
if(sum!==C.vs-C.vm)throw Error("sum");
let keep0=new Set(G[r].map(e=>e[3])),keep1=new Set(G[q].map(e=>e[2]));
for(let f of F[r])for(let g of F[q])if(!keep0.has(f[3])||!keep1.has(g[2]))removed+=K(F[p],f,g);
for(let f of G[r])for(let g of G[q])if(f[1]<=g[0]){let h=F[r].find(e=>e[3]===f[3]),j=F[q].find(e=>e[2]===g[2]),oldK=K(F[p],h,j),newK=K(F[p],f,g);if(!(h[0]<=f[0]&&j[1]>=g[1]&&oldK<=newK))throw Error("expand");gain+=newK-oldK;retained++;
 // actual B remaining role rank
 let D=Math.max(g[1],-f[0]-g[0]),A=Math.min(f[0],-f[1]-g[1]),L=[];for(let x of ne.O[p])if(!X.has(x)&&Z[x][p]>=D&&Z[x][r]<=A){let k=1;for(let y of L)if(Z[y.x][r]<Z[x][r])k=Math.max(k,y.k+1);L.push({x,k});}if(Math.max(0,...L.map(x=>x.k))>oldK)pointwiseBad++;
}
if(removed-gain!==sum)throw Error("debt");
return {C,events,retained,removed,gain,terms,pointwiseBad};
}
function bank(k){let M=100*k;let P=[];for(let i=1;i<=k;i++)for(let j=1;j<=k;j++)for(let h=1;h<=k;h++){let a=M*M*i-2*M*j+h,d=-2*M*M*i+M*j+h;P.push([a,-d]);}return P;}
let Q={roles:0,events:0,retained:0,terms:[0,0],removed:0,gain:0,pointwiseBad:0,boxes:[],controls:[]};
function add(P,r,save){let C=proj(P,r);Q.roles++;Q.events+=C.events;Q.retained+=C.retained;Q.terms[0]+=C.terms[0];Q.terms[1]+=C.terms[1];Q.removed+=C.removed;Q.gain+=C.gain;Q.pointwiseBad+=C.pointwiseBad;if(save)Q.controls.push(C);}
for(let i=0;i<500;i++){let P=stock(3+rand(10));for(let r=0;r<3;r++)add(P,r,false);}
let bad1=[[0,-400],[103,-300],[447,0],[489,-600],[993,-100],[1003,-500],[1315,-200],[601,287]];
let bad2=[[96942,63776],[13504,45442],[13717,44809],[96680,35285],[10709,52637],[27635,73406],[19839,54653],[57642,62191],[78873,45756],[25276,95612],[6976,12287]];
add(bad1,2,true);add(bad2,1,true);if(Q.controls[0].C.mix!==-1||!Q.controls[1].pointwiseBad)throw Error("bad control");
for(let k=3;k<=6;k++){let P=bank(k),C=crown(P,0),X=new Set([...C.A,...C.Z1]);if(C.size!==2*k*k-k||C.vs!==k*k*k||C.vb!==(k-1)*(k-1)*k)throw Error("box");let T=arcs(P,[0,1,2].map(()=>P.map(()=>1))),PP=P.filter((_,i)=>!X.has(i)),U=arcs(PP,[0,1,2].map(()=>PP.map(()=>1)));let G=T.E.map(e=>e.length),H=U.E.map(e=>e.length);if(String(G)!==String([k,k,k])||String(H)!==String([k-1,k-1,k]))throw Error("g");Q.boxes.push({k,n:P.length,crown:C.size,V:C.vs,VB:C.vb,Vmix:C.vm,shellLoss:4*k-3});}
console.log(JSON.stringify(Q,null,2));