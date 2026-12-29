function determinantBoxBank(Praw){
 const P=Praw.map(p=>p.map(BigInt)),n=P.length,V=Array.from({length:n},(_,i)=>i),abs=x=>x<0n?-x:x,bit=q=>q.reduce((s,i)=>s|1<<i,0),ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r},perms=(n)=>{let r=[];function f(a,S){if(S.length===n){let p=S.reduce((s,x,i)=>s+S.slice(i+1).filter(y=>y<x).length,0);r.push([S.slice(),p%2?-1n:1n]);return}for(let j=0;j<n;j++)if(!(a&1<<j)){S.push(j);f(a|1<<j,S);S.pop()}}f(0,[]);return r},per={2:perms(2),3:perms(3),4:perms(4)},pop=m=>{let c=0;for(;m;m&=m-1)c++;return c},Q=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),l1=P.map(p=>p.reduce((s,x)=>s+abs(x),0n));
 const det=A=>per[A.length].reduce((s,[q,t])=>s+t*q.reduce((p,j,i)=>p*A[i][j],1n),0n);
 let out=[];
 for(let d of [3,4])for(let A of ch(V,d+1)){
  let M=A.slice(1).map(i=>P[i].map((x,k)=>x-P[A[0]][k]).concat(d===4?[Q[i]-Q[A[0]]]:[])),value=det(M),sign=d%2?-1n:1n;value*=sign;if(!value)throw Error("non GP");
  let cof=M.map((r,i)=>r.map((x,j)=>((i+j)%2?-1n:1n)*det(M.filter((_,k)=>k!==i).map(v=>v.filter((_,l)=>l!==j))))),grad=new Array(3*n).fill(0n),L=new Array(d).fill(null).map((_,i)=>new Array(d).fill(2n));
  for(let i=0;i<d;i++){let v=A[i+1],a=A[0];if(d===4)L[i][3]=2n*(l1[v]+l1[a]);for(let k=0;k<3;k++){grad[3*v+k]+=sign*(cof[i][k]+(d===4?2n*P[v][k]*cof[i][3]:0n));grad[3*a+k]-=sign*(cof[i][k]+(d===4?2n*P[a][k]*cof[i][3]:0n))}}
  let rem=new Array(d+2).fill(0n);
  for(let [perm,sg]of per[d]){
   for(let m=1;m<(1<<d);m++){
    let k=pop(m),qsel=d===4&&!!(m&8);
    if(k>=2){let prod=1n;for(let i=0;i<d;i++){let j=perm[i];prod*=m&1<<j?L[i][j]:abs(M[i][j])}rem[k]+=prod}
    if(qsel){let prod=1n;for(let i=0;i<d;i++){let j=perm[i];prod*=m&1<<j?(j===3?3n:L[i][j]):abs(M[i][j])}rem[k+1]+=prod}
   }
  }
  let gradL1=grad.reduce((s,x)=>s+abs(x),0n);
  out.push({d,A,mask:bit(A),value,grad,gradL1,rem})
 }
 return out;
}
function tightRowRemainders(Praw,records){
 const P=Praw.map(p=>p.map(BigInt)),abs=x=>x<0n?-x:x,perms=n=>{let r=[];function f(a,S){if(S.length===n){let p=S.reduce((s,x,i)=>s+S.slice(i+1).filter(y=>y<x).length,0);r.push([S.slice(),p%2?-1n:1n]);return}for(let j=0;j<n;j++)if(!(a&1<<j)){S.push(j);f(a|1<<j,S);S.pop()}}f(0,[]);return r},ch=(V,k)=>{let r=[];function f(i,S){if(S.length===k){r.push(S.slice());return}for(let j=i;j<=V.length-(k-S.length);j++){S.push(V[j]);f(j+1,S);S.pop()}}f(0,[]);return r},per=Array.from({length:6},(_,i)=>perms(i)),det=A=>per[A.length].reduce((s,[q,t])=>s+t*q.reduce((p,j,i)=>p*A[i][j],1n),0n),q=P.map(p=>p.reduce((s,x)=>s+x*x,0n)),L=P.map(p=>p.reduce((s,x)=>s+abs(x),0n));
 let out=[],improved=0,stats={minorDet:0,rowTerms:0};
 for(let a of records){let d=a.d,ids=Array.from({length:d+1},(_,i)=>i),cols=ids.slice(0,d),M=a.A.map(i=>P[i].concat(d===4?[q[i],1n]:[1n])),rem=new Array(d+2).fill(0n);
  let actual=det(M);stats.minorDet++;if(actual!==BigInt(a.value))throw Error("difference determinant sign");
  for(let k=1;k<=d;k++)for(let J of ch(ids,k))for(let K of ch(cols,k)){
   let qi=K.indexOf(3);if(k===1&&(d===3||qi<0))continue;let rest=ids.filter(i=>!J.includes(i)),other=ids.filter(i=>!K.includes(i)),minor=abs(det(rest.map(i=>other.map(j=>M[i][j]))));stats.minorDet++;if(!minor)continue;
   for(let [perm,sg]of per[k]){stats.rowTerms++;let prod=minor,qrow=-1;for(let i=0;i<k;i++){let col=K[perm[i]];if(d===4&&col===3){qrow=J[i];prod*=2n*L[a.A[qrow]]}}if(k>=2)rem[k]+=prod;if(qrow>=0)rem[k+1]+=3n*minor}
  }
  let old=a.rem.map(BigInt),tight=rem.map((x,j)=>x<old[j]?x:old[j]);if(tight.some((x,j)=>x<old[j]))improved++;out.push({...a,rem:tight.map(String),rawRowRem:rem.map(String)});
 }
 return {out,improved,stats};
}
function verifyTaylorDirections(Praw,records,tightRecords){
 const P=Praw.map(p=>p.map(BigInt)),n=P.length,D=200000n,abs=x=>x<0n?-x:x,perms=n=>{let r=[];function f(m,a){if(a.length===n){let p=a.reduce((s,x,i)=>s+a.slice(i+1).filter(y=>y<x).length,0);r.push([a.slice(),p%2?-1n:1n]);return}for(let j=0;j<n;j++)if(!(m&1<<j)){a.push(j);f(m|1<<j,a);a.pop()}}f(0,[]);return r},det=A=>{A=A.map(r=>r.slice());let s=1n,b=1n;for(let k=0;k<A.length-1;k++){let j=k;while(j<A.length&&!A[j][k])j++;if(j===A.length)return 0n;if(j!==k){[A[j],A[k]]=[A[k],A[j]];s=-s}let p=A[k][k];for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){let q=p*A[i][j]-A[i][k]*A[k][j];if(q%b)throw Error("nonexact");A[i][j]=q/b}for(let i=k+1;i<A.length;i++)A[i][k]=0n;b=p}return s*A[A.length-1][A.length-1]},fac=[1n,1n,2n,6n,24n,120n],fall=[[1n]];for(let j=1;j<=5;j++){let prev=fall[j-1],v=new Array(j+1).fill(0n);for(let k=0;k<prev.length;k++){v[k]-=BigInt(j-1)*prev[k];v[k+1]+=prev[k]}fall.push(v)}
 let seed=23463,rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(seed%400001)-D},dirs=[new Array(48).fill(D),Array.from({length:48},(_,i)=>i%2?D:-D),Array.from({length:48},(_,i)=>i<3?D:0n),Array.from({length:48},rand),Array.from({length:48},rand)];
 let stats={directions:dirs.length,determinants:0,polynomialCoefficients:0,gradientChecks:0,remainderChecks:0};
 for(let d of dirs){let PP=Array.from({length:6},(_,t)=>P.map((p,i)=>p.map((x,k)=>x+BigInt(t)*d[3*i+k])));
  let mats=PP.map(X=>({o:X.map(p=>p.concat([1n])),l:X.map(p=>p.concat([p.reduce((s,x)=>s+x*x,0n),1n]))}));
  for(let i=0;i<records.length;i++){let a=records[i],v=mats.map(x=>det(a.A.map(j=>a.d===3?x.o[j]:x.l[j])));stats.determinants+=6;let dif=[];while(v.length){dif.push(v[0]);v=v.slice(1).map((x,k)=>x-v[k])}let coef=new Array(6).fill(0n);for(let j=0;j<=5;j++)for(let k=0;k<=j;k++)coef[k]+=dif[j]*fall[j][k]*(120n/fac[j]);coef=coef.map(x=>{if(x%120n)throw Error("nonintegral polynomial");return x/120n});stats.polynomialCoefficients+=6;
   if(coef[0]!==BigInt(a.value)||coef[1]!==a.grad.reduce((s,x,k)=>s+BigInt(x)*d[k],0n))throw Error("Taylor constant/gradient");stats.gradientChecks++;for(let k=2;k<=5;k++){let z=abs(coef[k]),r=BigInt(a.rem[k]||0)*D**BigInt(k),s=BigInt(tightRecords[i].rawRowRem[k]||0)*D**BigInt(k);if(z>r||z>s)throw Error("Taylor remainder");stats.remainderChecks+=2}
  }
 }
return stats;
}
// node independent-taylor.js input.json
const input=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8')),R=determinantBoxBank(input.P).map(a=>({...a,value:String(a.value),grad:a.grad.map(String),gradL1:String(a.gradL1),rem:a.rem.map(String)})),T=tightRowRemainders(input.P,R);console.log(JSON.stringify({tightStats:T.stats,...verifyTaylorDirections(input.P,R,T.out)},null,2));
