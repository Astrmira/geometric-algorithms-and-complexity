'use strict';
const A=(x,m)=>{if(!x)throw Error(m||'assert')},pc=x=>{let n=0;while(x){n++;x&=x-1;}return n;};
const F0=[1,1,1,1,1,1,1,0],G0=[3,2,2,1,2,1,1,0],Z=Array(8).fill(0),pairs=[[0,1],[0,2],[1,2]];
function split(A,B,i,j){return A.map((x,z)=>Math.max(x,B[z],A[z|1<<i]+B[z|1<<j]));}
function K(F){return Math.max(...F.map((x,i)=>x+pc(i)));}
function w(F,i){return F[7^(1<<i)];}
let seed=0x8a1d13b7;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function tree(n){if(n===1)return 0;let l=1+rand(n-1),[i,j]=pairs[rand(3)];return [i,j,tree(l),tree(n-l)];}
let R={random:0,nodes:0,deficitChecks:0,highChecks:0,safeChildRoots:0,badCross:0,deleted:0,pruneTests:0,pruneMaxLoss:0,pruneCounter:null};
function calc(T,id=''){R.nodes++;if(T===0)return {F:F0,G:G0,E:[[id],[id],[id]],D:new Set(['1,1,1']),P:[[1,1,1]],id,T};
 let [i,j,L,R0]=T,a=calc(L,id+'L'),b=calc(R0,id+'R'),F=split(a.F,b.F,i,j),G=split(a.G,b.G,i,j),E=[],k=3-i-j,M=new Map;
 for(let c=0;c<3;c++){let p=1<<c,la=a.G[p]===G[p]||(c===i&&a.G[p]+b.G[p|1<<j]===G[p]),rb=b.G[p]===G[p]||(c===j&&a.G[p|1<<i]+b.G[p]===G[p]);E[c]=(la?a.E[c]:[]).concat(rb?b.E[c]:[]);}
 for(let p of a.P.concat(b.P)){let q=p.slice();q[k]=0;let m=q.join(),z=M.get(m)||{q,n:0};z.n++;M.set(m,z);}let P=[];for(let {q,n} of M.values())for(let s=1;s<=n;s++){let p=q.slice();p[k]=s;P.push(p);}
 let X={T,F,G,E,P,D:new Set(P.map(String)),a,b,i,j,k,id};for(let c=0;c<3;c++){let p=1<<c;A(G[p]-F[p]>=0&&G[p]-F[p]<=1);A(w(G,c)===w(F,c));if(G[p]===F[p]+1){A(E[c].length<=w(F,(c+1)%3)+w(F,(c+2)%3)-F[p],'deficit');R.deficitChecks++;
 let Ls=[];for(let v of P)if(v[c]===1&&v[(c+1)%3]+v[(c+2)%3]===G[p]){let x=high(X,c,v);A(E[c].includes(x));Ls.push(x);R.highChecks++;}A(new Set(Ls).size===Ls.length,'high injection');}}
 A(G[0]-F[0]>=0&&G[0]-F[0]<=2);return X;}
function high(X,c,v){let p=1<<c;A(X.G[p]===X.F[p]+1&&X.D.has(v.join()));if(X.T===0)return X.id;let {a,b,i,j,k}=X;
 if(k===c){let q=a.D.has(v.join())?a:b;A(q.D.has(v.join())&&q.G[p]===X.G[p]);return high(q,c,v);}
 // c one of the split roles, use the child whose external added class is c.
 let C=c===i?a:b,D=c===i?b:a;let z=v.slice();z[k]=1;
 if(!C.D.has(z.join())){A(D.D.has(v.join()));return high(D,c,v);}
 let d=w(D.F,k);z[k]=v[k]-d;A(z[k]>0&&C.D.has(z.join())&&C.G[p]+d===X.G[p]);return high(C,c,z);}
function evalPruned(T,S,id='',inflate=true){if(T===0)return S.has(id)?Z:inflate?G0:F0;return split(evalPruned(T[2],S,id+'L',inflate),evalPruned(T[3],S,id+'R',inflate),T[0],T[1]);}
function exactPrune(T,K0){if(T===0)return [{F:Z,n:0},{F:G0,n:1}];let [i,j,L,R]=T,A=exactPrune(L,K0),B=exactPrune(R,K0),M=new Map;for(let a of A)for(let b of B){let F=split(a.F,b.F,i,j);if(K(F)>K0)continue;let n=a.n+b.n,k=F.join();if(!M.has(k)||M.get(k).n<n)M.set(k,{F,n});}let C=[...M.values()];C.sort((a,b)=>b.n-a.n);let D=[];for(let x of C)if(!D.some(y=>y.F.every((z,i)=>z<=x.F[i])))D.push(x);return D;}
for(let n=2;n<=60;n++)for(let t=0;t<100;t++){let T=tree(n),X=calc(T),k0=K(X.F);R.random++;
 if(X.a.G[0]<=k0&&X.b.G[0]<=k0){R.safeChildRoots++;if(X.G[0]>k0){R.badCross++;let {a,b,i,j}=X,aa=a.F[1<<i],bb=b.F[1<<j],S=[];if(aa+bb===k0){if(a.G[1<<i]>aa)S.push(...a.E[i]);if(b.G[1<<j]>bb)S.push(...b.E[j]);}
 else{A(aa+bb===k0-1&&a.G[1<<i]===aa+1&&b.G[1<<j]===bb+1);S=a.E[i].length<=b.E[j].length?a.E[i]:b.E[j];}A(S.length<=k0-3&&evalPruned(T,new Set(S))[0]<=k0,'local prune');R.deleted+=S.length;}}
 }
for(let n=2;n<=18&&!R.pruneCounter;n++)for(let t=0;t<200&&!R.pruneCounter;t++){let T=tree(n),F=evalPruned(T,new Set(),' ',false),G=evalPruned(T,new Set()),k0=K(F);R.pruneTests++;if(G[0]<=k0)continue;let C=exactPrune(T,k0),m=Math.max(...C.map(x=>x.n)),loss=n-m;R.pruneMaxLoss=Math.max(R.pruneMaxLoss,loss);if(loss>k0-3)R.pruneCounter={T,n,k0,m,loss};}
let weak=[0,1,[0,2,0,[1,2,0,0]],0];function marked(T,p,id=''){if(T===0)return p===id?G0:F0;return split(marked(T[2],p,id+'L'),marked(T[3],p,id+'R'),T[0],T[1]);}A(K(evalPruned(weak,new Set(),'',false))===4);A(K(marked(weak,'LL'))>4&&K(marked(weak,'LRR'))>4);
let single=[1,2,[0,2,0,0],0],F=evalPruned(single,new Set(),'',false),G=evalPruned(single,new Set());A(F[4]===2&&G[4]===3&&w(F,2)===1);let best=0;for(let m=0;m<8;m++){let S=new Set(['LL','LR','R'].filter((x,i)=>m>>i&1));if(evalPruned(single,S)[4]<=2)best=Math.max(best,3-S.size);}A(best===1);
R.negative={weak:{K:4,forced:['LL','LRR']},single:{F,G,external:2,best}};console.log(JSON.stringify(R,null,2));