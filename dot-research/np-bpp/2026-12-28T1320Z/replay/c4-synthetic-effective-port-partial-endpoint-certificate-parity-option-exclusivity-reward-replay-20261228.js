// Pure abstract unique-port certificate-option parity tests.
// Each port column is one actual effective affine-menu coordinate normal.
function rank(V){let P=[],r=0;for(let x of V)for(let j=31-Math.clz32(x);j>=0;j--)if((x>>>j)&1){if(P[j])x^=P[j];else{P[j]=x;r++;break}}return r}
const tests=[
 {v:[1,1,2,2],bundles:[{p:0,q:2,rows:[[0,0,5]]},{p:1,q:3,rows:[[0,0,5]]}]},
 {v:[1,2,4,8],bundles:[{p:0,q:2,rows:[[0,0,3],[0,1,2],[1,0,4],[1,1,1]]},{p:1,q:3,rows:[[0,0,5],[0,1,2]]}]},
 {v:[1,2,4,4],bundles:[{p:0,q:3,rows:[[1,0,6],[0,0,1]]},{p:1,q:2,rows:[[0,1,3],[1,0,2]]}]}
];
let out={stocks:tests.length,optionPairs:0,pairConflictChecks:0,parityMasks:0,partialAssignments:0,dominanceChecks:0,cases:[]};
for(const {v,bundles} of tests){let n=v.length,opts=[],by=[],d=8;
 function rw(B,a,b){return B.rows.reduce((z,[u,t,w])=>z+(((a!==null&&(a^u)===0)||(b!==null&&(b^t)===0))?w:0),0)}
 for(let i=0;i<bundles.length;i++){const B=bundles[i],dummy=1<<(d+i),L=[];
 for(let a=0;a<2;a++){L.push({i,a,b:null,col:[v[B.p],dummy],w:rw(B,a,null)});L.push({i,a:null,b:a,col:[v[B.q],dummy],w:rw(B,null,a)})}
 for(let a=0;a<2;a++)for(let b=0;b<2;b++)L.push({i,a,b,col:[v[B.p],v[B.q]],w:rw(B,a,b)});
 for(let j=0;j<L.length;j++)for(let k=j+1;k<L.length;k++){if(rank(L[j].col.concat(L[k].col))===4)throw Error("same-bundle conflict");out.pairConflictChecks++}opts.push(...L);by.push(L);
 }
 out.optionPairs+=opts.length;let val=0,best=null;
 for(let z=0;z<1<<opts.length;z++){const I=opts.filter((_,i)=>(z>>i)&1),C=I.flatMap(x=>x.col);if(rank(C)===C.length){if(new Set(I.map(x=>x.i)).size!==I.length)throw Error("bundle twice");const w=I.reduce((z,o)=>z+o.w,0);if(w>val){val=w;best=I}}out.parityMasks++;}
 let brute=0,old=0;for(let z=0;z<3**n;z++){const X=Array.from({length:n},(_,i)=>Math.floor(z/3**i)%3),S=v.filter((_,i)=>X[i]!==2);if(rank(S)!==S.length)continue;let w=0,r=0;
 for(const B of bundles){let a=X[B.p]===2?null:X[B.p],b=X[B.q]===2?null:X[B.q],got=rw(B,a,b);w+=got;
 if(a!==null&&b!==null&&got===B.rows.reduce((z,r)=>z+r[2],0))r+=got;}
 brute=Math.max(brute,w);old=Math.max(old,r);out.partialAssignments++;
 }
 if(val!==brute||val<old)throw Error("objective");out.dominanceChecks++;
 out.cases.push({ports:n,bundles:bundles.length,weight:bundles.flatMap(B=>B.rows).reduce((z,r)=>z+r[2],0),parity:val,brute,oldBoth:old,best:best?.map(x=>({bundle:x.i,p:x.a,q:x.b,reward:x.w}))});
}
console.log(JSON.stringify(out));
// Verified output:
// {"stocks":3,"optionPairs":48,"pairConflictChecks":168,"parityMasks":196608,"partialAssignments":151,"dominanceChecks":3,"cases":[{"ports":4,"bundles":2,"weight":10,"parity":10,"brute":10,"oldBoth":5,"best":[{"bundle":0,"p":null,"q":0,"reward":5},{"bundle":1,"p":0,"q":null,"reward":5}]},{"ports":4,"bundles":2,"weight":17,"parity":16,"brute":16,"oldBoth":7,"best":[{"bundle":0,"p":0,"q":0,"reward":9},{"bundle":1,"p":0,"q":null,"reward":7}]},{"ports":4,"bundles":2,"weight":12,"parity":11,"brute":11,"oldBoth":7,"best":[{"bundle":0,"p":1,"q":null,"reward":6},{"bundle":1,"p":0,"q":0,"reward":5}]}]}
