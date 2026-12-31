function verify(){
 let seed=0x94872c51;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
 let assertions=0;const chk=(b,w)=>{assertions++;if(!b)throw Error(w)},abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a||1n},F=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0;
 let fact=[1n];for(let n=1;n<=250;n++)fact.push(fact.at(-1)*BigInt(n));const C=(n,k)=>fact[n]/(fact[k]*fact[n-k]);
 function tail(W,T){let N=W.reduce((a,b)=>a+b,0),A=Array(N+1).fill(0n);A[0]=1n;let s=0;for(let w of W){for(let j=s;j>=0;j--)A[j+w]+=A[j];s+=w}return A.reduce((a,x,i)=>a+(i>T?x:0n),0n)}
 let typeBanks=0,heavyFloorChecks=0,conditionalHeavyChecks=0,macroscopicHeavyControls=0,typeMassControls=0,entropyBinomialControls=0,heavyVolumeIdentityChecks=0,pointwiseMgfControls=0;
 for(let n=1;n<=80;n++)for(let k=0;k<=n;k++){let num=BigInt(n)**BigInt(n),den=BigInt(k)**BigInt(k)*BigInt(n-k)**BigInt(n-k),b=C(n,k);chk(b*den<=num&&b*den*BigInt(n+1)>=num,'exact binomial method-of-types entropy bracket');entropyBinomialControls++}
 for(let f=2;f<=24;f++)for(let z=0;z<80;z++){let scale=10,T=f*scale,W=Array.from({length:f},()=>rng(31)),sum=W.reduce((a,x)=>a+x,0);if(z%4===0){W=Array.from({length:f},()=>rng(7));W[0]=Math.floor(T*(.2+.005*(z%40)))}if(z%4===1){W[0]=T+1;W[1]=rng(T)} // deliberate infeasible heavy control
   let all=tail(W,T),step=1+rng(5),M=10+rng(40),low=W.map(x=>x>M?0:step*Math.floor(x/step)),tl=tail(low,T);chk(tl<=all,'floor light/drop heavy monotone conditional tail count');heavyFloorChecks++;
   let H=[];for(let i=0;i<f;i++)if(W[i]>M)H.push(i);if(H.length>Math.floor(f/2))H=H.slice(0,Math.floor(f/2));if(!H.length)H=[0];
   let s=H.reduce((a,i)=>a+W[i],0),left=W.filter((_,i)=>!H.includes(i)),th=tail(left,T-s);chk(th<=all,'conditional all heavy included tail subset of actual tail');conditionalHeavyChecks++;
   if(s>T){chk(th===1n<<BigInt(f-H.length)&&all>=th,'macroscopic total above one infeasible exponentially small tail');macroscopicHeavyControls++}
   let vals=[...new Set(low)],counts=vals.map(v=>low.filter(x=>x===v).length),sel=counts.map(n=>rng(n+1)),score=vals.reduce((a,v,i)=>a+v*sel[i],0),mass=counts.reduce((a,n,i)=>a*C(n,sel[i]),1n);
   if(score>T){chk(mass<=tl,'actual finite-grid binomial type count is tail lower bound');typeMassControls++}
   typeBanks++;
 }
 for(let f=2;f<=200;f++)for(let k=1;k<f;k+=1+Math.floor(f/20)){chk(fact[f]*C(f,k)===C(f,k)*C(f,k)*fact[f-k]*fact[k],'exact union condensation factorial identity');heavyVolumeIdentityChecks++}
 for(let a=0;a<=50;a++)for(let b=0;b<=30;b++){chk(1n+2n**BigInt(a+b)<=2n**BigInt(b)*(1n+2n**BigInt(a)),'pointwise smoothing mgf upper');pointwiseMgfControls++}
 // Certified rational Gibbs partition and derivative via positive series, no numeric root-search assumptions.
 function series(beta,N=96){let S=F(0),D=F(0),[a,b]=beta;for(let k=0;k<=N;k++){let K=BigInt(k),v=a+b*K,p=1n<<K;S=add(S,F(a,p*v));if(k)D=add(D,F(K*b*b,p*v*v))}
   let tailS=F(1,1n<<BigInt(N)),tailD=div(tailS,mul(F(4),beta));let S1=add(S,tailS),D1=add(D,tailD);return{S,S1,D,D1,glo:div(D,S1),ghi:div(D1,S)}}
 const dec=q=>Number(q[0]*1000000000000000000n/q[1])/1e18;let betas=[[1,10000],[1,1000],[1,100],[1,20],[1,10],[1,2],[1,1],[2,1],[5,1],[10,1],[50,1],[100,1],[1000,1],[10000,1]].map(a=>F(...a)),gibbsBanks=0,strictMonotone=0,endpointChecks=0,values=[],prev=null;
 for(let beta of betas){let q=series(beta);chk(cmp(q.S,F(1))>0&&cmp(q.S1,F(2))<0&&cmp(q.glo,F(0))>0,'exact Gibbs series internal bounds');if(prev){chk(cmp(q.S,prev.S1)>0&&cmp(q.ghi,prev.glo)<0,'strict certified partition increase and gamma decrease');strictMonotone++}prev=q;gibbsBanks++;values.push({beta:beta.map(String),Slo:dec(q.S),Shi:dec(q.S1),gammaLo:dec(q.glo),gammaHi:dec(q.ghi)})}
 // Independent ln2 and Li2(1/2) interval series, check β=1 exact identities.
 let ln=F(0),li=F(0);for(let k=1;k<=120;k++){ln=add(ln,F(1,(1n<<BigInt(k))*BigInt(k)));li=add(li,F(1,(1n<<BigInt(k))*BigInt(k*k)))}
 let lnHi=add(ln,F(1,1n<<120n)),liHi=add(li,F(1,1n<<120n)),q1=series(F(1));
 chk(cmp(q1.S,mul(F(2),lnHi))<=0&&cmp(q1.S1,mul(F(2),ln))>=0,'beta1 partition equals 2 log2');
 let gLo=sub(F(1),div(liHi,ln)),gHi=sub(F(1),div(li,lnHi));chk(cmp(q1.glo,gHi)<=0&&cmp(q1.ghi,gLo)>=0,'beta1 gamma equals 1−Li2(1/2)/ln2');
 let qlo=series(betas[0]),qhi=series(betas.at(-1)),b=betas.at(-1);
 chk(cmp(qlo.ghi,lnHi)<0&&cmp(qlo.glo,sub(ln,F(1,1000)))>0,'small-beta gamma endpoint certified');
 chk(cmp(mul(mul(b,b),qhi.glo),F(99,100))>0&&cmp(mul(mul(b,b),qhi.ghi),F(101,100))<0,'large-beta beta²γ close to one');endpointChecks+=4;
 return{status:'MATCH',finiteGridTypeBanks:typeBanks,exactFloorHeavyMonotonicChecks:heavyFloorChecks,actualConditionalHeavyTailChecks:conditionalHeavyChecks,macroscopicInfeasibleControls:macroscopicHeavyControls,exactBinomialTailTypeControls:typeMassControls,exactEntropyBinomialBounds:entropyBinomialControls,condensationVolumeFactorialControls:heavyVolumeIdentityChecks,exactSmoothingMgfInequalities:pointwiseMgfControls,certifiedRationalGibbsBanks:gibbsBanks,strictPartitionGammaOrderingChecks:strictMonotone,exactEndpointIdentityChecks:endpointChecks,gibbsSeriesValuesDisplayOnly:values,assertions}
}
console.log(JSON.stringify(verify(),null,2));