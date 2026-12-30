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
 let active=menus.map(a=>a.map((m,t)=>m.length?t:-1).filter(t=>t>=0));
 let faces=Array.from({length:2*N},(_,q)=>({a:Z[Math.floor(q/2)],b:q%2?2n*den:-den})),verts=[];
 for(let js of comb([...Array(faces.length).keys()],d)){let p=solve(js.map(j=>faces[j].a),js.map(j=>faces[j].b));if(!p)continue;
  let vals=Z.map(z=>z.reduce((s,a,j)=>add(s,mul(F(a),p[j])),F(0)));if(vals.some(v=>!ge(v,F(-den))||!ge(F(2n*den),v)))continue;verts.push(vals.map(v=>div(add(div(v,F(den)),F(1)),F(3))));}
 let out=[];
 for(const mode of ['uniform','fixed-increasing']){
  let alpha=Array.from({length:d},(_,t)=>BigInt(mode==='uniform'?1:t+1)),p_i=Array(N).fill(null).map(()=>F(0));
  for(let r=0;r<N;r++){let sum=active[r].reduce((s,t)=>s+alpha[t],0n);for(let i of rows[r]){let bad=active[r].filter(t=>!menus[r][t].includes(i)).reduce((s,t)=>s+alpha[t],0n);p_i[i]=add(p_i[i],F(bad,sum));}}
  let unif=p_i.reduce((s,p)=>add(s,mul(p,F(1,3))),F(0));assert(ge(unif,F(N,3)),'uniform barrier');
  let best=verts.map(x=>x.reduce((s,v,i)=>add(s,mul(v,p_i[i])),F(0))).reduce((a,b)=>ge(a,b)?a:b);
  let targets=[];
  for(let x of words){let risk=p_i.reduce((s,p,i)=>add(s,((x>>i)&1)?p:F(0)),F(0)),expected=F(0);
   for(let o of perms([...Array(d).keys()])){let p=F(1),rem=alpha.reduce((s,a)=>s+a,0n),b=0;for(let t of o){p=mul(p,F(alpha[t],rem));rem-=alpha[t]}
    for(let r=0;r<N;r++){let menu=o.map(t=>menus[r][t]).find(a=>a.length),own=rows[r].find(i=>((x>>i)&1)===1);if(!menu.includes(own))b++}expected=add(expected,mul(p,F(b)));}
   assert(st(risk)===st(expected)&&ge(best,risk),'exact direct expected risk');targets.push({word:x,risk:st(risk)});
  }
  out.push({mode,uniformFractional:st(unif),LP_directRisk:st(best),targets});
 }return {d,feasibleVertexCandidates:verts.length,controls:out};
}
return [101,202,303,404,505,606].map(seed=>{let rows=shuffle(cube,seed).map((e,i)=>[Math.floor(i/3),...e]);return{seed,...run(rows)}});