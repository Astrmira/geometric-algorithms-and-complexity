// Pure fixed categorical pair-table exact integer inequality controls; not physical stocks or LP optimizer.
// pi weights /4, hence sequence masses exact integers over 4^r.
const tests=[
 {q:3,m:3,edges:[[0,1,4],[0,2,2],[1,2,3]],target:[0,0,0],pw:[1,2,1],cost:(i,j,a,b,w)=>(a===0&&b===0)?0:((a===0||b===0)?((a+b+i+j)%2===0?w:0):((a+2*b+i+j)%3===0?w:1))},
 {q:4,m:3,edges:[[0,1,5],[0,2,1],[1,2,2]],target:[1,2,3],pw:[2,1,1],cost:(i,j,a,b,w)=>((2*a+b+i+j)%3===1)?w:0}
];
let summary={stocks:tests.length,zeroSequences:0,zeroStates:0,medianSequences:0,lpChecks:0,ceSteps:0,cases:[]};
for(const S of tests){const {m,q,target,pw}=S,C=Array.from({length:m},()=>Array.from({length:m},()=>Array.from({length:q},()=>Array(q).fill(0)))),W=Array.from({length:m},()=>Array(m).fill(0));
 for(const [i,j,w] of S.edges){W[i][j]=W[j][i]=w;for(let a=0;a<q;a++)for(let b=0;b<q;b++)C[i][j][a][b]=C[j][i][b][a]=S.cost(i,j,a,b,w)}
 const T=Array.from({length:m},(_,i)=>Array.from({length:q},(_,a)=>pw.reduce((z,_,j)=>z+C[i][j][a][target[j]],0))),Qstar=T.reduce((z,a,i)=>z+a[target[i]],0)/2;
 const leverage=W.map(r=>Math.max(...r.map((w,j)=>4*w/pw[j]))),sigma2=W.map(r=>r.reduce((z,w,j)=>z+4*w*w/pw[j],0));
 function seq(k,cb){function rec(v,mass){if(v.length===k){cb(v,mass);return}for(let j=0;j<m;j++)rec(v.concat(j),mass*pw[j])}rec([],1)}
 let zero=[];
 if(Qstar===0){for(let r=1;r<=4;r++){let ex=new Array(m).fill(0);seq(r,(sample,mass)=>{
 const D=Array.from({length:m},(_,i)=>Array.from({length:q},(_,a)=>a).filter(a=>sample.every(j=>C[i][j][a][target[j]]===0)));
 for(let i=0;i<m;i++){if(!D[i].includes(target[i]))throw Error("true state eliminated");const z=Math.max(...D[i].map(a=>T[i][a]));ex[i]+=mass*z;summary.zeroStates+=D[i].length}
 summary.zeroSequences++;
 });for(let i=0;i<m;i++)if(ex[i]*r>leverage[i]*(1+Math.ceil(Math.log2(q)))*4**r)throw Error("zero expected max");zero.push({r,EmaxNumerators:ex,denominator:4**r})}}
 for(const r0 of [1,2]){const B=3,R=B*r0,E=new Array(m).fill(0);seq(R,(sample,mass)=>{
 const hat=Array.from({length:m},(_,i)=>Array.from({length:q},(_,a)=>{
 const b=[];for(let k=0;k<B;k++)b.push(sample.slice(k*r0,(k+1)*r0).reduce((z,j)=>z+4*C[i][j][a][target[j]]/pw[j],0)/r0);b.sort((x,y)=>x-y);return b[1]}));
 if(!hat.flat().every(Number.isInteger))throw Error("test integer estimates");
 const err=hat.map((h,i)=>Math.max(...h.map((v,a)=>Math.abs(v-T[i][a]))));for(let i=0;i<m;i++)E[i]+=mass*err[i];
 // True target Dirac LP value <= Qstar+sum errors, doubled exactly.
 const trueLP2=hat.reduce((z,h,i)=>z+h[target[i]]+err[i],0);
 if(trueLP2>2*Qstar+2*err.reduce((a,b)=>a+b,0))throw Error("true witness bound");
 const den=q*(q+1)/2,P=Array.from({length:m},(_,i)=>Array.from({length:q},(_,a)=>a+1));
 const F=Array.from({length:m},(_,i)=>Array.from({length:q},(_,a)=>P.reduce((z,p,j)=>z+p.reduce((u,b,k)=>u+b*C[i][j][a][k],0),0)));
 const d=F.map((f,i)=>Math.max(...f.map((v,a)=>Math.abs(v-den*hat[i][a]))));
 const LPnum=P.reduce((z,p,i)=>z+d[i]+p.reduce((u,b,a)=>u+b*hat[i][a],0),0); // denominator 2*den
 function energyNum(P){let z=0;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)for(let a=0;a<q;a++)for(let b=0;b<q;b++)z+=P[i][a]*P[j][b]*C[i][j][a][b];return z}
 let now=energyNum(P);if(2*now>LPnum*den)throw Error("round expectation");
 for(let i=0;i<m;i++){let best=Infinity,ba=-1;for(let a=0;a<q;a++){const U=P.map(p=>p.slice());U[i]=U[i].map((_,b)=>den*(a===b));const z=energyNum(U);if(z<best){best=z;ba=a}}if(best>now)throw Error("CE");P[i]=P[i].map((_,b)=>den*(ba===b));now=best;summary.ceSteps++}
 summary.medianSequences++;summary.lpChecks+=2;
 });for(let i=0;i<m;i++)if(BigInt(E[i])**2n*BigInt(r0)>25n*BigInt(sigma2[i])*BigInt(4**R)**2n)throw Error("median bound");}
 summary.cases.push({q,m,Qstar,zero,leverage,sigma2});
}
console.log(JSON.stringify(summary));
// Verified output:
// {"stocks":2,"zeroSequences":120,"zeroStates":604,"medianSequences":1512,"lpChecks":3024,"ceSteps":4536,"cases":[{"q":3,"m":3,"Qstar":0,"zero":[{"r":1,"EmaxNumerators":[12,14,10],"denominator":4},{"r":2,"EmaxNumerators":[32,28,28],"denominator":16},{"r":3,"EmaxNumerators":[84,56,76],"denominator":64},{"r":4,"EmaxNumerators":[224,112,208],"denominator":256}],"leverage":[8,16,8],"sigma2":[48,100,34]},{"q":4,"m":3,"Qstar":3,"zero":[],"leverage":[20,10,8],"sigma2":[104,66,18]}]}
