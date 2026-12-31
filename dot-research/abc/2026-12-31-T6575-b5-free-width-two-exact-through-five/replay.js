'use strict';const assert=require('assert/strict'),crypto=require('crypto');
function pop(x){x>>>=0;let c=0;while(x){x=(x&(x-1))>>>0;c++;}return c;}
function base(t){let n=1<<t,all=n===32?0xffffffff>>>0:((1<<n)-1)>>>0,P=Array.from({length:2*t},(_,a)=>{let M=0;for(let r=0;r<n;r++)if((r>>(a>>1)&1)===(a&1))M|=1<<r;return M>>>0;}),C=[],W=[];for(let a=0;a<2*t;a++){W.push([P[a],[a]]);for(let b=a+1;b<2*t;b++)if((a>>1)!==(b>>1)){C.push([(P[a]|P[b])>>>0,[a,b]]);W.push([(P[a]&P[b])>>>0,[a,b]]);}}return{all,P,C,W,n};}
function allBanks(C,all,k){let seen=new Set([all]),Q=[all];for(let i=0;i<Q.length;i++){let B=Q[i];for(let[x]of C){let A=(B&x)>>>0;if(pop(A)<k||seen.has(A))continue;seen.add(A);Q.push(A);}}return Q;}
function pack(B,W,k){let V=new Set;for(let[X]of W){let y=(X&B)>>>0;if(y)V.add(y);}let R=Array.from({length:32},(_,i)=>[...V].filter(x=>x>>>i&1)),memo=new Map;function dp(S,k){if(k<=0)return true;if(pop(S)<k)return false;if(!S)return false;let key=S+':'+k;if(memo.has(key))return memo.get(key);let i=31-Math.clz32(S&-S),b=1<<i;for(let x of R[i])if(((S&x)>>>0)===x&&dp((S^x)>>>0,k-1)){memo.set(key,true);return true;}let v=dp((S^b)>>>0,k);memo.set(key,v);return v;}return dp(B,k);}
let small=[];for(let t=3;t<=4;t++){let{all,P,C,W}=base(t),k=t+3,Q=allBanks(C,all,k),N=Q.filter(B=>pack(B,W,k)).length;assert.equal(N,0);small.push({t,threshold:k,banks:Q.length,survivors:N});}
let {all,P,C,W,n}=base(5),Q=allBanks(C,all,8),prod=0,distinct=0,cand=[],hist={};for(let B of Q){if(!P.every(x=>(B&x)!==0))continue;prod++;let L=P.map(x=>(B&x)>>>0);if(new Set(L).size!==10)continue;distinct++;if(pack(B,W,8)){cand.push(B);hist[pop(B)]=(hist[pop(B)]||0)+1;}}
let shapes=new Map;function has(r,a){return (r>>(a>>1)&1)===(a&1);}
for(let z=0;z<5;z++)for(let h=0;h<16;h++){let A=[];for(let i=0,j=0;i<5;i++)if(i!==z)A.push(2*i+(h>>j++&1));let B=0;for(let r=0;r<n;r++)if(A.filter(a=>has(r,a)).length<=1)B|=1<<r;B>>>=0;assert(!shapes.has(B));shapes.set(B,{z,A});}
assert.deepEqual(new Set(cand),new Set(shapes.keys()));let singleton=0,doubles=0,noneRows=0,mandatory=0,minor=0,clauses=0,wordChecks=0;
for(let B of cand){let{z,A}=shapes.get(B),Z=[2*z,2*z+1],good=C.filter(([x])=>((B&x)>>>0)===B);assert.equal(good.length,6);clauses+=good.length;
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let a=A[i],b=A[j],want=[a^1,b^1].sort((a,b)=>a-b);assert(good.some(([,L])=>L.join(',')===want.join(',')));let r=0;for(let s of A)if(((s===a||s===b)?s:s^1)&1)r|=1<<(s>>1);let bad=good.filter(([x])=>!(x>>>r&1));assert.equal(bad.length,1);assert.equal(bad[0][1].join(','),want.join(','));mandatory++;}
let R=[];for(let r=0;r<32;r++)if(B>>>r&1)R.push(r);assert.equal(R.length,10);let zero=R.filter(r=>A.every(a=>!has(r,a)));assert.equal(zero.length,2);noneRows+=zero.length;
let one=new Set,two=new Set;for(let[X,L]of W){let Y=(X&B)>>>0;if(!Y)continue;wordChecks++;let p=pop(Y);if(zero.some(r=>Y>>>r&1))assert(p>=4);if(p===1){assert.equal(L.length,2);assert(L.some(a=>A.includes(a))&&L.some(a=>Z.includes(a)));one.add(Y);}else if(p===2)two.add(Y);else assert(p>=4);}
assert.equal(one.size,8);assert.equal(two.size,4);singleton+=one.size;doubles+=two.size;
// Fully materialize the forced minor. Original skeleton M, unique old words suppressed as edges,
// and mandatory comparator complete graph on opposite selector sites. Branch sets physically disjoint.
let E=[];for(let a=0;a<10;a+=2)E.push([a,a+1]);for(let[,L]of good)E.push(L);for(let a of A)for(let b of Z)E.push([a,b]);
let hub=new Set(A.map(a=>a^1));assert.equal(hub.size,4);assert([...hub].every(a=>!A.includes(a)&&!Z.includes(a)));let key=(a,b)=>Math.min(a,b)+','+Math.max(a,b),H=new Set;
for(let[x,y]of E){x=hub.has(x)?10:x;y=hub.has(y)?10:y;if(x!==y)H.add(key(x,y));}for(let a of A)for(let b of [...Z,10])assert(H.has(key(a,b)));assert(4*3>2*(4+3)-4);minor++;
}
let result={small,largeBanks:Q.length,productive:prod,distinct,nCand:cand.length,hist,singleton,doubles,noneRows,mandatory,minor,clauses,wordChecks,candidates:cand};let sha=crypto.createHash('sha256').update(JSON.stringify(result)).digest('hex');console.log(JSON.stringify({...result,sha}));