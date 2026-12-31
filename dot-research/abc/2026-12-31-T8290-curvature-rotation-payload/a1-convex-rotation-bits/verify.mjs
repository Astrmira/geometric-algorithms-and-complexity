function controls(){
 const chk=(b,w)=>{if(!b)throw Error(w)},abs=x=>x<0n?-x:x,isqrt=n=>{let a=0n,b=1n;while(b*b<=n)b*=2n;while(b-a>1n){let m=(a+b)/2n;if(m*m<=n)a=m;else b=m}return a},ceil=(a,b)=>(a+b-1n)/b,sg=x=>x>0n?1:x<0n?-1:0;
 let rng=0x87653124,rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng},ri=n=>Math.floor(rand()*n/4294967296),stats={scalarFractions:0,banks:0,singleBlock:0,twoBlock:0,terms:0,integerRoundings:0,linearGainCertified:0,directSqrtCertified:0,trivial:0,maxBits:0,checks:0,waterfill:0};
 function C(b,w){stats.checks++;chk(b,w)}
 // exact scalar control 4^(p/q)(1−3p/(4q)) ≤126375/100000.
 for(let q=1n;q<=80n;q++)for(let p=0n;p<=q;p++){C(4n**p*(4n*q-3n*p)**q*100000n**q <=(4n*q*126375n)**q,'scalar exponential exact rational-power bound');stats.scalarFractions++}
 let P=[];for(let i=-65;i<=65;i++)for(let j=-65;j<=65;j++)if(i*i+j*j===4225)P.push([BigInt(i),BigInt(j)]);
 for(let t=0;t<1000;t++){let block=t%2===1,d=block?2*(2+ri(6)):2+ri(12),q=2+ri(15),f=Array.from({length:d-1},()=>ri(q)),sum=f.reduce((a,b)=>a+b,0);f.push((q-sum%q)%q);let k=f.reduce((a,b)=>a+b,0)/q,C0=Array.from({length:d},()=>ri(8)),maxB=Math.max(...C0),num=8+ri(30),terms=[],W=[];
 for(let i=0;i<num;i++){let v=Array(d).fill(0n),q0=P[ri(P.length)];if(block){let a=ri(d/2),b=ri(d/2-1);if(b>=a)b++;v[2*a]=q0[0];v[2*a+1]=q0[1];v[2*b]=q0[0];v[2*b+1]=q0[1]}else{let a=ri(d),b=ri(d-1);if(b>=a)b++;let q1=P[ri(P.length)];v[a]=q0[0]-q1[0];v[b]=q0[1]-q1[1];if(v.every(x=>x===0n))v[a]=1n}
 terms.push(v.map((x,j)=>x*x*4n**BigInt(maxB-C0[j])));W.push(BigInt(1+ri(20)))}
 let den=BigInt(q),S0=terms.map(row=>row.reduce((s,x,j)=>s+x*(4n*den-3n*BigInt(f[j])),0n));C(S0.every(x=>x>0n),'positive objective term');
 let chosen=null,verified=false,direct=false;
 for(let prec of [48n,80n,128n]){
 let Q=1n<<prec,sqr=S0.map(x=>isqrt(x*Q*Q)),lo=[],hi=[];
 for(let j=0;j<d;j++){let l=0n,h=0n;for(let i=0;i<num;i++){let z=W[i]*terms[i][j]*Q*Q;l+=z/(sqr[i]+1n);h+=ceil(z,sqr[i])}lo.push(l);hi.push(h)}
 let ord=Array.from({length:d},(_,j)=>j).sort((a,b)=>lo[a]+hi[a]>lo[b]+hi[b]?-1:lo[a]+hi[a]<lo[b]+hi[b]?1:0),z=Array(d).fill(0);for(let j=0;j<k;j++)z[ord[j]]=1;chosen=z;let gains=terms.map((row,i)=>W[i]*row.reduce((s,x,j)=>s+x*(den*BigInt(z[j])-BigInt(f[j])),0n)),lower=0n;for(let i=0;i<num;i++){let g=gains[i]*Q*Q;lower+=g>=0n?g/(sqr[i]+1n):-ceil(-g,sqr[i])}
 if(lower>=0n||gains.every(x=>x===0n)){verified=true;let Sz=terms.map(row=>row.reduce((s,x,j)=>s+x*den*BigInt(4-3*z[j]),0n)),left=Sz.reduce((s,x,i)=>s+W[i]*(isqrt(x*Q*Q)+1n),0n),right=S0.reduce((s,x,i)=>s+W[i]*isqrt(x*Q*Q),0n);direct=left<=right||Sz.every((x,i)=>x===S0[i]);if(direct)break}
 }
 C(chosen.reduce((s,x)=>s+x,0)===k,'exact total integer bit sum');C(verified,'deterministic rounding linear gain certified');C(direct,'independent direct square-root interval bound');
 stats.banks++;stats.terms+=num;stats.integerRoundings++;stats.linearGainCertified++;stats.directSqrtCertified++;if(k===0)stats.trivial++;if(block)stats.twoBlock++;else stats.singleBlock++;stats.maxBits=Math.max(stats.maxBits,C0.reduce((s,x)=>s+x,0)+k);
 }
 // Exact diagonal water-fill examples with all interior active, then active cap.
 let W=[16n,8n,4n,2n],b=[4n,3n,2n,1n],Q=16n,trans=W.map((w,j)=>w*Q/(2n**b[j]));C(trans.every(x=>x===Q)&&b.reduce((s,x)=>s+x,0n)===10n,'interior diagonal isotropy equation');stats.waterfill++;
 let W2=[16n,1n,1n],b2=[2n,0n,0n],Q2=4n,trans2=W2.map((w,j)=>w*Q2/(2n**b2[j]));C(trans2[0]===16n&&trans2[1]===4n&&trans2[2]===4n,'capped-axis water-fill KKT inequalities');stats.waterfill++;
 return stats
}
console.log(JSON.stringify(controls(),null,2))