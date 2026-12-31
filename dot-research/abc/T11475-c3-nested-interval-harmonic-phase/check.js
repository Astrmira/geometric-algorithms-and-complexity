"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));




let maxerrs=[Z,Z,Z,Z];function errRatio(i,e,t){let q=div(abs(e),sq(t)); if(lt(maxerrs[i],q))maxerrs[i]=q;}

let counter={assertions:0,phaseSizes:0,paretoTypes:0,lpPivots:0,exactPrimalDualChecks:0,harmonicCapacityBanks:0,harmonicStageChecks:0,harmonicSeedMassChecks:0,exactHarmonicLpMatches:0,harmonicDualSeedChecks:0,descendantMultiplicityChecks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,x)=>A.map(r=>dot(r,x)),mm=(A,B)=>A.map(r=>tr(B).map(s=>dot(r,s)));
function rank(A,n){let R=A.map(r=>r.slice()),r=0;for(let j=0;j<n&&r<R.length;j++){let k=r;while(k<R.length&&!R[k][j][0])k++;if(k===R.length)continue;[R[r],R[k]]=[R[k],R[r]];let v=R[r][j];R[r]=R[r].map(x=>div(x,v));for(let i=r+1;i<R.length;i++)if(R[i][j][0])R[i]=minus(R[i],scale(R[r],R[i][j]));r++;}return r;}
const qmul=(a,b)=>{
 let [w,x,y,z]=a,[W,X,Y,Z]=b;
 return [
  sub(sub(sub(mul(w,W),mul(x,X)),mul(y,Y)),mul(z,Z)),
  add(add(mul(w,X),mul(x,W)),sub(mul(y,Z),mul(z,Y))),
  add(add(mul(w,Y),mul(y,W)),sub(mul(z,X),mul(x,Z))),
  add(add(mul(w,Z),mul(z,W)),sub(mul(x,Y),mul(y,X)))
 ];
};
const conj=a=>[a[0],neg(a[1]),neg(a[2]),neg(a[3])];
const omul=(a,b)=>{let A=a.slice(0,4),B=a.slice(4),C=b.slice(0,4),D=b.slice(4);return cat(minus(qmul(A,C),qmul(conj(D),B)),plus(qmul(D,A),qmul(B,conj(C))));};
const cmul=(a,b)=>[sub(mul(a[0],b[0]),mul(a[1],b[1])),add(mul(a[0],b[1]),mul(a[1],b[0]))];
const pad=(a,n)=>a.concat(zeros(n-a.length)),phi=(u,v,B)=>[O,...u,...v,norm(u),norm(v),...B(u,v)],
      key=x=>x.map(r=>r.join("/")).join(",");

const lt=(a,b)=>sub(a,b)[0]<0n,le=(a,b)=>sub(a,b)[0]<=0n;
const Smax=16,V=[null,[[1]]];let reports=[];
for(let l=2;l<=Smax;l++){let P=[];for(let a=1;a<=l-a;a++)for(let A of V[a])for(let B of V[l-a]){let q=Array.from({length:l},(_,j)=>j+1>=l?1:(A[j]??1)+(B[j]??1));if(P.some(x=>x.every((v,k)=>v<=q[k])))continue;P=P.filter(x=>!q.every((v,k)=>v<=x[k]));P.push(q)}V.push(P);}
let prev=Z;
for(let S=1;S<=Smax;S++){
 let types=[];for(let l=1;l<=S;l++)for(let v of V[l])types.push({l,v});
 let n=types.length,A=Array.from({length:S},(_,i)=>types.map(({l,v})=>F((i+1)*(v[i]??1),l))),tab=A.map((r,i)=>r.concat(unit(S,i),[O]));tab.push(Array.from({length:n},()=>F(-1)).concat(zeros(S+1)));let basis=Array.from({length:S},(_,i)=>n+i),piv=0;
 while(true){let ent=tab[S].slice(0,n+S).findIndex(x=>x[0]<0n);if(ent<0)break;let leave=-1,R=null;for(let i=0;i<S;i++)if(tab[i][ent][0]>0n){let r=div(tab[i][n+S],tab[i][ent]);if(leave<0||lt(r,R)||eq(r,R)&&basis[i]<basis[leave]){leave=i;R=r;}}ck(leave>=0,"bounded LP");let z=tab[leave][ent];tab[leave]=scale(tab[leave],div(O,z));for(let i=0;i<=S;i++)if(i!==leave)tab[i]=minus(tab[i],scale(tab[leave],tab[i][ent]));basis[leave]=ent;ck(++piv<10000,"finite exact Bland pivot");}
 let y=zeros(n);for(let i=0;i<S;i++)if(basis[i]<n)y[basis[i]]=tab[i][n+S];let dual=tab[S].slice(n,n+S),W=tab[S][n+S],pr=y.reduce(add,Z),du=dual.reduce(add,Z);qck(W,pr,"primal sum");qck(W,du,"dual sum");
 for(let i=0;i<S;i++){ck(le(dot(A[i],y),O)&&dual[i][0]>=0n,"primal row and positive dual");counter.exactPrimalDualChecks++;}
 for(let j=0;j<n;j++){ck(le(O,dot(A.map(r=>r[j]),dual))&&y[j][0]>=0n,"dual column/primal nonnegative");counter.exactPrimalDualChecks++;}
 let C=div(O,W);ck(le(prev,C),"nested phase C_S monotonic");prev=C;let mix=types.map((t,i)=>({l:t.l,v:t.v,mass:div(y[i],W)})).filter(t=>t.mass[0]).map(t=>({...t,mass:t.mass.join("/")}));
 reports.push({S,types:n,C:C.join("/"),approx:Number(C[0])/Number(C[1]),mix,dual:dual.map(x=>x.join("/"))});counter.phaseSizes++;counter.paretoTypes+=n;counter.lpPivots+=piv;
}

function H(J){let h=Z;for(let s=J;s<=2*J-1;s++)h=add(h,F(1,s));return h;}
for(let r of reports){let J=Math.ceil(r.S/2);ck(r.C===div(O,H(J)).join("/"),"exact LP optimum equals harmonic closed form");counter.exactHarmonicLpMatches++;}
let analytic=[];
for(let S=1;S<=200;S++){
 let J=Math.ceil(S/2),Hval=H(J),counts=zeros(S+1),odd=2*J-1;
 counts[J]=F(1,J*odd);for(let l=J+1;l<=odd;l++)counts[l]=F(1,l*(l-1));
 if(S===2*J){counts[S]=div(counts[J],T);counts[J]=Z;}
 const mass=counts.reduce((a,x,i)=>add(a,mul(F(i),x)),Z);
 qck(mass,Hval,"actual fractional seed mass harmonic");counter.harmonicSeedMassChecks++;
 for(let s=S;s>=1;s--){
   let G=counts.reduce(add,Z);
   ck(le(mul(F(s),G),O),"balanced split stage reaches harmonic limiting bound");counter.harmonicStageChecks++;
   if(s>=J)qck(mul(F(s),G),O,"sharp upper-capacity count");
   if(s>1){
     let v=counts[s];
     if(S%2===1){ck(le(v,F(1,s*(s-1))),"processed parent cumulative multiplicity bound");counter.descendantMultiplicityChecks++;}
     counts[s]=Z;
     counts[Math.floor(s/2)]=add(counts[Math.floor(s/2)],v);
     counts[Math.ceil(s/2)]=add(counts[Math.ceil(s/2)],v);
   }
 }
 qck(counts[1],Hval,"final unit partition preserves mass");
 for(let l=1;l<=odd;l++){let guaranteed=0;for(let s=J;s<=odd;s++)guaranteed+=l>s?2:1;ck(guaranteed>=l,"harmonic dual feasible for every initial seed");counter.harmonicDualSeedChecks++;}
 counter.harmonicCapacityBanks++;
 if(S%20===0||S<=8)analytic.push({S,exactC:div(O,Hval).join("/"),C:Number(Hval[1])/Number(Hval[0])});
}
console.log(JSON.stringify({scope:"exact Pareto-tree LP certificates and independent explicit harmonic balanced-seed construction",counter,reports,analytic},null,2)+"\n");
