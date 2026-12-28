// Pure abstract Fourier port row weights / mode truth, no physical compiler.
function parity(x){let p=0;while(x){x&=x-1;p^=1}return p}
function rank(v,s){let P=new Array(s).fill(0),r=0;for(let x of v){for(let j=s-1;j>=0;j--)if((x>>j)&1){if(P[j])x^=P[j];else{P[j]=x;r++;break}}}return r}
const cases=[
 {s:2,m:3,edges:[[0,1],[1,2],[2,0]],M:5,signed:false},
 {s:3,m:3,edges:[[0,1],[1,2],[2,0]],M:4,signed:false},
 {s:2,m:3,edges:[[0,1],[1,2]],M:3,signed:true}
];
let out={cases:[],basisMasks:0,profiles:0,modeTuples:0,retainedTupleChecks:0,physicalOwnerWeightChecks:0};
for(const C of cases){const q=1<<C.s,R=[];for(const [i,j] of C.edges)for(let a=1;a<q;a++){const unit=(a&(a-1))===0;for(let t=0;t<(unit?C.M:1);t++)R.push({i,j,a,b:a,sign1:C.signed?((i+a+t)&1):0,sign2:C.signed?((j+a+t)&1):0,w:3})}
 const W=Array.from({length:C.m},()=>Array(q).fill(0));for(const r of R){W[r.i][r.a]+=r.w;W[r.j][r.b]+=r.w}
 const chosen=[];for(let i=0;i<C.m;i++){let B=[];for(const a of Array.from({length:q-1},(_,j)=>j+1).sort((a,b)=>W[i][b]-W[i][a]||a-b))if(rank(B.concat(a),C.s)>B.length)B.push(a);
 const gain=B.reduce((z,a)=>z+W[i][a],0);let best=0;for(let mask=0;mask<1<<(q-1);mask++){const S=Array.from({length:q-1},(_,j)=>j+1).filter(a=>(mask>>(a-1))&1);if(rank(S,C.s)===S.length)best=Math.max(best,S.reduce((z,a)=>z+W[i][a],0));out.basisMasks++}if(gain!==best)throw Error("not maximum weight");
 const profiles=new Set(Array.from({length:q},(_,t)=>B.map(a=>parity(a&t)).join()));if(profiles.size!==1<<B.length)throw Error("not shattered");out.profiles+=profiles.size;chosen.push(new Set(B));}
 let paid=R.filter(r=>!chosen[r.i].has(r.a)||!chosen[r.j].has(r.b)).reduce((z,r)=>z+r.w,0),marginal=0;
 for(let i=0;i<C.m;i++)for(let a=1;a<q;a++)if(!chosen[i].has(a))marginal+=W[i][a];
 if(!(paid<=marginal&&marginal<=2*paid))throw Error("owner union");
 if(!C.signed&&paid!==3*C.edges.length*(q-1-C.s))throw Error("analytic tail");
 let accepted=0,maxQ=0;for(let n=0;n<q**C.m;n++){const x=Array.from({length:C.m},(_,i)=>Math.floor(n/q**i)%q);let Q=0,good=true;for(const r of R){let a=parity(r.a&x[r.i])^r.sign1,b=parity(r.b&x[r.j])^r.sign2,z=1^a^b;const c=a+b+z;if(c!==1&&c!==3)throw Error("odd");if(c===3){Q+=r.w;if(chosen[r.i].has(r.a)&&chosen[r.j].has(r.b))good=false}}out.modeTuples++;if(good){accepted++;if(Q>paid)throw Error("paid row bound");maxQ=Math.max(maxQ,Q);out.retainedTupleChecks++}}
 out.physicalOwnerWeightChecks+=R.length;out.cases.push({q,m:C.m,M:C.M,chosen:chosen.map(s=>[...s]),paid,marginal,accepted,maxQ,signed:C.signed});}
console.log(JSON.stringify(out));
// Verified output:
// {"cases":[{"q":4,"m":3,"M":5,"chosen":[[1,2],[1,2],[1,2]],"paid":9,"marginal":18,"accepted":16,"maxQ":3,"signed":false},{"q":8,"m":3,"M":4,"chosen":[[1,2,4],[1,2,4],[1,2,4]],"paid":36,"marginal":72,"accepted":64,"maxQ":18,"signed":false},{"q":4,"m":3,"M":3,"chosen":[[1,2],[1,2],[1,2]],"paid":6,"marginal":12,"accepted":4,"maxQ":0,"signed":true}],"basisMasks":432,"profiles":48,"modeTuples":640,"retainedTupleChecks":84,"physicalOwnerWeightChecks":95}
