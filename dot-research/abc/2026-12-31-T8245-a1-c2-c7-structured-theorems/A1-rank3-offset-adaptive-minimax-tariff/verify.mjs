function controls(){
 const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a||1n},lcm=(a,b)=>a/gcd(a,b)*b,R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmpR=(a,b)=>a[0]*b[1]-b[0]*a[1],sq=a=>M(a,a),times=(a,n,d=1n)=>M(a,R(n,d)),one=R(1),zero=R(0),sg=x=>x>0n?1:x<0n?-1:0,chk=(x,m)=>{if(!x)throw Error(m)};
 function sr(a,b,r){if(r===0n||b===0n)return sg(a);if(a===0n)return sg(b);if(sg(a)===sg(b))return sg(a);let v=a*a-b*b*r;return v>0n?sg(a):v<0n?sg(b):0}
 function cmp(x,y){let [a,b,r,d]=x,[e,f,t,g]=y,A=a*g-e*d,B=b*g,C=-f*d;let sx=sr(A,B,r),sy=t===0n?0:sg(C);if(sx===0)return sy;if(sy===0||sx===sy)return sx;let v=sr(A*A+B*B*r-C*C*t,2n*A*B,r);return v>0?sx:v<0?sy:0}
 const rat=(a,b)=>b<0n?[-a,0n,0n,-b]:[a,0n,0n,b],uniq=X=>(X.sort(cmp),X.filter((x,i)=>!i||cmp(x,X[i-1])!==0));
 function interval(B,C,D0,r2){let den=lcm(lcm(B[1],C[1]),D0[1]);B=B[0]*(den/B[1]);C=C[0]*(den/C[1]);let D=D0[0]*(den/D0[1]),[rn,rd]=r2,rad0=rn*rd,minus=[0n,-1n,rad0,rd],plus=[0n,1n,rad0,rd];if(rn===0n)return D<0n?[minus,plus,true,true]:null;
 let l=sr(-D*rd,-B,rad0)>0,r=sr(-D*rd,B,rad0)>0;
 if(C===0n){if(B===0n)return D<0n?[minus,plus,true,true]:null;let x=rat(D,B);if(B>0n){if(!r)return null;return l?[minus,plus,true,true]:[x,plus,false,true]}else{if(!l)return null;return r?[minus,plus,true,true]:[minus,x,true,false]}}
 let T=B*B+C*C;if(D>=0n&&D*D*rd>=T*rn)return null;let rad=(T*rn-D*D*rd)*rd,roots=[];
 if(rad>=0n)for(let sign of [-1n,1n]){let x=[D*B*rd,sign*C,rad,T*rd];if(cmp(x,minus)<0||cmp(x,plus)>0)continue;if(sr(D*x[3]-B*x[0],-B*x[1],rad)<0)continue;roots.push(x)}
 roots=uniq(roots);let L=l?minus:roots[0],U=r?plus:roots.at(-1);chk(L&&U&&cmp(L,U)<0,'strict interval endpoints');return [L,U,l,r]
 }
 const inside=(I,x)=>(cmp(x,I[0])>0||cmp(x,I[0])===0&&I[2])&&(cmp(x,I[1])<0||cmp(x,I[1])===0&&I[3]),onGap=(I,a,b)=>cmp(I[0],a)<=0&&cmp(I[1],b)>=0;
 let rng=0x24861532,rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng},ri=n=>rand()%n,stats={stocks:0,unitLabels:0,firstReads:0,firstStop:0,secondDirections:0,badReadProjections:0,goodReadProjections:0,intervals:0,events:0,gaps:0,exactPairSamples:0,quadraticTests:0,weightedExample:0,checks:0};
 function ck(b,w){stats.checks++;chk(b,w)}
 const etaDefault=R(4,5);
 function stop(F,tau,eta,g,y){let r2=S(sq(eta),sq(y));return F.some((x,i)=>F.every((v,j)=>{if(i===j)return true;let A0=A(S(v.c,x.c),M(y,S(v.b[g],x.b[g]))),D0=S(tau,A0),C0=v.b.reduce((s,z,k)=>k===g?s:A(s,sq(S(z,x.b[k]))),zero);return D0[0]>=0n&&cmpR(sq(D0),M(r2,C0))>=0n}))}
 function test(F,tau,eta,g,y,h,radius){let rr=S(sq(eta),sq(y)),k=3-g-h,cand=F.map((x,i)=>F.flatMap((v,j)=>{if(i===j)return [];let a=A(S(v.c,x.c),M(y,S(v.b[g],x.b[g]))),B=S(v.b[h],x.b[h]),C=S(v.b[k],x.b[k]);if(C[0]<0n)C=N(C);let D0=S(tau,a),I=interval(B,C,D0,rr);if(I)stats.intervals++;return [{I,B,C,D0}]})),minus=[0n,-1n,rr[0]*rr[1],rr[1]],plus=[0n,1n,rr[0]*rr[1],rr[1]],ep=uniq([minus,plus,...cand.flatMap(L=>L.flatMap(v=>v.I?[v.I[0],v.I[1]]:[]))]),bad=false;
 for(let i=0;i<ep.length;i++){let a=ep[i];if(cand.every(L=>L.some(v=>v.I&&inside(v.I,a))))bad=true;stats.events++;if(i+1<ep.length){if(cand.every(L=>L.some(v=>v.I&&onGap(v.I,a,ep[i+1]))))bad=true;stats.gaps++}}
 if(radius){ck(cmpR(sq(radius),rr)===0n,'actual rational residual norm');for(let t=0;t<6;t++){let a=BigInt(ri(15)-7),b=BigInt(1+ri(8)),den=a*a+b*b,z=M(radius,R(b*b-a*a,den)),w=M(radius,R(abs(2n*a*b),den));ck(cmpR(A(sq(z),sq(w)),rr)===0n,'actual residual sphere fiber');let zz=rat(z[0],z[1]),fails=cand.every(L=>L.some(v=>v.I&&inside(v.I,zz)));if(fails)ck(bad,'sample failure within projected bad set');
 for(let L of cand)for(let v of L){let score=A(M(v.B,z),M(v.C,w)),tr=cmpR(score,v.D0)>0,calc=!!v.I&&inside(v.I,zz);ck(tr===calc,'exact conditional interval sample');let lin=S(v.D0,M(v.B,z)),qval=S(M(sq(v.C),S(rr,sq(z))),sq(lin)),form=lin[0]<0n||qval[0]>0n;ck(tr===form,'conic sign Boolean reduction');stats.exactPairSamples++;stats.quadraticTests++}
 }}
 stats.secondDirections++;if(bad)stats.badReadProjections++;else stats.goodReadProjections++;return bad
 }
 let a=R(63,65),r=R(16,65),F=[{c:zero,b:[zero,zero,zero]},{c:zero,b:[a,r,zero]},{c:zero,b:[a,N(r),zero]},{c:zero,b:[N(a),zero,r]},{c:zero,b:[N(a),zero,N(r)]}];
 ck(stop(F,r,one,0,zero)&&!stop(F,r,one,0,r),'first costly axis actual stop/need example');ck(!test(F,r,one,0,r,1,a)&&!test(F,r,one,0,N(r),2,a),'sign chooses right useful second');ck(!stop(F,r,one,1,zero)&&test(F,r,one,1,zero,0,one)&&test(F,r,one,1,zero,2,one),'cheap first e2 exact bad projection both choices');ck(!stop(F,r,one,2,zero)&&test(F,r,one,2,zero,0,one)&&test(F,r,one,2,zero,1,one),'cheap first e3 symmetric');stats.weightedExample++;
 for(let t=0;t<180;t++){let F=[],seen=new Set(),n=4+ri(6);while(F.length<n){let u=R(ri(11)-5,1+ri(6)),v=R(ri(11)-5,1+ri(6)),w=R(ri(11)-5,1+ri(6)),T=A(A(sq(u),sq(v)),sq(w)),den=A(one,T),b=[u,v,w].map(x=>D(times(x,2),den)),c=D(S(one,T),den),key=b.concat(c).flat().join(',');if(seen.has(key))continue;seen.add(key);ck(cmpR(A(b.reduce((s,x)=>A(s,sq(x)),zero),sq(c)),one)===0n,'actual unit candidate rank3 anchor');F.push({c:times(c,3,5),b})}
 let tau=R(1+ri(6),10),eta=etaDefault;for(let g=0;g<3;g++)for(let j=0;j<4;j++){let a=BigInt(ri(15)-7),b=BigInt(1+ri(8)),den=a*a+b*b,y=M(eta,R(b*b-a*a,den)),rad=M(eta,R(abs(2n*a*b),den)),good=stop(F,tau,eta,g,y);stats.firstReads++;stats.firstStop+=+good;for(let h=0;h<3;h++)if(h!==g){let bad=test(F,tau,eta,g,y,h,rad);if(good)ck(!bad,'first robust implies all second outcomes robust')}}stats.stocks++;stats.unitLabels+=F.length;
 }
 return stats
}
console.log(JSON.stringify(controls(),null,2))