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
let stocks=0,masks=0,deletes=0,badPosTotal=0,badNegTotal=0,ancestorChecks=0,cylinderChecks=0,capPathChecks=0,physicalQueries=0,physicalTests=0,positiveLatePhysical=0,negativeChildPhysical=0,accountingChecks=0;
let state=123456789;
function rnd(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return state%n}
function key(r,w){return r.i+":"+r.u+":"+w}
function parents(S){let P=new Map(),C=new Map(),count=new Map();for(let row of S.all){if(row.i>=1&&row.i<S.k){let j=row.i+1,u;for(;j<=S.k;j++){u=(row.u>>j)<<j;if(((row.u>>j)&1)===0)break}let p=S.layers[j].rows.find(r=>r.u===u);ok(p&&p.i>row.i);let k=p.i+":"+p.u+":"+row.i;ok(!count.has(k));count.set(k,row);for(let z=row.i+1;z<j;z++)ok(((row.u>>z)&1)===1);P.set(row,p);ancestorChecks++}
 if(row.i>=1){let child=S.layers[row.i-1].rows.find(c=>c.u===row.u);ok(child);C.set(row,child)}}
 ok(new Set(C.values()).size===C.size);return {P,C}
}
function badSets(S,PC,deleted){let {P,C}=PC,D=deleted.size,pbad=new Set(),nbad=new Set(),missParent=new Map();function live(r,w){return !deleted.has(key(r,w))}
 for(let [r,p] of P){let d=p.i-r.i,h=1<<(S.k-r.i+1),miss=p.V.filter(w=>!live(p,w)).length,k=p.i+":"+p.u+":"+r.i;let num=0;
 for(let w of r.V){let desc=p.V.filter(v=>w<=v&&v<w+h);ok(desc.length===1<<d);let n=desc.filter(v=>live(p,v)).length;if(n<2){pbad.add(key(r,w));num++}cylinderChecks++}
 ok(num*(1<<d)<=2*miss);missParent.set(k,num)}
 for(let [r,c] of C){let gone=c.V.filter(w=>!live(c,w)).length;if(2*gone>c.V.length){for(let w of r.V)nbad.add(key(r,w));ok(r.V.length<=4*gone)}}
 ok(pbad.size<=2*D&&nbad.size<=4*D);masks++;deletes+=D;badPosTotal+=pbad.size;badNegTotal+=nbad.size;
 return {pbad,nbad,deleted,live}
}
function checkCap(S,PC,M,s,L,R){let path=[];for(let i=1;i<=S.k;i++){let u=(s>>i)<<i,r=S.layers[i].rows.find(z=>z.u===u);if(r)path.push(r)}
 function inI(w){return L<=w&&w<R}
 let n=path.map(r=>r.V.filter(w=>inI(w)&&M.live(r,w)).length),bad=0,fringe=0;
 for(let h=0;h+1<path.length;h++){let row=path[h],parent=path[h+1];ok(PC.P.get(row)===parent);let good=0,x=0,y=0,step=1<<(S.k-row.i+1),used=new Set();
 for(let w of row.V)if(inI(w)&&M.live(row,w)){if(M.pbad.has(key(row,w))){x++;continue}
 let desc=parent.V.filter(v=>w<=v&&v<w+step);if(!desc.every(inI)){y++;continue}
 good++;let live=desc.filter(v=>M.live(parent,v));ok(live.length>=2);for(let v of live){ok(!used.has(v));used.add(v)}}
 ok(y<=2&&2*good<=n[h+1]&&n[h]===good+x+y);bad+=x;fringe+=y;capPathChecks++}
 if(n.length)ok(n.reduce((a,b)=>a+b,0)<=2*n[n.length-1]+2*bad+2*fringe);
}
function checkPhysical(S,PC,M,a,lambda,dir,Delta,W,closed=false){let b=dir.map(z=>mul(z,lambda)),r2=add(mul(lambda,lambda),Delta);if(sgn(r2)<=0)return;let C=[a,...b],U=S.layers[S.k].V.map(w=>dot(b,S.v[w])).reduce((x,y)=>le(x,y)?y:x),hits=new Map(),pos=new Map(),negR=new Map(),inner=new Set(),top=S.layers[S.k].rows[0],zero=[neg(b[1]),b[0]],T=S.layers[S.k].V,ex=new Set(),badHits=0,total=0;
 if(sgn(lambda)>0){let vals=T.map(w=>dot(S.v[w],zero)),mi=0,ma=0;for(let i=1;i<T.length;i++){if(!le(vals[mi],vals[i]))mi=i;if(!le(vals[i],vals[ma]))ma=i}ex.add(T[mi]);ex.add(T[ma]);}
 let negEx=0,inside=0;
 for(let row of S.all){let H=[],P=[],R=[],th2=mul(row.theta,row.theta),th4=mul(th2,th2),H0=sub(Delta,mul(sub(row.x,a),sub(row.x,a))),inn=sgn(sub(H0,add(mul(lambda,th2),mul(th4,Q(1,4)))))>0;if(inn)inner.add(row);
 for(let j=0;j<row.V.length;j++){let w=row.V[j],p=row.points[j],Bval=dot(b,S.v[w]),power=sub(r2,norm2(vsub(p,C))),calc=add(sub(H0,mul(th4,Q(1,4))),mul(th2,Bval));ok(eq(power,calc));physicalTests++;
 if(!M.live(row,w)||(closed?sgn(power)<0:sgn(power)<=0))continue;
 H.push(w);total++;if(inn)inside++;if(M.pbad.has(key(row,w))||M.nbad.has(key(row,w)))badHits++;
 if(sgn(Bval)>=0)P.push(w);else if(ex.has(w))negEx++;else R.push(w);}
 hits.set(row,H);pos.set(row,P);negR.set(row,R)}
 physicalQueries++;if(hits.get(top).includes(T[0])||hits.get(top).includes(T[T.length-1]))return;
 let negExtra=0,negBad=0,childCount=0,near=new Set(),map=new Set();for(let row of S.all){let count=negR.get(row).length;if(!count||inner.has(row))continue;if(row.i===0){negExtra+=count;continue}
 ok(W&&sgn(Delta)>0);let dl=sub(row.x,sub(a,W)),dr=sub(add(a,W),row.x);if(le(mul(Q(2),row.theta),dl)&&le(mul(Q(2),row.theta),dr)){let c=PC.C.get(row);ok(c&&inner.has(c)&&!map.has(c));map.add(c);
 if(M.nbad.has(key(row,row.V[0])))negBad+=count;else{let live=c.V.filter(w=>M.live(c,w)).length;ok(count<=4*live);ok(live===hits.get(c).length);childCount+=count;negativeChildPhysical++}}
 else near.add(row)}
 ok(near.size<=4&&childCount<=4*inside&&negBad<=badHits);
 let negTot=[...negR.values()].reduce((s,v)=>s+v.length,0);ok(negTot<=5*inside+negBad+negExtra+[...near].reduce((s,r)=>s+negR.get(r).length,0));
 let fine=-1,late=0,trans=-1,Mscore=le(U,Q(1))?Q(1):U;
 if(sgn(Delta)>0){ok(W);for(let i=0;i<S.k;i++)if(le(mul(mul(Q(64),Mscore),S.layers[i].theta),W))fine=i;trans=fine+1;late=Math.min(S.k,trans+2)}
 let first=null,s=0;for(let i=late;i<S.k;i++){let A=S.layers[i].rows.filter(r=>pos.get(r).length>0);ok(A.length<=1);if(A.length&&!first)first=A[0]}
 let lateSum=0,lateFinal=0,lateBad=0,fringe=0,extras=0;
 if(first&&first.i+1<S.k){for(let q=1;q<S.N;q++)if(sgn(sub(abs(sub(a,S.addr[q])),abs(sub(a,S.addr[s]))))<0)s=q;let path=[];
 for(let i=first.i+1;i<S.k;i++){let u=(s>>i)<<i,row=S.layers[i].rows.find(r=>r.u===u);for(let r of S.layers[i].rows)if(pos.get(r).length)ok(r===row);if(row)path.push(row)}
 let cap=w=>sgn(sub(dot(b,S.v[w]),Q(1)))>0;let counts=path.map(r=>{let capLive=r.V.filter(w=>M.live(r,w)&&cap(w));for(let w of capLive)ok(pos.get(r).includes(w));let n=pos.get(r).length;ok(n-capLive.length<=100);extras+=n-capLive.length;lateSum+=n;return capLive.length});
 for(let h=0;h+1<path.length;h++){let row=path[h],p=path[h+1],g=0,bad=0,f=0,step=1<<(S.k-row.i+1);ok(PC.P.get(row)===p);for(let w of row.V)if(M.live(row,w)&&cap(w)){if(M.pbad.has(key(row,w))){bad++;continue}let d=p.V.filter(v=>w<=v&&v<w+step);if(!d.every(cap)){f++;continue}ok(d.filter(v=>M.live(p,v)).length>=2);g++}ok(2*g<=counts[h+1]&&f<=4&&counts[h]===g+bad+f);lateBad+=bad;fringe+=f;positiveLatePhysical++}
 if(path.length)lateFinal=counts[counts.length-1];ok(lateSum<=2*lateFinal+2*lateBad+2*fringe+extras);ok(lateBad<=badHits)}
 accountingChecks++;
}
for(let [k,K,sig,orig] of [[3,2n,Q(1,4),false],[4,1n,Q(1,4),false],[5,1n<<12n,Q(1,8),false],[4,1n,Q(1n,16n*8n**4n),true],[6,2n,Q(1,4),false]]){
 let S=build(k,K,sig,orig),PC=parents(S),top=S.layers[k].rows[0],g=new Set([key(top,top.V[0]),key(top,top.V[top.V.length-1])]);stocks++;
 let labels=S.all.flatMap(r=>r.V.map(w=>key(r,w))).filter(x=>!g.has(x));
 for(let z=0;z<12;z++){let D=new Set();for(let u of labels){let [i,h,w]=u.split(":").map(Number);if(z<6?rnd(10)<z+1:z<9?((w<(S.N>>(z-5)))&&rnd(4)<3):((i%3===z%3)||rnd(8)<1))D.add(u)}
 let M=badSets(S,PC,D);for(let t=0;t<30;t++){let s=rnd(S.N),a=rnd(S.N+1),b0=rnd(S.N+1);checkCap(S,PC,M,s,Math.min(a,b0),Math.max(a,b0))}
 for(let s of [0,2,S.N>>1])for(let t of [2,4,S.N>>1])checkPhysical(S,PC,M,S.addr[s],Q(1),S.v[t],Q(0),null);
 for(let i=1;i<k;i++){let row=S.layers[i].rows[0],theta=row.theta,W=mul(theta,Q(8)),a=add(S.addr[0],W),d=sub(row.x,S.addr[0]),H=mul(d,sub(mul(Q(2),W),d)),th2=mul(theta,theta),w=row.V[Math.min(1,row.V.length-1)],c0=mul(Q(1,2),add(Q(1),S.v[w][0])),lambda=div(sub(H,mul(Q(1,4),mul(th2,th2))),mul(th2,c0));checkPhysical(S,PC,M,a,lambda,[Q(-1),Q(0)],mul(W,W),W)}
 for(let i=3;i<k;i++){let row=S.layers[i].rows[0],theta=row.theta,W=mul(theta,Q(8)),th2=mul(theta,theta),w=row.V[1],c0=mul(Q(1,2),add(Q(1),S.v[w][0])),lambda=div(sub(Q(64),mul(Q(1,4),th2)),c0);checkPhysical(S,PC,M,row.x,lambda,[Q(-1),Q(0)],mul(W,W),W)}
 for(let lambda of [Q(1),Q(200),Q(S.B*S.B)]){let W=mul(mul(Q(100),S.sigma),lambda),right=mul(S.layers[1].theta,Q(2)),a=sub(right,W);checkPhysical(S,PC,M,a,lambda,[Q(1),Q(0)],mul(W,W),W)}
 }
}
console.log(JSON.stringify({assertions,stocks,masks,deletes,badPosTotal,badNegTotal,ancestorChecks,cylinderChecks,capPathChecks,physicalQueries,physicalTests,positiveLatePhysical,negativeChildPhysical,accountingChecks,rowSeparationChecks},null,2));
