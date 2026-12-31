function main(){
let stats={asserts:0,goldenBanks:0,rationalBanks:0,facetCandidates:0,actualFacets:0,sideChecks:0,tightFrameChecks:0,sharpKernelChecks:0,embeddedRanks:0,psdIsoBanks:0,psdIsoGroupChecks:0,psdMeanChecks:0,rankTwoBanks:0,rankTwoGroupChecks:0};
const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},ad=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),su=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mu=(a,b)=>R(a[0]*b[0],a[1]*b[1]),dv=(a,b)=>R(a[0]*b[1],a[1]*b[0]),rc=(a,b)=>cmp(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a<b?-1:a>b?1:0,sq=a=>mu(a,a),neg=a=>R(-a[0],a[1]),max=(a,b)=>rc(a,b)>=0?a:b,min=(a,b)=>rc(a,b)<=0?a:b,sum=a=>a.reduce(ad,R(0)),norm=a=>sum(a.map(sq)),dot=(a,b)=>sum(a.map((z,i)=>mu(z,b[i]))),N=x=>Number(x[0])/Number(x[1]),ass=(p,m)=>{stats.asserts++;if(!p)throw Error(m)};
const Z=R(0),O=R(1),clip=(x,l,u)=>min(u,max(l,x));

let Dq=2;
const Q=(a,b=Z)=>[Array.isArray(a)?a:R(a),Array.isArray(b)?b:R(b)],qad=(a,b)=>[ad(a[0],b[0]),ad(a[1],b[1])],qneg=a=>[neg(a[0]),neg(a[1])],qsu=(a,b)=>qad(a,qneg(b)),qmu=(a,b)=>[ad(mu(a[0],b[0]),mu(R(Dq),mu(a[1],b[1]))),ad(mu(a[0],b[1]),mu(a[1],b[0]))],qscale=(a,r)=>a.map(x=>mu(x,r)),qsign=a=>{let x=rc(a[0],Z),y=rc(a[1],Z);if(!x)return y;if(!y||x===y)return x;let s=rc(sq(a[0]),mu(R(Dq),sq(a[1])));return s*x},qcmp=(a,b)=>qsign(qsu(a,b)),qdot=(a,b)=>a.map((x,i)=>qmu(x,b[i])).reduce(qad,Q(0)),qnorm=a=>qdot(a,a),qdv=(a,b)=>{let d=su(sq(b[0]),mu(R(Dq),sq(b[1])));return qscale(qmu(a,[b[0],neg(b[1])]),dv(O,d))},qsm=(a,b)=>a.map((x,i)=>qad(x,b[i])),qmul=(a,b)=>a.map(x=>qmu(x,b)),qzero=Q(0),qone=Q(1),qr=x=>Q(x),qmatmul=(A,B)=>A.map(a=>B[0].map((_,j)=>qdot(a,B.map(b=>b[j]))));

Dq=5;
const cross=(a,b)=>[qsu(qmu(a[1],b[2]),qmu(a[2],b[1])),qsu(qmu(a[2],b[0]),qmu(a[0],b[2])),qsu(qmu(a[0],b[1]),qmu(a[1],b[0]))],sub=(a,b)=>a.map((z,i)=>qsu(z,b[i]));
function bank(t,exact){let P=[];for(let a of [1,-1])for(let b of [1,-1]){let q=qscale(t,R(b));P.push([Q(0),Q(a),q],[Q(a),q,Q(0)],[q,Q(0),Q(a)])}
 let norm=qnorm(P[0]);for(let p of P)ass(!qcmp(qnorm(p),norm),"equal radius");
 let reps=[];for(let i=0;i<P.length;i++){if(reps.every(p=>p.some((z,j)=>qcmp(z,qneg(P[i][j]))!==0)))reps.push(P[i]);}
 ass(reps.length===6,"actual six lines");
 for(let a=0;a<3;a++)for(let b=0;b<3;b++){let v=reps.reduce((x,p)=>qad(x,qmu(p[a],p[b])),Q(0));ass(!qcmp(v,a===b?qscale(norm,R(2)):Q(0)),"tight frame Gram");stats.tightFrameChecks++}
 let min=null,faces=[],kernel;
 for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)for(let k=j+1;k<12;k++){stats.facetCandidates++;let N=cross(sub(P[j],P[i]),sub(P[k],P[i])),NN=qnorm(N);if(!qsign(NN))continue;let e=qdot(N,P[i]),ds=P.map(p=>qsu(qdot(N,p),e));stats.sideChecks+=12;
 if(ds.some(q=>qsign(q)>0)&&ds.some(q=>qsign(q)<0))continue;ass(ds.filter(q=>!qsign(q)).length===3,"strict triangle");let h2=qdv(qmu(e,e),qmu(NN,norm));if(min===null||qcmp(h2,min)<0){min=h2;kernel=N}faces.push([i,j,k]);stats.actualFacets++;
 if(exact){let d=Q(2);for(let [a,b] of [[i,j],[j,k],[k,i]])ass(!qcmp(qdot(P[a],P[b]),t),"regular face");let r=Q(R(1,3),R(2,15));ass(!qcmp(h2,r),"equal exact h²");}
 }
 ass(faces.length===20,"icosahedral hull");let max=null;for(let p of reps){let b=qdot(kernel,p),v=qdv(qmu(b,b),qmu(qnorm(kernel),norm));if(max===null||qcmp(v,max)>0)max=v;}ass(!qcmp(max,min),"actual kernel at min supporting plane");stats.sharpKernelChecks++;
 if(exact){let ratio=qscale(min,R(3)),twoD=Q(1,R(0));ass(!qcmp(ratio,Q(1,R(2,5))),"ratio exact"); // compare against 1+sqrt(3)/2 by squaring positive excess in its own real field.
 ass(qcmp(qmu(qsu(ratio,Q(1)),qsu(ratio,Q(1))),Q(R(3,4)))>0,"strict beat 2D");stats.goldenBanks++;

 for(let z=0;z<80;z++){
 let l1,l2,l3;if(z===0){l1=l2=l3=R(1,3)}else{let d=[1+z%17,1+(z*3)%19,1+(z*7)%23].sort((a,b)=>b-a),s=d.reduce((x,y)=>x+y,0);[l1,l2,l3]=d.map(x=>R(x,s))}
 let mean=Array.from({length:3},()=>Array(3).fill(Q(0)));
 for(let p of reps){let j=p.findIndex(x=>!qsign(x)),e=Array.from({length:3},(_,i)=>Q(i===j?1:0)),v=cross(p,e),N=qnorm(kernel);
 let a=qdv(qmu(qdot(kernel,p),qdot(kernel,p)),qmu(N,norm)),b=qdv(qmu(qdot(kernel,e),qdot(kernel,e)),N),c=qdv(qmu(qdot(kernel,v),qdot(kernel,v)),qmu(N,norm));
 ass(!qcmp(qad(qad(a,b),c),Q(1))&&qcmp(a,min)<=0,"actual eigen frame");
 let er=qad(qad(qscale(a,l1),qscale(b,l2)),qscale(c,l3));ass(qcmp(er,min)<=0,"PSD iso icosa upper");
 for(let a=0;a<3;a++)for(let b=0;b<3;b++){let q=qad(qad(qscale(qdv(qmu(p[a],p[b]),norm),l1),qscale(qmu(e[a],e[b]),l2)),qscale(qdv(qmu(v[a],v[b]),norm),l3));mean[a][b]=qad(mean[a][b],q);}
 stats.psdIsoGroupChecks++;}
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){ass(!qcmp(mean[i][j],Q(i===j?2:0)),"PSD mean I/3");stats.psdMeanChecks++}stats.psdIsoBanks++;}

 for(let m=2;m<=12;m++){let frac=R(1,3*(m-1)),int=qscale(min,R(1,m-1));ass(!qcmp(qdv(int,Q(frac)),ratio),"common fixed axes preserve ratio");stats.embeddedRanks++;}
 }else stats.rationalBanks++;
 return {faces:faces.length,inradiusSquared:min.map(x=>x.map(String))}
}
let exact=bank(Q(R(1,2),R(1,2)),true),a=1,b=2,rs=[];for(let i=0;i<14;i++){rs.push({t:[b,a],...bank(Q(R(b,a)),false)});[a,b]=[b,a+b]}

Dq=3;let n0=[Q(1),Q(0)],n1=[Q(R(1,2)),Q(Z,R(1,2))],n2=[Q(R(-1,2)),Q(Z,R(1,2))],ns=[n0,n1,n2,n0.map(qneg),n1.map(qneg),n2.map(qneg)],v=[Q(Z,R(1,2)),Q(R(1,2))],h2=Q(R(1,2),R(1,4));
for(let j=1;j<=25;j++){let a=R(j,52),delta=R(j,104),maxE=null;for(let n of ns){let energy=qscale(qad(Q(1),qdot(v,n)),dv(a,R(2)));if(!maxE||qcmp(energy,maxE)>0)maxE=energy;ass(qcmp(energy,qscale(h2,a))<=0,"rank2 six-axis energy");stats.rankTwoGroupChecks++}ass(!qcmp(maxE,qscale(h2,a))&&rc(su(O,a),mu(a,R(1)))>0&&rc(delta,R(1,3))<0,"rank2 optimum and branch");stats.rankTwoBanks++}
return {stats,exact,rational:rs};
}
console.log(JSON.stringify(main(),null,2));
