"use strict";
function rank(A){let b=new Map;for(let x of A)while(x){let j=31-Math.clz32(x);if(b.has(j))x^=b.get(j);else{b.set(j,x);break}}return b.size}
function simplify(A){return [...new Set(A.filter(x=>x!==0))].sort((a,b)=>a-b)}
function quotient(A,w){let p=1<<(31-Math.clz32(w));return simplify(A.map(x=>x&p?x^w:x))}
function test(A){
 let n=A.length,r=rank(A),map=new Map(A.map((x,i)=>[x,i])),T=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let k=map.get(A[i]^A[j]);if(k!==undefined&&k>j)T.push([i,j,k])}
 let rr=rank(T.map(t=>t.reduce((a,j)=>a^(1<<j),0)));if(n>30)throw Error("fixed controls require <=30 labels");
 let p=Array.from({length:n+T.length},(_,i)=>i),find=i=>p[i]===i?i:(p[i]=find(p[i])),E=Array.from({length:n+T.length},()=>[]);
 for(let a=0;a<T.length;a++)for(let i of T[a]){let j=n+a,u=find(i),v=find(j);if(u===v){let st=[i],prev=new Map([[i,-1]]);while(st.length&&!prev.has(j)){let x=st.shift();for(let y of E[x])if(!prev.has(y)){prev.set(y,x);st.push(y)}}if(!prev.has(j))throw Error("cycle");let f=[],x=j;while(x!==-1){if(x>=n)f.push(x-n);x=prev.get(x)}let S=simplify(f.flatMap(a=>T[a].map(i=>A[i])));return{status:"CYCLE",n,r,triangles:T.length,relationRank:rr,S,cycleFactorCount:f.length}}
  p[u]=v;E[i].push(j);E[j].push(i)}
 if(rr!==n-r)return{status:"INCOMPLETE",n,r,triangles:T.length,relationRank:rr,deficiency:n-r-rr};return{status:"GOOD",n,r,triangles:T.length,relationRank:rr}
}
function directions(A,t){let S=t.status==="CYCLE"?t.S:A,vals=new Set(S);for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){let x=S[i]^S[j];if(x)vals.add(x)}if(t.status==="INCOMPLETE")for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++)for(let k=j+1;k<S.length;k++){let x=S[i]^S[j]^S[k];if(x)vals.add(x)}return [...vals].sort((a,b)=>a-b)}
function search(A,k){let visits=0,byStatus={},memo=new Set(),maxCandidates=0;
 function dfs(A,k){let key=k+":"+A.join(",");if(memo.has(key))return null;visits++;let t=test(A);byStatus[t.status]=(byStatus[t.status]||0)+1;if(t.status==="GOOD")return{W:[],steps:[t],final:A};if(!k){memo.add(key);return null}let D=directions(A,t);maxCandidates=Math.max(maxCandidates,D.length);for(let w of D){let Q=quotient(A,w);if(rank(Q)!==t.r-1)throw Error("rank pin");let x=dfs(Q,k-1);if(x)return{W:[w,...x.W],steps:[{...t,pin:w,candidateCount:D.length},...x.steps],final:x.final}}memo.add(key);return null}
 let x=dfs(A,k);return{budget:k,success:!!x,visits,byStatus,maxCandidates,solution:x}
}
function allSmallSpaces(A,d){let x0=test(A).status==="GOOD"?1:0,one=0,two=0,seen=new Set();for(let a=1;a<(1<<d);a++){if(test(quotient(A,a)).status==="GOOD")one++;for(let b=a+1;b<(1<<d);b++){let s=[a,b,a^b].sort((a,b)=>a-b).join(",");if(seen.has(s))continue;seen.add(s);let Q=quotient(A,a),bb= b&(1<<(31-Math.clz32(a)))?b^a:b;if(!bb)throw Error("indep");if(test(quotient(Q,bb)).status==="GOOD")two++}}
 return{rank0Good:x0,rank1Total:(1<<d)-1,rank1Good:one,rank2Total:seen.size,rank2Good:two}
}
function shared(k,m){let A=[];for(let j=0;j<k;j++)A.push(1<<j);for(let i=0;i<m;i++){let h=1<<(k+2*i),p=1<<(k+2*i+1);A.push(h);for(let w=0;w<(1<<k);w++)A.push(p^w,p^h^w)}return simplify(A)}
let cases=[{name:"four-cycle deficiency",A:[1,2,4,7],d:3,known:1},{name:"K4 cycle",A:[1,2,3,4,5,6],d:3,known:1},{name:"shared affine coset 2,2",A:shared(2,2),d:6,known:2}].map(({name,A,d,known})=>{let exact=allSmallSpaces(A,d),budgets=Array.from({length:known+1},(_,k)=>search(A,k));if(budgets.some((x,k)=>x.success!==(k===known)))throw Error("min budget");if(exact.rank0Good||((known===1)!==(exact.rank1Good>0))||!exact.rank2Good)throw Error("exhaustive");let sol=budgets[known].solution;if(rank(sol.W)!==known||test(sol.final).status!=="GOOD")throw Error("witness");return{name,n:A.length,r:d,initial:test(A),expectedMinimum:known,exactAllSpaces:exact,budgets}});
JSON.stringify({cases},null,2)