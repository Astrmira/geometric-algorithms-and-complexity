function replay(){
 function ck(x,m){if(!x)throw Error(m)}let s={polynomialCoefficients:0,derivativeCoefficients:0,physicalStocks:0,firstWitnesses:0,highWitnesses:0,allRowsAtBothEnds:0,highWitnessAdditionalRows:0};
 // Polynomials in P,B represented in a map keyed by degree of P + 16·degree of B.
 let C=v=>new Map([[0,v]]),P=new Map([[1,1]]),B=new Map([[16,1]]);
 function add(a,b){let m=new Map(a);for(let [k,v] of b)m.set(k,(m.get(k)||0)+v);for(let [k,v] of m)if(!v)m.delete(k);return m}
 let mul=(a,b)=>{let m=new Map;for(let [k,v] of a)for(let [j,w] of b)m.set(k+j,(m.get(k+j)||0)+v*w);return add(m,new Map)},sc=(a,n)=>mul(a,C(n)),sub=(a,b)=>add(a,sc(b,-1)),sq=a=>mul(a,a);
 let H=mul(sub(B,C(1)),sub(B,sq(P))),E=sub(mul(B,sub(C(2),B)),sq(P)),m=sub(C(1),P);
 let F=sub(sc(mul(H,sub(mul(B,m),E)),4),mul(m,sq(E))),G=add(add(mul(sq(P),P),mul(sub(C(3),sc(B,2)),sq(P))),add(mul(mul(B,sub(B,C(2))),P),mul(B,sub(sc(B,3),C(4)))));
 ck(sub(F,mul(sq(sub(P,B)),G)).size===0,'factor');s.polynomialCoefficients=F.size;
 let der=new Map;for(let [k,v] of G)if(k%16)der.set(k-1,v*(k%16));ck(sub(der,mul(sub(sc(P,3),B),sub(P,sub(B,C(2))))).size===0,'derivative');s.derivativeCoefficients=der.size;
 let seed=975531;let rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296)};
 const orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]), dist=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2;
 function hull(P){P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);function half(Q){let L=[];for(let p of Q){while(L.length>1&&orient(L.at(-2),L.at(-1),p)<=0)L.pop();L.push(p)}return L.slice(0,-1)}return half(P).concat(half(P.slice().reverse()))}
 function high(a,b,v){let x=BigInt(dist(a,v)),y=BigInt(dist(b,v)),z=BigInt(dist(a,b));let d=3481n*z-2500n*(x+y);return d<0n||4n*2500n*2500n*x*y>d*d}
 let A=[-100,0],b=[100,0];for(let j=0;j<60000;j++){let v=[rnd(171)-85,35+rnd(65)],t=[rnd(61)-30,-1-rnd(37)],extras=Array.from({length:rnd(5)},()=>[rnd(291)-145,rnd(186)-80]),S=hull([A,b,v,t,...extras]);if([A,b,v,t].some(p=>!S.includes(p)))continue;s.physicalStocks++;
 if(dist(v,t)>Math.min(dist(A,t),dist(b,t)))continue;s.firstWitnesses++;
 if(!high(A,b,v))continue;s.highWitnesses++;ck(!high(A,b,t),'alternate exceeds 59/50');
 for(let x of S){if(dist(b,x)<dist(A,x)){ck(dist(t,x)<dist(A,x),'A lost row');s.allRowsAtBothEnds++;if(x!==A&&x!==b&&x!==v&&x!==t)s.highWitnessAdditionalRows++}if(dist(A,x)<dist(b,x)){ck(dist(t,x)<dist(b,x),'B lost row');s.allRowsAtBothEnds++;if(x!==A&&x!==b&&x!==v&&x!==t)s.highWitnessAdditionalRows++}}
 }
 return s
}
function intervalProof(){const N=1n<<20n,A=3481n,B=2500n,Q=A*B*N*N;let s={nodes:0,strictBoxes:0,emptyBoxes:0,maxDepth:0};function rec(l,u,n){s.nodes++;s.maxDepth=Math.max(s.maxDepth,n);let E=A*(2n*B-A)*N*N-B*B*l*l,H=(A-B)*(A*N*N-B*u*u);
 if(E<=0n){s.emptyBoxes++;return}if(4n*H*N*E+(N-u)*E*E<4n*H*Q*(N-u)){s.strictBoxes++;return}
 if(u-l<=1n)throw Error('unresolved');let m=(l+u)/2n;rec(l,m,n+1);rec(m,u,n+1)}
 rec(0n,N,0);return s}
console.log(JSON.stringify({algebraGeometry:replay(),looserContinuum:intervalProof()},null,2));
