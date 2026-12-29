// Runs with Node.js or plain ECMAScript (no external packages).
function run(){
  const pop=x=>{let k=0;while(x){x&=x-1;k++}return k};
  function intervals(n){const a=[[0,-5,-3]];for(let i=0;i<n;i++)for(let j=i;j<n;j++)a.push([((1<<(j-i+1))-1)<<i,2*i-1,2*j+1]);return a}
  function bounds(n,bank){const all=(1<<n)-1,mx=new Uint8Array(all+1);for(const m of bank)mx[m]=pop(m);
    for(let b=1;b<=all;b*=2)for(let m=0;m<=all;m++)if(m&b)mx[m]=Math.max(mx[m],mx[m^b]);
    let T=Array(n+1).fill(n+1),W=Array(n+1).fill(-1);for(let h=0;h<=all;h++){let c=pop(h);for(let r=mx[all^h]+1;r<=n;r++)if(c<T[r]){T[r]=c;W[r]=h}}
    return {T:T.slice(1),W:W.slice(1)}}
  let skewFamilies=0,skewSphereMasks=0,skewSiteTests=0,formulaChecks=0,byN={},worstComputed={};
  for(let n=2;n<=14;n++)for(let x=1;x<n;x++){let y=n-x,bank=new Set;
    for(const [s,l,u] of intervals(x))for(const [t,v,w] of intervals(y)){
      let A=2*(l+u), B=2*(v+w), C=4+l*u-v*w,E=l*u;
      if(A*A+B*B+C*C-16*E<=0)throw Error('nonpositive radius');
      let m=0;for(let i=0;i<x;i++){let d=4*i*i-A*i+E;if(d===0)throw Error('old contact');if(d<0)m|=1<<i}
      for(let j=0;j<y;j++){let d=4*(j*j+1)-B*j-C+E;if(d===0)throw Error('new contact');if(d<0)m|=1<<(x+j)}
      if(m!==(s|(t<<x)))throw Error('sphere mask');bank.add(m);skewSphereMasks++;skewSiteTests+=n;
    }
    let {T}=bounds(n,bank);for(let r=1;r<=n;r++){let v=Infinity;for(let q=0;q<r;q++)v=Math.min(v,Math.floor(x/(q+1))+Math.floor(y/(r-q)));if(v!==T[r-1])throw Error('hit formula');formulaChecks++}
    if(n>=3)worstComputed[n]=Math.max(T[2],worstComputed[n]||0);if(n===8&&x===4)byN.fourPlusFour={size:bank.size,T3:T[2]};
    skewFamilies++}
  for(const [n,v] of Object.entries(worstComputed))if(v!==Math.floor(n/2))throw Error('sharp maximum');
  // Exact rational arithmetic; cNum/2 is a common power, aNum/aDen a slope.
  // Denominators are normalized; all intermediates are < 2^53 in this explicit control.
  const X=[-3,-1,1,3],Y=[1,2,3,4];
  const ordered=a=>a.sort((a,b)=>a-b);
  const cuts=new Set;for(const S of [X,Y])for(let i=0;i<S.length;i++)for(let j=0;j<i;j++)cuts.add(S[i]*S[j]);
  const p=ordered([...cuts]), cs=[2*p[0]-2,...p.slice(1).map((v,i)=>v+p[i]),2*p[p.length-1]+2];
  const bank=new Set;
  for(const c of cs){const opts=[];
    for(const S of [X,Y]){const Q=S.map(t=>[Math.sign(t)*(2*t*t+c),Math.abs(4*t)]).sort((a,b)=>a[0]*b[1]-b[0]*a[1]);
      const cand=[[Q[0][0]-Q[0][1],Q[0][1]],...Q.slice(1).map((s,i)=>[s[0]+Q[i][0],s[1]+Q[i][1]]),[Q.at(-1)[0]+Q.at(-1)[1],Q.at(-1)[1]]];
      opts.push(cand.map(([a,b])=>S.reduce((m,t,i)=>{let z=2*b*t*t-4*a*t+b*c;if(z===0)throw Error('touch');return m|(z<0?1<<i:0)},0)))}
    for(const a of opts[0])for(const b of opts[1])bank.add(a|(b<<X.length))}
  const {T,W}=bounds(8,bank);if(bank.size!==83||T[2]!==3||W[2]!==70)throw Error('planar control');
  const hardMask=0b01000110;if(bank.has(hardMask))throw Error('separated power windows');
  // All three-bit submasks of at least 5 sites argument is independent of the analytic formula.
  const safeFive=[...Array(256).keys()].filter(m=>pop(m)===5&&[...bank].every(t=>(t&~m)!==0||pop(t)<3)).length;
  if(safeFive<1)throw Error('no five omission');
  const snapped={crossingTraces:bank.size,crossingExactTriples:[...bank].filter(t=>pop(t)===3).length,
    distinctCommonPowerChambers:cs.length,thresholdThree:T[2],minimumHitWitnessLittleEndian:W[2],safeFiveCount:safeFive,
    forbiddenJointTripleMask:hardMask};
  return {skewFamilies,skewSphereMasks,skewSiteTests,formulaChecks,worstComputed,byN,snapped}
}
if(typeof module!=='undefined'&&!module.parent)console.log(JSON.stringify(run(),null,2));
