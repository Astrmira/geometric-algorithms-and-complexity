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

function run(rows){let N=rows.length,K=kern(rows,N),Z=K.Z,d=K.free.length,den=K.den,words=[];
 for(let x=0;x<1<<N;x++)if(rows.every(r=>r.reduce((s,i)=>s+((x>>i)&1),0)===1))words.push(x);
 let menus=rows.map(row=>Array.from({length:d},(_,t)=>{let hi=row.filter(i=>Z[i][t]!==0n);if(!hi.length)return [];if(hi.length===2)return hi;let p=hi.filter(i=>Z[i][t]>0n);return p.length===1?p:[hi.find(i=>Z[i][t]<0n)];}));
 let active=menus.map(a=>a.map((m,t)=>m.length?t:-1).filter(t=>t>=0)),mumin=rows.map((r,i)=>Array.from({length:d},(_,t)=>{let a=r.map(j=>abs(Z[j][t])).filter(z=>z>0n);return a.length?a.reduce((p,q)=>p<q?p:q):0n}));
 let faces=Array.from({length:2*N},(_,q)=>({a:Z[Math.floor(q/2)],b:q%2?2n*den:-den})),verts=[];
 for(let js of comb([...Array(faces.length).keys()],d)){let p=solve(js.map(j=>faces[j].a),js.map(j=>faces[j].b));if(!p)continue;
  let vals=Z.map(z=>z.reduce((s,a,j)=>add(s,mul(F(a),p[j])),F(0)));if(vals.some(v=>!ge(v,F(-den))||!ge(F(2n*den),v)))continue;verts.push({p,v:vals});}
 const controls=[];
 for(const mode of ['uniform','fixed-increasing']){
  let alpha=Array.from({length:d},(_,t)=>BigInt(mode==='uniform'?1:t+1)),kappa=Array.from({length:N},()=>alpha.map(()=>F(0)));
  for(let r=0;r<N;r++){let sum=active[r].reduce((s,t)=>s+alpha[t],0n);for(let t of active[r])for(let i of rows[r])if(Z[i][t])kappa[i][t]=add(kappa[i][t],F(alpha[t]*den,sum*mumin[r][t]));}
  let w=kappa.map(a=>a.reduce((p,q)=>ge(p,q)?p:q)),best=null;
  for(let {p,v} of verts){let obj=F(0);for(let i=0;i<N;i++){let load=Z[i].reduce((s,a,t)=>add(s,mul(F(abs(a),3n*den),add(F(4),p[t]))),F(0));let rhs=div(add(F(4),div(v[i],F(den))),F(3));obj=add(obj,mul(w[i],sub(load,rhs)));}
   if(best===null||ge(obj,best))best=obj;
  }
  let out=[];
  for(let x of words){let c=K.free.map(i=>BigInt(3*((x>>i)&1)-1)),v=Array.from({length:N},(_,i)=>BigInt(3*((x>>i)&1)-1)),ew=F(0),charge=F(0);
   for(let i=0;i<N;i++){let load=Z[i].reduce((s,z,t)=>s+abs(z*c[t]),0n);ew=add(ew,mul(w[i],F(load-den*abs(v[i]),den)));
    for(let t=0;t<d;t++)if(v[i]*Z[i][t]*c[t]<0n)charge=add(charge,mul(kappa[i][t],F(abs(Z[i][t]*c[t]),den)));
   }
   let expectation=F(0),psum=F(0);for(let o of perms([...Array(d).keys()])){let p=F(1),rem=alpha.reduce((s,a)=>s+a,0n),b=0;for(let t of o){p=mul(p,F(alpha[t],rem));rem-=alpha[t]}psum=add(psum,p);
    for(let r=0;r<N;r++){let menu=o.map(t=>menus[r][t]).find(a=>a.length),own=rows[r].find(i=>((x>>i)&1)===1);if(!menu.includes(own))b++}
    expectation=add(expectation,mul(p,F(b)));
   }
   assert(st(psum)==='1'&&ge(charge,expectation)&&ge(div(ew,F(2)),charge)&&ge(best,ew),'weighted cancellation');
   out.push({word:x,Ew:st(ew),charge:st(charge),expectedExcluded:st(expectation)});
  }
  controls.push({mode,weights:w.map(st),LP_Ew_max:st(best),out});
 }
 return {d,vertices:verts.length,controls};
}
return [101,202,303,404,505,606].map(seed=>{let rows=shuffle(cube,seed).map((e,i)=>[Math.floor(i/3),...e]);return{seed,...run(rows)}});