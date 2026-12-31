"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t;}return a||1n;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}let g=gcd(n,d);return [n/g,d/g];}
const Z=F(0),O=F(1),T=F(2),add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const zeros=n=>Array.from({length:n},()=>Z),unit=(n,i)=>Array.from({length:n},(_,j)=>j===i?O:Z),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z),norm=a=>dot(a,a),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>a.map((x,i)=>sub(x,b[i])),scale=(a,t)=>a.map(x=>mul(x,t)),cat=(a,b)=>a.concat(b),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n));

let counter={assertions:0,baselineCircleBanks:0,baselineIndependentQuadruples:0,genericFiveSets:0,fittedAllowedQuadruples:0,strictReconstructedSpheres:0,actualOffSigns:0,orientationComponentEdges:0,positiveFrames:0,anchorPositiveRatios:0,mixedAnchorSideChecks:0,frameCoordinateSignChecks:0};
function ck(ok,m){counter.assertions++;if(!ok)throw Error(m);}
function qck(a,b,m){ck(eq(a,b),m);}
function vck(a,b,m){for(let i=0;i<a.length;i++)qck(a[i],b[i],m+"["+i+"]");}
const abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>a[0]*b[1]<=b[0]*a[1],lt=(a,b)=>a[0]*b[1]<b[0]*a[1],mn=(a,b)=>le(a,b)?a:b,sgn=a=>a[0]===0n?0:a[0]>0n?1:-1;
const tr=A=>A[0].map((_,i)=>A.map(r=>r[i])),mv=(A,x)=>A.map(r=>dot(r,x)),mm=(A,B)=>A.map(r=>tr(B).map(s=>dot(r,s)));
function rref(A,n){A=A.map(r=>r.slice());let piv=[],r=0;for(let j=0;j<n&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j][0])k++;if(k===A.length)continue;[A[r],A[k]]=[A[k],A[r]];let t=A[r][j];A[r]=A[r].map(x=>div(x,t));for(let i=0;i<A.length;i++)if(i!==r&&A[i][j][0])A[i]=minus(A[i],scale(A[r],A[i][j]));piv.push(j);r++;}return {A,piv};}
function rank(A,n){return rref(A,n).piv.length;}
function solve(A,b){let n=A.length,R=rref(A.map((r,i)=>cat(r,[b[i]])),n);ck(R.piv.length===n,"invertible actual evaluation");return R.A.map(r=>r[n]);}
function inv(A){let n=A.length,R=rref(A.map((r,i)=>cat(r,unit(n,i))),n);ck(R.piv.length===n,"invertible projective frame");return R.A.map(r=>r.slice(n));}
function det(A){A=A.map(r=>r.slice());let d=O,n=A.length;for(let j=0;j<n;j++){let k=j;while(k<n&&!A[k][j][0])k++;if(k===n)return Z;if(k!==j){[A[j],A[k]]=[A[k],A[j]];d=neg(d);}let t=A[j][j];d=mul(d,t);for(let i=j+1;i<n;i++)if(A[i][j][0]){let s=div(A[i][j],t);for(let l=j;l<n;l++)A[i][l]=sub(A[i][l],mul(s,A[j][l]));}}return d;}
function combos(xs,k){let out=[];function rec(i,a){if(a.length===k){out.push(a.slice());return;}for(let j=i;j<=xs.length-(k-a.length);j++){a.push(xs[j]);rec(j+1,a);a.pop();}}rec(0,[]);return out;}
const phi=(p)=>[O,p[0],p[1],sq(p[1]),sq(p[0])],G=p=>cat([O],cat(p,[norm(p)])),val=(q,p)=>dot(q,phi(p)),circ=t=>[div(sub(O,sq(t)),add(O,sq(t))),div(mul(T,t),add(O,sq(t)))];
function fit(P){let rows=P.map(p=>phi(p).slice(0,4)),b=P.map(p=>neg(sq(p[0])));return cat(solve(rows,b),[O]);}
function ellipseOK(q){let C=q[3];if(C[0]<=0n)return false;let h=neg(div(q[1],T)),k=neg(div(q[2],mul(T,C))),r=sub(add(sq(h),mul(C,sq(k))),q[0]);return r[0]>0n&&le(r,sq(sub(F(3),abs(h))))&&le(div(r,C),sq(sub(F(3),abs(k))));}
let ts=[F(-4),F(-3),F(-2),F(-5,4),F(-2,3),F(-1,3),F(-1,7),Z,F(1,8),F(2,5),F(3,4),F(1),F(3,2),F(2),F(5)],base=[];
for(let t of ts){let p=circ(t),trial=base.concat([p]);if(combos(trial,4).every(S=>rank(S.map(a=>phi(a).slice(0,4)),4)===4))base=trial;if(base.length===6)break;}
ck(base.length===6,"six baseline circle points");for(let S of combos(base,4)){ck(rank(S.map(phi),5)===4,"any four baseline circle points independent");counter.baselineIndependentQuadruples++;}
for(let S of combos(base,5))ck(rank(S.map(phi),5)<5,"five EXACT common-ellipse anchors are not a frame");counter.baselineCircleBanks++;
let seed=321;function rn(){seed=(1664525*seed+1013904223)>>>0;return Number(seed%199)-99;}
for(let bank=0;bank<2;bank++){
 let P,clusters,allIds,groups;
 for(let retry=0;retry<30;retry++){
  P=[];groups=[];for(let i=0;i<6;i++){groups.push([]);for(let j=0;j<2;j++){groups[i].push(P.length);P.push(plus(base[i],[F(rn(),100000000),F(rn(),100000000)]));}}
  P.push([F(1,7),F(1,9)],[F(2,3),F(4,5)],[F(-5,4),F(7,5)]);allIds=P.map((_,i)=>i);
  let okay=true;for(let S of combos(allIds,5))if(!det(S.map(i=>phi(P[i])))[0]){okay=false;break;}if(okay){for(let S of combos(allIds,5)){ck(det(S.map(i=>phi(P[i])))[0]!==0n,"generic actual perturbed five source labels independent");counter.genericFiveSets++;}break;}
  if(retry===29)throw Error("generic perturb failure");
 }
 let qs=[],sets=[];
 for(let g of combos(groups,4))for(let a of g[0])for(let b of g[1])for(let c of g[2])for(let d of g[3]){
  let I=[a,b,c,d].sort((i,j)=>i-j),q=fit(I.map(i=>P[i]));ck(ellipseOK(q),"every mixed-neighborhood quad actual genuine ellipse compactly contained");for(let i of I)qck(val(q,P[i]),Z,"four actual boundary labels");
  for(let j of allIds)if(!I.includes(j))ck(val(q,P[j])[0]!==0n,"no fifth boundary label");
  // Exact recoverable normalized power for near-parabolic X=(x,y,eps*y²).
  let rows=I.map(i=>phi(P[i]).slice(0,4)),d0=cat(solve(rows,I.map(i=>neg(sq(sq(P[i][1]))))),[Z]);qs.push({q,d0});sets.push(I);counter.fittedAllowedQuadruples++;
 }
 let bound=O;
 for(let j=0;j<sets.length;j++){let {q,d0}=qs[j],I=sets[j];for(let i of allIds)if(!I.includes(i)){
  let v=val(q,P[i]),err=add(val(d0,P[i]),sq(sq(P[i][1])));if(err[0])bound=mn(bound,div(abs(v),mul(F(4),abs(err))));
 }}
 let eps=O;while(!lt(sq(eps),bound))eps=div(eps,T);
 let target=P.map(([x,y])=>[bank===1?neg(x):x,y,mul(eps,sq(y))]),H=target.map(G),A=P.map(phi),orient=[];
 for(let k=0;k<sets.length;k++){
  let I=sets[k],{q,d0}=qs[k],dp=det(I.map(i=>A[i].slice(0,4))),dx=det(I.map(i=>H[i].slice(0,4)));ck(dp[0]!==0n&&dx[0]!==0n,"source and target affine boundary ranks");
  let s=sgn(dp)*sgn(dx);orient.push(s);
  let qq=plus(q,scale(d0,sq(eps))),ell=[bank===1?neg(qq[1]):qq[1],qq[2],div(sub(qq[3],O),eps)],w=cat([qq[0]],ell),center=scale(ell,F(-1,2)),r2=sub(norm(center),qq[0]);ck(r2[0]>0n,"actual reconstructed genuine sphere");
  for(let i of I){qck(sub(norm(minus(target[i],center)),r2),Z,"actual strict reconstructed sphere boundary");}
  for(let i of allIds)if(!I.includes(i)){
   let s0=val(q,P[i]),s1=sub(norm(minus(target[i],center)),r2);ck(sgn(s0)===sgn(s1)&&s1[0]!==0n,"actual sphere required strict signs");
   let dP=det(I.concat([i]).map(j=>A[j])),dH=det(I.concat([i]).map(j=>H[j]));qck(dP,mul(dp,s0),"source determinant identity");qck(dH,mul(dx,s1),"actual target determinant identity");ck(sgn(dP)*sgn(dH)===s,"five-row orientation factor");counter.actualOffSigns++;
  }counter.strictReconstructedSpheres++;
 }
 let visited=new Set([0]),queue=[0];while(queue.length){let a=queue.shift();for(let b=0;b<sets.length;b++)if(a!==b&&sets[a].filter(i=>sets[b].includes(i)).length===3){
  ck(orient[a]===orient[b],"adjacent admissible orientation factor equal");counter.orientationComponentEdges++;if(!visited.has(b)){visited.add(b);queue.push(b);}
 }}ck(visited.size===sets.length,"mixed cluster quad graph connected");
 let anchors=groups.map(g=>g[0]),A0=tr(anchors.slice(0,5).map(i=>A[i])),H0=tr(anchors.slice(0,5).map(i=>H[i]));
 let alpha=solve(A0,A[anchors[5]]),beta=solve(H0,H[anchors[5]]),rat=beta.map((v,j)=>div(v,alpha[j]));
 for(let j=0;j<5;j++){ck(alpha[j][0]!==0n&&beta[j][0]!==0n&&rat[j][0]>0n,"positive Cramer anchor ratios");counter.anchorPositiveRatios++;}
 let M=mm(H0.map(row=>row.map((v,j)=>mul(v,rat[j]))),inv(A0)),MI=inv(M),e=orient[0];ck(sgn(det(M))===e,"projective frame orientation");
 for(let j=0;j<5;j++)vck(mv(M,A[anchors[j]]),scale(H[anchors[j]],rat[j]),"positive actual anchor homogeneous correspondence");
 vck(mv(M,A[anchors[5]]),H[anchors[5]],"sixth anchor actual frame correspondence");
 for(let i of allIds){let z=mv(MI,H[i]),c1=mv(inv(A0),z),c2=mv(inv(A0),A[i]);for(let j=0;j<5;j++){ck(sgn(c1[j])===sgn(c2[j]),"same oriented frame coordinates");counter.frameCoordinateSignChecks++;}
  for(let I of combos(anchors,4)){
   let d1=det(I.map(j=>A[j]).concat([z])),d2=det(I.concat([i]).map(j=>A[j]));ck(sgn(d1)===sgn(d2),"exact positive frame hyperplane side certificate");counter.mixedAnchorSideChecks++;
  }
 }counter.positiveFrames++;
}
console.log(JSON.stringify(counter,null,2));
