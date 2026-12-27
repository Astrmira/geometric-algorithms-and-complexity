// Standalone replay of the exact finite support audit; only the observed-control
// JSON loader differs from the executed in-memory read of the already frozen control.
// Usage: node support-audit.js observed-control.json
const d=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8'));
const bank=[[[0,1],[2,3]],[[0,1],[2,3]],[[0,1],[4]],[[0,1],[2,3]],[[2,3],[4,5]],[[2,3],[0]]];
function pc(x){let n=0;while(x){x&=x-1;n++}return n}
const contain=new Array(64).fill(0);
for(let p=0;p<64;p++)for(let b=0;b<6;b++)for(let j=0;j<2;j++)if(bank[b][j].every(g=>p&(1<<g)))contain[p]|=1<<(2*b+j);
function trueScore(f,p){let a=f&contain[p],n=0;for(let b=0;b<6;b++)if(a&(3<<(2*b)))n++;return n-pc(p)}
function h(f,p){return pc(f&contain[p])-pc(p)}
const states=4096,canon=new Uint8Array(states),UB=new Int8Array(states),opt=new Int8Array(states);let checked=0,strict=0;
for(let f=0;f<states;f++){let ub=-99,pp=63,o=-99;for(let p=0;p<64;p++){let z=h(f,p);if(z>ub){ub=z;pp=p}else if(z===ub)pp&=p;o=Math.max(o,trueScore(f,p))}if(h(f,pp)!==ub)throw Error("canonical intersection nonoptimal "+f);let restricted=-99;for(let p=0;p<64;p++)if((p&~pp)===0)restricted=Math.max(restricted,trueScore(f,p));if(restricted!==o)throw Error("restriction fail "+f);canon[f]=pp;UB[f]=ub;opt[f]=o;}
for(let f=0;f<states;f++)for(let b=0;b<12;b++)if(f&(1<<b)){let c=f&~(1<<b);checked++;if((canon[c]&~canon[f])!==0)throw Error("support grows "+f+" "+c);if(canon[c]!==canon[f])strict++;}
const full=states-1, root=canon[full],global=d.actual_paid_cases.reduce((x,y)=>Math.max(x,y.true_profit),-99),inside=d.actual_paid_cases.filter(z=>(z.P&~root)===0).reduce((x,y)=>Math.max(x,y.true_profit),-99);
for(const z of d.actual_paid_cases)if(z.true_profit!==trueScore(full,z.P))throw Error("actual bank mismatch "+z.P);
const out={subbanks:states,paid_sets_per_subbank:64,one_witness_deletion_edges:checked,strict_support_shrink_edges:strict,all_canonical_intersections_optimal:true,all_deletion_supports_nested:true,all_true_subbank_optima_attained_inside_canonical_support:true,root_minimal_paid_mask:root,root_overcount_UB:UB[full],logical_full_optimum:opt[full],actual_full_best_profit:global,actual_restricted_inside_root_best_profit:inside,all_64_actual_scores_match:true};
console.log(JSON.stringify(out,null,2));
