const S=1000000000000000000000000n;
function fl(a,b){let z=a/b;if(a<0n&&a%b)z--;return z}function ce(a,b){return-fl(-a,b)}
function rat(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}return[fl(a*S,b),ce(a*S,b)]}
const I=x=>[x,x],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
function mul(a,b){let P=[a[0]*b[0],a[0]*b[1],a[1]*b[0],a[1]*b[1]].sort((a,b)=>a<b?-1:a>b?1:0);return[fl(P[0],S),ce(P[3],S)]}
function div(a,b){if(b[0]<=0n)throw Error("division nonpositive");let P=[fl(a[0]*S,b[0]),fl(a[0]*S,b[1]),fl(a[1]*S,b[0]),fl(a[1]*S,b[1])],Q=[ce(a[0]*S,b[0]),ce(a[0]*S,b[1]),ce(a[1]*S,b[0]),ce(a[1]*S,b[1])];return[P.reduce((x,y)=>x<y?x:y),Q.reduce((x,y)=>x>y?x:y)]}
function pow(a,n){let r=rat(1);for(let j=0;j<n;j++)r=mul(r,a);return r}
function sum(L){return L.reduce(add,rat(0))}
function scale(a,k){return mul(a,rat(k))}
function logUnit(X,N=36){let z=div(sub(X,rat(1)),add(X,rat(1))),z2=mul(z,z),term=z,Y=rat(0);if(z[0]<-1n||z[1]>S/3n+3n)throw Error("unit log");
 for(let i=0;i<N;i++){Y=add(Y,div(term,rat(2*i+1)));term=mul(term,z2)}
 let lo=scale(Y,2),err=div(scale(term,2),mul(rat(2*N+1),sub(rat(1),z2)));return[lo[0],lo[1]+(err[1]>0n?err[1]:0n)]}
const LOG2=logUnit(rat(2));
function logPoint(x){if(x<=0n)throw Error("log nonpositive");let X=I(x),k=0;while(X[0]<S){X=scale(X,2);k--}while(X[1]>2n*S){X=div(X,rat(2));k++}
 if(X[0]<S||X[1]>2n*S+1n)throw Error("scaling");return add(logUnit(X),scale(LOG2,k))}
function logI(X){return[logPoint(X[0])[0],logPoint(X[1])[1]]}
function expPos(X,N=46){if(X[0]<0n)throw Error("exp neg");let T=rat(1),Y=T;for(let i=1;i<=N;i++){T=div(mul(T,X),rat(i));Y=add(Y,T)}let next=div(mul(T,X),rat(N+1)),ratio=div(X,rat(N+2));if(ratio[1]>=S)throw Error("exp tail");let tail=div(next,sub(rat(1),ratio));return[Y[0],Y[1]+tail[1]]}
const expNeg=X=>div(rat(1),expPos(X));const p=rat(13,25),q=rat(12,25),a=mul(p,q),B=pow(div(q,p),3),c=rat(599,500),P=[rat(0),rat(432,625),rat(36,625),rat(157,625)],f=[rat(0),rat(25,13),rat(25,169),rat(3925,2197)],s0=expNeg(scale(c,3));
const U0=[mul(q,q),a,a,mul(p,p)];
function uvec(r){let z=mul(a,r);return[add(U0[0],z),sub(a,z),sub(a,z),add(U0[3],z)].map(x=>[x[0]<0n?0n:x[0],x[1]<0n?0n:x[1]])}
function info(r){let U=uvec(r);return sum(U.map((x,i)=>x[1]===0n?rat(0):mul(x,logI(div(x,U0[i])))))}

function choose(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
function coeff(M,l){return mul(rat(choose(M,l)**2n,choose(3*M,3*l)),pow(B,l))}
function A(M,r){return add(rat(1),sum(Array.from({length:M},(_,i)=>mul(coeff(M,i+1),pow(r,3*(i+1))))))}
function margin(M,lo,hi,den){return sub(info(rat(lo,den)),mul(rat(4,M),logI(A(M,rat(hi,den)))))[0]}
function convolve(x,y){let v=Array.from({length:x.length+y.length-1},()=>rat(0));for(let i=0;i<x.length;i++)for(let j=0;j<y.length;j++)v[i+j]=add(v[i+j],mul(x[i],y[j]));return v}
function fmt(x){return x.map(z=>z.toString())}

function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t}return a}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]}
const rp=(a,b)=>R(a[0]*b[0],a[1]*b[1]),rr=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),rd=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
function re(a,n){return R(a[0]**BigInt(n),a[1]**BigInt(n))}
function cvExact(x,y){let v=Array.from({length:x.length+y.length-1},()=>R(0));for(let i=0;i<x.length;i++)for(let j=0;j<y.length;j++)v[i+j]=rr(v[i+j],rp(x[i],y[j]));return v}
function exactControl(){
 let pp=R(13,25),qq=R(12,25),aa=rp(pp,qq),bb=re(rd(qq,pp),3),one=R(1),P0=[0,432,36,157].map(x=>R(x,625)),Q0=Array.from({length:4},(_,j)=>rp(R(choose(3,j)),rp(re(pp,j),re(qq,3-j)))),records=[];
 for(let M of [1,2,3,4,5]){let Pm=[one],Qm=[one];for(let k=0;k<M;k++){Pm=cvExact(Pm,P0);Qm=cvExact(Qm,Q0)}let LR=Pm.map((p,i)=>rd(p,Qm[i]));
 for(let y of [-18,-14,-7,0,6,13,19,20]){
 let r=R(y,20),z=rp(aa,r),U=[rr(re(qq,2),z),rr(aa,R(-z[0],z[1])),rr(aa,R(-z[0],z[1])),rr(re(pp,2),z)],N=3*M;
 let powers=U.map(u=>Array.from({length:N+1},(_,j)=>re(u,j))),direct=R(0),cnt=0;
 for(let i=0;i<=N;i++)for(let j=0;j<=N-i;j++)for(let k=0;k<=N-i-j;k++){
 let l=N-i-j-k,mult=choose(N,i)*choose(N-i,j)*choose(N-i-j,k),prob=rp(R(mult),rp(rp(powers[0][i],powers[1][j]),rp(powers[2][k],powers[3][l])));
 direct=rr(direct,rp(prob,rp(LR[k+l],LR[j+l])));cnt++;
 }
 let closed=one;
 for(let l=1;l<=M;l++)closed=rr(closed,rp(R(choose(M,l)**2n,choose(3*M,3*l)),rp(re(bb,l),re(r,3*l))));
 if(direct[0]!==closed[0]||direct[1]!==closed[1])throw Error("direct bag moment differs");
 records.push({M,r:y+"/20",types:cnt,exactMoment:closed.map(v=>v.toString())});
 }}
 return records;
}
function run(){
 let certificate=[];for(let M of [3,4,5]){
 let tiles=[],todo=[[1,2,8],[2,4,8],[4,8,8]],minimum=null,maxDepth=0;
 while(todo.length){let [lo,hi,den]=todo.pop(),mg=margin(M,lo,hi,den);if(mg>0n){tiles.push([lo,hi,den]);minimum=minimum===null||mg<minimum?mg:minimum;maxDepth=Math.max(maxDepth,Math.log2(den));}
 else{if(den>2**26)throw Error("failure "+[M,lo,hi,den]);todo.push([lo*2,lo+hi,den*2],[lo+hi,hi*2,den*2]);}}
 tiles.sort((a,b)=>a[0]/a[2]-b[0]/b[2]);let prev=1,pd=8;
 for(let [lo,hi,den] of tiles){if(prev*den!==pd*lo)throw Error("bad tile cover");prev=hi;pd=den}
 if(prev!==pd)throw Error("bad endpoint");
 let K=sum(Array.from({length:M},(_,i)=>coeff(M,i+1))),low=sub(scale(pow(a,2),8),mul(rat(1,2*M),K));if(low[0]<=0n)throw Error("bad low overlap");
 certificate.push({M,K:fmt(K),lowOverlapGap:fmt(low),tiles:tiles.length,maxDepth,minimumScaledMargin:minimum.toString(),tileList:tiles});
 }
 let Q=Array.from({length:4},(_,j)=>mul(rat(choose(3,j)),mul(pow(p,j),pow(q,3-j)))),H=neg(sum([p,q].map(v=>mul(v,logI(v))))),d=[];
 for(let M of [1,2]){let Pm=M===1?P:convolve(P,P),Qm=M===1?Q:convolve(Q,Q),D=sum(Pm.map((v,i)=>v[1]===0n?rat(0):mul(v,logI(div(v,Qm[i]))))),g=sub(mul(rat(4,M),D),H);if(g[0]<=0n)throw Error("detection gap");d.push({M,D:fmt(D),gap:fmt(g)})}
 return {scale:S.toString(),certificate,entropy:fmt(H),detection:d,exactBagMoments:exactControl()}
}
if(typeof module!=="undefined")module.exports={run};
if(typeof require!=="undefined"&&require.main===module) console.log(JSON.stringify(run(),null,2));
