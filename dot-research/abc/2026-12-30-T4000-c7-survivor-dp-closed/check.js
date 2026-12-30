
let memo=new Map();
function solve(p){let k=p.join(',');if(memo.has(k))return memo.get(k);let n=p.length,best=0;for(let i=0;i<n-1;i++){let x=p[i],del=new Set(p.slice(i+1).filter(z=>z<x)),q=p.filter((z,j)=>j!==i&&!del.has(z)).concat(x);q=q.map(z=>z-Array.from(del).filter(v=>v<z).length);best=Math.max(best,1+solve(q))}memo.set(k,best);return best}
function check(p){let mx=-1,b=0;for(let i=p.length-1;i>=0;i--)if(p[i]>mx){mx=p[i];b++}if(solve(p)!==2*p.length-1-b)throw Error(JSON.stringify(p))}
let A=[[[]]];function perms(n){if(n===0)return[[]];if(A[n])return A[n];let out=[];for(let l=0;l<n;l++)for(let L of perms(l))for(let R of perms(n-1-l))out.push(L.map(i=>i+1).concat(0,R.map(i=>i+l+1)));return A[n]=out}
let c=0;for(let r=1;r<=10;r++){let p=perms(r);for(let x of p)check(x);c+=p.length}
let d=0;function perm(p,n,seen){if(p.length===n){check(p);d++;return}for(let i=0;i<n;i++)if(!(seen>>i&1))perm(p.concat(i),n,seen|(1<<i))}
for(let n=1;n<=8;n++)perm([],n,0);
console.log(JSON.stringify({catalan_states_1_to_10:c,all_permutations_1_to_8:d,memo_states:memo.size,match:true}))
