function main(){
let stats={asserts:0,polygonBanks:0,zeroNormals:0,rayBanks:0,vertexBanks:0,normalChecks:0,actualGramGroups:0,boundarySegmentChecks:0,sharpCases:0,sharpSPD:0,zeroSupportingWeight:0,nullPerturbBanks:0,traceChecks:0,groupPreservation:0};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),su=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),rc=(a,b)=>cmp(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a<b?-1:a>b?1:0,sq=a=>mu(a,a),neg=a=>R(-a[0],a[1]),max=(a,b)=>rc(a,b)>=0?a:b,min=(a,b)=>rc(a,b)<=0?a:b,sum=a=>a.reduce(ad,R(0)),norm=a=>sum(a.map(sq)),dot=(a,b)=>sum(a.map((z,i)=>mu(z,b[i]))),N=x=>Number(x[0])/Number(x[1]),ass=(p,m)=>{stats.asserts++;if(!p)throw Error(m)};
const Z=R(0),O=R(1),clip=(x,l,u)=>min(u,max(l,x));

let Dq=2;
const Q=(a,b=Z)=>[Array.isArray(a)?a:R(a),Array.isArray(b)?b:R(b)],qad=(a,b)=>[ad(a[0],b[0]),ad(a[1],b[1])],qneg=a=>[neg(a[0]),neg(a[1])],qsu=(a,b)=>qad(a,qneg(b)),qmu=(a,b)=>[ad(mu(a[0],b[0]),mu(R(Dq),mu(a[1],b[1]))),ad(mu(a[0],b[1]),mu(a[1],b[0]))],qscale=(a,r)=>a.map(x=>mu(x,r)),qsign=a=>{let x=rc(a[0],Z),y=rc(a[1],Z);if(!x)return y;if(!y||x===y)return x;let s=rc(sq(a[0]),mu(R(Dq),sq(a[1])));return s*x},qcmp=(a,b)=>qsign(qsu(a,b)),qdot=(a,b)=>a.map((x,i)=>qmu(x,b[i])).reduce(qad,Q(0)),qnorm=a=>qdot(a,a),qdv=(a,b)=>{let d=su(sq(b[0]),mu(R(Dq),sq(b[1])));return qscale(qmu(a,[b[0],neg(b[1])]),dv(O,d))},qsm=(a,b)=>a.map((x,i)=>qad(x,b[i])),qmul=(a,b)=>a.map(x=>qmu(x,b)),qzero=Q(0),qone=Q(1),qr=x=>Q(x),qmatmul=(A,B)=>A.map(a=>B[0].map((_,j)=>qdot(a,B.map(b=>b[j]))));
let seed=6839247;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function unit(t){let s=R(t,11),den=ad(O,sq(s));return[dv(su(O,sq(s)),den),dv(mu(R(2),s),den)]}
function pm(v){return [[qscale(qad(qone,v[0]),R(1,2)),qscale(v[1],R(1,2))],[qscale(v[1],R(1,2)),qscale(qsu(qone,v[0]),R(1,2))]]}
function gram(v,t,b,f,o){
 // two actual unit eigen-directions represented by their rank-one Gram projectors, with positive weights.
 let A=pm(v.map(qr)),B=pm(v.map(x=>qr(neg(x)))),Ap=qmatmul(A,A),Bp=qmatmul(B,B);
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){ass(!qcmp(A[i][j],Ap[i][j])&&!qcmp(B[i][j],Bp[i][j]),"unit Gram projector")}
 ass(!qcmp(qad(A[0][0],A[1][1]),qone)&&!qcmp(qad(B[0][0],B[1][1]),qone),"rank1");
 ass(rc(su(t,mu(R(2),b)),Z)>0&&rc(f,Z)>0&&rc(o,Z)>0&&!rc(ad(ad(t,f),o),O),"strict SPD weights");stats.actualGramGroups++;
}
function polygon(G){
 Dq=G===5?5:2;let rad=G===2?Q(0):G===3?Q(R(1,2)):G===4?Q(Z,R(1,2)):Q(R(1,4),R(1,4)),fac=qad(qone,rad),s=unit(rand(31)-15),rho=R(rand(19),20),v=s.map(x=>mu(x,rho));let vv=v.map(qr),center=qmul(vv,fac),normals=[],grp=[];
 for(let j=0;j<G;j++){let a=unit(rand(33)-16),t=R(2+rand(6),10),b=rand(7)===0?Z:mu(t,R(1+rand(8),20)),rem=su(O,t),fixed=mu(rem,R(1+rand(8),10)),omit=su(rem,fixed),c=ad(omit,mu(t,R(1,2)));gram(a,t,b,fixed,omit);if(b[0])normals.push(a);else stats.zeroNormals++;grp.push({a,b,c});}
 let A=normals.map(a=>a.map(qr));for(let a of A){ass(!qcmp(qnorm(a),qone),"normal");stats.normalChecks++}
 function feas(w){return A.every(a=>qcmp(qdot(a,w),qneg(rad))>=0)}
 let candidate=null,kind=null;
 // all recession rays of a nontrivial planar homogeneous halfspace intersection occur among perpendicular constraint directions, or no constraints.
 let rays=A.flatMap(a=>[[qneg(a[1]),a[0]],[a[1],qneg(a[0])]]);if(!A.length)rays=[[qone,qzero]];
 for(let v of rays){if(A.every(a=>qsign(qdot(a,v))>=0)){candidate=qsm(center,qmul(v,Q(4)));kind="ray";break}}
 if(!candidate){for(let i=0;i<A.length;i++)for(let j=0;j<i;j++){let a=A[i],b=A[j],det=qsu(qmu(a[0],b[1]),qmu(a[1],b[0]));if(!qsign(det))continue;let w=[qdv(qmu(rad,qsu(a[1],b[1])),det),qdv(qmu(rad,qsu(b[0],a[0])),det)];if(!feas(w))continue;let p=qsm(center,w);if(qcmp(qnorm(p),qone)>=0){candidate=p;kind="vertex";}}}
 ass(candidate!==null,"bounded tangent polygon must have endpoint outside");ass(qcmp(qnorm(vv),qone)<0&&qcmp(qnorm(candidate),qone)>=0,"crosses unit circle");
 let delta=max(Z,grp.reduce((x,g)=>max(x,su(g.c,mu(g.b,dot(g.a,v)))),Z));
 for(let g of grp){let err=p=>qsu(qr(g.c),qmu(qr(g.b),qdot(g.a.map(qr),p)));ass(qcmp(err(vv),qmu(fac,qr(delta)))<=0&&qcmp(err(candidate),qmu(fac,qr(delta)))<=0,"entire segment safe");stats.boundarySegmentChecks++;}
 if(kind==="ray")stats.rayBanks++;else stats.vertexBanks++;stats.polygonBanks++;
}
for(let G=2;G<=5;G++)for(let t=0;t<160;t++)polygon(G);
function sharp(G,m,eps){
 let normals,v,r;
 if(G===2){Dq=2;normals=[[Q(1),Q(0)],[Q(-1),Q(0)]];v=[Q(0),Q(1)];r=Q(0)}
 else if(G===3){Dq=3;normals=[[Q(1),Q(0)],[Q(R(-1,2)),Q(Z,R(1,2))],[Q(R(-1,2)),Q(Z,R(-1,2))]];v=[Q(R(1,2)),Q(Z,R(1,2))];r=Q(R(1,2))}
 else{Dq=2;normals=[[Q(1),Q(0)],[Q(0),Q(1)],[Q(-1),Q(0)],[Q(0),Q(-1)]];v=[Q(Z,R(1,2)),Q(Z,R(1,2))];r=Q(Z,R(1,2))}
 ass(!qcmp(qnorm(v),qone),"kernel unit");let bar=[Q(0),Q(0)],K=pm(v),Mx=null;
 for(let a of normals){ass(!qcmp(qnorm(a),qone),"unit normal");bar=qsm(bar,a);let C=pm(a),CP=qmatmul(C,C);for(let i=0;i<2;i++)for(let j=0;j<2;j++)ass(!qcmp(C[i][j],CP[i][j]),"actual rank1 group");
 let T=qmatmul(K,C),val=qad(T[0][0],T[1][1]);ass(!qcmp(val,qscale(qad(qone,qdot(v,a)),R(1,2))),"trace energy");if(!Mx||qcmp(val,Mx)>0)Mx=val;
 }
 ass(bar.every(x=>!qsign(x))&&!qcmp(Mx,qscale(qad(qone,r),R(1,2))),"sharp equality");
 let frac=Q(ad(mu(su(O,eps),R(1,2*m)),dv(eps,R(m+1))));
 let int=qad(qscale(Mx,mu(su(O,eps),R(1,m))),Q(dv(eps,R(m+1))));
 ass(!qcmp(int,qad(qscale(qad(qone,r),mu(su(O,eps),R(1,2*m))),Q(dv(eps,R(m+1))))),"sharp mix");
 if(!eps[0]){ass(!qcmp(qdv(int,frac),qad(qone,r)),"sharp ratio");stats.sharpCases++}else{ass(qcmp(qdv(int,frac),qad(qone,r))<=0&&qcmp(int,frac)>=0,"SPD approaching");stats.sharpSPD++}
}
for(let G=2;G<=4;G++)for(let m=1;m<=8;m++){sharp(G,m,Z);sharp(G,m,R(1,1000))}

function pentagon(m,eps){Dq=5;
 let r=Q(R(1,4),R(1,4)),c=Q(R(-1,4),R(1,4)),a=Q(1),bb=qneg(r);
 let Gram=Array.from({length:5},(_,i)=>Array.from({length:5},(_,j)=>{let d=Math.abs(i-j);return d===0?a:d===1||d===4?c:bb})),GG=qmatmul(Gram,Gram);
 for(let i=0;i<5;i++){ass(!qsign(Gram[i].reduce(qad,Q(0))),"pentagon centroid");for(let j=0;j<5;j++)ass(!qcmp(GG[i][j],qscale(Gram[i][j],R(5,2))),"PSD rank2 exact Gram");}
 let len=qscale(r,R(2));ass(!qcmp(qmu(len,len),qscale(qad(a,c),R(2))),"midpoint norm");let dots=Gram[0].map((_,i)=>qdv(qad(Gram[i][0],Gram[i][1]),len)),mx=dots.reduce((a,b)=>qcmp(a,b)>0?a:b,Q(-2));ass(!qcmp(mx,r),"pentagon exact maximum"); 
 let frac=Q(ad(mu(su(O,eps),R(1,2*m)),dv(eps,R(m+1)))),val=qad(qscale(qad(qone,mx),mu(su(O,eps),R(1,2*m))),Q(dv(eps,R(m+1))));if(!eps[0]){ass(!qcmp(qdv(val,frac),qad(qone,r)),"pentagon sharp");stats.sharpCases++}else{ass(qcmp(qdv(val,frac),qad(qone,r))<=0&&qcmp(val,frac)>=0,"pentagon SPD");stats.sharpSPD++}
}
for(let m=1;m<=8;m++){pentagon(m,Z);pentagon(m,R(1,1000))}

let C1=[R(2,5),R(2,5),R(1,5)],C2=[R(4,5),R(1,10),R(1,10)],P=[R(1,2),R(1,2),Z],E=[O,Z,Z];ass(!rc(dot(C1,P),R(2,5))&&!rc(dot(C1,E),R(2,5))&&rc(dot(C2,P),R(2,5))>0&&rc(dot(C2,E),dot(C2,P))>0,"zero supporting weight");stats.zeroSupportingWeight++;
function nullvec(A){let rows=A.map(r=>[...r]),n=rows[0].length,ps=[],i=0;for(let j=0;j<n&&i<rows.length;j++){let t=rows.findIndex((r,k)=>k>=i&&r[j][0]);if(t<0)continue;[rows[i],rows[t]]=[rows[t],rows[i]];let p=rows[i][j];rows[i]=rows[i].map(x=>dv(x,p));for(let k=0;k<rows.length;k++)if(k!=i&&rows[k][j][0]){let c=rows[k][j];rows[k]=rows[k].map((x,z)=>su(x,mu(c,rows[i][z])))}ps.push(j);i++;}let j=Array.from({length:n},(_,i)=>i).find(i=>!ps.includes(i));ass(j!==undefined,"free null dimension");let v=Array(n).fill(Z);v[j]=O;for(let i=0;i<ps.length;i++)v[ps[i]]=neg(rows[i][j]);return v}
for(let bank=0;bank<70;bank++){let t=2+rand(5),n=t*(t+1)/2,G=rand(n-1),pairs=[];for(let i=0;i<t;i++)for(let j=i;j<t;j++)pairs.push([i,j]);let row=pairs.map(([i,j])=>i===j?O:Z),rows=[row];for(let g=0;g<G;g++){let b=Array.from({length:t},()=>R(rand(11)-5));if(b.every(x=>!x[0]))b[0]=O;let N0=norm(b);rows.push(pairs.map(([i,j])=>dv(mu(R(i===j?1:2),mu(b[i],b[j])),N0)))}let h=nullvec(rows);let H=Array.from({length:t},()=>Array(t).fill(Z));pairs.forEach(([i,j],k)=>H[i][j]=H[j][i]=h[k]);let M=H.reduce((s,row)=>max(s,sum(row.map(x=>rc(x,Z)<0?neg(x):x))),Z),lam=R(1,t),eps=dv(min(lam,su(O,lam)),mu(R(2),M));ass(rc(eps,Z)>0,"epsilon");for(let i=0;i<t;i++){let off=sum(H[i].map((x,j)=>i===j?Z:rc(x,Z)<0?neg(x):x));for(let sign of [1,-1]){let dia=ad(lam,mu(R(sign),mu(eps,H[i][i])));ass(rc(dia,mu(eps,off))>0&&rc(su(O,dia),mu(eps,off))>0,"P± remains 0<P<I")}}for(let j=0;j<rows.length;j++){ass(!rc(dot(rows[j],h),Z),"preserved linear");if(j)stats.groupPreservation++;else stats.traceChecks++}stats.nullPerturbBanks++}
return {stats};
}
console.log(JSON.stringify(main(),null,2));
