
function pop(x){let n=0;while(x){x&=x-1n;n++}return n}
function random(n,seed){let x=seed>>>0;return Array.from({length:n},()=>{x=(Math.imul(1664525,x)+1013904223)>>>0;return x < 1202590843})}
function run(m,kind,seed){
 let a=Math.ceil(m/3),b=Math.floor(2*m/3),C=4,L=Math.ceil(C*m/4),U=Math.floor(3*C*m/4),S=(C-1)*m,N=U-L+1,all=(1n<<BigInt(N))-1n;
 let rb=random(b-a+1,seed),G=[];for(let g=a;g<=b;g++){let ok=kind==="interval"?g<=a+Math.floor((b-a)/3):kind==="periodic"?(g-a)%4===0:rb[g-a];if(ok)G.push(g)}
 let masks=Array.from({length:S+1},(_,s)=>G.reduce((v,g)=>g+s>=L&&g+s<=U?v|(1n<<BigInt(g+s-L)):v,0n));
 let columnChecks=0;for(let j=L;j<=U;j++){let count=0;for(let g of G)if(j-g>=0&&j-g<=S)count++;if(count!==G.length)throw Error("shift column coverage");columnChecks++}
 let uncovered=all,shifts=[],steps=[],greedyChecks=0;while(uncovered){let best=-1,bc=-1;for(let s=0;s<=S;s++){let c=pop(masks[s]&uncovered);greedyChecks++;if(c>bc){bc=c;best=s}}if(bc<=0)throw Error("uncovered");let n0=pop(uncovered);if(bc*(S+1)<n0*G.length)throw Error("greedy averaging");shifts.push(best);uncovered&=~masks[best];steps.push(pop(uncovered))}
 let full=shifts.reduce((v,s)=>v|masks[s],0n);if(full!==all)throw Error("full");
 let pairChecks=0,twoPossible=false,threePossible=null,threeChecks=0;
 if(m<=512){
  for(let s=0;s<=S;s++)for(let t=s;t<=S;t++){pairChecks++;if((masks[s]|masks[t])===all)twoPossible=true}
  if(m<=128){threePossible=false;for(let s=0;s<=S;s++)for(let t=s;t<=S;t++){let u0=masks[s]|masks[t];for(let u=t;u<=S;u++){threeChecks++;if((u0|masks[u])===all)threePossible=true}}}
 }
 // exact mass / threshold transformation for abstract dyadic source M=2^m, target N=M^4
 let M=1n<<BigInt(m),Nphys=M**4n,massChecks=0;for(let s of shifts){let t=1n<<BigInt(s),copies=Nphys/(M*t),mass=copies*M*t;if(copies<1n||mass*2n<Nphys||mass>Nphys)throw Error("mass");for(let g of G){let r=1n<<BigInt(g+s),k=1n<<BigInt(g);if(r/t!==k)throw Error("threshold");massChecks++}}
 return {m,kind,seed,good:G.length,targetCells:N,shiftSpace:S+1,columnChecks,greedyShifts:shifts,remainingAfterSteps:steps,greedyChecks,pairChecks,twoPossible,threeChecks,threePossible,massChecks};
}
let cases=[run(96,"interval",1),run(96,"periodic",1),run(96,"random",77),run(384,"random",108),run(1024,"random",307),run(2048,"random",619)];
console.log(JSON.stringify({cases,totals:{columnChecks:cases.reduce((n,c)=>n+c.columnChecks,0),greedyChecks:cases.reduce((n,c)=>n+c.greedyChecks,0),pairChecks:cases.reduce((n,c)=>n+c.pairChecks,0),threeChecks:cases.reduce((n,c)=>n+c.threeChecks,0),massChecks:cases.reduce((n,c)=>n+c.massChecks,0)}},null,2));