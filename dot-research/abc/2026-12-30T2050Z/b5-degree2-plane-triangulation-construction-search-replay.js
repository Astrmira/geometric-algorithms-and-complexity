"use strict";
const results=(()=>{
let seed=0x35cc77d;function rand(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296;}function ri(n){return Math.floor(rand()*n);}
function ek(a,b){return Math.min(a,b)+":"+Math.max(a,b);}
const ck=(q,s)=>{if(!q)throw Error(s)};const pc=[0,1,1,2,1,2,2,3,1,2,2,3,2,3,3,4];function pop(x){let n=0;for(let c of x.toString(16))n+=pc[parseInt(c,16)];return n;}
function base(t){let n=2*t,r=n-2,M=[[r,0],[r+1,1]],F=[];for(let i=0;i<r;i++)F.push([r,i,(i+1)%r],[r+1,(i+1)%r,i]);for(let i=2;i<r;i+=2)M.push([i,i+1]);return{F,M};}
function edges(F){let E=new Map();for(let i=0;i<F.length;i++){let f=F[i];for(let j=0;j<3;j++){let a=f[j],b=f[(j+1)%3],c=f[(j+2)%3],k=ek(a,b);if(!E.has(k))E.set(k,[]);E.get(k).push({i,a,b,c});}}return E;}
function flip(F,M,steps){let lock=new Set(M.map(e=>ek(...e)));for(let k=0;k<steps;k++){let E=edges(F),list=[...E].filter(([z,X])=>!lock.has(z)&&X.length===2&&!E.has(ek(X[0].c,X[1].c)));if(!list.length)continue;let X=list[ri(list.length)][1],[u,v]=X;ck(u.a===v.b&&u.b===v.a,"orientation");F[u.i]=[u.c,v.c,u.b];F[v.i]=[v.c,u.c,u.a];}return F;}
function inspect(F,M,t){let E=edges(F);ck(E.size===6*t-6,"edges");for(let X of E.values())ck(X.length===2&&X[0].a===X[1].b&&X[0].b===X[1].a,"oriented");let lock=new Set(M.map(e=>ek(...e)));for(let z of lock)ck(E.has(z),"matching retained");return[...E].filter(([z])=>!lock.has(z)).map(([z,X])=>[Math.min(X[0].a,X[0].b),Math.max(X[0].a,X[0].b)]);}
function makeMasks(t,M){let N=1<<t,all=(1n<<BigInt(N))-1n,neg=[];for(let i=0;i<t;i++){let m=0n;for(let y=0;y<N;y++)if(y>>i&1)m|=1n<<BigInt(y);neg[M[i][0]]=m;neg[M[i][1]]=all^m;}return{all,neg};}
function pack(C,X,neg,bestKnown,target,limit=20000){
 let words=[],seen=new Set();for(let [a,b]of C){let m=X&neg[a]&neg[b];if(!m||m===(X&neg[a])||m===(X&neg[b]))continue;let key=m.toString();if(seen.has(key))continue;seen.add(key);words.push({a,b,m,n:pop(m)});}words.sort((a,b)=>a.n-b.n);
 let N=pop(X),best=bestKnown,Wbest=null,nodes=0,limited=false;
 function rec(A,L,sum){if(++nodes>limit){limited=true;return;}if(L.length>best){best=L.length;Wbest=L.slice();}if(best>=target||limited||A.length+L.length<=best)return;let need=best+1-L.length;if(A.slice(0,need).reduce((z,i)=>z+words[i].n,0)+sum>N)return;
  for(let j=0;j<A.length;j++){if(A.length-j+L.length<=best||best>=target||limited)return;let i=A[j],w=words[i];rec(A.slice(j+1).filter(v=>!(words[v].m&w.m)),L.concat(i),sum+w.n);}
 }
 rec(words.map((_,i)=>i),[],0);return{best,words:Wbest?.map(i=>[words[i].a,words[i].b]),nodes,limited};
}
let out=[];
for(let t of [6,7,8,9,10,12]){
 let a=base(t),M=a.M,F=a.F,{all,neg}=makeMasks(t,M),best=0,example=null,checks=0,accepted=0,packNodes=0,limits=0,target=t+3;
 for(let rep=0;rep<140&&!example?.beats;rep++){if(rep)F=flip(F,M,5+ri(20));let C=inspect(F,M,t),comp=C.map(([a,b])=>neg[a]|neg[b]);for(let q=0;q<100&&!example?.beats;q++){
  let X=all,A=[],rate=0.05+0.88*rand();for(let i=0;i<C.length;i++)if(rand()<rate){let Y=X&comp[i];if(!Y||neg.some(m=>!(Y&m)))continue;X=Y;A.push(i);}
  checks++;if(pop(X)<=best)continue;accepted++;let z=pack(C,X,neg,best,target,10000);packNodes+=z.nodes;if(z.limited)limits++;if(z.words&&z.best>best){best=z.best;example={t,best,beats:best>=target,F:F.map(x=>x.slice()),M:M.map(x=>x.slice()),cmp:A.map(i=>C[i]),support:z.words,feasible:pop(X),states:Array.from({length:1<<t},(_,i)=>i).filter(i=>X>>BigInt(i)&1n)};}
 }}
 out.push({t,checks,accepted,packNodes,limits,best,example});
}
return out;
})();console.log(JSON.stringify(results));