// Pure represented port-bundle controls, no physical stock.
function basis(V){const P=[];for(let x of V){for(let j=31-Math.clz32(x);j>=0;j--)if((x>>>j)&1){if(P[j])x=(x^P[j])>>>0;else{P[j]=x;break}}}return P}
function rank(V){return basis(V).filter(Boolean).length}
function reduce(x,P){for(let j=P.length-1;j>=0;j--)if(P[j]&&((x>>>j)&1))x=(x^P[j])>>>0;return x}
function bt(n){let c=0;while(n){c+=n&1;n>>>=1}return c}
const tests=[
 {v:[1,2,3,4,8,12],edges:[[0,3,5],[0,4,3],[1,5,4],[2,3,2]]},
 {v:[1,2,3,4,8,12,16,32],edges:[[0,3,4],[0,4,9],[1,5,6],[3,6,7],[4,7,3],[2,6,8]]},
 {v:[1,2,4,8,16,32],edges:[[0,3,5],[1,4,2],[2,5,4]]},
 {v:[1,2,3,4,5,8,16,24,32],edges:[[0,5,4],[0,6,3],[1,5,2],[2,7,6],[3,8,5],[4,8,1],[1,6,2]]}
];
let out={stocks:tests.length,originalMasks:0,branches:0,parityMasks:0,contractionChecks:0,paddingChecks:0,cases:[]};
for(const {v,edges} of tests){const n=v.length,deg=Array(n).fill(0);for(const [a,b] of edges){deg[a]++;deg[b]++}
 const R=v.map((_,i)=>i).filter(i=>deg[i]>=2),S=new Set(R);
 let opt=0;
 for(let m=0;m<1<<n;m++){let I=v.filter((_,i)=>(m>>i)&1);if(rank(I)===I.length)opt=Math.max(opt,edges.reduce((z,[a,b,w])=>z+(((m>>a)&1)&&((m>>b)&1)?w:0),0));out.originalMasks++}
 let got=0;
 for(let b=0;b<1<<R.length;b++){const fixed=R.filter((_,i)=>(b>>i)&1),F=new Set(fixed),Vf=fixed.map(i=>v[i]);if(rank(Vf)!==Vf.length)continue;out.branches++;
 const P=basis(Vf);let constant=0,items=[],dummy=8;const ids=new Set();
 for(const [a,c,w] of edges){if(S.has(a)&&S.has(c)){if(F.has(a)&&F.has(c))constant+=w;continue}
 if(S.has(a)||S.has(c)){let reused=S.has(a)?a:c,unique=S.has(a)?c:a;if(!F.has(reused))continue;
 if(ids.has(unique))throw Error("reused port appears item");ids.add(unique);items.push({col:[reduce(v[unique],P),1<<dummy++],orig:[v[unique]],w});}
 else{if(ids.has(a)||ids.has(c))throw Error("not disjoint");ids.add(a);ids.add(c);items.push({col:[reduce(v[a],P),reduce(v[c],P)],orig:[v[a],v[c]],w})}}
 // Ensure matrix represented faithful coordinate within rank r by basis elimination.
 const all=items.flatMap(i=>i.col),r=rank(all);let Q=[],cb=0;
 function coord(x){let z=0;for(let j=Q.length-1;j>=0;j--)if(Q[j]&&((x>>>j)&1)){x=(x^Q[j].x)>>>0;z^=Q[j].z}return{x,z}}
 for(const x of all){let u=coord(x);if(u.x){const p=31-Math.clz32(u.x);Q[p]={x:u.x,z:u.z^(1<<cb++)}}}if(cb!==r)throw Error("faithful rank");
 for(let a=0;a<1<<items.length;a++){const I=items.filter((_,i)=>(a>>i)&1),C=I.flatMap(x=>x.col),O=I.flatMap(x=>x.orig),ok=rank(C)===C.length,ok2=rank(Vf.concat(O))===Vf.length+O.length;out.parityMasks++;out.contractionChecks++;if(ok!==ok2)throw Error("bad contraction");
 if(ok){got=Math.max(got,constant+I.reduce((z,x)=>z+x.w,0));
 // Padding witness for the parity set in rank-r faithful coordinates.
 const A=C.map(x=>{const z=coord(x);if(z.x)throw Error("not represented");return z.z});
 let L=A.slice(),J=[];for(let j=0;j<r;j++)if(rank(L.concat(1<<j))>L.length){L.push(1<<j);J.push(j)}
 if(L.length!==r)throw Error("complement");const K=Array.from({length:r},(_,j)=>j).filter(j=>!J.includes(j));if(K.length%2)throw Error("dummy parity");
 const full=A.slice();for(const j of J)full.push(1<<j,1<<(r+j));for(let j=0;j<K.length;j+=2)full.push(1<<(r+K[j]),1<<(r+K[j+1]));
 if(full.length!==2*r||rank(full)!==2*r)throw Error("padding failed");out.paddingChecks++}
 }}
 if(opt!==got)throw Error("optimum mismatch");out.cases.push({ports:n,bundles:edges.length,reused:R.length,opt,got});
}
console.log(JSON.stringify(out));
// Verified output:
// {"stocks":4,"originalMasks":896,"branches":53,"parityMasks":258,"contractionChecks":258,"paddingChecks":190,"cases":[{"ports":6,"bundles":4,"reused":2,"opt":10,"got":10},{"ports":8,"bundles":6,"reused":4,"opt":31,"got":31},{"ports":6,"bundles":3,"reused":0,"opt":11,"got":11},{"ports":9,"bundles":7,"reused":5,"opt":16,"got":16}]}
