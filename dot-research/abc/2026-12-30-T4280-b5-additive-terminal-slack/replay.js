'use strict';const assert=require('assert/strict');let S={lineStocks:0,cycleStocks:0,interlacedCounterStocks:0,coords:0,old:0,segmentChecks:0,rimChecks:0,relations:0,withinDisjoint:0,allRowWitnesses:0,maxPairs:0};
function orient(A,B,C){return BigInt(B[0]-A[0])*BigInt(C[1]-A[1])-BigInt(B[1]-A[1])*BigInt(C[0]-A[0]);}
function bet(A,B,C){return C.every((x,i)=>Math.min(A[i],B[i])<=x&&x<=Math.max(A[i],B[i]));}
function cross(A,B,C,D){let x=orient(A,B,C),y=orient(A,B,D),z=orient(C,D,A),w=orient(C,D,B);return x===0n&&bet(A,B,C)||y===0n&&bet(A,B,D)||z===0n&&bet(C,D,A)||w===0n&&bet(C,D,B)||(x>0n)!==(y>0n)&&(z>0n)!==(w>0n);}
function verify(t,H,comparators,old,rim,kind,claimed){
 let n=old.length,P=old.map(o=>o.P).concat(H),E=[],words=old.map(o=>[o.a]);for(let i=0;i<t;i++)E.push([n+2*i,n+2*i+1]);for(let[a,b]of comparators)E.push([n+a,n+b]);for(let i=0;i<n;i++)E.push([i,n+old[i].a]);
 for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){let[a,b]=E[i],[c,d]=E[j];if(new Set([a,b,c,d]).size===4)assert(!cross(P[a],P[b],P[c],P[d]));else{let u=[a,b].find(x=>x===c||x===d),v=[a,b].find(x=>x!==u),w=[c,d].find(x=>x!==u);if(orient(P[u],P[v],P[w])===0n)assert((P[v][0]-P[u][0])*(P[w][0]-P[u][0])+(P[v][1]-P[u][1])*(P[w][1]-P[u][1])<0);}S.segmentChecks++;}
 for(let i=0;i<rim.length;i++)for(let j=0;j<P.length;j++){let o=orient(rim[i],rim[(i+1)%rim.length],P[j]);assert(o>=0n);if(j>=n)assert(o>0n);S.rimChecks++;}
 for(let i=0;i<n;i++)assert(rim.some((a,j)=>orient(a,rim[(j+1)%rim.length],P[i])===0n&&bet(a,rim[(j+1)%rim.length],P[i])));
 let adj=Array.from({length:2*t},()=>[]);for(let[a,b]of comparators){adj[a].push(b);adj[b].push(a);}let F=[];
 for(let o of old){let Q=[o.a],W=new Set(Q);for(let i=0;i<Q.length;i++)for(let b of adj[Q[i]^1])if(!W.has(b)){W.add(b);Q.push(b);}assert(Q.every(a=>!W.has(a^1)));F.push(W);}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let want=old[i].c!==old[j].c;assert.equal([...F[i]].some(a=>F[j].has(a^1)),want);S.relations++;if(!want){assert((old[i].a>>1)!==(old[j].a>>1));S.withinDisjoint++;}}
 const allP=new Set(Array.from({length:t},(_,i)=>2*i)),allQ=new Set(Array.from({length:t},(_,i)=>2*i+1));for(const a of [allP,allQ])for(let[u,v]of comparators)assert(a.has(u)||a.has(v));for(let i=0;i<n;i++)assert((old[i].c===0?allP:allQ).has(old[i].a));S.allRowWitnesses+=2;
 let m=old.filter(o=>!o.c).length,l=n-m;if(claimed)assert.equal(t,m+l-1);else assert(t<m+l-1);
 S[kind]++;S.coords+=t;S.old+=n;S.maxPairs=Math.max(S.maxPairs,t);
}
function line(m,n){let t=m+n-1,H=Array.from({length:2*t},(_,j)=>[2*j,0]),comparators=Array.from({length:t-1},(_,j)=>[2*(j+1),2*j+1]),old=[];for(let i=0;i<m;i++)old.push({a:2*i,c:0,P:[4*i,2]});for(let j=0;j<n;j++){let a=2*(m-1+j)+1;old.push({a,c:1,P:[2*a,2]});}let rim=[[-1,-1],[4*t,-1],[4*t,2],[-1,2]];verify(t,H,comparators,old,rim,'lineStocks',true);}
function coords(t){let M=t+1,half=Array.from({length:t},(_,i)=>{let z=Math.floor(i*2*M/t);return z<=M?[M-z,z]:[M-z,2*M-z]});return half.concat(half.map(([x,y])=>[-x,-y]));}
function cycle(m,n,inter){let t=inter?m:m+n-1;if(t<2)return;let D=coords(t),H=Array.from({length:2*t},(_,a)=>D[(a^1)]),rim=D.map(([x,y])=>[2*x,2*y]),comparators=Array.from({length:t},(_,i)=>[2*i,2*((i+1)%t)+1]),old=[];let setA=new Set(Array.from({length:m},(_,i)=>2*i)),setB=new Set(inter?Array.from({length:n},(_,i)=>2*i+1):[1,...Array.from({length:n-1},(_,i)=>2*(m+i)+1)]);for(let k=0;k<D.length;k++){let a=k^1;if(setA.has(a)||setB.has(a)){let P=rim[k];old.push({a,c:setB.has(a)?1:0,P});}}
 if(!inter){let j=old.findIndex(o=>o.c===0);old=old.slice(j).concat(old.slice(0,j));assert(old.every((o,i)=>o.c===(i<m?0:1)));}
 verify(t,H,comparators,old,rim,inter?'interlacedCounterStocks':'cycleStocks',!inter);}
for(let m=1;m<=12;m++)for(let n=1;n<=12;n++){line(m,n);cycle(m,n,false);}for(let k=2;k<=14;k++)cycle(k,k,true);console.log(JSON.stringify(S));