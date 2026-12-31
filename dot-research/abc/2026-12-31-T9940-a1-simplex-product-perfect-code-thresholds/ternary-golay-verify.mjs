
const I={codewords:0,minWeight:99,leaders:0,designCosets:0,labeledBlocks:0,labeledIncidences:0,labeledReplication:0,weightedBanks:0,weightedCosets:0,directMinima:0,radialRows:0,balancedRows:0,branchRows:0,thresholdSideRows:0},records=[];let assertions=0;function chk(x,m){assertions++;if(!x)throw Error(m);}
const d=11,t=2,g=[2,0,1,2,1,1],MOD=x=>((x%3)+3)%3,T=Array.from({length:12},(_,i)=>3**i);
function decode(x,len=d){let A=[];for(let i=0;i<len;i++){A.push(x%3);x=Math.floor(x/3);}return A;}
function encode(A){return A.reduce((s,x,i)=>s+x*T[i],0);}
function addWord(a,b,len=d){let A=decode(a,len),B=decode(b,len);return encode(A.map((x,i)=>(x+B[i])%3));}
function negWord(a,len=d){return encode(decode(a,len).map(x=>MOD(-x)));}
function mulPoly(A,B){let C=Array(A.length+B.length-1).fill(0);for(let i=0;i<A.length;i++)for(let j=0;j<B.length;j++)C[i+j]=(C[i+j]+A[i]*B[j])%3;return C;}
function rem(A){let B=A.slice();for(let i=B.length-1;i>=5;i--)if(B[i]){let c=B[i];for(let j=0;j<=5;j++)B[i-5+j]=MOD(B[i-5+j]-c*g[j]);}return encode(B.slice(0,5));}
let C=[],hist=new Map;for(let m=0;m<3**6;m++){let A=mulPoly(decode(m,6),g),w=A.filter(Boolean).length;chk(rem(A)===0,"actual GF3 polynomial product");if(m)I.minWeight=Math.min(I.minWeight,w);hist.set(w,(hist.get(w)||0)+1);C.push(A);I.codewords++;}
chk(new Set(C.map(encode)).size===729&&I.minWeight===5,"ternary code exact parameters");
let leaders=new Array(3**5);
function labeled(A,k,fn,start=0,word=0){if(!k){fn(word);return;}for(let i=start;i<=A.length-k;i++)for(let v of [1,2])labeled(A,k-1,fn,i+1,word+v*T[A[i]]);}
const coords=Array.from({length:d},(_,i)=>i);
for(let k=0;k<=2;k++)labeled(coords,k,word=>{let A=decode(word),s=rem(A);chk(leaders[s]===undefined,"ternary unique leader");leaders[s]=A;I.leaders++;});
chk(leaders.every(A=>A!==undefined),"all ternary syndromes covered");
for(let s=1;s<leaders.length;s++){
 let e=leaders[s],inside=coords.filter(i=>e[i]),out=coords.filter(i=>!e[i]),k=inside.length,ell=t-k+1,L=2*t-k+1,count=new Map,repl=Array.from({length:d},()=>[0,0,0]),blocks=0;
 for(let c of C){let F=c.map((x,i)=>MOD(x-e[i])),B0=inside.filter(i=>F[i]),O=out.filter(i=>F[i]);
   if(B0.length===0&&O.length===L){
    blocks++;I.labeledBlocks++;for(let i of O)repl[i][F[i]]++;
    function subs(k,start=0,w=0){if(!k){count.set(w,(count.get(w)||0)+1);I.labeledIncidences++;return;}for(let j=start;j<=O.length-k;j++){let i=O[j];subs(k-1,j+1,w+F[i]*T[i]);}}
    subs(ell);
   }
 }
 let n=0;labeled(out,ell,word=>{chk(count.get(word)===1,"exact labeled Steiner block uniqueness");n++;});chk(count.size===n,"complete labeled block family");
 chk(blocks===(k===1?30:6),"ternary design block count");for(let i of out)for(let a of [1,2]){chk(repl[i][a]===(k===1?6:1),"regular labeled incidence");I.labeledReplication++;}
 I.designCosets++;
}
const B=BigInt;function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n;}
function q(a,b=1n){a=B(a);b=B(b);if(b<0n){a=-a;b=-b;}let g=gcd(a,b);return[a/g,b/g];}
const Z=q(0),O=q(1);function add(a,b){return q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);}function sub(a,b){return q(a[0]*b[1]-a[1]*b[0],a[1]*b[1]);}function mul(a,b){return q(a[0]*b[0],a[1]*b[1]);}function div(a,b){return q(a[0]*b[1],a[1]*b[0]);}function cmp(a,b){let z=a[0]*b[1]-a[1]*b[0];return z>0n?1:z<0n?-1:0;}
const thresholdCmp=delta=>cmp(mul(mul(q(506),delta),mul(q(506),delta)),mul(q(23),mul(add(mul(q(99),delta),q(6)),add(mul(q(99),delta),q(6)))));
// thresholdCmp uses positive squaring: δ ? exact 6√23/[11(46−9√23)].
let seed=84963;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
const syn=coords.map(i=>[0,rem(decode(T[i])),rem(decode(2*T[i]))]);
let SA=Array.from({length:243},(_,i)=>Array.from({length:243},(_,j)=>addWord(i,j,5)));
const SN=Array.from({length:243},(_,i)=>negWord(i,5));
function minDP(w){let D=new Float64Array(243).fill(Infinity);D[0]=0;for(let i=0;i<d;i++){let N=D.slice();for(let s=0;s<243;s++)for(let a=1;a<=2;a++){let t=SA[s][syn[i][a]],c=D[s]+w[i][a];if(c<N[t])N[t]=c;}D=N;}return D;}
function cost(w,F){return F.reduce((s,a,i)=>s+w[i][a],0);}
function metrics(w,z){let W=w.reduce((s,a)=>s+a[1]+a[2],0),Q=w.reduce((s,a)=>s+a[1]*a[1]-a[1]*a[2]+a[2]*a[2],0);chk(6*z<=W,"Golay ternary minimum <= one sixth");return {W,Q,R:q(3*z*(W-3*z),d*Q)};}
function radial(w,z,delta){let {W,Q}=metrics(w,z),h=q(W,3),g=q(W-3*z,3),A=mul(delta,q(4*Q,9)),disc=sub(mul(h,h),mul(A,q(d)));if(cmp(disc,Z)<=0)return true;let v=sub(mul(q(2),g),h),safe=cmp(v,Z)>=0&&cmp(mul(v,v),disc)>=0,a=div(h,A);if(cmp(g,Z)>0){let b=div(q(d),mul(q(2),g));if(cmp(a,b)>0)a=b;}let val=add(sub(mul(A,mul(a,a)),mul(q(2),mul(h,a))),q(d));chk(safe===(cmp(val,Z)>=0),"ternary actual radial comparison");I.radialRows++;return safe;}
const below=q(9218,10000),above=q(922,1000);chk(thresholdCmp(below)<0&&thresholdCmp(above)>0,"threshold rational bracket");
for(let b=0;b<120;b++){
 let w=coords.map(i=>b<80?[0,rnd(51),rnd(51)]:[0,10+rnd(5),10+rnd(5)]),D=minDP(w);I.weightedBanks++;
 for(let s=1;s<243;s++){let e=leaders[s],I0=coords.filter(i=>e[i]),k=I0.length,L=2*t-k+1,x=I0.reduce((z,i)=>z+w[i][MOD(-e[i])],0),Y=coords.filter(i=>!e[i]).reduce((z,i)=>z+w[i][1]+w[i][2],0),z=D[SN[s]];
  chk(z<=x&&z*2*(d-k)<=L*Y,"ternary labeled design weighted bound");let R=metrics(w,z).R;chk(thresholdCmp(R)<=0&&radial(w,z,above),"actual arbitrary ternary weighted threshold");I.weightedCosets++;
  if(s%19===b%19){let z0=Infinity;for(let c of C)z0=Math.min(z0,cost(w,c.map((a,i)=>MOD(a-e[i]))));chk(z0===z,"actual direct code min vs syndrome DP");I.directMinima++;}
 }
}
for(let k of [1,2]){
 let n0=d-k,L=2*t-k+1,e=coords.map(i=>i<k?1:0),s=rem(e);chk(leaders[s].join()==e.join(),"balanced leader actual");
 let D0=4*n0+k,m0=q(k,2*d),m1=q(2*L,4*n0+k+3*L),mmax=q(L,2*n0+L);
 let pts=[m0,q(1,8),q(128,1000),q(114,1000),m1,mmax].filter(m=>cmp(m,m0)>=0&&cmp(m,mmax)<=0);
 for(let m of pts){let Y0=div(mul(q(2*n0),sub(q(2),mul(q(3),m))),q(D0)),Ymin=mul(q(2*n0,L),m),Y=cmp(Y0,Ymin)>=0?Y0:Ymin,Z0=sub(sub(O,m),Y);
  let a=div(m,q(k)),b=div(Z0,q(k)),c=div(Y,q(2*n0)),scale=[a,b,c].reduce((s,x)=>s*x[1]/gcd(s,x[1]),1n),A=Number(a[0]*scale/a[1]),B0=Number(b[0]*scale/b[1]),C0=Number(c[0]*scale/c[1]);
  let w=coords.map(i=>i<k?[0,B0,A]:[0,C0,C0]),D=minDP(w),z=D[SN[s]],expected=Math.min(k*A,L*C0);chk(z===expected,"balanced ternary label optimum exact");
  let Qactual=q(k*(A*A-A*B0+B0*B0)+n0*C0*C0,scale*scale),Qpred;
  if(cmp(m,m1)<=0)Qpred=div(add(sub(O,mul(q(3),m)),mul(q(3*d,k),mul(m,m))),q(D0));
  else if(k===1)Qpred=add(sub(O,mul(q(13),m)),mul(q(349,8),mul(m,m)));
  else Qpred=div(add(sub(O,mul(q(15),m)),mul(q(59),mul(m,m))),q(2));
  chk(cmp(Qactual,Qpred)===0,"two branch exact quadratic");I.branchRows++;
  let R=metrics(w,z).R,flags=[below,above].map(delta=>{let a=radial(w,z,delta);chk(a===(cmp(delta,R)>=0),"balanced actual threshold side");return a;});
  if(k===2&&cmp(m,q(128,1000))===0){chk(flags.join()==="false,true","rational near exact threshold witness");I.thresholdSideRows++;}
  records.push({k,m:m.map(String),Q:Qactual.map(String),R:R.map(String),flags});I.balancedRows++;
 }
}

// Every actual coset of weight 2 gets the same balanced near-threshold real direction;
// leader-specific labels are assigned independently, with exact perturbation checks.
for(let s=1;s<243;s++){
 let e=leaders[s],k=e.filter(Boolean).length;if(k!==2)continue;
 // m=128/1000, Y=6m, Z=1-7m, hence inside leader/other and outside alt weights 192,156,128 on common scale 3000.
 let w=coords.map(i=>{if(!e[i])return [0,128,128];let a=[0,156,156];a[MOD(-e[i])]=192;return a;});
 let D=minDP(w),z=D[SN[s]];chk(z===384,"actual coset balanced minimum");chk(!radial(w,z,below)&&radial(w,z,above),"all actual cosets near-threshold radial failure/pass");I.allCosetThresholdRows=(I.allCosetThresholdRows||0)+1;
}
console.log(JSON.stringify({I,assertions,hist:[...hist.entries()].sort((a,b)=>a[0]-b[0]),records},null,2));
