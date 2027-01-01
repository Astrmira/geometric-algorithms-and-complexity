'use strict';
const A=(x,m)=>{if(!x)throw Error(m||'assert')},pc=x=>{let n=0;while(x){n++;x&=x-1;}return n;};
const width=F=>F[3]+F[5]+F[6],totalK=F=>Math.max(...F.map((x,i)=>x+pc(i))),key=F=>F.reduce((z,x,i)=>z+(x<<(4*i)),0);
function run(K){let maxW=3*(K-2),by=Array.from({length:maxW+1},()=>[]),M=new Map,base={F:[1,1,1,1,1,1,1,0],n:1,src:null};by[3].push(base);M.set(key(base.F),base);let count={pairs:0,tries:0,widthReject:0,capReject:0,admitted:0,updates:0};
 let seen=[];for(let w=3;w<=maxW;w++){let C=by[w];for(let ai=0;ai<C.length;ai++){let X=C[ai];for(let B of seen.concat(C.slice(0,ai+1))){count.pairs++;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let k=3-i-j,ki=7^(1<<k);if(X.F[ki]+B.F[ki]>K-2){count.widthReject+=2;continue;}for(let rev=0;rev<2;rev++){count.tries++;let l=rev?B:X,r=rev?X:B,F=new Array(8),a=1<<i,b=1<<j,ok=true;
 for(let z=0;z<7;z++){F[z]=Math.max(l.F[z],r.F[z],l.F[z|a]+r.F[z|b]);if(F[z]+pc(z)>K){ok=false;break;}}
 if(!ok){count.capReject++;continue;}F[7]=0;count.admitted++;let W=width(F);A(W>w&&W<=maxW,'topological width');let m=key(F),n=l.n+r.n,T=M.get(m);if(!T){T={F,n,src:[key(l.F),key(r.F),i,j]};M.set(m,T);by[W].push(T);}else if(n>T.n){T.n=n;T.src=[key(l.F),key(r.F),i,j];count.updates++;}
 }}}}seen.push(...C);}
 let rows=[];for(let k=3;k<=K;k++){let C=seen.filter(x=>totalK(x.F)<=k),n=Math.max(...C.map(x=>x.n)),B=C.filter(x=>x.n===n);rows.push({k,states:C.length,n,best:B.map(x=>x.F)});}
 function tree(T){if(!T.src)return 0;let [a,b,i,j]=T.src,L=M.get(a),R=M.get(b);A(L.n+R.n===T.n&&width(L.F)<width(T.F)&&width(R.F)<width(T.F),'witness');return [i,j,tree(L),tree(R)];}
 let witnesses=rows.map(R=>tree(seen.find(x=>totalK(x.F)<=R.k&&x.n===R.n)));
 
 let D=new Map,downset={states:0,points:0,predecessors:0,pairChecks:0,overflow:0,cyclicCollisions:0,firstCollision:null,oppositeCollisions:0,bothCyclic:null,excessCount:0,firstExcess:null};
 for(let T of seen){let P;if(!T.src)P=[[1,1,1]];else{let [a,b,i,j]=T.src,k=3-i-j,M0=new Map;for(let p of D.get(a).concat(D.get(b))){let q=p.slice();q[k]=0;let m=q.join(),z=M0.get(m)||{q,n:0};z.n++;M0.set(m,z);}P=[];for(let {q,n} of M0.values())for(let z=1;z<=n;z++){let p=q.slice();p[k]=z;P.push(p);}}A(P.length===T.n);let H=new Set(P.map(String)),kk=totalK(T.F),O=[];A(H.size===P.length);for(let i=0;i<3;i++)A(Math.max(...P.map(p=>p[i]))===T.F[7^(1<<i)]);
 for(let p of P){for(let i=0;i<3;i++){let q=p.slice();if(q[i]>1){q[i]--;A(H.has(q.join()),'downset');downset.predecessors++;}let s=p[(i+1)%3]+p[(i+2)%3];A(T.F[1<<i]>=s-1+Number(p[i]>1),'strong pair');downset.pairChecks++;}let s=p.reduce((x,y)=>x+y);if(s>kk){A(s===kk+1&&p.filter(x=>x===1).length===1,'overflow scope');O.push(p);}}
 downset.overflow+=O.length;let labels=O.map(p=>p[(p.indexOf(1)+1)%3]);if(new Set(labels).size<labels.length){downset.cyclicCollisions++;if(!downset.firstCollision)downset.firstCollision={F:T.F,K:kk,overflow:O,tree:tree(T)};}let reverse=O.map(p=>p[(p.indexOf(1)+2)%3]);if(new Set(reverse).size<reverse.length)downset.oppositeCollisions++;if(new Set(labels).size<labels.length&&new Set(reverse).size<reverse.length&&!downset.bothCyclic)downset.bothCyclic={F:T.F,K:kk,overflow:O,tree:tree(T)};if(O.length>kk-3){downset.excessCount++;if(!downset.firstExcess)downset.firstExcess={F:T.F,K:kk,overflow:O,tree:tree(T)};}
 downset.states++;downset.points+=P.length;D.set(key(T.F),P);
 }
 return {K,count,rows,witnesses,downset};}

const sg=x=>x>0n?1:x<0n?-1:0;
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),abs=x=>x<0n?-x:x;
const det=(a,b,c)=>dot(cross(a,b),c);
function diff(a,b){return [b[0]*a[2]-a[0]*b[2],b[1]*a[2]-a[1]*b[2]];}
function orient(a,b,c){let b0=diff(a,b),c0=diff(a,c);return b0[0]*c0[1]-b0[1]*c0[0];}
const O=orient; // redefine preamble below
function px(a,b){return sg(a[0]*b[2]-b[0]*a[2]);}
function canon(P,L){let idx=L.findIndex(x=>x!==0n),J=[0,1,2].filter(i=>i!==idx);let R=P.map(v=>{let w=dot(v,L),s=BigInt(sg(w));A(s!==0n);return [v[J[0]]*s,v[J[1]]*s,w*s];});
 outer:for(let t=0n;;t++){let Q=R.map(([x,y,w])=>[x+t*y,y,w]).sort(px);for(let i=1;i<Q.length;i++)if(!px(Q[i-1],Q[i]))continue outer;return Q;}}
function hull(P){let n=P.length,L=Array.from({length:n},(_,i)=>i);function chain(I){let S=[];for(let i of I){while(S.length>=2&&O(P[S.at(-2)],P[S.at(-1)],P[i])<=0n)S.pop();S.push(i);}return S.slice(0,-1);}return chain(L).concat(chain(L.reverse()));}
function Kcalc(P){let n=P.length,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let [x,y]=diff(P[i],P[j]);A(x>0n);E.push([i,j,x,y]);}E.sort((a,b)=>sg(a[3]*b[2]-b[3]*a[2]));function paths(E){let M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?0:-9999));for(let [i,j]of E)for(let a=0;a<=i;a++)M[a][j]=Math.max(M[a][j],M[a][i]+1);return M;}let U=paths(E),C=paths(E.reverse()),K=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)K=Math.max(K,U[i][j]+C[i][j]);return K;}

function embed(T,path=[]){if(T===0)return [{z:[0n,0n,0n],path}];let [i,j,L,R]=T,k=3-i-j,A0=embed(L,path.concat([[i,j,0]])),B=embed(R,path.concat([[i,j,1]])),D=1n;for(let {z:a} of A0)for(let {z:b} of B){let d=1n+(b[k]-b[i])-(a[k]-a[i]),e=1n+(b[j]-b[k])-(a[j]-a[k]);if(d>D)D=d;if(e>D)D=e;}return A0.concat(B.map(x=>({...x,z:x.z.map((z,s)=>z+(s===i?D:s===j?-D:0n))}))); }
function clas(a,b){let r=a.path.findIndex((p,i)=>p[2]!==b.path[i]?.[2]);A(r>=0);let [i,j,s]=a.path[r];return s===0?i:j;}
let seed=0x4bc1e735;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function real(T,K){let P0=embed(T),n=P0.length,exp=0n,pairs=0,checks=0,gp=0;let base=P0.map(({z})=>{let m=z.reduce((s,x)=>x<s?x:s,z[0]);return z.map(x=>{let y=x-m;if(y>exp)exp=y;return 32n**y;});});
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){let d=P0[j].z.map((x,k)=>x-P0[i].z[k]),C=[0,1,2].sort((a,b)=>sg(d[b]-d[a]));A(d[C[0]]>d[C[1]]&&d[C[1]]>d[C[2]]&&C[0]===clas(P0[i],P0[j]));pairs++;}
 let P;for(let t=0;;t++){P=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]].concat(base.map(v=>v.map(x=>x*BigInt(1000+rand(1000)))));let good=true;for(let i=0;i<P.length&&good;i++)for(let j=i+1;j<P.length&&good;j++)for(let k=j+1;k<P.length;k++)if(!det(P[i],P[j],P[k])){good=false;break;}if(good)break;A(t<1000);}
 gp=P.length*(P.length-1)*(P.length-2)/6;
 for(let i=3;i<P.length;i++){let a=P[i];for(let j=0;j<P.length;j++)if(i!==j){let b=P[j],c=j<3?j:clas(P0[i-3],P0[j-3]);for(let k=0;k<3;k++)if(k!==c){A(4n*b[k]*a[c]<b[c]*a[k],'pair margin');checks++;}}}
 let Q=P.map(v=>[v[1],v[2],v[0]+v[1]+v[2]]),S;for(let t=0n;;t++){S=Q.map(([x,y,w])=>[x+t*y,y,w]).sort(px);if(S.every((p,i)=>i===0||px(S[i-1],p)!==0))break;}
 A(hull(S).length===3&&Kcalc(S)===K,'actual K');
 return {K,n,exp:Number(exp),pairs,checks,gp};}
let R=run(8);R.physical=R.witnesses.map((T,i)=>real(T,i+3));console.log(JSON.stringify(R,null,2));