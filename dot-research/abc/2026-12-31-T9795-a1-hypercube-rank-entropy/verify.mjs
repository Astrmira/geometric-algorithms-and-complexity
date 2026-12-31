
let I={weightBanks:0,positiveBanks:0,zeroBanks:0,thresholdRows:0,pureLowThreshold:0,pureHighThreshold:0,acceptedMaskChecks:0,activeOutsideRows:0,probabilityChecks:0,lowerQueryRows:0,lowerMaskChecks:0,coveragePairRows:0,sourceSymmetryRows:0,entropyRows:0,phaseSamples:0},assertions=0;function chk(x,m){assertions++;if(!x)throw Error(m);}
function choose(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-k+i)/BigInt(i);return r;}
const bc=x=>{let n=0;while(x){x&=x-1;n++;}return n;};const ceildiv=(a,b)=>(a+b-1n)/b;
function tail(k,j){let s=0n;for(let i=j+1;i<=k;i++)s+=choose(k,i);return s;}
function cutoff(k,u,v){let r=(1n<<BigInt(k))-1n,H=u*r/v;for(let b=0;b<=k;b++)if(tail(k,b)<=H)return b;throw Error("cutoff");}
function ccut(k,L){for(let c=0;c<=k;c++)if(2n*tail(k,c)<L)return c;throw Error("ccut");}
function gain(A){let G=[0];for(let a of A)G=G.concat(G.map(x=>x+a));return G;}
function ranks(G){let cnt=new Map;for(let g of G)cnt.set(g,(cnt.get(g)||0)+1);let r=0,M=new Map;for(let g of [...cnt.keys()].sort((a,b)=>b-a)){M.set(g,r);r+=cnt.get(g);}return G.map(g=>M.get(g));}
function gcd(a,b){while(b){[a,b]=[b,a%b];}return a;}
function addfrac(a,b,c,d){let g=gcd(b,d),x=a*(d/g)+c*(b/g),y=b*(d/g),z=gcd(x,y);return [x/z,y/z];}
function testWeight(A){
 let d=A.length,n=1<<d,G=gain(A),R=ranks(G),r=R[0],M=0,W=0,k=0;
 I.weightBanks++;for(let i=0;i<d;i++)if(A[i]>0){M|=1<<i;W+=A[i];k++;}
 if(A.includes(0))I.zeroBanks++;if(!r){chk(!k,"zero rank iff no positives");return;}I.positiveBanks++;
 const params=[[1n,2n],[1n,3n],[1n,5n],[1n,11n],[1n,1n<<BigInt(Math.ceil(d/3))],[1n,1n<<BigInt(d)]];
 const tables=Array.from({length:d+1},(_,j)=>choose(d,j));
 for(let [u,v] of params){
  let h=Number(u*BigInt(r)/v),t=Infinity,count=0,L=0,active=new Set,layer=Array(d+1).fill(0),pure=[];
  for(let F=0;F<n;F++)if(R[F]<=h){t=Math.min(t,G[F]);count++;if((F&M)===F){L++;pure.push(F);}active.add(F&~M);layer[bc(F)]++;}
  chk(t>0&&BigInt(count)*v>u*BigInt(r),"true rank threshold");I.thresholdRows++;
  for(let F=0;F<n;F++){chk((R[F]<=h)===(G[F]>=t),"complete score plateau");I.acceptedMaskChecks++;}
  if(2*t<=W){chk(L>=(1<<(k-1)),"pure at least half");I.pureLowThreshold++;}
  else{
   chk(2n*BigInt(L)*v>u*(1n<<BigInt(k)),"pure strict fraction");I.pureHighThreshold++;
   for(let V of active){let pen=-G[V];chk(2*pen<W,"active V penalty strict");
    let pos=0,acc=0;for(let U=M;;U=(U-1)&M){if(G[U|V]>0)pos++;if(R[U|V]<=h){acc++;chk(R[U]<=h,"removing nonpositive accepted");}if(!U)break;}
    chk(pos>=1<<(k-1)&&acc<=L,"per V counting");I.activeOutsideRows++;
   }
  }
  let ld=ceildiv(u*(1n<<BigInt(k-1)),v);if(ld<1n)ld=1n;chk(BigInt(L)>=ld,"pure lower integer");let c=ccut(k,ld),small=pure.filter(F=>bc(F)<=c).length;
  chk(2n*BigInt(small)>=ld,"pure small layer count");
  let mx=0n;for(let j=0;j<=c;j++)if(tables[j]>mx)mx=tables[j];
  let [num,den]=[0n,1n];for(let j=0;j<=d;j++)if(layer[j]){[num,den]=addfrac(num,den,BigInt(layer[j]),BigInt(d+1)*tables[j]);}
  chk(num*2n*BigInt(d+1)*mx>=ld*den,"actual exact layer probability");I.probabilityChecks++;
 }
}
const values=[-5,-2,-1,0,1,2,5];
function enumerate(d,start,A){if(A.length===d){testWeight(A);return;}for(let i=start;i<values.length;i++)enumerate(d,i,[...A,values[i]]);}
for(let d=1;d<=10;d++)enumerate(d,0,[]);
let seed=67239;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
for(let b=0;b<200;b++){let d=6+rnd(5),A=Array.from({length:d},()=>rnd(41)-20);testWeight(A);}
for(let d=1;d<=9;d++){
 let n=1<<d,params=[[1n,2n],[1n,3n],[1n,7n],[1n,1n<<BigInt(Math.ceil(d/2))]];
 for(let k=1;k<=d;k++)for(let [u,v] of params){
  let b=cutoff(k,u,v),cover=new Uint32Array(n),ct=0;chk(b>=Math.ceil(k/2),"cutoff at least half");if(v===2n)chk(b===Math.ceil(k/2),"halving exact cutoff");
  for(let M=1;M<n;M++)if(bc(M)===k){
   let A=Array.from({length:d},(_,i)=>(M>>i)&1?1:-k-1),G=gain(A),R=ranks(G),r=R[0],h=Number(BigInt(r)*u/v);chk(r===2**k-1,"lower exact rank");
   for(let F=0;F<n;F++){let accept=((F&M)===F)&&bc(F)>=b;chk((R[F]<=h)===accept,"lower exact mask range");if(accept)cover[F]++;I.lowerMaskChecks++;}
   I.lowerQueryRows++;ct++;
  }
  chk(BigInt(ct)===choose(d,k),"all M");for(let F=0;F<n;F++){let j=bc(F),expect=j>=b&&j<=k?choose(d-j,k-j):0n;chk(BigInt(cover[F])===expect,"cover exact incidence");I.coveragePairRows++;}
 }
}
for(let d=2;d<=9;d++)for(let b=0;b<20;b++){
 let p=Array.from({length:d},()=>rnd(2)?1:-1),A=Array.from({length:d},()=>rnd(21)-10),q=A.map((a,i)=>-a*p[i]),G=gain(A),S=[];
 for(let F=0;F<1<<d;F++){let y=p.map((z,i)=>(F>>i)&1?-z:z),s=y.reduce((t,z,i)=>t+z*q[i],0),s0=p.reduce((t,z,i)=>t+z*q[i],0);chk(s-s0===2*G[F],"all-source sign transform");}
 I.sourceSymmetryRows++;
}
function log2Big(x){if(x<=0n)throw Error("log");let b=x.toString(2).length,sh=Math.max(0,b-52);return Math.log2(Number(x>>BigInt(sh)))+sh;}
function H(t){return t<=0||t>=1?0:-t*Math.log2(t)-(1-t)*Math.log2(1-t);}
function phase(rho){if(rho>=.5)return {E:1,a:.5,t:1};if(rho>=1/3)return {E:H(rho),a:rho,t:1};if(rho===0)return {E:Math.log2(1.25),a:.4,t:.5};let lo=.5,hi=1;
 for(let j=0;j<70;j++){let t=(lo+hi)/2,g=Math.log(2*(1-t))/Math.log((1-t)/t),f=1/(1+2**(1/g)),a=f/t,r=a*(1-H(t));if(r<rho)lo=t;else hi=t;}
 let t=(lo+hi)/2,g=Math.log(2*(1-t))/Math.log((1-t)/t),f=1/(1+2**(1/g)),a=f/t;return {E:H(f)-a*H(t),a,t};
}
let records=[];
for(let d of [10,20,40,80,160,320])for(let [u,v] of [[0,1],[1,20],[1,10],[1,5],[1,3],[2,5],[1,2],[3,4]]){
 let rho=u/v,e=Math.max(1,Math.ceil(d*u/v)),den=1n<<BigInt(e),maxN=0n,maxD=1n,maxK=0,maxB=0,maxUN=0n,maxUD=1n,maxUK=0;
 // Precompute rows of all binomials and exact suffix tails.
 let rows=Array.from({length:d+1},(_,k)=>Array.from({length:k+1},(_,j)=>choose(k,j)));
 for(let k=1;k<=d;k++){
  let row=rows[k],r=(1n<<BigInt(k))-1n,lim=r/den,b=k,tail=0n;
  while(b>0&&tail+row[b]<=lim){tail+=row[b];b--;}
  chk(tail<=lim&&(b===0||tail+row[b]>lim),"exact entropy cutoff");let N=rows[d][b],D=row[b];if(N*maxD>maxN*D){maxN=N;maxD=D;maxK=k;maxB=b;}
  let L=ceildiv(1n<<BigInt(k-1),den);if(L<1n)L=1n;let c=k,s=0n;
  while(c>0&&2n*(s+row[c])<L){s+=row[c];c--;}
  chk(2n*s<L&&(c===0||2n*(s+row[c])>=L),"exact upper quantile");let UN=2n*BigInt(d+1)*rows[d][Math.min(c,Math.floor(d/2))],UD=L;
  if(UN*maxUD>maxUN*UD){maxUN=UN;maxUD=UD;maxUK=k;}I.entropyRows++;
 }
 let E=phase(rho);
 // The upper probability reciprocal is a conservative lower-probability bound; compare rates only, not observed asymptotic equality at finite d.
 chk(maxN*maxUD<=maxUN*maxD,"compatible conservative upper inverse probability");
 records.push({d,rho,thetaExponent:e,k:maxK,b:maxB,lowerExponent:(log2Big(maxN)-log2Big(maxD))/d,upperInverseProbabilityExponent:Math.min(1,(log2Big(maxUN)-log2Big(maxUD))/d),upperK:maxUK,phase:E});I.phaseSamples++;
}
console.log(JSON.stringify({I,assertions,records},null,2));
