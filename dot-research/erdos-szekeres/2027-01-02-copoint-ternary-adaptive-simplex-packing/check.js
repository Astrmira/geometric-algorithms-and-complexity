'use strict';
const A=(x,m)=>{if(!x)throw Error(m||'assert')},pc=x=>{let r=0;while(x){r++;x&=x-1;}return r;};
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],sec=[[0,2],[1,2],[1,0],[2,0],[2,1],[0,1]],pairs=[[0,1],[0,2],[1,2]],F0=[1,1,1,1,1,1,1,0],G0=[3,2,2,1,2,1,1,0];
function sector(a,b){let d=b.map((x,k)=>x-a[k]),p=[0,1,2].sort((i,j)=>d[i]-d[j]);if(d[p[0]]===d[p[1]]||d[p[1]]===d[p[2]])return -1;return sec.findIndex(([i,j])=>i===p[2]&&j===p[0]);}
function feasible(t){let q=[...new Set(t)].sort((a,b)=>a-b);return q.length>=2&&q.every((x,i)=>(q[(i+1)%q.length]+(i+1===q.length?6:0)-x)<=3);}
function matrix(t){let C=Array.from({length:3},()=>Array(3).fill(-1));for(let k=0;k<3;k++){let i=k,j=(k+1)%3;C[i][j]=sec[t[k]][0];C[j][i]=sec[t[k]][1];}return C;}
function key(C){let a=[];for(let i=0;i<C.length;i++)for(let j=0;j<C.length;j++)if(i!==j)a.push(C[i][j]);return a.join('');}
function canonical(C){let best='999999';for(let p of perms)for(let q of perms){let D=p.map(i=>p.map(j=>i===j?-1:q[C[i][j]])),k=key(D);if(k<best)best=k;}return best;}
function merged(C,F){let n=C.length,H=Array(8).fill(0);for(let B=0;B<7;B++)for(let m=1;m<1<<n;m++){let s=0;for(let i=0;i<n;i++)if(m>>i&1){let u=B;for(let j=0;j<n;j++)if(i!==j&&(m>>j&1))u|=1<<C[i][j];s+=F[i][u];}H[B]=Math.max(H[B],s);}return H;}
let all=new Map,types=new Map;
for(let a=0;a<6;a++)for(let b=0;b<6;b++)for(let c=0;c<6;c++){let t=[a,b,c];if(feasible(t)){let C=matrix(t),k=canonical(C);all.set(t.join(),{C});types.set(k,(types.get(k)||0)+1);}}
A(all.size===102&&types.size===5);let witnesses=new Map;
for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let c=-5;c<=5;c++)for(let d=-5;d<=5;d++){let P=[[0,0,0],[a,b,0],[c,d,0]],t=[sector(P[0],P[1]),sector(P[1],P[2]),sector(P[2],P[0])];if(t.includes(-1))continue;let q=all.get(t.join());A(q);q.P??=P;let k=key(q.C);if(k===canonical(q.C)&&!witnesses.has(k))witnesses.set(k,{P,C:q.C});}
A([...all.values()].every(x=>x.P)&&witnesses.size===5);
let classes=[...types].sort(([a],[b])=>a.localeCompare(b)).map(([k,n])=>{let {P,C}=witnesses.get(k),F=merged(C,[F0,F0,F0]),G=merged(C,[G0,G0,G0]),ext=C.map(r=>new Set(r.filter(x=>x>=0)).size).sort(),modules=[];for(let i=0;i<3;i++){let [a,b]=[0,1,2].filter(x=>x!==i);if(C[i][a]===C[i][b]&&C[a][i]===C[b][i])modules.push([a,b]);}return {k,n,P,C,ext,F,G,modules};});
function width(P,k){return Math.max(...P.map(x=>x[k]));}
function compress(P,k){let M=new Map;for(let p of P){let q=p.slice();q[k]=0;let z=M.get(q.join())||{q,n:0};z.n++;M.set(q.join(),z);}let V=[];for(let {q,n}of M.values())for(let i=1;i<=n;i++){let p=q.slice();p[k]=i;V.push(p);}return V;}
let R={classes,classification:{tested:216,feasible:all.size,actual:[...all.values()].filter(q=>q.P).length},trees:0,nodes:0,binary:0,allOne:0,allTwo:0,adaptive012:0,adaptive021:0,points:0,pairChecks:0,totalChecks:0,predecessors:0,ordinaryGap:0,boxFixedCounter:null};
function pack3(S,type,otherOrder=null){let x=type===0?2:0,y=1,z=type===0?0:2;let A0=S[0],B=S[1],C=S[2],p=A0.P.concat(B.P.map(q=>q.map((v,k)=>v+(k===x?width(A0.P,x):0))),C.P.map(q=>q.map((v,k)=>v+(k===y?width(A0.P,y):k===z?width(B.P,z):0))));A(new Set(p.map(String)).size===p.length,'corner separation');p=compress(p,x);
 let first=otherOrder!==null?otherOrder:(type===0||A0.G[1<<x]<=B.G[1<<x]);if(type===1){if(first)R.adaptive012++;else R.adaptive021++;}
 return first?compress(compress(p,y),z):compress(compress(p,z),y);}
const T1=[[-1,0,0],[1,-1,1],[2,2,-1]],T2=[[-1,1,0],[2,-1,0],[2,1,-1]];
let seed=0x64e91eaf;function rand(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)%n;}
function tree(n){if(n===1)return {F:F0,G:G0,P:[[1,1,1]],C:null,S:[]};let S,C,P,type;
 if(n>=3&&rand(3)===0){let a=1+rand(n-2),b=1+rand(n-a-1);S=[tree(a),tree(b),tree(n-a-b)];type=rand(2);C=type===0?T1:T2;P=pack3(S,type);if(type===0)R.allOne++;else R.allTwo++;}
 else{let a=1+rand(n-1),[i,j]=pairs[rand(3)],k=3-i-j;S=[tree(a),tree(n-a)];C=[[-1,i],[j,-1]];P=compress(S[0].P.concat(S[1].P.map(p=>p.map((x,z)=>x+(z===k?width(S[0].P,k):0)))),k);R.binary++;}
 let F=merged(C,S.map(q=>q.F)),G=merged(C,S.map(q=>q.G));A(P.length===n&&new Set(P.map(String)).size===n);let H=new Set(P.map(String));R.nodes++;R.points+=P.length;
 for(let p of P){A(p.reduce((a,b)=>a+b)<=G[0],'total');R.totalChecks++;for(let i=0;i<3;i++){A(p[(i+1)%3]+p[(i+2)%3]<=G[1<<i],'pair');A(p[i]<=G[7^(1<<i)],'width');R.pairChecks++;if(p[i]>1){let q=p.slice();q[i]--;A(H.has(q.join()),'downset');R.predecessors++;}}}
 A(G[0]-F[0]>=0&&G[0]-F[0]<=3);for(let B=1;B<7;B++){let d=G[B]-F[B];A(d>=0&&d<=(pc(B)===1?1:0));}R.ordinaryGap++;return {F,G,P,C,S};}
for(let n=2;n<=80;n++)for(let t=0;t<60;t++){tree(n);R.trees++;}
function box(a,b,c){let P=[];for(let i=1;i<=a;i++)for(let j=1;j<=b;j++)for(let k=1;k<=c;k++)P.push([i,j,k]);let G=Array.from({length:8},(_,B)=>[a,b,c].reduce((s,x,i)=>s+((B>>i&1)?0:x),0));return {P,G,F:G};}
let S=[box(1,2,1),box(1,1,1),box(1,2,3)],G=merged(T2,S.map(x=>x.G)),Q=pack3(S,1,true),bad=Q.find(p=>p.reduce((a,b)=>a+b)>G[0]);A(bad);Q=pack3(S,1,false);A(Q.every(p=>p.reduce((a,b)=>a+b)<=G[0]&&p.every((_,i)=>p[(i+1)%3]+p[(i+2)%3]<=G[1<<i])));R.boxFixedCounter={S:S.map(x=>x.G),G,bad};
console.log(JSON.stringify(R,null,2));