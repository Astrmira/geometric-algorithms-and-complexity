// Exact support-group and unary energy moment controls, same parity gate family.
// Gate-local physical energy from verified old-readout degree weight formula.
const abs=x=>x<0n?-x:x;function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!n)return [0n,1n];let g=gcd(n,d);return[n/g,d/g]}
const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),str=a=>a[1]===1n?String(a[0]):a[0]+'/'+a[1];
function assert(x,m){if(!x)throw Error(m)}
function solve(A,b){let n=A.length,B=A.map((r,i)=>[...r,b[i]]),p=[],r=0;for(let j=0;j<n&&r<n;j++){let k=r;while(k<n&&!B[k][j][0])k++;if(k===n)continue;[B[k],B[r]]=[B[r],B[k]];let a=B[r][j];for(let q=j;q<=n;q++)B[r][q]=div(B[r][q],a);for(let i=0;i<n;i++)if(i!==r&&B[i][j][0]){let a=B[i][j];for(let q=j;q<=n;q++)B[i][q]=sub(B[i][q],mul(a,B[r][q]))}p.push(j);r++}for(let i=r;i<n;i++)assert(!B[i][n][0],'normal consistent');
 let x=Array(n).fill(null).map(()=>F(0));p.forEach((j,i)=>x[j]=B[i][n]);return{rank:r,x};}
function ctrl(m,u){let n=1+6*m,L=n+1,k=n; // F=(constant,all atom states), plus E
 const zero=()=>Array(L).fill(0n),mat=()=>Array.from({length:L},()=>zero());
 function gate(g){let valid=[];
  for(let a=0;a<3;a++)for(let b=0;b<3;b++){let aa=+(a===0),bb=+(b===0);if(aa!==bb)continue;let q=aa,v=1-aa-u,w=1-q-u,z=aa+u-q;
   const rows=[[aa,+(a===1),+(a===2)],[bb,+(b===1),+(b===2)],[aa,u,v],[q,u,w],[q,v,z],[bb,w,z]];assert(rows.every(r=>r.reduce((s,x)=>s+x,0)===1),'logical integer rows');
   let E=10*(v*(v-1)+w*(w-1)+z*(z-1)+q*(q-1)); // each aux degree2
   let f=zero();f[1+6*g+a]=1n;f[1+6*g+3+b]=1n;f[n]=BigInt(E);valid.push({a,b,E,f});
  }return valid;
 }
 let C=1n,S=zero(),M=mat();S[0]=1n;M[0][0]=1n;
 for(let g=0;g<m;g++){let list=gate(g);assert(list.length===5,'group profile count');let c=BigInt(list.length),s=zero(),T=mat();for(let {f} of list)for(let i=0;i<L;i++)if(f[i]){s[i]+=f[i];for(let j=0;j<L;j++)if(f[j])T[i][j]+=f[i]*f[j];}
  let newM=mat();for(let i=0;i<L;i++)for(let j=0;j<L;j++)newM[i][j]=c*M[i][j]+C*T[i][j]+S[i]*s[j]+s[i]*S[j];
  S=S.map((v,i)=>c*v+C*s[i]);M=newM;C*=c;
 }
 let Gram=M.slice(0,n).map(r=>r.slice(0,n).map(x=>F(x,C))),b=M.slice(0,n).map(r=>F(r[n],C)),E2=F(M[n][n],C),sol=solve(Gram,b),fit=sol.x.reduce((s,a,i)=>add(s,mul(a,b[i])),F(0)),residual=sub(E2,fit);assert(!residual[0],'exact unary linearization');
 // Evaluate coefficients on local pair profiles with constant counted once. Min scalar unary energy.
 let min=sol.x[0];for(let g=0;g<m;g++){let best=null;for(let {a,b} of gate(g)){let e=add(sol.x[1+6*g+a],sol.x[1+6*g+3+b]);if(best===null||sub(e,best)[0]<0n)best=e;}min=add(min,best);}assert(!min[0],'scalar optimum exact0');
 return {m,u,integralCount:String(C),meanE:str(F(S[n],C)),E2:str(E2),unaryGramRank:sol.rank,residual:str(residual),opt:str(min),coefficientVector:sol.x.map(str),profilesPerMergedPair:5,globalGroupBefore:String(1n<<BigInt(m)),globalGroupAfter:1};
}
return [2,4,8].flatMap(m=>[0,1].map(u=>ctrl(m,u)));