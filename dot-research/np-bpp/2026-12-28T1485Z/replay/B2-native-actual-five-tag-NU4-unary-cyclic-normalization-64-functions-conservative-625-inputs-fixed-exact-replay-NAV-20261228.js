// Fixed finite algebra replay, no native raw inventory.
const P=[0,63,52,11],Q=[56,38,21],D=[...P,Q[0]],proj=new Set(Q);
const op=(f,a,b,c)=>{let j=(a<<2)|(b<<1)|c;return j===0?0:j===7?1:(f>>(j-1))&1};
function code(F){let r=0;for(let j=1;j<7;j++)r|=F(j>>2,(j>>1)&1,j&1)<<(j-1);return r}
const phi=(p,q,r,s)=>code((a,b,c)=>op(p,op(q,a,b,c),op(r,a,b,c),op(s,a,b,c)));
const rot=(p,q)=>code((a,b,c)=>op(p,op(q,a,b,c),op(q,b,c,a),op(q,c,a,b))),inv=p=>rot(p,p);
const F=(p,q)=>phi(p,p,q,q),G=(p,q)=>phi(p,p,p,q),H=(p,q)=>F(G(p,q),q),K=(x,y,z)=>phi(x,phi(x,z,z,y),phi(x,y,y,z),H(y,z)),L=(x,y,z)=>F(G(x,y),G(F(x,y),z));
const S=(a,b,c,d)=>{let q=phi(b,a,c,d);return phi(K(a,b,c),K(b,a,d),q,q)},U4=(a,b,c,d)=>L(S(a,b,c,d),S(b,c,d,a),S(c,d,a,b));
function spec(f){if(P.includes(f))return ["sym"];for(let m=0;m<8;m++){let g=(x,y)=>op(f,...Array.from({length:3},(_,i)=>(m>>i&1)?y:x));if(g(0,1)===g(1,0))return ["bin",m]}
let ones=[0,1,2].filter(i=>op(f,...[0,1,2].map(j=>i===j?1:0))===1);if(ones.length!==2)throw Error("minor classification");let k=[0,1,2].find(i=>!ones.includes(i)),args=[0,0,0];args[ones[0]]=0;args[ones[1]]=1;args[k]=2;return ["pix",args]}
function evalTerm(sp,t){if(sp[0]==="sym")return t;if(sp[0]==="bin"){let m=sp[1],g=(x,y)=>op(t,...Array.from({length:3},(_,i)=>(m>>i&1)?y:x));return code((x,y,z)=>g(g(x,y),z))}let args=sp[1],g=(x,y,z)=>{let a=[x,y,z];return op(t,...args.map(i=>a[i]))};return code((x,y,z)=>g(x,y,g(x,y,z)))}
let specs=Array.from({length:64},(_,i)=>i).filter(f=>!proj.has(f)).map(f=>[f,spec(f)]);
for(let [f,s] of specs)if(!P.includes(evalTerm(s,f)))throw Error("local cyclic")
let n0=Array.from({length:64},(_,f)=>specs.map(([_,s])=>evalTerm(s,f)).reduce(rot));
let norm=n0.map(f=>rot(f,inv(f)));
for(let i=0;i<64;i++){if(!D.includes(norm[i])||(proj.has(i)?norm[i]!==56:!P.includes(norm[i])))throw Error("norm");if(D.includes(i)&&norm[i]!==i)throw Error("fix")}
if(JSON.stringify(norm)!==JSON.stringify([0,0,0,0,0,0,0,11,0,0,0,11,63,63,63,63,0,0,0,0,0,56,63,63,0,11,63,63,63,63,63,63,0,0,0,0,0,0,56,63,0,0,52,63,63,63,63,63,0,0,0,0,52,63,63,63,56,63,63,63,63,63,63,63]))throw Error("norm table");
const h=(q,x,y)=>op(q,x,y,op(q,x,y,y)),B=(p,q)=>code((x,y,z)=>op(p,x,h(q,x,y),h(q,x,z)));
let btab=[];for(let p of P){let row=[];for(let q of D){let r=B(p,q);row.push(r);if(B(p,r)!==r||B(r,p)!==r||rot(p,r)!==p||rot(r,p)!==p)throw Error("B absorption")}btab.push(row)}
if(JSON.stringify(btab)!==JSON.stringify([[0,56,0,0,56],[56,63,63,63,56],[48,60,52,52,56],[8,59,11,11,56]]))throw Error("B table");
const T=z=>{let g=z.reduce(rot),v=U4(...z.map(x=>rot(g,x))),C=z.map(x=>B(v,x));return rot(B(C[0],C[1]),B(C[2],C[3]))};
function perms(a){if(!a.length)return [[]];return a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(x=>[v,...x]))}
const PS=perms([0,1,2,3]),U=z=>PS.map(s=>norm[T(s.map(i=>z[i]))]).reduce(rot);
function all(n,D){let z=[[]];for(let i=0;i<n;i++)z=z.flatMap(a=>D.map(x=>[...a,x]));return z}
let cl=0,nu=0,symn=0,pair=0,cons=0;for(let z of all(4,D)){let v=U(z);if(!D.includes(v))throw Error("closure");cl++;if(!z.includes(v))throw Error("conservative");cons++}
for(let p of D)for(let q of D)for(let j=0;j<4;j++){let z=Array(4).fill(p);z[j]=q;if(T(z)!==p||U(z)!==p)throw Error("NU");nu++}
for(let z of all(4,P)){if(!P.includes(U(z)))throw Error("sym");symn++}
for(let z of all(4,[11,56])){if(![11,56].includes(U(z)))throw Error("pair");pair++}
console.log(JSON.stringify({norm,n0,specs:specs.length,btab,cl,nu,symn,pair,cons}));
