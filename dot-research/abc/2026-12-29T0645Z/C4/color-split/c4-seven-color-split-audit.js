"use strict";
// Independent point-evaluation / inverse-collocation verifier. Accepts trees from the JSON output.
function audit(result){
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},lc=(a,b)=>a/gcd(a,b)*b;
 const R=(p,q=1n)=>{p=BigInt(p);q=BigInt(q);if(!q)throw Error('divide by zero');if(q<0n){p=-p;q=-q}let d=gcd(p,q);return [p/d,q/d]};
 const A=(x,y)=>R(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),S=(x,y)=>R(x[0]*y[1]-y[0]*x[1],x[1]*y[1]),T=(x,y)=>R(x[0]*y[0],x[1]*y[1]),M=(...v)=>v.reduce(T),V=(x,y)=>R(x[0]*y[1],x[1]*y[0]),sq=x=>M(x,x),o=R(1),two=R(2),z=R(0);
 const assert=(ok,s)=>{if(!ok)throw Error(s)},bin=(n,i)=>{let c=1n;for(let k=1;k<=i;k++)c=c*BigInt(n+1-k)/BigInt(k);return c};
 function point(g,x,y,z,w,keep){
   let K=sq(g),h=V(K,S(K,o)),C=A(h,M(x,S(K,h))),s=A(h,M(y,S(C,h))),r=A(o,M(z,S(V(M(S(K,o),s),K),o))),J=A(o,M(w,S(r,o))),D=M(two,s,S(M(K,S(K,o),s),M(S(sq(K),o),r)));
   let T0=keep?S(A(r,M(J,S(C,two))),M(two,C)):S(M(S(r,two),C),J);
   let N=M(r,S(A(A(M(J,s,s),M(r,C)),M(K,S(r,J),s,S(s,r))),M(K,s,S(M(S(K,o),s),M(K,r)),T0)));
   let P=S(M(sq(S(K,o)),sq(N)),M(r,J,sq(D),S(M(sq(S(K,o)),C),M(K,sq(S(C,o))))));return [N,P];
 }
 function splitPoint(g,x,y,z,w,left){
  const K=sq(g),kap=left?o:R(2,9),omega=left?o:K,delta=left?sq(K):K;
  const h=V(A(K,kap),S(K,o)),C=A(h,M(x,S(K,h))),s=A(h,M(y,S(C,h))),r=A(o,M(z,S(V(S(M(S(K,o),s),kap),K),o))),J=A(o,M(w,S(r,o))),q=A(r,kap);
  const A0=S(S(M(S(K,o),s),M(K,r)),kap),D=M(two,s,A(M(K,A0),M(omega,q)));
  const T0=S(A(r,M(J,S(C,two))),M(two,C));
  const N=S(A(M(omega,A(M(q,J,s,s),M(q,r,C))),M(delta,S(r,J),q,s,S(s,r))),M(K,r,s,A0,T0));
  const P=S(M(sq(S(K,o)),sq(N)),M(r,J,sq(D),S(M(sq(S(K,o)),C),M(K,sq(S(C,o))))));return [N,P];
 }
 function inverse(d){
   const n=d+1,X=Array.from({length:n},(_,j)=>Array.from({length:2*n},(_,i)=>i<n?R(bin(d,i)*BigInt(j)**BigInt(i)*BigInt(d-j)**BigInt(d-i),BigInt(d)**BigInt(d)):R(i-n===j?1:0)));
   for(let i=0;i<n;i++){let p=i;while(!X[p][i][0])p++;[X[p],X[i]]=[X[i],X[p]];let v=X[i][i];X[i]=X[i].map(e=>V(e,v));for(let j=0;j<n;j++)if(i!==j){let q=X[j][i];X[j]=X[j].map((e,k)=>S(e,T(q,X[i][k])))}}
   let den=1n;for(const row of X)for(const e of row.slice(n))den=lc(den,e[1]);return {I:X.map(row=>row.slice(n).map(([p,q])=>p*(den/q))),den};
 }
 const G=R(53,25);function one(deg,tree,k,mode){
   let n=deg.map(x=>x+1),L=[n[1]*n[2]*n[3],n[2]*n[3],n[3],1],len=n[0]*L[0],D=1n,vals=[];
   for(let j=0;j<len;j++){let coords=deg.map((d,i)=>R(Math.floor(j/L[i])%n[i],d)),v=(mode===null?point(G,...coords,true):splitPoint(G,...coords,mode))[k];D=lc(D,v[1]);vals.push(v)}
   let data=vals.map(([p,q])=>p*(D/q));let lines=(i,f)=>{for(let B=0;B<len;B+=n[i]*L[i])for(let j=0;j<L[i];j++)f(B+j,L[i])};
   for(let i=0;i<4;i++){let {I,den}=inverse(deg[i]);let x=Array(len);lines(i,(a,s)=>{for(let j=0;j<n[i];j++){let v=0n;for(let l=0;l<n[i];l++)v+=I[j][l]*data[a+l*s];x[a+j*s]=v}});data=x;D*=den}
   let bounds=null,count=0;function walk(rows,cur,d){if(cur==='L'){let low=rows.reduce((s,v)=>s<v?s:v);assert(low>0n,'Bernstein coefficient not positive');count++;if(!bounds||low*bounds[1]<bounds[0]*d)bounds=R(low,d);return}
    let [i,left,right]=cur,h=deg[i],lrows=Array(len),rrows=Array(len);lines(i,(a,s)=>{let ar=Array.from({length:h+1},(_,j)=>rows[a+j*s]);for(let j=0;j<=h;j++){let v=0n,w=0n;for(let u=0;u<=j;u++){const b=bin(j,u);v+=b*ar[u];w+=b*ar[h-u]}lrows[a+j*s]=v*2n**BigInt(h-j);rrows[a+(h-j)*s]=w*2n**BigInt(h-j)}});walk(lrows,left,d*2n**BigInt(h));walk(rrows,right,d*2n**BigInt(h))}
   walk(data,tree,D);return {gridPoints:len,leaves:count,minimum:bounds.map(String)}
 }
 const tests=[['oldN',result.old.N,0,null],['leftN',result.left.N,0,true],['leftP',result.left.P,1,true],['rightN',result.right.N,0,false],['rightP',result.right.P,1,false]];
 const out={};for(const [n,res,k,mode] of tests){const a=one(res.degs,res.tree,k,mode);assert(JSON.stringify(a.minimum)===JSON.stringify(res.lower),'minimum mismatch '+n);out[n]=a}
 // Independent inverse-collocation on the quartic E/C bound.
 const I=inverse(4),values=[];for(let j=0;j<=4;j++){const C=A(R(2),T(R(5,2),R(j,4)));values.push(A(S(M(sq(C),sq(S(R(3),M(R(7,9),S(C,o))))),M(R(4),C)),M(R(72,49),sq(S(C,o)))))}
 const coefficients=I.I.map(row=>row.reduce((v,p,j)=>A(v,T(R(p,I.den),values[j])),R(0)));assert(coefficients.every(v=>v[0]>0n),'quartic nonpositive');out.EratioQuartic=coefficients.map(v=>v.map(String));return out;
}
if(typeof module!=="undefined"&&typeof require!=="undefined"&&require.main===module)console.log(JSON.stringify(audit(JSON.parse(require("fs").readFileSync(process.argv[2]||"c4-seven-color-split-result.json","utf8"))),null,2));
