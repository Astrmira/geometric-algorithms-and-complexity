
"use strict";
function rng(seed){let x=seed>>>0;return n=>{x^=x<<13;x^=x>>>17;x^=x<<5;x>>>=0;return n===undefined?x/4294967296:Math.floor(x/4294967296*n)}}
function assert(x,m){if(!x)throw Error(m)}
function fall(n,k){let r=1n;for(let j=0;j<k;j++)r*=BigInt(n-j);return r}
function gcd(a,b){if(a<0n)a=-a;while(b){let c=a%b;a=b;b=c}return a}
function R(a,b=1n){let d=gcd(a,b);return[a/d,b/d]}function add(a,b){return R(a[0]*b[1]+b[0]*a[1],a[1]*b[1])}
function counts(A,degree,maxL){
 let I=Array.from({length:degree.length},()=>[]),X=0,adj=Array.from({length:A.length},()=>[]),Y=Array(maxL+1).fill(0),B=new Map;
 for(let t=0;t<A.length;t++){let e=A[t];for(let i=0;i<3;i++){I[e[i]].push(t);for(let j=0;j<i;j++)if(e[i]===e[j])X++}}
 for(let v=0;v<degree.length;v++)if(degree[v]===2){assert(I[v].length===2,"d2");let [a,b]=I[v];if(a===b){Y[1]++;continue}adj[a].push([b,v]);adj[b].push([a,v]);let k=Math.min(a,b)+":"+Math.max(a,b);B.set(k,(B.get(k)||0)+1)}
 for(let k of B.values())Y[2]+=k*(k-1)/2;
 let seen=new Uint8Array(A.length);
 for(let start=0;start<A.length;start++)if(adj[start].length){seen[start]=1;
  function dfs(v,len,lastEdge){for(let [u,e]of adj[v])if(u===start){if(len>=3)Y[len]++}else if(len<maxL&&u>start&&!seen[u]){seen[u]=1;dfs(u,len+1,e);seen[u]=0}}
  dfs(start,1,-1);seen[start]=0
 }
 for(let k=3;k<=maxL;k++){assert(Y[k]%2===0,"cycle orient");Y[k]/=2}return{X,Y}
}
function allArrays(L){let H=new Map;for(let x of L)H.set(x,(H.get(x)||0)+1);let out=[],a=[];
 function go(){if(a.length===L.length){out.push(a.slice());return}for(let [v,c]of H)if(c){H.set(v,c-1);a.push(v);go();a.pop();H.set(v,c)}}
 go();return out;
}
function lists(deg){let L=[[],[]],d=[],N2=[0,0],S2=[0,0];for(let x=0;x<2;x++)for(let k of deg[x]){let id=d.length;d.push(k);for(let j=0;j<k;j++)L[x].push(id);if(k===2)N2[x]++;S2[x]+=k*(k-1)}return{L,d,N2,S2}}
function fill(pattern,L){let idx=[0,0];return pattern.map(a=>a.map(x=>L[x][idx[x]++]))}
function exactCycle(pattern,N2,T,ell){
 let total=R(0n),used=new Uint8Array(pattern.length),slots=[];
 function rec(){if(slots.length<ell){for(let e=0;e<pattern.length;e++)if(!used[e]){used[e]=1;slots.push(e);rec();slots.pop();used[e]=0}return}
   let I=[],O=[];
   function ports(i){if(i===ell){let c=[0,0];for(let j=0;j<ell;j++){let next=(j+1)%ell;if(O[j]!==I[next])return;c[O[j]]++}if(c.some((x,a)=>x>N2[a]||2*x>T[a]))return;let num=fall(N2[0],c[0])*fall(N2[1],c[1])*2n**BigInt(ell),den=fall(T[0],2*c[0])*fall(T[1],2*c[1])*BigInt(2*ell);total=add(total,R(num,den));return}
    let v=pattern[slots[i]];for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b){I.push(v[a]);O.push(v[b]);ports(i+1);I.pop();O.pop()}}
   ports(0)
 }rec();return total;
}
function exact(pattern,deg){let {L,d,N2,S2}=lists(deg),T=L.map(x=>x.length),P=[0,0];for(let e of pattern)for(let j=0;j<3;j++)for(let k=0;k<j;k++)if(e[j]===e[k])P[e[j]]++;
 let AA=allArrays(L[0]),BB=allArrays(L[1]),sx=0,sum=Array(5).fill(0),cond=0,C=Array(5).fill(0),N=AA.length*BB.length;
 for(let a of AA)for(let b of BB){let z=counts(fill(pattern,[a,b]),d,4);sx+=z.X;for(let l=1;l<=4;l++)sum[l]+=z.Y[l];if(!z.X){cond++;for(let l=1;l<=4;l++)C[l]+=z.Y[l]}}
 let theoryX=add(R(BigInt(S2[0]*P[0]),fall(T[0],2)),R(BigInt(S2[1]*P[1]),fall(T[1],2)));assert(BigInt(sx)*theoryX[1]===theoryX[0]*BigInt(N),"collision mean");
 let th=[];for(let ell=1;ell<=4;ell++){let v=exactCycle(pattern,N2,T,ell);assert(BigInt(sum[ell])*v[1]===v[0]*BigInt(N),"cycle count mean ell "+ell);th.push(v.map(String).join("/"))}
 return{pattern,deg,N,collisionMean:theoryX.map(String).join("/"),cycleMeans:th,noCollision:cond/N,conditionalCycleMeans:C.slice(1).map(x=>cond?x/cond:null)}
}
function shuffle(A,R){A=A.slice();for(let i=A.length-1;i>0;i--){let j=R(i+1);[A[i],A[j]]=[A[j],A[i]]}return A}
function synthetic(rep,seed){let pattern=[];for(let j=1;j<=3;j++)for(let i=0;i<[0,432,36,157][j];i++)pattern.push(Array.from({length:3},(_,a)=>+(a<j)));
 let T=[0,0];for(let e of pattern)for(let a of e)T[a]++;
 let deg=T.map(t=>{let k=Math.floor(t/10),A=Array(k).fill(2),rest=t-2*k;while(rest>=3){if(rest<6){A.push(rest);rest=0}else{A.push(3);rest-=3}}assert(rest===0,"remainder");return A});
 let {L,d,N2,S2}=lists(deg),Rng=rng(seed),X=0,Y=Array(7).fill(0),cond=0,C=Array(7).fill(0),sumX2=0;
 for(let i=0;i<rep;i++){let z=counts(fill(pattern,L.map(x=>shuffle(x,Rng))),d,6);X+=z.X;sumX2+=z.X**2;for(let j=1;j<=6;j++)Y[j]+=z.Y[j];if(z.X===0){cond++;for(let j=1;j<=6;j++)C[j]+=z.Y[j]}}
 let M=Array.from({length:2},()=>[0,0]);for(let e of pattern)for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)M[e[i]][e[j]]++;let pair=M.map(a=>a.slice());M=M.map(a=>a.map((x,b)=>x*2*N2[b]/T[b]**2));let v=M.map(x=>x.slice()),theory=[];for(let l=1;l<=6;l++){theory.push((v[0][0]+v[1][1])/(2*l));v=Array.from({length:2},(_,i)=>Array.from({length:2},(_,j)=>v[i][0]*M[0][j]+v[i][1]*M[1][j]))}
 let lambda=pair[0][0]*S2[0]/(2*T[0]**2)+pair[1][1]*S2[1]/(2*T[1]**2);
 return{rep,slots:pattern.length,T,N2,S2,M,lambda,observedX:X/rep,varX:sumX2/rep-(X/rep)**2,noCollision:cond/rep,predNoCollision:Math.exp(-lambda),cycleMeans:Y.slice(1).map(x=>x/rep),predCycleMeans:theory,conditionalCycles:cond?C.slice(1).map(x=>x/cond):null}
}
function packet(mode){let pattern=[[0,0,1],[0,1,1],[0,0,1],[0,1,1]];return{exact:[exact(pattern,[[2,2,2],[2,2,2]]),exact(pattern,[[2,4],[2,2,2]])],synthetic:synthetic(mode==="small"?300:4000,0x6a51d1)}}
console.log(JSON.stringify(packet(process.argv[2]||"small"),null,2))
