// Exact rational structural perturbation controls for weak onion layers.
let seed=824931,assertions=0;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}function ck(x,m){assertions++;if(!x)throw Error(m)}
let stats={banks:0,sites:0,originalLayers:0,weakLayers:0,lineLayers:0,bumpedSites:0,orientationChecks:0,eligibleEdges:0,throughExcluded:0,edgePairChecks:0,originalCrosses:0,eligibleAngularOrders:0,gridTrials:0,strictTriples:0,maxCommonDenBits:0};
function O(a,b,c){return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])}
function sgn(x){return x>0n?1:x<0n?-1:0}function cmp(a,b){return a<b?-1:a>b?1:0}function min(a,b){return a<b?a:b}function max(a,b){return a>b?a:b}
function on(a,b,c){return O(a,b,c)===0n&&min(a[0],b[0])<=c[0]&&c[0]<=max(a[0],b[0])&&min(a[1],b[1])<=c[1]&&c[1]<=max(a[1],b[1])}
function meet(a,b,c,d){return sgn(O(a,b,c))*sgn(O(a,b,d))<0&&sgn(O(c,d,a))*sgn(O(c,d,b))<0||on(a,b,c)||on(a,b,d)||on(c,d,a)||on(c,d,b)}
function hull(P,I){let a=I.slice().sort((i,j)=>cmp(P[i][0],P[j][0])||cmp(P[i][1],P[j][1]));if(a.length<=2)return a;
 let L=[],R=[];for(let i of a){while(L.length>1&&O(P[L.at(-2)],P[L.at(-1)],P[i])<=0n)L.pop();L.push(i)}
 for(let i of a.slice().reverse()){while(R.length>1&&O(P[R.at(-2)],P[R.at(-1)],P[i])<=0n)R.pop();R.push(i)}return L.slice(0,-1).concat(R.slice(0,-1))}
function param(P,i,a,b){let k=P[a][0]!==P[b][0]?0:1,num=P[i][k]-P[a][k],den=P[b][k]-P[a][k];if(den<0n){num=-num;den=-den}return[num,den]}
function expand(P,I,H){if(H.length<=1)return H;if(H.length===2)return I.slice().sort((i,j)=>{let [a,b]=param(P,i,H[0],H[1]),[c,d]=param(P,j,H[0],H[1]);return cmp(a*d,c*b)});
 let L=[];for(let i=0;i<H.length;i++){let a=H[i],b=H[(i+1)%H.length],T=I.filter(v=>v!==b&&on(P[a],P[b],P[v]));T.sort((i,j)=>{let [x,y]=param(P,i,a,b),[z,t]=param(P,j,a,b);return cmp(x*t,z*y)});L.push(...T)}ck(new Set(L).size===L.length,"weak layer unique");return L}
function peel(P,weak){let R=P.map((_,i)=>i),Ls=[];while(R.length){let H=hull(P,R),L=weak?expand(P,R,H):H;Ls.push({H,L});R=R.filter(i=>!L.includes(i))}return Ls}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n}function lcm(a,b){return a/gcd(a,b)*b}
function bump(P,Ls){let E=1n<<30n,R=P.map(([x,y])=>({x,y,d:1n}));
 for(let layer of Ls){let {H,L}=layer;if(H.length<=1)continue;if(H.length===2){stats.lineLayers++;let a=H[0],b=H[1],dx=P[b][0]-P[a][0],dy=P[b][1]-P[a][1];for(let i of L){let [u,v]=param(P,i,a,b),den=E*v*v,k=u*u;R[i]={x:P[i][0]*den-dy*k,y:P[i][1]*den+dx*k,d:den};if(k)stats.bumpedSites++}continue}
 if(L.length>H.length)stats.weakLayers++;
 for(let j=0;j<H.length;j++){let a=H[j],b=H[(j+1)%H.length],dx=P[b][0]-P[a][0],dy=P[b][1]-P[a][1];for(let i of L)if(i!==a&&i!==b&&on(P[a],P[b],P[i])){let [u,v]=param(P,i,a,b),den=E*v*v,k=u*(v-u);R[i]={x:P[i][0]*den+dy*k,y:P[i][1]*den-dx*k,d:den};stats.bumpedSites++}}
 }
 let D=R.reduce((d,r)=>lcm(d,r.d),1n),Q=R.map(r=>[r.x*(D/r.d),r.y*(D/r.d)]);stats.maxCommonDenBits=Math.max(stats.maxCommonDenBits,D.toString(2).length);
 // Additional generic perturbation on a fine rational grid.
 let scale=1n<<60n,T=[],M=P.length*(P.length-1)/2+P.length+3;
 for(let i=0;i<Q.length;i++){let found=false;for(let x=0;x<M&&!found;x++)for(let y=0;y<M&&!found;y++){
  let q=[Q[i][0]*scale+BigInt(x),Q[i][1]*scale+BigInt(y)];stats.gridTrials++;if(T.some(p=>p[0]===q[0]&&p[1]===q[1])||T.some((p,j)=>T.slice(j+1).some(r=>O(p,r,q)===0n)))continue;T.push(q);found=true}
 ck(found,"grid exists")}
 return T
}
function vec(a,b){return[b[0]-a[0],b[1]-a[1]]}function dot(a,b){return a[0]*b[0]+a[1]*b[1]}function cross(a,b){return a[0]*b[1]-a[1]*b[0]}function half(a){return a[1]>0n||(a[1]===0n&&a[0]>=0n)?0:1}
function ang(a,b){return half(a)-half(b)||-sgn(cross(a,b))}function rel(base,a,b){return ang([dot(base,a),cross(base,a)],[dot(base,b),cross(base,b)])}
function stock(b){let P=[];function square(r,s,offset){let H=[[-r,-r],[r,-r],[r,r],[-r,r]];for(let i=0;i<4;i++){let a=H[i],c=H[(i+1)%4],N=1+rnd(3);for(let j=0;j<=N;j++){let t=j/(N+1),x=Math.round(a[0]+t*(c[0]-a[0])),y=Math.round(a[1]+t*(c[1]-a[1]));P.push([BigInt(x+s*y+offset),BigInt(y)])}}}
 square(120,b%3-1,0);if(b%2===0)square(24,b%3-1,2);if(b%3===0)for(let i=-3;i<=3;i++)P.push([BigInt(i+1),BigInt(2*i+1)]);else if(b%3===1)P.push([1n,2n]);return P
}
for(let b=0;b<35;b++){let P=stock(b),N=P.length,L=peel(P,true),Q=bump(P,L),L2=peel(Q,false);stats.banks++;stats.sites+=N;stats.originalLayers+=L.length;ck(L.length===L2.length,"same depth");
 for(let j=0;j<L.length;j++){let A=L[j].L,B=L2[j].L;ck(A.length===B.length&&A.every(i=>B.includes(i)),"same layer");if(L[j].H.length>=3){let i=B.indexOf(A[0]);ck(A.every((v,k)=>B[(i+k)%B.length]===v),"preserved layer cyclic order")}}
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(let k=j+1;k<N;k++){let a=sgn(O(P[i],P[j],P[k])),c=sgn(O(Q[i],Q[j],Q[k]));ck(c!==0,"GP perturb");stats.strictTriples++;if(a){ck(a===c,"orientation sign");stats.orientationChecks++}}
 let E=[],adj=Array.from({length:N},()=>[]);
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){if(P.some((v,k)=>k!==i&&k!==j&&on(P[i],P[j],v))){stats.throughExcluded++;continue}E.push([i,j]);adj[i].push(j);adj[j].push(i);stats.eligibleEdges++}
 for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){let [a,b]=E[i],[c,d]=E[j];if(new Set([a,b,c,d]).size!==4)continue;let x=meet(P[a],P[b],P[c],P[d]),y=meet(Q[a],Q[b],Q[c],Q[d]);ck(x===y,"eligible crossing preservation");stats.edgePairChecks++;if(x)stats.originalCrosses++}
 let H=L[0].L;
 for(let s=0;s<N;s++){let r1,r2;if(H.includes(s)){let j=H.indexOf(s),v=H[(j+1)%H.length];r1=vec(P[s],P[v]);r2=vec(Q[s],Q[v])}else{let j=0n;while(P.some((v,k)=>k!==s&&cross([1n,j],vec(P[s],v))===0n))j++;r1=r2=[1n,j];ck(Q.every((v,k)=>k===s||cross(r2,vec(Q[s],v))!==0n),"reference preserved")}
 let A=adj[s].slice().sort((i,j)=>rel(r1,vec(P[s],P[i]),vec(P[s],P[j]))),B=adj[s].slice().sort((i,j)=>rel(r2,vec(Q[s],Q[i]),vec(Q[s],Q[j])));ck(A.every((v,i)=>B[i]===v),"eligible angular order");stats.eligibleAngularOrders++
 }
}
console.log(JSON.stringify({...stats,assertions},null,2));