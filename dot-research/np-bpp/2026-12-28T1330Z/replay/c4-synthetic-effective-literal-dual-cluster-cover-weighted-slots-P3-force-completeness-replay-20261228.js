// Pure signed-literal dual-matroid cluster cover/weighted slots controls.
function rank(V){let P=[],r=0;for(let x of V)for(let j=31-Math.clz32(x);j>=0;j--)if((x>>>j)&1){if(P[j])x^=P[j];else{P[j]=x;r++;break}}return r}
function bit(n){let c=0;while(n){c+=n&1;n>>>=1}return c}
function dual(A){let n=A.length,R=rank(A),K=[];for(let s=0;s<(1<<n);s++){let z=0;for(let i=0;i<n;i++)if((s>>i)&1)z^=A[i];if(z===0&&rank(K.concat(s))>K.length)K.push(s)}if(K.length!==n-R)throw Error("dual dim");return A.map((_,i)=>K.reduce((x,u,j)=>x|(((u>>i)&1)<<j),0))}
const cases=[
 {A:[1,1,2,2,4,8],F:0,C:[[0,2,4],[1,3,5]],w:[2,4],a:[1,0,2,1,0,3]},
 {A:[1,2,3,4,5,8],F:1,C:[[1,3],[2,4,5]],w:[3,1],a:[0,2,0,1,3,0]},
 {A:[1,1,1,2,2,4],F:1,C:[[1,2],[3,4],[5]],w:[7,2,0],a:[0,1,1,3,2,4]},
 {A:[1,2,4,8,16],F:0,C:[[0,1,2],[3,4]],w:[5,3],a:[0,0,1,2,1]}
];
let out={stocks:cases.length,dualRanks:0,selectedMasks:0,basisSlots:0,zeroChecks:0,P3Branches:0,P3Comparisons:0,cases:[]};
for(const C of cases){const {A,F,w,a}=C,n=A.length,E=(1<<n)-1,R=rank(A),D=dual(A),dr=n-R;let opt=Infinity,zero=false,bopt=Infinity,bzero=false;
 const free=Array.from({length:n},(_,i)=>i).filter(i=>!((F>>i)&1));if(C.C.flat().sort((a,b)=>a-b).join()!==free.join())throw Error("partition");
 function cost(O){let z=0;for(let i=0;i<n;i++)if((O>>i)&1)z+=a[i];for(let j=0;j<C.C.length;j++){let k=C.C[j].filter(i=>(O>>i)&1).length;z+=w[j]*k*(k-1)/2}return z}
 function cover(O){return C.C.every(K=>K.filter(i=>(O>>i)&1).length<=1)}
 for(let O=0;O<=E;O++){let S=E^O,ro=rank(D.filter((_,i)=>(O>>i)&1)),rs=rank(A.filter((_,i)=>(S>>i)&1));
 if(ro!==bit(O)+rs-R)throw Error("dual rank");out.dualRanks++;
 if((S&F)!==F)continue;out.selectedMasks++;
 if(rs===bit(S)){opt=Math.min(opt,cost(O));if(cover(O))zero=true}
 if(ro===dr&&bit(O)===dr){bopt=Math.min(bopt,cost(O));if(cover(O))bzero=true;
 // Assign cheapest distinct slots in each clique, dual columns are unchanged copies.
 let val=0;for(let j=0;j<C.C.length;j++){const I=C.C[j].filter(i=>(O>>i)&1);for(let k=0;k<I.length;k++)val+=a[I[k]]+k*w[j]}if(val!==cost(O))throw Error("slot cost");out.basisSlots++}
 }
 if(opt!==bopt||zero!==bzero)throw Error("comparator mismatch");out.zeroChecks++;
 out.cases.push({n,rank:R,dualRank:dr,opt,bopt,zero,bzero});
}
const p3cases=[
 {A:[1,2,3,4,5],edges:[[0,1],[1,2],[2,3],[3,4]],F:0},
 {A:[1,1,2,2,4],edges:[[0,1],[1,2],[1,3],[3,4]],F:4},
 {A:[1,2,4,8,16,32],edges:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]],F:0}
];
for(const {A,edges,F} of p3cases){const n=A.length,E=(1<<n)-1,D=dual(A),dr=n-rank(A),adj=Array.from({length:n},()=>new Set());for(const [a,b] of edges){adj[a].add(b);adj[b].add(a)}
 function P3(f){for(let b=0;b<n;b++)if(!((f>>b)&1)){let S=[...adj[b]].filter(i=>!((f>>i)&1));for(let j=0;j<S.length;j++)for(let k=j+1;k<S.length;k++)if(!adj[S[j]].has(S[k]))return [S[j],b,S[k]]}return null}
 function cover(s){return edges.every(([a,b])=>(s>>a)&1||(s>>b)&1)}
 function I(s){return rank(A.filter((_,i)=>(s>>i)&1))===bit(s)}
 function rec(f,k){out.P3Branches++;if(!I(f))return false;let P=P3(f);if(P){if(!k)return false;return P.some(v=>rec(f|(1<<v),k-1))}
 // Exhaustively simulate dual matroid intersection on the cluster graph after force, seeking basis.
 for(let o=0;o<=E;o++)if(!(o&f)&&bit(o)===dr&&rank(D.filter((_,i)=>(o>>i)&1))===dr&&cover(E^o))return true;return false}
 for(let k=0;k<=2;k++){let expect=false;
 for(let s=0;s<=E&&!expect;s++)if((s&F)===F&&I(s)&&cover(s)){
 for(let f=0;f<=E;f++)if((f&F)===F&&(f&s)===f&&bit(f^F)<=k&&!P3(f)){expect=true;break}}
 if(rec(F,k)!==expect)throw Error("P3 completeness");out.P3Comparisons++;
 }}
console.log(JSON.stringify(out));
// Verified output:
// {"stocks":4,"dualRanks":224,"selectedMasks":160,"basisSlots":11,"zeroChecks":4,"P3Branches":29,"P3Comparisons":9,"cases":[{"n":6,"rank":4,"dualRank":2,"opt":2,"bopt":2,"zero":true,"bzero":true},{"n":6,"rank":4,"dualRank":2,"opt":1,"bopt":1,"zero":true,"bzero":true},{"n":6,"rank":3,"dualRank":3,"opt":11,"bopt":11,"zero":false,"bzero":false},{"n":5,"rank":5,"dualRank":0,"opt":0,"bopt":0,"zero":true,"bzero":true}]}
