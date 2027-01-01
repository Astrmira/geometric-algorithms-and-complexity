"use strict";
let assertions=0;function ok(v){if(!v)throw Error("assertion "+assertions);assertions++;}
const sq=x=>x*x,abs=x=>x<0n?-x:x,floorDiv=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b);
function isqrt(x){if(x<2n)return x;let g=1n<<BigInt((x.toString(2).length+1)>>1);while(true){let h=(g+x/g)>>1n;if(h>=g)return g;g=h;}}
function choose(n,k){if(k>n)return 0n;let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n-j+1)/BigInt(j);return x;}
function det(A){const n=A.length;if(!n)return 1n;let a=A.map(x=>x.slice()),z=1n,sg=1n;for(let k=0;k<n-1;k++){if(a[k][k]===0n){let l=k+1;while(l<n&&a[l][k]===0n)l++;if(l===n)return 0n;[a[k],a[l]]=[a[l],a[k]];sg=-sg;}let p=a[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let x=p*a[i][j]-a[i][k]*a[k][j];ok(x%z===0n);a[i][j]=x/z;}for(let i=k+1;i<n;i++)a[i][k]=0n;z=p;}return sg*a[n-1][n-1];}
let determinantCases=0,det0=assertions;
for(let i=0;i<=24;i++)for(let r=0;r<=16;r++){
 let A=Array.from({length:r},(_,l)=>Array.from({length:r},(_,j)=>choose(i+j,l)));
 ok(det(A)===1n);determinantCases++;
}
let detAssertions=assertions-det0;
const m=20,P=8n**BigInt(m),Aden=65536n*P*P,E=P*P*Aden;
function addr(a){let x=0n;for(let i=m-1;i>=0;i--)x=8n*x+BigInt((a>>i)&1);return x;}
function digits(s){
 let x=0,y=0;
 for(let j=0;j<m;j++){
  x=x*2+((s>>j)&1);let bit=0;
  for(let k=j;k<m;k++)if((k&j)===j)bit^=(s>>k)&1;
  y=y*2+bit;
 }
 return[x,y,addr(x),addr(y)];
}
const data=Array.from({length:4096},(_,s)=>digits(s));
ok(new Set(data.map(p=>p[0])).size===data.length);
let alignedChecks=0;
const beforeAligned=assertions;
for(let n=0;n<=8;n++)for(let a=0;a<8;a++){
 let M=1<<n,lo=a*M,hi=lo+M;
 for(let L=0;L<=n;L++)for(let i=0;i<=L;i++){
  let j=L-i,Q=1<<L,C=new Int32Array(Q);
  for(let z=lo;z<hi;z++){let p=data[z],x=p[0]>>(m-i),y=p[1]>>(m-j);C[x*(1<<j)+y]++;}
  for(let c of C){ok(c===M/Q);alignedChecks++;}
 }
}
const alignedAssertions=assertions-beforeAligned;
const fd=(a,b)=>a===b?0:m-31+Math.clz32(a^b);
let rng=0x3e712637;function rnd(max){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return (rng>>>0)%max;}
const report=[];
for(let N of [4,17,31,64,100,137,256,511,1000,4096]){
 let before=assertions,lmax=Math.floor(Math.log2(N)),prefixChecks=0,pathCases=0,pathsTotal=0,traceChecks=0,shellPairs=0;
 for(let L=2;L<=lmax;L++){
  let Q=1<<L,d=L-1,lower=(1<<lmax)/Q,upper=(1<<(lmax+1))/Q,T=8n**BigInt(2*m-L),R=4096n*8n**BigInt(lmax);
  let weights=[],rows=[];
  for(let i=1;i<L;i++){
   let j=L-i,Ny=1<<j,W=new Int32Array(Q),C=new Int32Array(Q),rr=[];
   for(let s=0;s<N;s++){
    let p=data[s],a=p[0]>>(m-i),b=p[1]>>(m-j);C[a*Ny+b]++;
    if((a&1)===(b&1)){let idx=(a^1)*Ny+(b^1),g=(a>>1)*(Ny>>1)+(b>>1);W[idx]++;rr.push(g);}else rr.push(-1);
   }
   for(let c of C){ok(c>=lower&&c<=upper);prefixChecks++;}
   for(let a=0;a<(1<<i);a++)for(let b=0;b<Ny;b++)if((a&1)===(b&1))ok(W[a*Ny+b]===C[(a^1)*Ny+(b^1)]);
   weights[i]=W;rows[i]=rr;
  }
  const physical=(X,Y)=>[X*P*Aden,Y*P*Aden,X*Y*Aden];
  const samplePoints=data.slice(0,N).map(z=>physical(z[2],z[3]));
  // True shell centers approximated by certified dyadic square-root lower.
  const qs=[];
  if(N<=64){for(let x=0;x<Q;x++)for(let y=0;y<Q;y++)qs.push([x,y]);}
  else for(let a=0;a<24;a++)qs.push([rnd(Q),rnd(Q)]);
  for(let [x,y] of qs){
   let sx=x<<(m-L),sy=y<<(m-L),ax=addr(sx),ay=addr(sy),nd=[-ay,-ax,P],K=nd.reduce((r,v)=>r+sq(v),0n);
   let hbits=400,scale=1n<<BigInt(hbits),rootLo=isqrt(K*scale*scale);
   ok(rootLo**2n<=K*scale*scale&&(rootLo+1n)**2n>K*scale*scale);
   let C=nd.map(z=>{
    ok(abs(R*z)*scale*Aden<rootLo*(rootLo+1n));
    let num=R*z*scale*Aden*(4n*P*K)-(4n*ax*ay-5n*T)*z*Aden*rootLo,den=rootLo*4n*P*K;
    return floorDiv(num,den)*P*P;
   });
   ok(600n*8n**BigInt(lmax)<Aden);
   let delta=3n*T*Aden/4n,rin=sq(R*E-delta),rout=sq(R*E+delta);
   for(let s=0;s<N;s++){
    let z=data[s],i=fd(z[0],sx),j=fd(z[1],sy),target=i>0&&j>0&&i+j===L&&((z[0]>sx)===(z[1]>sy)),prod=(z[2]-ax)*(z[3]-ay);
    ok((2n*prod>T&&prod<2n*T)===target);
    let d2=samplePoints[s].reduce((t,v,k)=>t+sq(v-C[k]),0n);ok((d2>rin&&d2<rout)===target);shellPairs++;
   }
  }
  let cap=Math.ceil(Q/8)-1,sets=[[]];for(let s=0;s<12;s++){
   let cnt=cap?(s%2===0?cap:rnd(cap+1)):0,ss=new Set;
   while(ss.size<cnt)ss.add(rnd(N));sets.push([...ss]);
  }
  for(let S of sets){
   pathCases++;
   let mark=Array.from({length:L+1},()=>new Uint8Array(Q)),seen=mark.map(a=>a.slice()),clean=0,dirtyTotal=0;
   for(let b=0;b<Q;b+=2)mark[0][b]=1;
   for(let a=0;a<Q;a+=2)mark[L][a]=1;
   for(let i=1;i<L;i++){
    let j=L-i,Nx=1<<i,Ny=1<<j,dd=new Set;
    for(let s of S)if(rows[i][s]>=0)dd.add(rows[i][s]);
    dirtyTotal+=dd.size;
    for(let a=0;a<Nx;a++)for(let b=0;b<Ny;b++){
     let eq=(a&1)===(b&1),bad=dd.has((a>>1)*(Ny>>1)+(b>>1));
     if(eq!==bad){mark[i][a*Ny+b]=1;if(eq)clean+=weights[i][a*Ny+b];}
    }
   }
   ok(dirtyTotal<=d*S.length);ok(8*clean>d*N);
   let paths=0,sum=0,max=0,best=null;
   function direct(a,y,cnt,all){
    let sx=a<<(m-L),sy=y<<(m-L),ax=addr(sx),ay=addr(sy),ss=new Set(S),hits=0;
    for(let z=0;z<N;z++){
     if(!all&&!ss.has(z))continue;let p=data[z],i=fd(p[0],sx),j=fd(p[1],sy),target=i>0&&j>0&&i+j===L&&((p[0]>sx)===(p[1]>sy)),prod=(p[2]-ax)*(p[3]-ay);
     ok((2n*prod>T&&prod<2n*T)===target);traceChecks++;if(target){ok(!ss.has(z));hits++;}
    }
    if(all)ok(hits===cnt);
   }
   for(let y=0;y<Q;y++)if(mark[0][y]){
    paths++;pathsTotal++;let a=0,b=y,cnt=0;
    for(let i=0;i<=L;i++){
     let Ny=1<<(L-i),idx=a*Ny+b;ok(mark[i][idx]&&!seen[i][idx]);seen[i][idx]=1;
     if(i>0&&i<L&&(a&1)===(b&1))cnt+=weights[i][idx];
     if(i===L)break;
     b>>=1;let z=2*a*(Ny>>1)+b,zz=z+(Ny>>1);ok(mark[i+1][z]+mark[i+1][zz]===1);a=2*a+(mark[i+1][z]?0:1);
    }
    sum+=cnt;if(cnt>max){max=cnt;best=[a,y,cnt];}
    if(N<=100||paths<=4)direct(a,y,cnt,true);else if(S.length<=8)direct(a,y,cnt,false);
   }
   ok(paths===Q/2&&sum===clean);ok(4*Q*max>d*N);
   for(let i=0;i<=L;i++)for(let z=0;z<Q;z++)ok(mark[i][z]===seen[i][z]);
   direct(...best,true);
  }
 }
 report.push({N,levels:lmax-1,prefixChecks,pathCases,pathsTotal,traceChecks,shellPairs,assertions:assertions-before});
}
let th0=assertions,thresholdCases=0;
for(let N=4;N<=20000;N++){
 let n=Math.floor(Math.log2(N)),k=L=>Math.ceil(N*(L-1)/(4*(1<<L)));
 ok((1<<n)>N/2&&(1<<n)<=N);
 ok(4*k(n)>=n-1&&k(n)<=n);
 for(let L=2;L<n;L++){ok(k(L)>=k(L+1)&&k(L)<=2*k(L+1));thresholdCases++;}
}
console.log(JSON.stringify({determinantCases,detAssertions,alignedChecks,alignedAssertions,report,thresholdCases,thresholdAssertions:assertions-th0,assertions}));
