const out=(()=>{

const qDen=8n,k=40,L=1,d=3;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function rat(n,d){let g=gcd(n,d);return {n:String(n/g),d:String(d/g),decimal:(()=>{const t=10n**18n;const q=n*t/d;return (q/t).toString()+'.'+(q%t).toString().padStart(18,'0')})()}}
const oddsN=3n*8n**7n*65n**40n,oddsD=128n**40n;
const hiN=3n*64n**7n*65n**40n,hiD=7n**7n*128n**40n;
if(32768n*hiN>=hiD)throw Error("odds high failed");
if(hiN**2n*512n**3n>=hiD**2n)throw Error("polymer condition failed");
const pN=oddsN,pD=oddsN+oddsD;
const G_N=36n*(pD-3n*pN)*pN,G_D=13n*pD**2n;
if(G_N<=0n)throw Error("gain bound");
const make=(n,edges,name)=>{
 let Emax=n+3*edges.length+2*k*n,Ball=n+3*edges.length;
 let Z=0n,ZE65=0n,min=Infinity,mins=0,activeZ=0n,bad=0,defaultTerm=0n;
 const state=[7,1,2,4],pop=x=>((x&1)>0)+((x&2)>0)+((x&4)>0);
 for(let mask=0;mask<4**n;mask++){
  let s=Array.from({length:n},(_,i)=>state[(mask>>(2*i))&3]);
  let t=s.filter(x=>x!==7).length;
  const B=n-t+edges.reduce((a,[u,v])=>a+pop(s[u]&s[v]),0);
  const term=2n**BigInt(k*(n-t))*65n**BigInt(k*t)*8n**BigInt(Emax-B-2*k*t);
  Z+=term; ZE65+=term*BigInt(65*B+2*k*t);activeZ+=term*BigInt(t);
  if(t===0)defaultTerm=term;
  if(B<min){min=B;mins=1}else if(B===min)mins++;
  if(B===0)bad++;
 }
 const gainNum=65n*BigInt(Ball)*Z-ZE65,gainDen=65n*Z;
 if(gainNum<=0n||gainNum*G_D<BigInt(n)*G_N*gainDen)throw Error("Gibbs gain failed");
 const M=3+n*(4+3*k)+3*L*edges.length;
 return {name,n,edges:edges.length,profiles:4**n,logicalRows:M,physicalN:21*M,defaultEnergy:Ball,minEnergy:min,minimizingProfiles:mins,trueExactProfiles:bad,minimumPinnedOddPhysicalW:7*M+2*min,partitionZ:rat(Z,8n**BigInt(Emax)),mean:rat(ZE65,65n*Z),gain:rat(gainNum,gainDen),meanActive:rat(activeZ,Z),defaultMass:rat(defaultTerm,Z),gainLower:rat(BigInt(n)*G_N,G_D)}
};
const bip=Array.from({length:3},(_,u)=>Array.from({length:3},(_,v)=>[u,v+3])).flat(),k4=Array.from({length:4},(_,u)=>Array.from({length:4-u-1},(_,j)=>[u,u+1+j])).flat();
const out={q:"1/8",qPrimeRange:["7/64","1/8"],k,L,d,odds:rat(oddsN,oddsD),oddsUpper:rat(hiN,hiD),gainPerVertexLower:rat(G_N,G_D),controls:[make(6,bip,"K3,3"),make(4,k4,"K4")]};
return out;

})();
console.log(JSON.stringify(out,null,2));
