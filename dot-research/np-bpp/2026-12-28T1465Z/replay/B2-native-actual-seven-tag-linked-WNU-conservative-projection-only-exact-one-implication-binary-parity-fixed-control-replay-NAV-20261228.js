// Fixed finite tag algebra and semantic table control. No raw native inventory.
const op=(f,a,b,c)=>{let j=(a<<2)|(b<<1)|c;return j===0?0:j===7?1:(f>>(j-1))&1};
function code(F){let r=0;for(let j=1;j<7;j++)r|=F(j>>2,(j>>1)&1,j&1)<<(j-1);return r}
const A=code((a,b,c)=>a&b&c),O=code((a,b,c)=>a|b|c),M=code((a,b,c)=>(a+b+c>=2)?1:0),X=code((a,b,c)=>a^b^c),P0=code((a,b,c)=>a),P1=code((a,b,c)=>b),P2=code((a,b,c)=>c),D=[A,O,M,X,P0,P1,P2],sym=new Set([A,O,M,X]);
function phi(p,q,r,s){return code((a,b,c)=>op(p,op(q,a,b,c),op(r,a,b,c),op(s,a,b,c)))}
function rot(p,q){return code((a,b,c)=>op(p,op(q,a,b,c),op(q,b,c,a),op(q,c,a,b)))}
const inv=q=>rot(q,q),F=(p,q)=>phi(p,p,q,q),G=(p,q)=>phi(p,p,p,q),H=(p,q)=>F(G(p,q),q);
const WP=z=>{let u=z.reduce(H),v=z.slice(0,3).map(p=>H(p,u));return H(phi(v[0],v[1],v[1],v[2]),z.reduce(F))};
const U=z=>{let g=z.reduce(rot),v=WP(z.map(x=>rot(g,x))),d=phi(rot(z[0],inv(z[1])),z[0],z[2],z[2]);return rot(rot(d,inv(v)),v)};
let eq=0,wnu=0,link=0,cl=0,cons=0;
function all(D,n){let z=[[]];for(let j=0;j<n;j++)z=z.flatMap(a=>D.map(b=>[...a,b]));return z}
for(let n=3;n<=4;n++)for(let z of all(D,n)){let r=U(z);if(!D.includes(r))throw Error("closure");cl++;if(!z.includes(r))throw Error("cons");cons++}
for(let p of D){if(U([p,p,p])!==p||U([p,p,p,p])!==p)throw Error("idem");eq+=2;for(let q of D)if(p!==q){let a;for(let n=3;n<=4;n++){let got;for(let j=0;j<n;j++){let z=Array(n).fill(p);z[j]=q;let u=U(z);if(got!==undefined&&u!==got)throw Error("wnu");got=u;wnu++}if(a!==undefined&&got!==a)throw Error("link");a=got}link++}}
function preserve(R,t){let S=new Set(R.map(z=>z.join("")));for(let a of R)for(let b of R)for(let c of R){let w=t.map((p,i)=>op(p,a[i],b[i],c[i]));if(!S.has(w.join("")))return false}return true}
const R=[[1,0,0],[0,1,0],[0,0,1]],Imp=[[0,0],[0,1],[1,1]],Par=[[0,0,0],[0,1,1],[1,0,1],[1,1,0]];
const tr=all(D,3).filter(t=>preserve(R,t)),tc=all(D,4).filter(t=>preserve(R,t.slice(0,3))&&preserve(Imp,[t[0],t[3]]));
function projectOnly(T,n){return Array.from({length:n},(_,i)=>i).filter(i=>T.every(t=>!sym.has(t[i])))}
let pr=projectOnly(tr,3),pc=projectOnly(tc,4);
if(JSON.stringify(pr)!=="[0,1,2]"||JSON.stringify(pc)!=="[0,1,2]"||!tc.some(t=>t[0]===P0&&t[1]===P0&&t[2]===P0&&t[3]===O))throw Error("projection-only controls");
const tp=all(D,3).filter(t=>preserve(Par,t));if(projectOnly(tp,3).length!==0)throw Error("parity active");
const bin=(p,a,b)=>{let j=2*a+b;return j===0?0:j===3?1:(p>>(j-1))&1},bd=[0,3,2,1];
function pb(R,t){let S=new Set(R.map(z=>z.join("")));for(let a of R)for(let b of R){let w=t.map((p,i)=>bin(p,a[i],b[i]));if(!S.has(w.join("")))return false}return true}
const bp=all(bd,3).filter(t=>pb(Par,t));if(bp.some(t=>t.some(p=>p===0||p===3)))throw Error("binary parity");
console.log(JSON.stringify({D,eq,wnu,link,cl,cons,exactOne:tr,combinedCount:tc.length,projectionOnlyR:pr,projectionOnlyCombined:pc,parityTags:tp.length,binaryParity:bp}));
