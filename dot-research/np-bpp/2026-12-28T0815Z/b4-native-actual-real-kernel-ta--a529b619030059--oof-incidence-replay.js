const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}if(!n)return [0n,1n];let g=gcd(n,d);return [n/g,d/g]}
const sub=(a,b)=>F(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
function assert(q,m){if(!q)throw Error(m)}
function kern(rows,N){let A=rows.map(r=>Array.from({length:N},(_,j)=>F(+r.includes(j)))),piv=[],r=0;
 for(let j=0;j<N&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[k],A[r]]=[A[r],A[k]];let a=A[r][j];for(let q=j;q<N;q++)A[r][q]=div(A[r][q],a);for(let i=0;i<A.length;i++)if(i!==r&&A[i][j][0]){let a=A[i][j];for(let q=j;q<N;q++)A[i][q]=sub(A[i][q],mul(a,A[r][q]));}piv.push(j);r++}
 let free=Array.from({length:N},(_,i)=>i).filter(i=>!piv.includes(i)),V=Array.from({length:N},()=>free.map(()=>F(0)));
 free.forEach((j,k)=>V[j][k]=F(1));piv.forEach((j,r)=>free.forEach((q,k)=>V[j][k]=F(-A[r][q][0],A[r][q][1])));
 let den=V.flat().reduce((s,a)=>s*a[1]/gcd(s,a[1]),1n),Z=V.map(row=>row.map(a=>a[0]*(den/a[1])));
 for(let row of rows)for(let j=0;j<free.length;j++)assert(row.reduce((s,i)=>s+Z[i][j],0n)===0n,'kernel');
 return {free,Z,den};
}
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
let cube=[];for(let u=0;u<8;u++)for(let k=0;k<3;k++){let v=u^(1<<k);if(u<v)cube.push([u+4,v+4])}
function shuffle(a,seed){a=a.slice();let x=seed;for(let i=a.length-1;i;i--){x^=x<<13;x^=x>>>17;x^=x<<5;let j=(x>>>0)%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function graphSat(n,eq){let adj=Array.from({length:n},()=>[]);for(let [a,b,t] of eq){adj[a].push([b,t]);if(a!==b)adj[b].push([a,t])}let s=Array(n).fill(-1);for(let i=0;i<n;i++)if(s[i]<0){s[i]=0;let q=[i];while(q.length){let a=q.pop();for(let [b,t] of adj[a]){let v=s[a]^t;if(s[b]<0){s[b]=v;q.push(b)}else if(s[b]!==v)return null}}}return s}

const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const ge=(a,b)=>a[0]*b[1]>=b[0]*a[1],st=a=>a[1]===1n?String(a[0]):a[0]+'/'+a[1];
function comb(a,k){if(!k)return [[]];if(a.length<k)return [];return [...comb(a.slice(1),k-1).map(t=>[a[0],...t]),...comb(a.slice(1),k)];}
function solve(A,b){let d=A.length,M=A.map((r,i)=>[...r.map(x=>F(x)),F(b[i])]);for(let j=0;j<d;j++){let k=j;while(k<d&&!M[k][j][0])k++;if(k===d)return null;[M[k],M[j]]=[M[j],M[k]];let a=M[j][j];for(let x=j;x<=d;x++)M[j][x]=div(M[j][x],a);for(let i=0;i<d;i++)if(i!==j&&M[i][j][0]){let a=M[i][j];for(let x=j;x<=d;x++)M[i][x]=sub(M[i][x],mul(a,M[j][x]))}}return M.map(r=>r[d]);}
function run(rows){let N=rows.length,K=kern(rows,N),Z=K.Z,d=K.free.length,mu=Z.flat().map(abs).filter(x=>x>0n).reduce((a,b)=>a<b?a:b),den=K.den,mass=Array.from({length:d},(_,t)=>Z.reduce((s,z)=>s+abs(z[t]),0n));
 let words=[];for(let z=0;z<1<<N;z++)if(rows.every(row=>row.reduce((s,i)=>s+((z>>i)&1),0)===1))words.push(z);
 let faces=Array.from({length:2*N},(_,q)=>({a:Z[Math.floor(q/2)],b:q%2?2n*den:-den})),best=null,feas=0;
 for(let js of comb([...Array(faces.length).keys()],d)){let p=solve(js.map(j=>faces[j].a),js.map(j=>faces[j].b));if(!p)continue;
  let vals=Z.map(z=>z.reduce((s,a,j)=>add(s,mul(F(a),p[j])),F(0)));if(vals.some(v=>!ge(v,F(-den))||!ge(F(2n*den),v)))continue;feas++;
  let cost=mass.reduce((s,a,t)=>add(s,mul(F(a),add(F(4),p[t]))),F(-4n*BigInt(N)*den));if(best===null||ge(cost,best))best=cost;
 }
 assert(best!==null,'bounded LP feasible');
 let stats=[];
 for(let x of words){let v=Array.from({length:N},(_,i)=>BigInt(3*((x>>i)&1)-1)),c=K.free.map(i=>v[i]);
  let E=mass.reduce((s,a,t)=>s+3n*a*abs(c[t]),0n)-4n*BigInt(N)*den,err=0n;
  for(let i=0;i<N;i++)for(let t=0;t<d;t++)if(v[i]*Z[i][t]*c[t]<0n)err+=3n*abs(Z[i][t]*c[t]);
  assert(E===2n*err&&ge(best,F(E)),'true cancellation LP upper');
  let B=0,menus=rows.map(row=>Array.from({length:d},(_,t)=>{let hi=row.filter(i=>Z[i][t]!==0n);if(!hi.length)return [];assert(hi.length>=2,'column row support');
    if(hi.length===2)return hi;let p=hi.filter(i=>Z[i][t]>0n);return p.length===1?p:[hi.find(i=>Z[i][t]<0n)];}));
  for(let r=0;r<N;r++){let own=rows[r].find(i=>((x>>i)&1)===1);
   for(let t=0;t<d;t++)if(menus[r][t].length&&!menus[r][t].includes(own)){
    B++;assert(rows[r].some(i=>v[i]*Z[i][t]*c[t]<0n),'actual bad incidence sign contradiction');
   }
  }
  assert(2n*mu*BigInt(B)<=E,'mass charge');let total=0,maxb=0,orderCount=0;
  for(let o of perms([...Array(d).keys()])){let b=0,e=0;for(let r=0;r<N;r++){let menu=o.map(t=>menus[r][t]).find(a=>a.length),row=rows[r],own=row.find(i=>((x>>i)&1)===1);if(!menu.includes(own))b++;
   if(menu.length===1)for(let i of row)e+=Number(((x>>i)&1)!==+(i===menu[0]));else{let lo=row.find(i=>!menu.includes(i));e+=((x>>lo)&1)+Number((((x>>menu[0])^(x>>menu[1]))&1)!==1);}
  }assert(e===2*b,'exact parity errors');total+=b;maxb=Math.max(maxb,b);orderCount++}
  assert(total<=B*orderCount,'random order bound');
  stats.push({word:x,Einc:st(F(E,den)),badIncidences:B,expectedExcluded:st(F(total,orderCount)),maxExcluded:maxb});
 }
 return {d,mu:st(F(mu,den)),LP_Emax:st(div(best,F(den))),LP_vertexChecks:comb([...Array(faces.length).keys()],d).length,feas,stats};
}
return [101,202,303,404,505,606].map(seed=>{let rows=shuffle(cube,seed).map((e,i)=>[Math.floor(i/3),...e]);return{seed,...run(rows)}});