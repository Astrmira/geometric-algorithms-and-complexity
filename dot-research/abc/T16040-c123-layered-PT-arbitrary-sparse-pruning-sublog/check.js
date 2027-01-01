"use strict";
let assertions=0;
function ok(x){assertions++;if(!x)throw Error("assert "+assertions)}
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let c=a<0n?-a:a,d=b;while(d){let e=c%d;c=d;d=e}if(!c)throw Error("bad rational");return [a/c,b/c]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sgn=a=>a[0]<0n?-1:a[0]>0n?1:0,abs=a=>a[0]<0n?neg(a):a,le=(a,b)=>sgn(sub(a,b))<=0;
const dot=(a,b)=>a.map((x,i)=>mul(x,b[i])).reduce(add,Q(0)),norm2=p=>dot(p,p),phi=p=>[Q(1),...p,norm2(p)],pint=(...a)=>a.map(x=>Q(x));
let rowSeparationChecks=0;
const vsub=(a,b)=>a.map((x,i)=>sub(x,b[i]));
const pow=(a,n)=>a**BigInt(n);
function isqrt(n,d){let lo=0n,hi=1n<<BigInt(Math.ceil(n.toString(2).length/2)+1);while(hi-lo>1n){let m=(hi+lo)/2n;if(m*m*d<=n)lo=m;else hi=m}return lo}
function build(k,K,sigma,original=false){let N=1<<k,D=K*pow(8n,k),B=4096n*D*D,Bk=pow(B,k),L=1n<<BigInt((128n*D*D).toString(2).length);
 let addr=Array.from({length:N},(_,s)=>{let z=0n;for(let j=k-1;j>=0;j--)z=z*B+BigInt((s>>j)&1);return mul(Q(16n*z,Bk),sigma)});
 let U=Array.from({length:k},(_,j)=>K*pow(8n,j+1)),H=U.reduce((s,u)=>s*(u*u+1n),1n),v=Array.from({length:N},(_,t)=>{let x=1n,y=0n;for(let j=0;j<k;j++){let u=U[j],a=u*u+1n,b=0n;if(t>>(k-1-j)&1){a=u*u-1n;b=2n*u}let z=x*a-y*b,w=x*b+y*a;x=z;y=w}return [Q(x,H),Q(y,H)]});
 let layers=[],all=[];for(let i=0;i<=k;i++){let theta=mul(sigma,Q(pow(B,i),Bk)),rho=mul(mul(theta,theta),Q(1,2)),h=Q(1,K*pow(8n,i)),m=sub(Q(1),mul(mul(h,h),Q(1,4))),rad=sub(mul(m,m),mul(mul(theta,theta),Q(1,4))),mp=original?m:Q(isqrt(rad[0]*L*L,rad[1]),L),V=[];for(let w=0;w<N;w+=1<<(k-i+1))V.push(w);let rows=[];
 for(let u=0;u<N;u+=1<<(i+1)){let x=add(addr[u],mul(theta,mp)),row={i,u,x,theta,h,mp,V,points:V.map(w=>[x,...v[w].map(z=>mul(rho,z))])};rows.push(row);all.push(row)} layers.push({theta,h,mp,V,rows})}
 for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){let a=all[i],b=all[j],m=le(a.theta,b.theta)?b.theta:a.theta;ok(sgn(sub(abs(sub(a.x,b.x)),mul(Q(3,5),m)))>0);rowSeparationChecks++}
 return {k,N,B,D,sigma,addr,v,layers,all}
}

const eq=(a,b)=>sgn(sub(a,b))===0;
let stocks=0,masks=0,guards=0,deleted=0,extraRemoved=0,uncoveredLeaves=0,macroChecks=0,ancestorChecks=0,siblingChecks=0,marked0=0,marked1=0,physicalQueries=0,physicalSigns=0,highGuardMiss=0,highFineHits=0,moderateQueries=0,type0RowChecks=0,type1RowChecks=0,capResidualChecks=0,type0Prop=0,type1Prop=0,capDifferenceChecks=0;
let z=314159265;
function rnd(n){z=(Math.imul(z,1664525)+1013904223)>>>0;return z%n}
const key=(r,w)=>r.i+":"+r.u+":"+w;
function allLabels(S){return S.all.flatMap(r=>r.V.map(w=>key(r,w)))}
function macro(S,D,t,rhoNum,rhoDen){
 let J=S.k-t,G=[];for(let j=J;j<S.k;j++)for(let r of S.layers[j].rows){let good=r.V.filter(w=>!D.has(key(r,w)));if(good.length&&rhoDen*(r.V.length-good.length)<=rhoNum*r.V.length)G.push({row:r,min:good[0],max:good[good.length-1]})}
 G.sort((x,y)=>y.row.i-x.row.i||x.row.u-y.row.u);let blocks=[];for(let g of G){let r=g.row;if(!blocks.some(h=>h.row.u<=r.u&&r.u<h.row.u+(1<<h.row.i)))blocks.push(g)}
 ok(blocks.length<=1<<t);
 let cover=Array(S.N).fill(null);for(let g of blocks){guards+=g.min===g.max?1:2;ok(!D.has(key(g.row,g.min))&&!D.has(key(g.row,g.max)));for(let s=g.row.u;s<g.row.u+(1<<g.row.i);s++){ok(!cover[s]);cover[s]=g}}
 let no=0,badInc=0,eligible=0;for(let s=0;s<S.N;s++){let e=0,bad=0;for(let j=J;j<S.k;j++)if(((s>>j)&1)===0){e++;let u=(s>>j)<<j,r=S.layers[j].rows.find(r=>r.u===u);ok(r);if(!G.some(g=>g.row===r))bad++}
 if(!cover[s]){no++;ok(e===bad);if(4*e>=t)eligible++;}badInc+=bad;ok((cover[s]!==null)===G.some(g=>g.row.u<=s&&s<g.row.u+(1<<g.row.i)));}
 ok(eligible*t<=4*badInc);ok(badInc*rhoNum<=2*D.size*rhoDen);uncoveredLeaves+=no;
 let Dp=new Set(D),orphan=0,top=0,uncovered=0;for(let r of S.all){let g=cover[r.u];if(r.i<J){for(let s=r.u;s<r.u+(1<<r.i);s++)ok(cover[s]===g)}
 for(let w of r.V){let id=key(r,w);if(D.has(id))continue;let reason=r.i>=J?"top":!g?"uncovered":(w<g.min||w>g.max)?"orphan":"";
 if(reason){Dp.add(id);if(reason==="top")top++;else if(reason==="orphan")orphan++;else uncovered++}}
 }
 let qsum=blocks.reduce((s,g)=>s+g.row.V.filter(w=>w<g.min||w>g.max).length,0);ok(orphan<=S.k*qsum+32*S.N);ok(uncovered<=S.k*no);ok(top<=2*(t+1)*S.N);
 macroChecks++;extraRemoved+=Dp.size-D.size;return {blocks,cover,Dp,J}
}
function relations(S){let P=[new Map(),new Map()],used=[new Set(),new Set()];for(let r of S.all)if(r.i>=1&&r.i<S.k){for(let type=0;type<2;type++){let j=r.i+1;while(j<=S.k&&((r.u>>j)&1)!==type)j++;if(j>S.k)continue;let u=type===0?(r.u>>j)<<j:(r.u>>(j+1))<<(j+1),q=S.layers[j].rows.find(x=>x.u===u);ok(q&&j>r.i);let k=j+":"+u+":"+r.i;ok(!used[type].has(k));used[type].add(k);
 for(let h=r.i+1;h<j;h++)ok(((r.u>>h)&1)===1-type);P[type].set(r,q);if(type) siblingChecks++;else ancestorChecks++;}}
 return P}
function marks(S,P,D){let sets=[new Set(),new Set()];for(let type=0;type<2;type++)for(let [r,p] of P[type]){let gap=p.i-r.i,step=1<<(S.k-r.i+1),gone=p.V.filter(w=>D.has(key(p,w))).length,n=0;for(let w of r.V){let c=p.V.filter(v=>w<=v&&v<w+step);ok(c.length===1<<gap);if(c.filter(v=>!D.has(key(p,v))).length<2){sets[type].add(key(r,w));n++}}ok(n*(1<<gap)<=2*gone)}
 ok(sets[0].size<=2*D.size&&sets[1].size<=2*D.size);marked0+=sets[0].size;marked1+=sets[1].size;return sets}
function physical(S,MM,P,bad,Dorig,a,lambda,dir,Delta,W,closed=false){let b=dir.map(v=>mul(v,lambda)),r2=add(mul(lambda,lambda),Delta);if(sgn(r2)<=0)return;physicalQueries++;
 let C=[a,...b],hits=new Map(),pos=new Map(),D=MM.Dp,high=sgn(sub(lambda,Q(300n*S.D)))>=0;
 for(let row of S.all){let A=[],P0=[],th2=mul(row.theta,row.theta),th4=mul(th2,th2),H=sub(Delta,mul(sub(row.x,a),sub(row.x,a)));for(let j=0;j<row.V.length;j++){let w=row.V[j],Bval=dot(b,S.v[w]),a0=add(sub(H,mul(th4,Q(1,4))),mul(th2,Bval)),ap=sub(r2,norm2(vsub(row.points[j],C)));ok(eq(a0,ap));physicalSigns++;if(closed?sgn(ap)>=0:sgn(ap)>0){A.push(w);if(sgn(Bval)>=0)P0.push(w);}}
 hits.set(row,A);pos.set(row,P0)}
 if(high){if(MM.blocks.some(g=>hits.get(g.row).includes(g.min)||hits.get(g.row).includes(g.max)))return;highGuardMiss++;
 let T=S.layers[S.k].V,perp=[neg(b[1]),b[0]],v0=T.map(w=>dot(S.v[w],perp)),mi=0,ma=0;for(let i=1;i<T.length;i++){if(!le(v0[mi],v0[i]))mi=i;if(!le(v0[i],v0[ma]))ma=i}let ex=new Set([T[mi],T[ma]]);
 for(let r of S.all)for(let w of pos.get(r))if(!D.has(key(r,w))&&!ex.has(w)){let g=MM.cover[r.u];ok(g&&r.i<MM.J&&g.min<=w&&w<=g.max);let U=g.row.V.filter(v=>g.min<=v&&v<=g.max).map(v=>dot(b,S.v[v])).reduce((p,q)=>le(p,q)?q:p);
 ok(le(Q(100),U));ok(sgn(Delta)>0&&W&&eq(Delta,mul(W,W)));ok(le(mul(mul(Q(64),lambda),r.theta),W));ok(le(mul(g.row.theta,div(U,Q(20))),W));highFineHits++}
 return;
 }
 moderateQueries++;
 let M=le(lambda,Q(1))?Q(1):lambda,fine=-1,late=0;if(sgn(Delta)>0){ok(W&&eq(mul(W,W),Delta));for(let i=0;i<S.k;i++)if(le(mul(mul(Q(64),M),S.layers[i].theta),W))fine=i;late=Math.min(S.k,fine+3);for(let i=fine+1;i<late;i++)ok(S.layers[i].rows.filter(r=>pos.get(r).length).length<=1)}
 let j=-1;for(let i=late;i<S.k;i++){let rows=S.layers[i].rows.filter(r=>pos.get(r).length);ok(rows.length<=1);if(j<0&&rows.length)j=i}
 if(j<0)return;let s=0;for(let a1=1;a1<S.N;a1++)if(!le(abs(sub(S.addr[s],a)),abs(sub(S.addr[a1],a))))s=a1;
 let paths=[[],[]];
 for(let i=j+2;i<S.k;i++){let bit=(s>>i)&1,u=(s>>(i+1))<<(i+1),r=S.layers[i].rows.find(x=>x.u===u);ok(r);for(let x of S.layers[i].rows)if(pos.get(x).length)ok(x===r);
 let x=div(sub(a,S.addr[u]),r.theta),e=sub(x,Q(16*bit)),h2=mul(r.h,r.h),th2=mul(r.theta,r.theta),di=div(Delta,th2);
 ok(le(abs(e),div(h2,Q(200))));ok(le(abs(di),div(h2,Q(4096))));
 let E=add(add(di,sub(Q(1),add(mul(r.mp,r.mp),mul(Q(1,4),th2)))),add(mul(Q(32*bit),sub(r.mp,Q(1))),sub(mul(mul(Q(2),sub(r.mp,Q(16*bit))),e),mul(e,e))));
 ok(le(abs(E),mul(Q(12),h2)));if(bit)type1RowChecks++;else type0RowChecks++;
 let c=Q(bit?225:1),cap=w=>sgn(sub(dot(b,S.v[w]),c))>0,capA=r.V.filter(cap),diff=0;
 for(let w of r.V){let Bw=dot(b,S.v[w]),f=add(sub(Bw,c),E),f0=sub(add(di,Bw),add(mul(sub(r.mp,x),sub(r.mp,x)),mul(Q(1,4),th2)));ok(eq(f,f0));capResidualChecks++;if(pos.get(r).includes(w)!==cap(w)){ok(le(abs(sub(Bw,c)),mul(Q(12),h2)));diff++;capDifferenceChecks++;}}
 ok(diff<=100);paths[bit].push({r,cap,capA});
 }
 // The two path recurrences are independently checked on the arbitrary original deletion mask,
 // including rows removed from the macro regular stock (which otherwise kills many small controls).
 let B=marks(S,P,Dorig);
 for(let bit=0;bit<2;bit++){let path=paths[bit],counts=path.map(o=>o.capA.filter(w=>!Dorig.has(key(o.r,w))).length),btotal=0,ftotal=0,extra=0;
 for(let i=0;i+1<path.length;i++){let v=path[i],p=path[i+1];ok(P[bit].get(v.r)===p.r);let step=1<<(S.k-v.r.i+1),g=0,ng=0,f=0;for(let w of v.capA)if(!Dorig.has(key(v.r,w))){if(B[bit].has(key(v.r,w))){ng++;continue}let c=p.r.V.filter(w1=>w<=w1&&w1<w+step);if(!c.every(v.cap)){f++;continue}ok(c.filter(w1=>!Dorig.has(key(p.r,w1))).length>=2);g++}
 ok(2*g<=counts[i+1]&&f<=4&&counts[i]===g+ng+f);btotal+=ng;ftotal+=f;if(bit)type1Prop++;else type0Prop++}
 if(path.length)ok(counts.reduce((s,v)=>s+v,0)<=2*counts[counts.length-1]+2*btotal+2*ftotal)}
}
for(let [k,K,sigma,orig] of [[4,1n,Q(1,4),false],[5,2n,Q(1,4),false],[6,1n<<5n,Q(1,8),false],[5,1n,Q(1n,16n*8n**5n),true],[7,1n,Q(1,4),false]]){
 let S=build(k,K,sigma,orig);stocks++;let P=relations(S),top=S.layers[k].rows[0],labels=allLabels(S);
 for(let n=0;n<6;n++){let D=new Set();for(let id of labels){let [i,u,w]=id.split(":").map(Number);if(i===k||((n===1||n===3)&&w===0&&i>=2)||n>=2&&rnd(10)<n-1)D.add(id)}
 // Every bank deletes both old fixed top guards.
 ok(D.has(key(top,top.V[0]))&&D.has(key(top,top.V[top.V.length-1])));masks++;deleted+=D.size;
 let MM=macro(S,D,Math.max(1,k-4),1,2),bad=marks(S,P,MM.Dp);
 for(let seed of [0,S.N-1,Math.floor(S.N*2/3),Math.floor(S.N/3),S.N>>1])for(let lambda of [Q(1),Q(225),Q(226),div(Q(225),S.v[S.N>>1][0]),Q(299n*S.D)])physical(S,MM,P,bad,D,S.addr[seed],lambda,[Q(1),Q(0)],Q(0),null);
 let leftmost=MM.blocks.slice().sort((a,b)=>a.row.u-b.row.u)[0],last=S.layers[k].V.slice(-1)[0],first=S.all.filter(r=>r.i<MM.J&&leftmost&&MM.cover[r.u]===leftmost&&r.V.some(w=>w!==0&&w!==last&&!MM.Dp.has(key(r,w)))).sort((a,b)=>sgn(sub(a.x,b.x)))[0];if(first){let lambda=Q(400n*S.D),W=mul(mul(Q(100),S.sigma),lambda),e=add(first.x,first.theta),a=sub(e,W);physical(S,MM,P,bad,D,a,lambda,[Q(1),Q(0)],mul(W,W),W)}
 for(let i=0;i<k;i++){let row=S.layers[i].rows[0],theta=row.theta,lambda=Q(299n*S.D),W=mul(theta,Q(64)),a=sub(row.x,W);physical(S,MM,P,bad,D,a,lambda,[Q(1),Q(0)],mul(W,W),W)}
 }
}
console.log(JSON.stringify({assertions,stocks,masks,guards,deleted,extraRemoved,uncoveredLeaves,macroChecks,ancestorChecks,siblingChecks,marked0,marked1,physicalQueries,physicalSigns,highGuardMiss,highFineHits,moderateQueries,type0RowChecks,type1RowChecks,capResidualChecks,type0Prop,type1Prop,capDifferenceChecks,rowSeparationChecks},null,2));
