"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));





let assertions=0,traces=0,powers=0,dets=0,negativeGadgets=0;
const ck=p=>{assertions++;if(!p)throw Error("failed")};
const curve=(t,l)=>[add(t,sq(t)),sq(t),add(pow(t,3),mul(l,pow(t,4)))],u=(t,l)=>[O,...curve(t,l)],h=(t,l)=>norm(curve(t,l));
function solve(A,B){let M=A.map((r,i)=>[...r,B[i]]),n=A.length;
for(let j=0;j<n;j++){let k=j;while(k<n&&!M[k][j][0])k++;ck(k<n);[M[j],M[k]]=[M[k],M[j]];let v=M[j][j];M[j]=M[j].map(x=>div(x,v));for(let i=0;i<n;i++)if(i!==j){let t=M[i][j];M[i]=minus(M[i],scale(M[j],t));}}
return M.map(r=>r[n]);}
function det(A){let M=A.map(r=>r.slice()),n=A.length,d=O;for(let j=0;j<n;j++){let k=j;while(k<n&&!M[k][j][0])k++;if(k===n)return Z;if(k!==j){[M[j],M[k]]=[M[k],M[j]];d=neg(d)}let v=M[j][j];d=mul(d,v);for(let i=j+1;i<n;i++)M[i]=minus(M[i],scale(M[j],div(M[i][j],v)));}return d;}
const mid=(a,b)=>div(add(a,b),T);
const l=F(1,2),N=9,P=Array.from({length:N},(_,i)=>F(20+2*i,100000));
for(let mask=0;mask<1<<N;mask++){
let pairs=[],i=0;while(i<N){if(!(mask>>i&1)){i++;continue}let j=i;while(j+1<N&&(mask>>(j+1)&1))j++;
pairs.push(i===0?F(19,100000):mid(P[i-1],P[i]),j===N-1?F(39,100000):mid(P[j],P[j+1]));i=j+1}
if(pairs.length>4)continue;
let cuts=[];for(let j=0;j<4-pairs.length;j++)cuts.push(F(1+j,100000));cuts.push(...pairs);
let coeff=solve(cuts.map(t=>u(t,l)),cuts.map(t=>h(t,l))),c=coeff.slice(1).map(x=>div(x,T)),r2=add(norm(c),coeff[0]);ck(r2[0]>0n);
for(let j=0;j<N;j++){let val=sub(h(P[j],l),dot(coeff,u(P[j],l))),physical=sub(norm(minus(curve(P[j],l),c)),r2);ck(eq(val,physical));ck(val[0]!==0n&&(val[0]<0n)===Boolean(mask>>j&1));powers++}
traces++;
}
for(let l of [F(1,2),F(2)])for(let s=1;s<=32;s++){
let p=Array.from({length:5},(_,i)=>F(2*s+2*i,100000)),cuts=p.slice(0,-1).map((t,i)=>mid(t,p[i+1]));
let D=det(p.map(t=>[...u(t,l),h(t,l)]));ck(D[0]!==0n&&(D[0]>0n)===(l[0]===1n));dets++;
if(l[0]===2n){let a=solve(cuts.map(t=>u(t,l)),cuts.map(t=>h(t,l))),c=a.slice(1).map(x=>div(x,T)),r2=add(norm(c),a[0]);ck(r2[0]>0n);for(let i=0;i<5;i++){let v=sub(norm(minus(curve(p[i],l),c)),r2);ck(v[0]!==0n&&(v[0]<0n)===(i%2===0));powers++}negativeGadgets++}
}
process.stdout.write(JSON.stringify({assertions,traces,powers,dets,negativeGadgets})+"\n");