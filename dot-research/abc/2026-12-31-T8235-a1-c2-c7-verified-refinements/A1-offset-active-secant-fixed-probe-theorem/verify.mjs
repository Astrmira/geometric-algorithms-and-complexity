function controls(){
 const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a||1n},R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]},A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),N=a=>[-a[0],a[1]],S=(a,b)=>A(a,N(b)),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1],min=(a,b)=>cmp(a,b)<=0n?a:b,max=(a,b)=>cmp(a,b)>=0n?a:b,sq=a=>M(a,a),times=(a,n,d=1n)=>M(a,R(n,d)),one=R(1),zero=R(0),sgn=x=>x>0n?1:x<0n?-1:0,dot=(a,b)=>a.reduce((s,x,i)=>A(s,M(x,b[i])),zero),sub=(a,b)=>a.map((x,i)=>S(x,b[i])),add=(a,b)=>a.map((x,i)=>A(x,b[i])),mul=(a,t)=>a.map(x=>M(x,t)),norm=a=>dot(a,a),half=R(1,2),eta=R(4,5),eta2=sq(eta);
 let rng=0x123467fe,rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng},ri=n=>rand()%n,stats={banks:0,unitLabels:0,active:0,inactive:0,clippedCells:0,raw2active1:0,active1:0,active2:0,facetWitnesses:0,physicalFiberPairs:0,requiredAxes:0,axesWitnessed:0,projectedQueries:0,checks:0};
 function C(b,w){stats.checks++;if(!b)throw Error(w)}
 const score=(f,w)=>A(f.c,dot(f.b,w)),ineq=(F,i,j,w)=>S(score(F[i],w),score(F[j],w));
 function active(F,i){let Q=[[R(-1),R(-1)],[R(1),R(-1)],[R(1),R(1)],[R(-1),R(1)]];
 for(let j=0;j<F.length&&Q.length;j++)if(j!==i){let out=[];for(let k=0;k<Q.length;k++){let u=Q[k],v=Q[(k+1)%Q.length],a=ineq(F,i,j,u),b=ineq(F,i,j,v),ina=a[0]>=0n,inb=b[0]>=0n;if(ina)out.push(u);if(ina!==inb){let t=D(a,S(a,b)),p=add(u,mul(sub(v,u),t));out.push(p)}}Q=out}
 stats.clippedCells++;if(Q.length<3)return false;let ar=zero;for(let i=0;i<Q.length;i++){let a=Q[i],b=Q[(i+1)%Q.length];ar=A(ar,S(M(a[0],b[1]),M(a[1],b[0])))}if(ar[0]===0n)return false;
 let origin=[zero,zero];if(F.every((f,j)=>j===i||ineq(F,i,j,origin)[0]>=0n))return true;
 let rMin=R(100);for(let k=0;k<Q.length;k++){let a=Q[k],b=Q[(k+1)%Q.length],d=sub(b,a),n=norm(d);if(n[0]===0n){rMin=min(rMin,norm(a));continue}let t=max(zero,min(one,D(N(dot(a,d)),n))),w=add(a,mul(d,t));rMin=min(rMin,norm(w))}return cmp(rMin,eta2)<0n
 }
 function bestSet(F,w){let z=F.map(f=>score(f,w)),M=z.reduce(max);return z.map((v,i)=>cmp(v,M)===0n?i:-1).filter(i=>i>=0)}
 function radSign(a,b,W){if(!W[0])return sgn(a[0]);let x=sgn(a[0]),y=sgn(b[0]);if(!x)return y;if(!y||x===y)return x;return x*sgn(cmp(sq(a),M(sq(b),W)))}
 function sphereBest(F,axis,y,sign){let W=S(eta2,sq(y)),coeff=F.map(f=>[A(f.c,M(f.b[1-axis],y)),times(f.b[axis],sign)]),best=[0];for(let i=1;i<F.length;i++){let z=radSign(S(coeff[i][0],coeff[best[0]][0]),S(coeff[i][1],coeff[best[0]][1]),W);if(z>0)best=[i];else if(z===0)best.push(i)}return best}
 function witness(F,i,j){
 let n=sub(F[i].b,F[j].b),nn=norm(n);if(!nn[0])return null;
 let p=mul(n,D(S(F[j].c,F[i].c),nn)),v=[N(n[1]),n[0]],lo=null,hi=null;
 for(let k=0;k<F.length;k++)if(k!==i&&k!==j){let a=ineq(F,i,k,p),b=dot(sub(F[i].b,F[k].b),v);if(!b[0]){if(a[0]<=0n)return null;continue}let t=D(N(a),b);if(b[0]>0n)lo=lo?max(lo,t):t;else hi=hi?min(hi,t):t}
 if(lo&&hi&&cmp(lo,hi)>=0n)return null;let t0=zero;if(lo&&cmp(t0,lo)<0n)t0=lo;if(hi&&cmp(t0,hi)>0n)t0=hi;
 if(cmp(norm(add(p,mul(v,t0))),eta2)>=0n)return null;
 let t=t0;if(lo&&cmp(t,lo)<=0n){t=hi?times(A(lo,hi),1,2):A(lo,one);while(cmp(norm(add(p,mul(v,t))),eta2)>=0n)t=times(A(t,t0),1,2)}
 if(hi&&cmp(t,hi)>=0n){t=lo?times(A(lo,hi),1,2):S(hi,one);while(cmp(norm(add(p,mul(v,t))),eta2)>=0n)t=times(A(t,t0),1,2)}
 let w0=add(p,mul(v,t));C(cmp(score(F[i],w0),score(F[j],w0))===0n&&cmp(norm(w0),eta2)<0n,'actual interior facet point');let margin=R(1000);for(let k=0;k<F.length;k++)if(k!==i&&k!==j){let g=ineq(F,i,k,w0);C(g[0]>0n,'actual strict other facet margin');margin=min(margin,g)}
 let mask=0;for(let a=0;a<2;a++)if(n[a][0]){let e=[zero,zero];e[a]=n[a][0]>0n?one:N(one);let eps=half,u,vv;
 for(let t=0;t<80;t++){u=add(w0,mul(e,eps));vv=sub(w0,mul(e,eps));if(cmp(norm(u),eta2)<0n&&cmp(norm(vv),eta2)<0n&&F.every((f,k)=>k===i||k===j||cmp(ineq(F,i,k,u),times(margin,1,2))>=0n&&cmp(ineq(F,j,k,vv),times(margin,1,2))>=0n))break;eps=times(eps,1,2)}
 C(bestSet(F,u).length===1&&bestSet(F,u)[0]===i&&bestSet(F,vv).length===1&&bestSet(F,vv)[0]===j,'same measured interior fiber unique opposite winners');
 let B=sphereBest(F,a,w0[1-a],1),C0=sphereBest(F,a,w0[1-a],-1);C(!B.some(k=>C0.includes(k)),'actual unit sphere fiber no common winner');stats.physicalFiberPairs++;mask|=1<<a;
 }return mask
 }
 function bank(F){let Aids=F.map((f,i)=>i).filter(i=>active(F,i));C(Aids.length>0,'nonempty active envelope');stats.banks++;stats.unitLabels+=F.length;stats.active+=Aids.length;stats.inactive+=F.length-Aids.length;
 let mask=0;for(let i of Aids)for(let j of Aids)for(let a=0;a<2;a++)if(cmp(F[i].b[a],F[j].b[a]))mask|=1<<a;
 let rawMask=0;for(let i=0;i<F.length;i++)for(let j=0;j<i;j++)for(let a=0;a<2;a++)if(cmp(F[i].b[a],F[j].b[a]))rawMask|=1<<a;if(rawMask===3&&(mask===1||mask===2))stats.raw2active1++;if(mask===1||mask===2)stats.active1++;if(mask===3)stats.active2++;
 let wit=0;for(let a=0;a<Aids.length;a++)for(let b=0;b<a;b++){let z=witness(F,Aids[a],Aids[b]);if(z!==null){C((z&mask)===z,'facet normals in active span');wit|=z;stats.facetWitnesses++}}
 stats.requiredAxes+=((mask&1)?1:0)+((mask&2)?1:0);stats.axesWitnessed+=((wit&1)?1:0)+((wit&2)?1:0);
 for(let t=0;t<24;t++){let k=BigInt(1+ri(10)),l=BigInt(ri(21)-10),den=k*k+l*l,w=[times(eta,R(k*k-l*l,den)[0],R(k*k-l*l,den)[1]),times(eta,R(2n*k*l,den)[0],R(2n*k*l,den)[1])];for(let S0=0;S0<4;S0++)if((S0&mask)===mask){let y=w.map((x,a)=>S0>>a&1?x:zero),best=Aids[0];for(let i of Aids)if(cmp(score(F[i],y),score(F[best],y))>0)best=i;C(bestSet(F,w).includes(best),'actual unit residual projected active winner');stats.projectedQueries++}}
 }
 let known=[{c:R(9,25),b:[R(4,5),zero]},{c:R(9,25),b:[R(-4,5),zero]},{c:R(-9,25),b:[zero,R(4,5)]},{c:R(-9,25),b:[zero,R(-4,5)]}];C(active(known,0)&&active(known,1)&&!active(known,2)&&!active(known,3),'explicit raw2 active1 real unit');bank(known);
 for(let t=0;t<400;t++){let F=[],seen=new Set(),n=4+ri(6);while(F.length<n){let u=R(ri(21)-10,1+ri(10)),v=R(ri(21)-10,1+ri(10)),T=A(sq(u),sq(v)),den=A(one,T),x=D(times(u,2),den),y=D(times(v,2),den),z=D(S(one,T),den),key=[x,y,z].flat().join(',');if(seen.has(key))continue;seen.add(key);C(cmp(A(A(sq(x),sq(y)),sq(z)),one)===0n,'actual rational unit stock');F.push({c:times(z,3,5),b:[x,y]})}bank(F)}
 return stats
}
console.log(JSON.stringify(controls(),null,2))