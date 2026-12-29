function test(){
 let st=0x2bdc02a;function rnd(k){st^=st<<13;st^=st>>>17;st^=st<<5;return(st>>>0)%k}const mod=(x,p)=>(x%p+p)%p;
 function add(A,w,p){let v=w.map(z=>mod(z,p));for(let i=0;i<v.length;i++)if(v[i]){let u=A.get(i);if(u){let c=v[i];for(let j=i;j<v.length;j++)v[j]=mod(v[j]-c*u[j],p)}else{let c=v[i]===1?1:2;for(let j=i;j<v.length;j++)v[j]=mod(v[j]*c,p);A.set(i,v);return true}}return false}
 function outside(A,w,p){let v=w.slice();for(let i=0;i<v.length;i++)if(v[i]){let u=A.get(i);if(!u)return true;let c=v[i];for(let j=i;j<v.length;j++)v[j]=mod(v[j]-c*u[j],p)}return false}
 const pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
 let cases=0,coeff=0,membership=0,strictRanks=0,terms=0,derivatives=0,checks=0;
 for(let t=0;t<180;t++){
  let n=7+rnd(3),p=t%2?2:3,D=1+rnd(3),m=1+rnd(3),j=1+rnd(3),f=2+rnd(3);if(j+f>n)f=n-j;
  let q=Array.from({length:n},()=>2+rnd(2)),a=q.map(z=>rnd(z)),b=a.map((z,i)=>(z+1+rnd(q[i]-1))%q[i]);let groups=Array.from({length:n},(_,i)=>i);
  for(let i=n-1;i>0;i--){let k=rnd(i+1);[groups[i],groups[k]]=[groups[k],groups[i]]}
  let F=groups.slice(0,f),B=Array.from({length:j},(_,i)=>[groups[f+i]]);for(let i=f+j;i<n;i++)if(rnd(2))B[rnd(j)].push(groups[i]);
  let pol=[];for(let i=0;i<m;i++){let A=new Map;for(let k=0;k<4*n;k++){let d=rnd(D+1),G=[];while(G.length<d){let g=rnd(n);if(!G.includes(g))G.push(g)}let vars=G.map(g=>2*g+rnd(q[g]-1)).sort((a,b)=>a-b),key=vars.join(","),c=mod((A.get(key)?.c||0)+rnd(p),p);if(c)A.set(key,{vars,c});else A.delete(key)}pol.push(A)}
  terms+=pol.reduce((z,A)=>z+A.size,0);
  function full(y,e){let x=a.slice();for(let i=0;i<f;i++)if((y>>i)&1)x[F[i]]=b[F[i]];for(let i=0;i<j;i++)if((e>>i)&1)for(let g of B[i])x[g]=b[g];return x}
  function evalpoly(A,x){let s=0;for(let {vars,c}of A.values()){if(vars.every(v=>x[v>>1]===1+(v&1)))s+=c}return mod(s,p)}
  // Compute derivatives by explicit monomial removal, ordered subset identifiers.
  let dictionary=new Map(),mons=new Map;
  for(let i=0;i<pol.length;i++)for(let {vars,c}of pol[i].values()){
   for(let z=0;z<2**vars.length;z++){let id=[],rest=[];for(let k=0;k<vars.length;k++)((z>>k)&1?id:rest).push(vars[k]);
    let key=i+":"+id.join(","),Q=dictionary.get(key)||{order:id.length,poly:new Map};let r=rest.join(","),v=mod((Q.poly.get(r)?.c||0)+c,p);if(v)Q.poly.set(r,{vars:rest,c:v});else Q.poly.delete(r);dictionary.set(key,Q);mons.set(r,rest)}
  }
  let monKeys=[...mons.keys()],di=[...dictionary.values()].filter(v=>v.poly.size);derivatives+=di.length;
  let global=[],restricted=[];for(let o=0;o<=D;o++){let G=new Map,R=new Map;for(let v of di)if(v.order>=o){add(G,monKeys.map(k=>v.poly.get(k)?.c||0),p);add(R,Array.from({length:2**f},(_,y)=>evalpoly(v.poly,full(y,0))),p)}global.push(G.size);restricted.push(R)}
  let classes=Array.from({length:j+1},()=>new Map());
  for(let Q of pol){let V=Array.from({length:2**j},(_,e)=>Array.from({length:2**f},(_,y)=>evalpoly(Q,full(y,e))));for(let i=0;i<j;i++)for(let e=0;e<2**j;e++)if((e>>i)&1)V[e]=V[e].map((v,y)=>mod(v-V[e^(1<<i)][y],p));
   for(let e=0;e<V.length;e++){let o=pop(e);coeff++;if(o>D){if(V[e].some(Boolean))throw Error("high degree");continue}membership++;if(outside(restricted[o],V[e],p))throw Error("derivative rank");add(classes[o],V[e],p);}}
  for(let o=0;o<=Math.min(j,D);o++){checks++;if(classes[o].size>global[o])throw Error("global");if(classes[o].size<global[o])strictRanks++}
  cases++;
 }
 // strict repeated quadratic support bank: m independent Q_j all polynomials in same two dense linears, derivative dim <=3 independent of m,j.
 return{cases,terms,derivatives,coeff,membership,checks,strictRanks}
}if(typeof require!=="undefined")console.log(JSON.stringify(test(),null,2));