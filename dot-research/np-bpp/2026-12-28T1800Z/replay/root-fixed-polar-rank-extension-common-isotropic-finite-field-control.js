function control(){
 let seed=0x8b7a43;function rnd(k){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%k}const mod=(a,p)=>(a%p+p)%p;
 function field(p,e,poly){let Q=p**e,dig=x=>Array.from({length:e},(_,i)=>Math.floor(x/p**i)%p),enc=a=>a.reduce((s,z,i)=>s+z*p**i,0),digits=Array.from({length:Q},(_,i)=>dig(i));let plus=Array.from({length:Q},(_,a)=>Array.from({length:Q},(_,b)=>enc(digits[a].map((x,i)=>mod(x+digits[b][i],p)))));let times=Array.from({length:Q},(_,a)=>Array.from({length:Q},(_,b)=>{let c=Array(2*e-1).fill(0);for(let i=0;i<e;i++)for(let j=0;j<e;j++)c[i+j]=mod(c[i+j]+digits[a][i]*digits[b][j],p);for(let i=c.length-1;i>=e;i--){let z=c[i];for(let j=0;j<=e;j++)c[i-e+j]=mod(c[i-e+j]-z*poly[j],p)}return enc(c.slice(0,e))}));let neg=Array.from({length:Q},(_,i)=>enc(digits[i].map(z=>mod(-z,p)))),inv=Array.from({length:Q},(_,i)=>i?times[i].indexOf(1):0);if(inv.slice(1).some(x=>x<0))throw Error("bad field");return{p,e,Q,digits,plus,times,neg,inv}}
 const F2=field(2,3,[1,1,0,1]),F3=field(3,2,[1,0,1]);function rank(A,F){A=A.map(x=>x.slice());let r=0;for(let j=0;j<A[0].length;j++){let i=A.findIndex((v,i)=>i>=r&&v[j]);if(i<0)continue;[A[i],A[r]]=[A[r],A[i]];let c=F.inv[A[r][j]];for(let k=j;k<A[r].length;k++)A[r][k]=F.times[c][A[r][k]];for(let i=r+1;i<A.length;i++)if(A[i][j]){let c=F.neg[A[i][j]];for(let k=j;k<A[i].length;k++)A[i][k]=F.plus[A[i][k]][F.times[c][A[r][k]]]};r++}return r}
 function choose(q,m){let a=[[]];for(let i=0;i<m;i++)a=a.flatMap(v=>Array.from({length:q},(_,j)=>v.concat(j)));return a}
 function add(A,v,p){v=v.slice();for(let i=0;i<v.length;i++)if(v[i]){let u=A.get(i);if(u){let c=v[i];for(let j=i;j<v.length;j++)v[j]=mod(v[j]-c*u[j],p)}else{if(v[i]===2)v=v.map(x=>mod(2*x,p));A.set(i,v);return}}}
 function kernel(A,n,p){let out=[];for(let i=0;i<n;i++)if(!A.has(i)){let v=Array(n).fill(0);v[i]=1;for(let j=n-1;j>=0;j--)if(A.has(j)){let w=A.get(j);v[j]=mod(-w.reduce((s,z,k)=>s+(k>j?z*v[k]:0),0),p)}out.push(v)}return out}
 let result=[],tests=0,baseTests=0,extTests=0,bilinear=0,genericStrict=0;
 function run(F,B,name){let n=B[0].length,m=B.length,p=F.p;function evalAt(c){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>B.reduce((s,A,k)=>F.plus[s][F.times[c[k]][A[i][j]]],0)))}
  let r0=0,R=0,A=null;for(let c of choose(p,m)){r0=Math.max(r0,rank(evalAt(c),F));baseTests++}
  for(let c of choose(F.Q,m)){let H=evalAt(c),r=rank(H,F);if(r>R||A===null){R=r;A=H}extTests++}if((p-1)*R>p*r0)throw Error("rank bound");if(R>r0)genericStrict++;
  let H=new Map;for(let row of A)for(let i=0;i<F.e;i++)add(H,row.map(x=>F.digits[x][i]),p);if(H.size>F.e*R)throw Error("codim");
  let W=kernel(H,n,p);for(let B0 of B)for(let u of W)for(let v of W){let s=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++)s+=u[i]*B0[i][j]*v[j];bilinear++;if(mod(s,p))throw Error("not isotropic")}
  tests++;if(name)result.push({name,p,n,m,r0,R,e:F.e,codim:H.size,ker:W.length});
 }
 for(let t=0;t<100;t++){let F=t%2?F2:F3,n=3+rnd(F.p===2?4:3),m=1+rnd(3),B=Array.from({length:m},()=>{let A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i;j<n;j++)A[i][j]=A[j][i]=(F.p===2&&i===j?0:rnd(F.p));return A});run(F,B,null)}
 let diag=(v,p)=>v.map((x,i)=>v.map((_,j)=>i===j?x:0));run(F3,[diag([1,0,1,1]),diag([0,1,1,2])],"GF3 diagonal pencil");
 // Alternating lift of GF2 diagonal pencil, generic rank6, base rank4.
 function block(v){let n=2*v.length,A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<v.length;i++)A[2*i][2*i+1]=A[2*i+1][2*i]=v[i];return A}run(F2,[block([1,0,1]),block([0,1,1])],"GF2 alternating pencil");
 
 for(let p of [2,3])for(let n of [8,12,16]){let F=p===2?F2:F3,m=3,r=2,P=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Number(i===j)));for(let k=0;k<5*n;k++){let i=rnd(n),j=rnd(n);if(i!==j){let a=1+rnd(p-1);P[i]=P[i].map((z,l)=>mod(z+a*P[j][l],p))}}
 let B=Array.from({length:m},()=>{let A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i;j<n;j++)if(i<r||j<r)A[i][j]=A[j][i]=(p===2&&i===j?0:rnd(p));return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{let z=0;for(let u=0;u<n;u++)for(let v=0;v<n;v++)z+=P[u][i]*A[u][v]*P[v][j];return mod(z,p)}))});run(F,B,"dense hidden isotropic rank4 p"+p+" n"+n)}

return{tests,baseTests,extTests,bilinear,genericStrict,result};
}if(typeof require!=="undefined")console.log(JSON.stringify(control(),null,2));