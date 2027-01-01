'use strict';
let seed=0x80e7a5;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n;}
function Cmat(P){let n=P.length,C=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=[P[j][0]-P[i][0],P[j][1]-P[i][1],0],R=[0,1,2].sort((a,b)=>d[a]-d[b]);if(d[R[0]]===d[R[1]]||d[R[1]]===d[R[2]])return null;C[i][j]=R[2];C[j][i]=R[0];}return C;}
function analyze(P,C,S){let n=P.length,X=P.map(([a,b])=>[a,-b,b-a]),R=[[],[],[]],roles=P.map(()=>[]);for(let i of S){let E=0;for(let j of S)if(i!==j)E|=1<<C[i][j];for(let r=0;r<3;r++)if(!(E>>r&1)){R[r].push(i);roles[i].push(r);}}S=S.filter(i=>roles[i].length);
 let W=[1,0,2];R.forEach((p,r)=>p.sort((i,j)=>X[i][W[r]]-X[j][W[r]]));let Z=P.map(()=>[]),blocked=0;
 for(let r=0;r<3;r++)for(let t=1;t<R[r].length;t++){let i=R[r][t-1],j=R[r][t],q=X[i].map((v,k)=>Math.max(v,X[j][k]));for(let z of S)if(X[z].every((v,k)=>v<q[k])){if(roles[z].length!==1||roles[z][0]!== (r+2)%3)throw Error('role');Z[z].push([i,j,r,t-1]);blocked++;}}
 if(Z.some(p=>p.length>1))throw Error('multi');return {R,S,X,Z,blocked};}
function cycles(A,choice){let Z=A.Z.map(x=>x.length?x[0][choice]:-1),S=new Set,cycles=[];for(let i=0;i<Z.length;i++)if(!S.has(i)){let P=[],M=new Map,x=i;while(x>=0&&!S.has(x)&&!M.has(x)){M.set(x,P.length);P.push(x);x=Z[x];}if(M.has(x))cycles.push(P.slice(M.get(x)));for(let y of P)S.add(y);}return cycles;}

const A=(x,m)=>{if(!x)throw Error(m||'assert')};let Q={stocks:0,subsets:0,cliqueCopies:0,edges:0,blockedEdges:0,blockerPoints:0,unblockedEdges:0,intervalChecks:0,cleanChecks:0,detourEdges:0,pathSteps:0,reverseSteps:0,forwardSteps:0,nonemptyChains:0,counterexample:null};
function visible(X,S,i,j){let p=X[i].map((v,k)=>Math.max(v,X[j][k]));return !S.some(z=>X[z].every((v,k)=>v<p[k]));}
function color(X,i,j){let diff=X[j].map((v,k)=>v-X[i][k]),p=diff.map((v,i)=>v>0?i:-1).filter(i=>i>=0);if(p.length!==1)return -1;return [1,0,2].indexOf(p[0]);}
function check(P,C,S){let {R:Ch,S:L,X,Z,blocked}=analyze(P,C,S),N=Ch.reduce((s,p)=>s+p.length,0),B=Z.filter(x=>x.length).length,k0=Ch.filter(x=>x.length).length,M=0;
 A(blocked===B);Q.cliqueCopies+=N;Q.nonemptyChains+=k0;Q.blockerPoints+=B;let labels=Ch.map(p=>new Map(p.map((x,i)=>[x,i]))),paths=[];
 for(let r=0;r<3;r++){let T=Ch[r],s=(r+2)%3,path=T.length?[T[0]]:[],F=0,G=0;for(let t=1;t<T.length;t++){let i=T[t-1],j=T[t],w=L.filter(z=>Z[z].length&&Z[z][0][0]===i&&Z[z][0][1]===j);Q.edges++;
 if(!w.length){A(visible(X,L,i,j)&&color(X,i,j)===r);Q.unblockedEdges++;path.push(j);F++;}
 else{M++;Q.blockedEdges++;A(Z[j].length===0,'clean endpoint');Q.cleanChecks++;
 w.sort((a,b)=>labels[s].get(a)-labels[s].get(b));A(w.every((x,i)=>i===0||labels[s].get(x)===labels[s].get(w[i-1])+1),'interval');Q.intervalChecks++;
 A(visible(X,L,i,w[w.length-1])&&color(X,i,w[w.length-1])===r,'start detour');A(visible(X,L,j,w[0])&&color(X,j,w[0])===s,'end detour');Q.detourEdges+=2;
 for(let h=1;h<w.length;h++){A(visible(X,L,w[h-1],w[h])&&color(X,w[h-1],w[h])===s,'internal detour');Q.detourEdges++;}
 path.push(...w.slice().reverse(),j);F++;G+=w.length;
 }
 }
 A(F===Math.max(0,T.length-1)&&path.length===F+G+Number(T.length>0));A(new Set(path).size===path.length);let ax=[1,0,2][r];for(let i=1;i<path.length;i++){A(X[path[i]][ax]>X[path[i-1]][ax]);Q.pathSteps++;}
 Q.forwardSteps+=F;Q.reverseSteps+=G;paths.push(path);
 }
 A(M<=B&&M+B<=N&&M<=Math.floor(N/2));Q.subsets++;
 return {R:Ch,S:L,X,Z,M,B,paths,N};
}
for(let n=3;n<=10;n++)for(let t=0;t<200;t++){let P=Array.from({length:n},()=>[rand(1001),rand(1001)]),C=Cmat(P);if(!C)continue;Q.stocks++;
 for(let m=1;m<1<<n;m++){let S=Array.from({length:n},(_,i)=>i).filter(i=>m>>i&1);check(P,C,S);}
}
let P=[[131,745],[548,309],[66,733]],C=Cmat(P),M=[];for(let m=1;m<8;m++){let S=[0,1,2].filter(i=>m>>i&1),R=check(P,C,S);M.push(R);}let g=Math.max(...M.map(x=>x.N)),best=M.filter(x=>x.N===g);A(g===5&&best.every(x=>x.M>0));Q.counterexample={P,C,g,optimal:best};
console.log(JSON.stringify(Q,null,2));