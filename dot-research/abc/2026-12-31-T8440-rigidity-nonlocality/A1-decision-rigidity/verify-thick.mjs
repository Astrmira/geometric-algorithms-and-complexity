function verify(){
 let seed=0x71d232ab;function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
 let assertions=0;const chk=(b,w)=>{assertions++;if(!b)throw Error(w)},abs=x=>x<0n?-x:x,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n),sub=(a,b)=>a.map((x,i)=>x-b[i]),mul=(a,k)=>a.map(x=>x*k),gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a},lcm=(a,b)=>a/gcd(a,b)*b;
 function det(A){let n=A.length;if(!n)return 1n;let D=A.map(r=>r.slice()),sgn=1n,prev=1n;for(let k=0;k<n-1;k++){let p=k;while(p<n&&!D[p][k])p++;if(p===n)return 0n;if(p!==k){let r=D[p];D[p]=D[k];D[k]=r;sgn=-sgn}let q=D[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){let x=D[i][j]*q-D[i][k]*D[k][j];chk(x%prev===0n,'exact Bareiss division');D[i][j]=x/prev}for(let i=k+1;i<n;i++)D[i][k]=0n;prev=q}return sgn*D[n-1][n-1]}
 function rank(A,N){let D=A.map(r=>r.slice()),i=0;for(let j=0;j<N&&i<D.length;j++){let p=i;while(p<D.length&&!D[p][j])p++;if(p===D.length)continue;[D[i],D[p]]=[D[p],D[i]];for(let q=i+1;q<D.length;q++)if(D[q][j]){let a=D[i][j],b=D[q][j];for(let k=j;k<N;k++)D[q][k]=a*D[q][k]-b*D[i][k];let g=D[q].reduce((s,x)=>gcd(s,x),0n);if(g>1n)D[q]=D[q].map(x=>x/g)}i++}return i}
 function combos(n,k){let O=[];function r(A,i){if(A.length===k){O.push(A);return}for(let j=i;j<=n-(k-A.length);j++)r(A.concat(j),j+1)}r([],0);return O}
 function sphere(d){let m=BigInt(1+rng(15)),a=Array.from({length:d-1},()=>BigInt(rng(31)-15)),s=dot(a,a);return{D:m*m+s,P:[m*m-s,...a.map(x=>2n*m*x)]}}
 function hull(P){let n=P.length,d=P[0].length,F=[];for(let I of combos(n,d)){let A=I.slice(1).map(i=>sub(P[i],P[I[0]])),v=Array.from({length:d},(_,j)=>(j%2?-1n:1n)*det(A.map(r=>r.filter((_,k)=>k!==j))));if(!dot(v,v))continue;let sign=P.map(p=>dot(v,sub(p,P[I[0]]))),pos=sign.some(x=>x>0n),neg=sign.some(x=>x<0n);if(pos&&neg)continue;if(sign.filter(x=>!x).length!==d)return null;if(pos)v=mul(v,-1n);F.push({I,v})}if(!F.length)return null;let EMap=new Map();for(let f of F)for(let [i,j]of combos(f.I.length,2)){let u=f.I[i],v=f.I[j],k=u+','+v;if(!EMap.has(k))EMap.set(k,[u,v])}return{F,E:[...EMap.values()]}}
 function rows(P,E){let n=P.length,d=P[0].length,A=[];for(let [i,j]of E){let e=sub(P[i],P[j]);for(let a=0;a<d;a++)for(let b=a+1;b<d;b++){let r=Array(n*d).fill(0n);r[i*d+a]=e[b];r[j*d+a]=-e[b];r[i*d+b]=-e[a];r[j*d+b]=e[a];A.push(r)}}let tangent=P.map((p,i)=>Array.from({length:n*d},(_,k)=>Math.floor(k/d)===i?p[k%d]:0n));return{A,tangent}}
 function parallel(a,b){for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)if(a[i]*b[j]!==a[j]*b[i])return false;return true}
 function best(P,w){let a=P.map(p=>dot(p,w)),v=a.reduce((s,x)=>x>s?x:s);return a.map((x,i)=>x===v?i:-1).filter(i=>i>=0).join(',')}

 let banks=0,edgeTrials=0,thickPairStrips=0,mismatch=0,outsideAmbig=0,insideAmbig=0,randomQueries=0,rootControls=0,densityControls=0;
 function maxLabel(P,w){let V=P.map(p=>dot(p,w)),order=V.map((v,i)=>i).sort((a,b)=>V[a]>V[b]?-1:V[a]<V[b]?1:a-b);return{order,V}}
 const gt=(g,D,wn,a,b)=>g>0n&&g*g*b*b>a*a*D*D*wn,ge=(g,D,wn,a,b)=>g>=0n&&g*g*b*b>=a*a*D*D*wn;
 for(let d=3;d<=5;d++)for(let z=0;z<26;z++){
   let n=d+3+rng(3),S=Array.from({length:n},()=>sphere(d)),D=S.reduce((a,x)=>lcm(a,x.D),1n),P=S.map(x=>mul(x.P,D/x.D));if(new Set(P.map(x=>x.join(','))).size!==n||rank(P.slice(1).map(p=>sub(p,P[0])),d)!==d)continue;let H=hull(P);if(!H)continue;
   let minSq=null;for(let [i,j]of combos(n,2)){let t=dot(sub(P[i],P[j]),sub(P[i],P[j]));if(minSq===null||t<minSq)minSq=t}let inv=1n;while(minSq*inv*inv<D*D)inv*=2n;
   let L=10000n*inv*BigInt(d),rd=L*L+1n,rc=L*L-1n,rs=2n*L,etaN=2n*inv,etaD=L;chk(etaN*etaN*BigInt(32*32*d)<=etaD*etaD,'eta <=1/(32sqrt d)');
   function rotate(i,sgn){let Q=P.map(p=>mul(p,rd));Q[i][0]=P[i][0]*rc-BigInt(sgn)*P[i][1]*rs;Q[i][1]=P[i][0]*BigInt(sgn)*rs+P[i][1]*rc;chk(dot(Q[i],Q[i])===(D*rd)*(D*rd),'actual nearby unit stock');let V=sub(Q[i],mul(P[i],rd));chk(dot(V,V)*L*L<=4n*D*D*rd*rd,'actual vertex displacement ≤R=2/L');return Q}
   let Q=rotate(z%n,1),T=rotate((z+1)%n,-1),Eset=new Set(H.E.map(e=>e.join(',')));
   function classify(w){if(!dot(w,w))return;let A=maxLabel(Q,w),B=maxLabel(T,w);if(A.V[A.order[0]]===A.V[A.order[1]]||B.V[B.order[0]]===B.V[B.order[1]])return;let i=A.order[0],j=B.order[0];if(i===j)return;mismatch++;let F=maxLabel(P,w),g=F.V[F.order[0]]-F.V[F.order[2]];
   if(gt(g,D,dot(w,w),64n*etaN,etaD)){outsideAmbig++;let e=[i,j].sort((a,b)=>a-b),v=sub(P[e[0]],P[e[1]]),Y=sub(mul(w,dot(v,v)),mul(v,dot(w,v))),G=maxLabel(P,Y),wn=dot(Y,Y);chk(wn>0n&&dot(Y,v)===0n,'actual projected query nonzero orthogonal');let val=dot(P[i],Y);chk(val===dot(P[j],Y)&&G.V.every((x,k)=>k===i||k===j||x<val),'actual pair strict base interface');chk(Eset.has(e.join(',')),'actual outside-ambiguity mismatch belongs base edge');let minGap=G.V.filter((_,k)=>k!==i&&k!==j).map(x=>val-x).reduce((a,b)=>a<b?a:b);chk(ge(minGap,D,wn,40n*etaN,etaD),'actual projection lands thick third-margin patch');}
   else insideAmbig++;
   }
   for(let [i,j]of H.E){edgeTrials++;let y=Array(d).fill(0n);for(let f of H.F)if(f.I.includes(i)&&f.I.includes(j))y=y.map((x,k)=>x+f.v[k]);let gap=P.filter((_,k)=>k!==i&&k!==j).map(p=>dot(sub(P[i],p),y)).reduce((a,b)=>a<b?a:b),thick=ge(gap,D,dot(y,y),40n*etaN,etaD),e=sub(P[i],P[j]),f=sub(Q[i],Q[j]),g=sub(T[i],T[j]),a=dot(e,f),b=dot(e,g),ny=dot(y,f),my=dot(y,g);chk(a>0n&&b>0n,'oriented normal tilt denominator positive');
    // roots in gnomonic y/e ray parameter; choose exact midpoint, then normalize direction only conceptually.
    let den=2n*a*b,num=-ny*b-my*a;if(ny*b===my*a)continue;let w=y.map((v,k)=>den*v+num*e[k]);let A=maxLabel(Q,w),B=maxLabel(T,w);chk(dot(sub(Q[i],Q[j]),w)*dot(sub(T[i],T[j]),w)<0n,'actual query between exact pair boundaries');rootControls++;
    if(thick){chk((A.order[0]===i||A.order[0]===j)&&(B.order[0]===i||B.order[0]===j)&&A.order[0]!==B.order[0],'thick slab actual two-label mismatch');thickPairStrips++}
    classify(w);
   }
   for(let j=0;j<150;j++){let w=Array.from({length:d},()=>BigInt(rng(301)-150));classify(w);randomQueries++}
   banks++;
 }
 // Uniform spherical t density and root derivative bounds at integer-rational |t|≤1/(8sqrt d).
 for(let d=2;d<=128;d++){let den=BigInt(128*d),a=BigInt(d);for(let b=1;b<=10;b++){let t=BigInt(b),T=t*t,D=den*den;if(64n*BigInt(d)*T>D)continue;if(d>=3){chk(4n*(D-T)**BigInt(d-3)>=D**BigInt(d-3),'squared sphere density lower ≥1/4');}else chk(D<=4n*(D-T),'sphere circle density upper squared ≤4');chk((D+T)**3n<=4n*D**3n,'squared threshold derivative ≥1/4');densityControls++}}
 return{status:'MATCH',actualUnitPerturbationBanks:banks,actualBaseEdgeTrials:edgeTrials,actualBetweenRootControls:rootControls,actualThickMismatchStrips:thickPairStrips,actualMismatches:mismatch,outsideMultiwayAmbiguity:outsideAmbig,insideMultiwayAmbiguity:insideAmbig,randomActualQueryDirections:randomQueries,exactDensityAndRootDerivativeControls:densityControls,assertions}
}
console.log(JSON.stringify(verify(),null,2));