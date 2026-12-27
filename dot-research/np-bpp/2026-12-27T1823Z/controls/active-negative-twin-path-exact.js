'use strict';
// Exact signed twin-chord path matching partition: one negative main per group.
// dp_i numerator over 9^i, signed connector c=-1/9, each pendant weight +/-1/9.
function partitionNumerator(r,P,twist,abs=false) {
  let prev2=1n,prev1=1n;
  for(let i=0;i<r*(P+1);i++){
    const group=Math.floor(i/(P+1)); let s=(i%(P+1)===P)?-1:1;
    if(abs) s=1; else if((twist>>group)&1) s=-s;
    const next=BigInt(9+s)*prev1+(i?BigInt(abs?9:-9)*prev2:0n);
    prev2=prev1;prev1=next;
  }
  return prev1;
}
function logBig(x) {if(x<=0n)throw Error("nonpositive");const s=x.toString();return Math.log(Number(s.slice(0,16)))+Math.max(0,s.length-16)*Math.LN10}
function run(r,P){
  const H=partitionNumerator(r,P,0),A=partitionNumerator(r,P,0,true);
  let sq=0n,min=H,max=0n;
  for(let b=0;b<2**r;b++){
    const z=partitionNumerator(r,P,b); if(z<=0n)throw Error("signed box positivity");
    sq+=z*z;if(z<min)min=z;if(z>max)max=z;
    const wt=b.toString(2).replace(/0/g,'').length;
    if(logBig(z)-logBig(H)>-wt*(.08*P-2)+1e-8)throw Error("twist decay bound");
  }
  const delta=sq-H*H;if(delta<0n)throw Error("relative second moment <1");const T=.08*P-2,log10Excess=delta? (logBig(delta)-2*logBig(H))/Math.LN10:null,logV=Math.log1p(delta?Math.exp(logBig(delta)-2*logBig(H)):0),bound=r*Math.log1p(Math.exp(-2*T));
  if(logV>bound+1e-8)throw Error("variance bound");
  return {r,P,rows:2*r*(P+1),variables:4*r*(P+1)+1,twists:2**r,H_numerator:H.toString(),sum_squared_twists:sq.toString(),min_twist_numerator:min.toString(),max_twist_numerator:max.toString(),variance:Math.exp(logV),log10_variance_minus_one:log10Excess,variance_bound:Math.exp(bound),log10_abs_over_signed:(logBig(A)-logBig(H))/Math.LN10,all_twists_positive_and_decay_checked:true};
}
// Independent exhaustive actual truth-word check on r=2,P=1 (4 main edges, 8 rows).
function bruteSmall(){
 const r=2,P=1,M=r*(P+1),rows=Array.from({length:2*M},()=>[]);let n=0;
 function edge(u,v,sign){const q=n++;rows[u].push([q,1]);rows[v].push([q,sign]);}
 for(let i=0;i<M;i++)edge(i,M+i,i%(P+1)===P?-1:1);
 for(let i=0;i<M-1;i++)edge(i,i+1,-1);
 for(const row of rows)while(row.length<3)row.push([n++,1]);
 let sum=0n;for(let w=0;w<2**n;w++){let prod=1;for(const row of rows){let k=0;for(const [v,s]of row)k+=((w>>v)&1)===(s===1?1:0)?1:0;prod*=k;if(!prod)break}sum+=BigInt(prod)}
 const numerator=partitionNumerator(r,P,0),expected=numerator*(2n**BigInt(n-2*M));if(sum!==expected)throw Error("actual truth word partition mismatch");
 return {r,P,rows,n,truth_words:2**n,truth_weight_sum:sum.toString(),recurrence_numerator:numerator.toString(),exact_identity:true};
}
const brute=bruteSmall();
const results=[[2,50],[4,50],[6,60],[8,70]].map(([r,P])=>run(r,P));
const output={brute,results};if(typeof console!=='undefined')console.log(JSON.stringify(output,null,2));
output;
