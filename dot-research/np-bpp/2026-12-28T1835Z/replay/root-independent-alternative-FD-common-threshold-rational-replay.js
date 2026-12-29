// Exact threshold-rounding controls for alternative verified root-support coverage.
let s=458726;function rnd(n){s=(Math.imul(s,1664525)+1013904223)>>>0;return s%n}
let out={banks:0,thresholdIntervals:0,gateProbabilityChecks:0,rootProbabilityChecks:0,strictMean:0,etaZero:0};
const D=60;
for(let t=0;t<300;t++){let n=2+rnd(12),b=1+rnd(5),g=1+rnd(20),x=Array.from({length:n},()=>rnd(D+1)),cost=Array.from({length:n},()=>1+rnd(17)),gates=Array.from({length:g},()=>({w:1+rnd(34),S:Array.from({length:1+rnd(b)},()=>Array.from({length:n},(_,i)=>i).filter(()=>rnd(4)===0))})),lambda=1+rnd(15);
let z=gates.map(G=>Math.min(D,G.S.reduce((a,S)=>a+Math.min(D,...S.map(i=>x[i])),0)));
let cuts=[0,D,...x.map(v=>Math.min(D,b*v))];cuts=[...new Set(cuts)].sort((a,b)=>a-b);let gp=Array(g).fill(0),rp=Array(n).fill(0),num=0,min=Infinity;
for(let j=1;j<cuts.length;j++){let lo=cuts[j-1],hi=cuts[j],L=hi-lo,theta2=lo+hi,keep=x.map(v=>2*b*v>=theta2);let hit=gates.map(G=>G.S.some(S=>S.every(i=>keep[i])));let missing=gates.reduce((a,G,i)=>a+(hit[i]?0:G.w),0),c=cost.reduce((a,v,i)=>a+(keep[i]?v:0),0),obj=missing+lambda*c;num+=L*obj;min=Math.min(min,obj);for(let i=0;i<g;i++)gp[i]+=hit[i]?L:0;for(let i=0;i<n;i++)rp[i]+=keep[i]?L:0;out.thresholdIntervals++;}
let lp=gates.reduce((a,G,i)=>a+G.w*(D-z[i]),0)+lambda*b*cost.reduce((a,v,i)=>a+v*x[i],0);
if(num>lp||D*min>num)throw Error('objective');if(num<lp)out.strictMean++;for(let i=0;i<g;i++){if(gp[i]<z[i])throw Error('gate');out.gateProbabilityChecks++;}for(let i=0;i<n;i++){if(rp[i]>b*x[i])throw Error('root');out.rootProbabilityChecks++;}if(z.every(v=>v===D)){out.etaZero++;if(gp.some(v=>v!==D))throw Error('zero miss');}out.banks++;}

console.log(JSON.stringify(out,null,2));
