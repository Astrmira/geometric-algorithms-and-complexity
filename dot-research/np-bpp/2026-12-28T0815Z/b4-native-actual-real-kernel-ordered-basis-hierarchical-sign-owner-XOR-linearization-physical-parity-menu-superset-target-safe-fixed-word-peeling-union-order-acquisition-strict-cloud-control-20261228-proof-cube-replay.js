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
function run(rows){const N=12,inc=Array.from({length:N},()=>[]);rows.forEach((r,i)=>r.forEach(v=>inc[v].push(i)));assert(inc.every(a=>a.length===3),'cubic');assert(new Set(rows.map(r=>r.slice().sort((a,b)=>a-b).join(','))).size===N,'distinct');let K=kern(rows,N),d=K.free.length,orderStats=[];
 let words=[];for(let z=0;z<1<<N;z++)if(rows.every(r=>r.reduce((s,i)=>s+((z>>i)&1),0)===1))words.push(z);assert(words.length>0,'planted');
 if(d>8)return {d,words:words.length,cap:'basis dim>8'};
 const M=K.Z.flat().reduce((m,a)=>m>abs(a)?m:abs(a),0n),Q=2n*M+2n;
 for(let o of perms([...Array(d).keys()])){
  const tier=K.Z.map(z=>o.findIndex(j=>z[j]!==0n)),sign=K.Z.map((z,i)=>+(z[o[tier[i]]]<0n));assert(tier.every(t=>t>=0),'true YES nonzero');
  let flags=Array.from({length:N},()=>[]),menus=[],actualEq=[];
  for(let row of rows){let t=Math.min(...row.map(i=>tier[i])),hi=row.filter(i=>tier[i]===t);assert(hi.length>=2,'sum');
   if(hi.length===3){let p=hi.filter(i=>sign[i]===1),owner=p.length===1?p[0]:hi.find(i=>sign[i]===0);assert(p.length===1||p.length===2,'constant minority');menus.push([owner]);for(let i of row){let c=+(i===owner);flags[i].push({mask:0,c});actualEq.push([i,N,c]);}}
   else{let low=row.find(i=>tier[i]!==t);assert(sign[hi[0]]!==sign[hi[1]],'opp');menus.push(hi.slice());actualEq.push([low,N,0],[hi[0],hi[1],1]);for(let i of row)flags[i].push(i===low?{mask:0,c:0}:{mask:(1<<tier[i])^(1<<tier[low]),c:sign[i]^sign[low]});}
  }
  let eq=[];for(let f of flags)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
   let mask=f[a].mask^f[b].mask,c=f[a].c^f[b].c,bits=[...Array(d).keys()].filter(j=>(mask>>j)&1);assert(bits.length===0||bits.length===2,'pair cancellation');eq.push(bits.length?[...bits,c]:[d,d,c]);
  }
  let ss=graphSat(d+1,eq),ms=graphSat(N+1,actualEq),hierWords=new Set(),minimum=Infinity;
  let idealWords=new Set(words.filter(z=>menus.every(m=>m.some(i=>((z>>i)&1)!==0))));
  for(let b=0;b<1<<d;b++){
   let latent=Array(d).fill(0n);o.forEach((j,t)=>latent[j]=(((b>>t)&1)?-1n:1n)*Q**BigInt(d-1-t));
   let v=K.Z.map(z=>z.reduce((s,x,j)=>s+x*latent[j],0n));assert(v.every(x=>x!==0n),'hier sign nonzero');
   let own=Array.from({length:N},()=>[]);for(let row of rows){let pos=row.filter(i=>v[i]>0n);assert(pos.length===1||pos.length===2,'actual sum sign');let owner=pos.length===1?pos[0]:row.find(i=>v[i]<0n);for(let i of row)own[i].push(+(i===owner))}
   for(let i=0;i<N;i++)for(let k=0;k<3;k++){let f=flags[i][k],bit=f.c;for(let t=0;t<d;t++)if((f.mask>>t)&1)bit^=(b>>t)&1;assert(bit===own[i][k],'owner formula');}
   let mis=own.reduce((s,a)=>s+a.reduce((s,v,k)=>s+a.slice(k+1).filter(w=>w!==v).length,0),0);minimum=Math.min(minimum,mis);
   if(!mis){let z=own.reduce((s,a,i)=>s+(a[0]<<i),0);assert(idealWords.has(z),'true menu exact');hierWords.add(z);}
  }
  assert(Boolean(ss)===(hierWords.size>0)&&Boolean(ms)===(idealWords.size>0),'parity satisfiability exact');
  orderStats.push({order:o.map(t=>K.free[t]),hierWords:hierWords.size,menuWords:idealWords.size,minimum});
 }
 return {d,free:K.free,basisOrders:orderStats.length,words:words.length,orderStats};
}
return [101,202,303,404,505,606].map(seed=>{let rows=shuffle(cube,seed).map((e,i)=>[Math.floor(i/3),...e]);return {seed,rows,...run(rows)}});
