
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

function profiles(P,r) {
 if(!P.length)return [];
 let W=P.map(()=>1),Z=P.map(score),{E}=arcs(P,[W,W,W]),q=(r+1)%3,p=(r+2)%3,F=E.map((H,r)=>H.map(e=>[Z[e[3]][r],Z[e[4]][(r+1)%3]])),K=[];
 for(let k=1;k<=F[p].length;k++){
  let u=[],v=[];
  for(let[a,c]of F[r]){let D=F[p].filter(e=>e[1]<=a).map(e=>e[0]).sort((a,b)=>b-a);if(D.length>=k)u.push(Math.max(c,-a-D[k-1]));}
  for(let[c,d]of F[q]){let A=F[p].filter(e=>e[0]>=d).map(e=>e[1]).sort((a,b)=>a-b);if(A.length>=k)v.push(Math.min(c,-d-A[k-1]));}
  let n=u.reduce((a,x)=>a+v.filter(y=>x<=y).length,0);
  K.push({u,v,n});
 }
 let Q=v(P,E);if(K.reduce((s,x)=>s+x.n,0)!==Q)throw Error("V");
 return K;
}
function checkDelete(P,PP,r,S){let B=profiles(PP,r),out={events:0,terms:[0,0],slice:[]};
 if(!P.length)return out;
 let old=arcs(P,[0,1,2].map(()=>P.map(()=>1))),O=old.O,actual=planeBoxes(P,O,old.T);
 // Independent entire physical degree-cell downset audit, compare every q-slice.
 let C=cells(actual),p=(r+2)%3,CB=new Set;if(PP.length){let L=PP.map(()=>1),R=arcs(PP,[L,L,L]);CB=cells(planeBoxes(PP,R.O,R.T));}
 for(let k=0;k<S.length;k++){let f=S[k],g=B[k]||{u:[],v:[],n:0},counts=0;for(let key of C)if(+key.split(",")[p]===k+1)counts++;if(counts!==f.n)throw Error("slice old");let bb=0;for(let key of CB)if(+key.split(",")[p]===k+1)bb++;if(bb!==g.n)throw Error("slice B");let ts=[...new Set([...f.u,...f.v,...g.u,...g.v])];let a=0,b=0;
  for(let t of ts){let u=f.u.filter(x=>x<=t).length,v=f.v.filter(x=>x>=t).length,U=g.u.filter(x=>x<=t).length,V=g.v.filter(x=>x>=t).length,dv=f.v.filter(x=>x===t).length,dU=g.u.filter(x=>x===t).length;if(u<U||v<V)throw Error("monotone");a+=(u-U)*dv;b+=dU*(v-V);out.events++;}
  if(a+b!==f.n-g.n)throw Error("flux");out.terms[0]+=a;out.terms[1]+=b;out.slice.push(f.n-g.n);
 }return out;
}
let Q={stocks:0,roles:0,deletions:0,events:0,terms:[0,0],slices:0,control:null};
for(let i=0;i<120;i++){let P=stock(2+rand(8));Q.stocks++;for(let r=0;r<3;r++){let S=profiles(P,r);Q.roles++;let C=crown(P,r),X=new Set([...C.A,...C.Z1]),subsets=[P.filter((_,i)=>!X.has(i))];for(let j=0;j<5;j++)subsets.push(P.filter(()=>rand(2)));for(let PP of subsets){let z=checkDelete(P,PP,r,S);Q.deletions++;Q.events+=z.events;Q.terms[0]+=z.terms[0];Q.terms[1]+=z.terms[1];Q.slices+=z.slice.length;}}}
let P=[[66369,15487],[66358,47781],[41721,86121],[63867,97016],[41418,2335],[96879,1515]],r=0,S=profiles(P,r),C=crown(P,r),X=new Set([...C.A,...C.Z1]),PP=P.filter((_,i)=>!X.has(i)),B=profiles(PP,r),z=checkDelete(P,PP,r,S);Q.control={P,C,S:S.map(x=>x.n),B:B.map(x=>x.n),loss:z.slice};
console.log(JSON.stringify(Q,null,2));
