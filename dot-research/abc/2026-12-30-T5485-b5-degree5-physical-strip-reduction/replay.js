'use strict';
const assert=require('assert/strict'),H=require('crypto').createHash('sha256');
function perm(A,f,i=0){if(i===A.length){f(A);return;}for(let j=i;j<A.length;j++){[A[i],A[j]]=[A[j],A[i]];perm(A,f,i+1);[A[i],A[j]]=[A[j],A[i]];}}
function create(r,Z=0){let n=2*r+Z,A=Array.from({length:n},()=>new Set());function add(a,b){A[a].add(b);A[b].add(a);}for(let i=0;i<r;i++)add(2*i,2*i+1);for(let i=0;i<r-1;i++)for(let a of [2*i,2*i+1])for(let b of [2*i+2,2*i+3])add(a,b);return{A,add,n};}
function validate(A,C,T){let n=C.length,has=(a,b)=>A[a].has(b),E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(has(C[i],C[j]))E.push([i,j]);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)if(has(C[a],C[c])&&has(C[b],C[d])&&!((has(C[a],C[b])&&has(C[c],C[d]))||(has(C[a],C[d])&&has(C[b],C[c]))))return false;
T.pass++;
for(let a=0;a<n;a+=2){let b=a+1;if(b>=n||!has(a,b)||A[a].size!==5||A[b].size!==5||[...A[a]].some(x=>x!==b&&!A[b].has(x)))continue;let i=C.indexOf(a),j=C.indexOf(b);if(i>j)[i,j]=[j,i];for(let [k,l]of E)if(k!==i&&k!==j&&l!==i&&l!==j)assert.equal((i<k&&k<j),(i<l&&l<j),'crossing saturated pair');
T.checked++;if(j-i===1||j-i===n-1)T.merge++;else{T.split++;let L=new Set(C.slice(i+1,j)),R=C.filter((x,k)=>k!==i&&k!==j&&!L.has(x));assert(L.size>0&&R.length>0);for(let x of L)for(let y of R)assert(!has(x,y));assert.equal((L.size+2-2)+(R.length+2-2),n-2);}}
H.update(JSON.stringify({C,edges:E}));return true;}
let T={banks:0,orders:0,pass:0,checked:0,merge:0,split:0,seededBanks:0};
for(let x=0;x<16;x++){let {A,add,n}=create(4);for(let i=0;i<4;i++)if(x>>i&1)add(i>>1,6+(i&1));T.banks++;perm([1,2,3,4,5,6,7],P=>{T.orders++;validate(A,[0,...P],T);});}
let seed=18718214;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
for(let z=0;z<1500;z++){let r=4+rand(12),Z=1+rand(4),{A,add,n}=create(r,Z);for(let i=0;i<4;i++)if(rand(4)===0)add(i>>1,2*r-2+(i&1));let outside=[0,1,2*r-2,2*r-1,...Array.from({length:Z},(_,i)=>2*r+i)];for(let a of outside)for(let b of outside)if(a<b&&b>=2*r&&!A[a].has(b)&&A[a].size<5&&A[b].size<5&&rand(4)===0)add(a,b);T.seededBanks++;let C=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>1;i--){let j=1+rand(i);[C[i],C[j]]=[C[j],C[i]];}T.orders++;validate(A,C,T);}
console.log(JSON.stringify({T,sha:H.digest('hex')}));
