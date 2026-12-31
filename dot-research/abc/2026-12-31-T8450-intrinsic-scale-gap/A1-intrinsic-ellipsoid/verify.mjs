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


 function maxLabel(P,w){let V=P.map(p=>dot(p,w)),order=V.map((v,i)=>i).sort((a,b)=>V[a]>V[b]?-1:V[a]<V[b]?1:a-b);return{order,V}}
 const gt=(g,D,wn,a,b)=>g>0n&&g*g*b*b>a*a*D*D*wn,ge=(g,D,wn,a,b)=>g>=0n&&g*g*b*b>=a*a*D*D*wn;
 let banks=0,thickCore=0,collars=0,collarPointChecks=0,top2TubeChecks=0,marginChecks=0,linearizationChecks=0,capBernoulli=0,zeroRankCases=0;
 for(let d=3;d<=5;d++)for(let z=0;z<28;z++){
  let n=d+3+rng(3),S=Array.from({length:n},()=>sphere(d)),D=S.reduce((a,x)=>lcm(a,x.D),1n),P=S.map(x=>mul(x.P,D/x.D));if(new Set(P.map(x=>x.join(','))).size!==n||rank(P.slice(1).map(p=>sub(p,P[0])),d)!==d)continue;let H=hull(P);if(!H)continue;let minSq=null;for(let[i,j]of combos(n,2)){let t=dot(sub(P[i],P[j]),sub(P[i],P[j]));if(minSq===null||t<minSq)minSq=t}
  let inv=1n;while(minSq*inv*inv<D*D)inv*=2n;let L=10000n*inv*BigInt(d),rd=L*L+1n,rc=L*L-1n,rs=2n*L,etaN=4n*inv,etaD=L;chk(etaN*etaN*BigInt(1024*d)<=etaD*etaD,'true small eta');
  // Actual chart Q_i rotation with exact tangent coordinates v_i=(Q_i/(p_i·Q_i))-p_i. All vector fractions represented common denominator.
  let u=z%n,Qp=P.map(p=>mul(p,rd));Qp[u][0]=rc*P[u][0]-rs*P[u][1];Qp[u][1]=rs*P[u][0]+rc*P[u][1];let inner=dot(P[u],Qp[u]);chk(inner>0n&&dot(Qp[u],Qp[u])===D*D*rd*rd,'true rational unit rotation and positive chart dot');
  // v_u = Qnum*D/inner − Pnum/D = (Qnum*D² − Pnum*inner)/(D*inner)
  let VN=Qp[u].map((x,k)=>x*D*D-P[u][k]*inner),VD=D*inner;chk(dot(VN,P[u])===0n&&dot(VN,VN)*L*L<=16n*VD*VD,'actual tangent chart ||v||≤4/L');
  for(let [i,j]of H.E){let e=sub(P[i],P[j]),e2=dot(e,e),F=sub(Qp[i],Qp[j]),ef=dot(e,F);chk(ef>0n,'positive exact tilt denominator');
    // rho_Q vector has sqrt(e2) factor, rho_lin also same root: scale by sqrt(e2) and check rational squared error.
    // rho_Q/sqrt(e2) = [F*e2−e*ef]/(e2*ef).
    // linear_ρ(v) /sqrt(e2) = D*[Ve*e2−e(e·Ve)]/(VD*e2²).
    let Ve=i===u?VN:j===u?mul(VN,-1n):Array(d).fill(0n),a=F.map((x,k)=>x*e2-e[k]*ef),ad=e2*ef,b=Ve.map((x,k)=>D*(x*e2-e[k]*dot(e,Ve))),bd=VD*e2*e2,err=a.map((x,k)=>x*bd-b[k]*ad),ed=ad*bd;
    chk(dot(err,err)*e2*etaD**4n<=144n*etaN**4n*ed*ed,'exact actual chart tilt linearization ≤12eta²');linearizationChecks++;
    let y=Array(d).fill(0n),facet=null;for(let f of H.F)if(f.I.includes(i)&&f.I.includes(j)){y=y.map((x,k)=>x+f.v[k]);if(!facet)facet=f}
    let gap=W=>P.filter((_,k)=>k!==i&&k!==j).map(p=>dot(sub(P[i],p),W)).reduce((a,x)=>x<a?x:a),yg=gap(y);if(!ge(yg,D,dot(y,y),40n*etaN,etaD))continue;thickCore++;
    let B=facet.v;chk(dot(e,B)===0n&&gap(B)===0n&&dot(e,y)===0n,'actual boundary direction at third tie');
    // rational interpolation of normal y (thick) and B (boundary); find real collar gap in [20η,40η).
    let lo=0n,hi=1n,den=1n,W=null;
    for(let it=0;it<240;it++){let mid=lo+hi;let X=B.map((x,k)=>x*(2n*den-mid)+y[k]*mid),wn=dot(X,X),g=gap(X);chk(wn>0n,'nonzero generic cone interpolation');
     if(ge(g,D,wn,20n*etaN,etaD)&&!ge(g,D,wn,40n*etaN,etaD)){W=X;break}
     if(ge(g,D,wn,40n*etaN,etaD)){hi=mid;lo*=2n}else{lo=mid;hi*=2n}den*=2n;
    }
    chk(W!==null,'actual collar exists on boundary-to-core arc');collars++;let g=gap(W),wn=dot(W,W);chk(ge(g,D,wn,20n*etaN,etaD)&&!ge(g,D,wn,40n*etaN,etaD)&&dot(e,W)===0n,'true collar direction within specified score gap');collarPointChecks++;
    let M=1n;while(e2*etaD*etaD>etaN*etaN*M*M*wn)M*=2n;for(let sign of [-1n,0n,1n]){let w=W.map((x,k)=>M*x+sign*e[k]),F=maxLabel(P,w);chk([i,j].includes(F.order[0])&&[i,j].includes(F.order[1])&&F.V[F.order[1]]>F.V[F.order[2]],'actual unique top2 pair in collar tube');top2TubeChecks++;let gap3=F.V[F.order[0]]-F.V[F.order[2]];chk(!gt(gap3,D,dot(w,w),64n*etaN,etaD),'actual collar tube in multiway ambiguity mass');marginChecks++}
  }
  banks++;
 }
 // Exact Bernoulli lower bound for cap expansion: a=10η; eta≤1/(32√d).
 for(let d=3;d<=2000;d++){let den=2048n*BigInt(d),num=den-100n;chk((den-num)*BigInt(d-3)*2n<=den,'exact Bernoulli cos-power bound ≥1/2');capBernoulli++}
 return{status:'MATCH',physicalUnitChartBanks:banks,actualTiltLinearizationChecks:linearizationChecks,thickCoreControls:thickCore,actualCollarInterpolations:collars,exactCollarPointChecks:collarPointChecks,actualTop2TubeChecks:top2TubeChecks,actualMultiwayMarginMembershipChecks:marginChecks,rationalCapBernoulliControls:capBernoulli,assertions}
}
console.log(JSON.stringify(verify(),null,2));