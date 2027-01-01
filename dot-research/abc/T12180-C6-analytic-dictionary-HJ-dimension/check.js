"use strict";
const A=(x,m)=>{if(!x)throw Error(m)},abs=x=>x<0n?-x:x;
let rng=88675123n;function rnd(){rng=(rng*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);return rng;}
function words(base,n){let b=base**n;return Array.from({length:b},(_,z)=>{let a=Array(n);for(let i=0;i<n;i++){a[i]=z%base;z=Math.floor(z/base)}return a;});}
function det(M){let a=M.map(r=>r.slice()),n=a.length,p=1n,s=1n;if(!n)return 1n;for(let i=0;i<n-1;i++){if(!a[i][i]){let j=i+1;while(j<n&&!a[j][i])j++;if(j===n)return 0n;[a[i],a[j]]=[a[j],a[i]];s=-s;}let v=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++){let z=a[j][k]*v-a[j][i]*a[i][k];A(!(z%p),"Bareiss exact");a[j][k]=z/p;}for(let j=i+1;j<n;j++)a[j][i]=0n;p=v;}return s*a[n-1][n-1];}
let stats={sourceBanks:[],sourcePointCount:0,lineCount:0,carrierChecks:0,approxProgressions:0,approxCoordinates:0,wronskians:0,hermiteMinors:0,momentPairWitness:0};
for(let q of [2,3,4,5])for(let m of [1,2]){
 let n=2*m,D=BigInt(m)*1000000000000n,V=Array.from({length:n},(_,i)=>[(i<m?D/BigInt(m):0n)+1n+rnd()%1000000000n,(i>=m?D/BigInt(m):0n)+1n+rnd()%1000000000n]);
 for(let i=0;i<n;i++){let dx=V[i][0]-(i<m?D/BigInt(m):0n),dy=V[i][1]-(i>=m?D/BigInt(m):0n);A((dx*dx+dy*dy)*BigInt(m)**6n<D*D,"rational small perturb");}
 let W=words(q,n).map(z=>z.map(i=>i+1)),P=W.map(z=>[0,1].map(j=>z.reduce((s,t,i)=>s+BigInt(t)*V[i][j],0n)));
 A(new Set(P.map(p=>String(p[0]))).size===P.length,"distinct x");
 let from=new Map(W.map((w,i)=>[w.join(","),i])),lines=words(q+1,n).filter(w=>w.includes(0));
 for(let l of lines){
  let c=[0n,0n],v=[0n,0n];for(let i=0;i<n;i++)for(let j=0;j<2;j++)if(l[i])c[j]+=BigInt(l[i])*V[i][j];else v[j]+=V[i][j];
  let ids=new Set(Array.from({length:q},(_,a)=>from.get(l.map(x=>x||a+1).join(","))));A(ids.size===q&&v[0]>0n,"line exact labels");
  for(let z=0;z<P.length;z++){let f=(P[z][0]-c[0])*v[1]-(P[z][1]-c[1])*v[0];A((!f)===ids.has(z),"carrier no extra label");stats.carrierChecks++;
   if(q===2){let [a,b]=[...ids].map(i=>P[i][0]),t=P[z][0],value=(t-a)**2n*(t-b)**2n;A((!value)===ids.has(z),"moment pair exact");stats.momentPairWitness++;}
  }
 }
 stats.sourceBanks.push({q,m,points:P.length,lines:lines.length,D:String(D),V:V.map(v=>v.map(String))});stats.sourcePointCount+=P.length;stats.lineCount+=lines.length;
}
let B=12800n;
function near(a,b){return (2n*a+b)/(2n*b);}
for(let q of [3,4,5,7])for(let m0 of [512,1024,3200])for(let z=0;z<80;z++){
 let m=BigInt(m0),Q=BigInt(q),c=(Q+1n)*B/2n,
 p=[c+BigInt((z*17)%81-40)*(Q-1n),c+BigInt((z*31)%81-40)*(Q-1n)],
 v=[54n+BigInt((z*11)%48),55n+BigInt((z*23)%56)];
 for(let j=0;j<2;j++){
  A(8n*abs(p[j]-c)<(Q-1n)*B&&16n*v[j]<B,"target open step");
  A(8n*abs(p[j]+(Q-1n)*v[j]-c)<(Q-1n)*B,"whole AP inside central U");
  let r=near(m*v[j],B),s=near(m*(p[j]-v[j]),B);A(r>=1n&&r<m&&s>=m-r&&s<=Q*(m-r),"achievable wildcard and fixed sum");
  let left=s-(m-r),filled=0n;for(let k=0n;k<m-r;k++){let t=left<Q-1n?left:Q-1n;filled+=1n+t;left-=t;}A(left===0n&&filled===s,"actual digit filling");
  for(let t=1n;t<=Q;t++){let err=abs(B*(s+t*r)-m*(p[j]+(t-1n)*v[j]));A(2n*err<=B*(Q+1n),"rounding error <=(q+1)/(2m)");stats.approxCoordinates++;}
 }stats.approxProgressions++;
}
for(let L=1;L<=5;L++)for(let z=0;z<100;z++){let M=Array.from({length:L},(_,i)=>BigInt(i*4+(z+i*i)%4));let F=Array.from({length:L},(_,k)=>M.map(m=>{let p=1n;for(let j=0;j<k;j++)p*=m-BigInt(j);return p;})),out=1n;for(let i=0;i<L;i++)for(let j=i+1;j<L;j++)out*=M[j]-M[i];A(det(F)===out&&out>0n,"Wronskian homogeneous leading Vandermonde");stats.wronskians++;}
for(let L=1;L<=5;L++)for(let z=0;z<100;z++){let M=[];for(let j=0;M.length<L;j++){let a=BigInt(z+3*j+1);M.push(Array.from({length:L},(_,k)=>a**BigInt(k)));if(M.length<L)M.push(Array.from({length:L},(_,k)=>k?BigInt(k)*a**BigInt(k-1):0n));}A(det(M)!==0n,"confluent Hermite rank");stats.hermiteMinors++;}
console.log(JSON.stringify(stats,null,2));
