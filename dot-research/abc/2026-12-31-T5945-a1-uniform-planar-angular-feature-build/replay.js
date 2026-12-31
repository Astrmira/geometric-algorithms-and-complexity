console.log(JSON.stringify((()=>{
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),ng=a=>[-a[0],a[1]],sub=(a,b)=>add(a,ng(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,sq=a=>mul(a,a),sum=L=>L.reduce(add,R(0)),dot=(u,v)=>sum(u.map((x,k)=>mul(x,v[k]))),vsub=(u,v)=>u.map((x,k)=>sub(x,v[k])),vadd=(u,v)=>u.map((x,k)=>add(x,v[k])),scale=(a,v)=>v.map(x=>mul(a,x)),abs=a=>cmp(a,R(0))<0?ng(a):a,Z=[R(0),R(0)],eq=(a,b)=>a.length===b.length&&a.every((x,k)=>x===b[k]),eqvec=(a,b)=>a.every((x,k)=>cmp(x,b[k])===0);


let stats={asserts:0,banks:0,rows:0,directions:0,intervals:0,binarySteps:0,midpointTests:0,radialFeatures:0,lorentzFeatures:0,exhaustiveEdges:0,selectedArcs:0,allStrongArcs:0,primitiveRows:0,prefixes:0,editedStrongEdges:0,changedFeatures:0,unchangedFeatures:0,markRefChanges:0,exactDegenerate:0};
const A=(x,m)=>{stats.asserts++;if(!x)throw Error(m||"assert")},det2=(a,b)=>sub(mul(a[0],b[1]),mul(a[1],b[0])),p2=v=>sub(sq(v[0]),sq(v[1])),fR=v=>cmp(v[0],R(0))>=0&&cmp(mul(C,abs(v[1])),mul(S,v[0]))<=0,fL=v=>cmp(v[0],abs(v[1]))>=0,lex=(a,b)=>cmp(a[0],b[0])||cmp(a[1],b[1]);
function hull(P){let pp=P.slice().sort(lex),Q=[];for(let p of pp)if(!Q.length||!eqvec(p,Q.at(-1)))Q.push(p);if(Q.length<=2)return Q;let Lo=[],Hi=[];for(let p of Q){while(Lo.length>1&&cmp(det2(vsub(Lo.at(-1),Lo.at(-2)),vsub(p,Lo.at(-2))),R(0))<=0)Lo.pop();Lo.push(p)}for(let p of Q.slice().reverse()){while(Hi.length>1&&cmp(det2(vsub(Hi.at(-1),Hi.at(-2)),vsub(p,Hi.at(-2))),R(0))<=0)Hi.pop();Hi.push(p)}return Lo.slice(0,-1).concat(Hi.slice(0,-1))}
function angleHalf(p){let y=cmp(p[1],R(0)),x=cmp(p[0],R(0));return y>0||y===0&&x>=0?0:1}
function angleCmp(a,b){let x=angleHalf(a),y=angleHalf(b);if(x!==y)return x-y;return -cmp(det2(a,b),R(0))}
function lower(n,pred){let a=0,b=n;while(a<b){stats.binarySteps++;let k=(a+b)>>1;if(pred(k))b=k;else a=k+1}return a}
function support(H,E,g){stats.supportCalls++;let j=lower(E.length,k=>angleCmp(E[k].normal,g)>=0);j%=E.length;let i=E[j].i;if(angleCmp(E[j].normal,g)===0)return[i,(i+1)%H.length];return[i]}
function ray(U,d){stats.rayCalls++;let j=lower(U.length,k=>angleCmp(U[k],d)>=0);j%=U.length;if(angleCmp(U[j],d)===0){A(cmp(dot(U[j],d),R(0))>0);return U[j]}let a=U[(j+U.length-1)%U.length],b=U[j];if(cmp(det2(a,b),R(0))<=0)return null;let den=det2(d,vsub(b,a));A(cmp(den,R(0))!==0);let t=div(ng(det2(d,a)),den);A(cmp(t,R(0))>0&&cmp(t,R(1))<0);let p=vadd(a,scale(t,vsub(b,a)));A(cmp(dot(p,d),R(0))>0&&cmp(det2(p,d),R(0))===0);return p}
function clipped(p,q,type){let t0=R(0),t1=R(1);for(let s of [-1,1]){let a=type==="R"?sub(mul(S,p[0]),mul(mul(C,R(s)),p[1])):sub(p[0],mul(R(s),p[1])),b=type==="R"?sub(mul(S,q[0]),mul(mul(C,R(s)),q[1])):sub(q[0],mul(R(s),q[1]));let d=sub(b,a);if(!cmp(d,R(0))){if(cmp(a,R(0))<0)return null;continue}let t=div(ng(a),d);if(cmp(d,R(0))>0){if(cmp(t,t0)>0)t0=t}else if(cmp(t,t1)<0)t1=t;if(cmp(t0,t1)>0)return null}return [vadd(p,scale(t0,vsub(q,p))),vadd(p,scale(t1,vsub(q,p)))]}
function choose(best,p,type){if(p===null)return best;let v;if(type==="R"){A(fR(p));v=p[0]}else{A(fL(p));v=p2(p)}if(cmp(v,R(0))<0)throw Error("outside");return cmp(v,best.v)>0||cmp(v,best.v)===0&&lex(p,best.p)<0?{p,v}:best}
function edgeMax(best,p,q,type){let C=clipped(p,q,type);if(!C)return best;[p,q]=C;best=choose(best,p,type);best=choose(best,q,type);if(type==="L"){let d=vsub(q,p),a=p2(d),b=sub(mul(p[0],d[0]),mul(p[1],d[1]));if(cmp(a,R(0))<0){let t=div(ng(b),a);if(cmp(t,R(0))>0&&cmp(t,R(1))<0)best=choose(best,vadd(p,scale(t,d)),type)}}return best}
function scan(H,type){let best={p:Z,v:R(0)};if(H.length===1)return choose(best,H[0],type);for(let i=0;i<H.length;i++){best=edgeMax(best,H[i],H[(i+1)%H.length],type);stats.exhaustiveEdges++}if(cmp(best.v,R(0))===0)return{p:Z,v:R(0)};return best}


let C=R(4,5),S=R(3,5),M=4,N=16;
const kvec=v=>v.map(a=>a.map(String).join("/")).join(","),norm2=v=>dot(v,v),rot90=v=>[ng(v[1]),v[0]],rotm90=v=>[v[1],ng(v[0])],rot=(v,t)=>vadd(scale(C,v),scale(mul(R(t),S),rot90(v))),rinv=v=>scale(div(R(1),norm2(v)),v),rotate=(v,z)=>[dot(v,z),dot(v,rot90(z))];
function net(j){let t=R(j%M,M),den=add(R(1),sq(t)),v=[div(sub(R(1),sq(t)),den),div(mul(R(2),t),den)];for(let k=0;k<Math.floor(j/M);k++)v=rot90(v);return v}
const plain=a=>({a}),mid=(a,b)=>({a,b});
function sgnSum(a,b,na,nb){let sa=cmp(a,R(0)),sb=cmp(b,R(0));if(!sa)return sb;if(!sb||sa===sb)return sa;return sa*cmp(mul(sq(a),nb),mul(sq(b),na))}
function evalE(e,f){let a=f(e.a);if(!e.b)return cmp(a,R(0));stats.midpointTests++;return sgnSum(a,f(e.b),norm2(e.a),norm2(e.b))}
function hE(e){let y=evalE(e,v=>v[1]),x=evalE(e,v=>v[0]);return y>0||y===0&&x>=0?0:1}
function cmpEZ(e,z){let a=hE(e),b=angleHalf(z);return a===b?-evalE(e,v=>det2(v,z)):a-b}
function arc(a,b,ca=true,cb=true){stats.intervals++;let L=lower(N,j=>{let t=cmpEZ(a,net(j));return ca?t<=0:t<0}),U=lower(N,j=>{let t=cmpEZ(b,net(j));return cb?t<0:t<=0});let out=hE(a)>hE(b)?[[L,N],[0,U]]:[[L,U]];return out.filter(e=>e[0]<e[1])}
const ar=(a,b,ca=true,cb=true)=>arc(plain(a),plain(b),ca,cb),hit=(L,j)=>L.some(([a,b])=>a<=j&&j<b),intersect=(A,B)=>A.flatMap(([a,b])=>B.map(([c,d])=>[Math.max(a,c),Math.min(b,d)]).filter(([l,r])=>l<r));
const isZero=v=>eqvec(v,Z),normal=(a,b)=>rotm90(vsub(b,a));
function rowFeatures(P,ids){let H=hull(P.concat([Z])),key=new Map(P.map((p,i)=>[kvec(p),ids[i]]));let labels=H.map(p=>isZero(p)?-1:key.get(kvec(p))),F=[];A(labels.every(j=>j!==undefined),"physical extreme labels");
let addF=(key,ii,R,L)=>F.push({key,ii:ii.filter(i=>i>=0),R,L,active:R.length+L.length>0});
if(H.length<3){for(let i=0;i<H.length;i++)if(labels[i]>=0)addF("base:"+labels[i],[labels[i]],[[0,N]],[[0,N]]);return {H,labels,F}}
let m=H.length;
for(let i=0;i<m;i++){
let j=(i+1)%m,k=(i+m-1)%m,p=H[i],a=H[k],b=H[j],n0=normal(a,p),n1=normal(p,b);
if(!isZero(p)){
 A(cmp(dot(n0,p),R(0))>=0&&cmp(dot(n1,p),R(0))>=0);
 let VR=intersect(ar(n0,n1),ar(rot(p,-1),rot(p,1))).concat(ar(rot(p,-1),rot(p,-1)),ar(rot(p,1),rot(p,1)));
 let VL=arc(mid(p,n0),mid(p,n1),cmp(dot(n0,p),R(0))>0,cmp(dot(n1,p),R(0))>0);
 addF("V:"+[labels[k],labels[i],labels[j]].join(","),[labels[i]],VR,VL);
}
let h=dot(n1,p);A(cmp(h,R(0))>=0);
if(cmp(h,R(0))>0){
 A(!isZero(p)&&!isZero(b)&&cmp(det2(p,b),R(0))>0&&cmp(dot(n1,b),R(0))>0);
 const less=(a,b)=>cmp(det2(a,b),R(0))>0; // relative to n1, all used in its open hemisphere.
 let ER=[],lo=rot(n1,-1),hi=rot(n1,1);
 if(!less(b,lo)&&!less(hi,p))ER.push(...ar(n1,n1)); // feasible on support face
 // upper boundary, phi >= psi+theta
 if(!less(b,hi)){let l=less(p,hi)?hi:p;ER.push(...ar(rot(l,-1),rot(b,-1)))}
 // lower boundary, phi <= psi-theta
 if(!less(lo,p)){let u=less(lo,b)?lo:b;ER.push(...ar(rot(p,1),rot(u,1)))}
 let EL=arc(mid(p,n1),mid(b,n1));
 addF("E:"+labels[i]+","+labels[j],[labels[i],labels[j]],ER,EL);
}
}
return {H,labels,F}
}
function countMark(F){let map=new Map();for(let f of F)if(f.active)for(let i of f.ii)map.set(i,(map.get(i)||0)+1);return map}
function sameCounts(a,b){return a.size===b.size&&Array.from(a).every(([k,v])=>b.get(k)===v)}
function actualRow(P,x){let ids=[],Q=[];for(let i=0;i<P.length;i++)if(i!==x){ids.push(i);Q.push(rinv(vsub(P[i],P[x])))}return rowFeatures(Q,ids)}
function fullCheck(P,rows){for(let x=0;x<P.length;x++){let {H,labels,F}=rows[x],points=new Map(labels.map((i,j)=>[i,H[j]])),all=countMark(F);for(let j=0;j<N;j++){let z=net(j),Rset=new Set(),Lset=new Set();for(let f of F){if(hit(f.R,j))for(let i of f.ii)Rset.add(i);if(hit(f.L,j))for(let i of f.ii)Lset.add(i)}A(Rset.size<=14&&Lset.size<=3,"per direction degree");stats.radialFeatures+=Rset.size;stats.lorentzFeatures+=Lset.size;stats.directions++;
let full=H.map(v=>rotate(v,z));for(let [set,type] of [[Rset,"R"],[Lset,"L"]]){let opt=scan(full,type),local=scan(hull(Array.from(set,i=>rotate(points.get(i),z)).concat([Z])),type);A(cmp(opt.v,local.v)===0,"interval misses optimum "+type);for(let i of set)A(all.has(i));}
}
A(all.size<=17*N);}}
let banks=[];
function staticRun(P,name,m=4,c=R(4,5),s=R(3,5),check=true){M=m;N=4*M;C=c;S=s;let before={...stats},rows=P.map((_,x)=>actualRow(P,x)),a=rows.reduce((s,r)=>s+r.labels.filter(i=>i>=0).length,0),b=rows.reduce((s,r)=>s+countMark(r.F).size,0);
for(let x=0;x<P.length;x++){for(let i of rows[x].labels)if(i>=0)A(rows[i].labels.includes(x),"strong graph symmetric");for(let w of rows[x].F)if(w.active)A(w.ii.every(i=>rows[x].labels.includes(i)))}
A(a<=Math.max(0,6*P.length-12)||P.length<=2);A(b<=a);if(check)fullCheck(P,rows);stats.banks++;stats.rows+=P.length;stats.selectedArcs+=b;stats.allStrongArcs+=a;banks.push({name,n:P.length,M,c:C.map(String),s:S.map(String),strongArcs:a,selectedArcs:b,maxStrong:Math.max(...rows.map(r=>r.labels.filter(i=>i>=0).length)),maxDegree:Math.max(...rows.map(r=>countMark(r.F).size)),counts:Object.fromEntries(Object.keys(stats).map(k=>[k,stats[k]-before[k]]))});return rows}
const intP=L=>L.map(v=>v.map(x=>R(x))),circle=(m)=>Array.from({length:2*m},(_,k)=>{let t=R(2*(k%m)-(m-1),m),d=add(R(1),sq(t)),p=[div(sub(R(1),sq(t)),d),div(mul(R(2),t),d)];return k>=m?scale(R(-1),p):p});
staticRun(intP([[0,0]]),"single",1);staticRun(intP([[0,0],[2,0]]),"pair",2);staticRun(intP([[-3,0],[-2,0],[0,0],[1,0],[9,0]]),"line",2);
staticRun(intP([[0,0],[1,0],[1,1],[0,1],[2,0],[2,1],[1,2],[0,2],[2,2]]),"cocircular-grid",3);
for(let m of [4,8,16,32])staticRun([Z,...circle(m)],"center-circle-"+2*m,1,R(12,13),R(5,13));
for(let m of [4,12,24])staticRun(circle(m),"circle-"+2*m,3,R(3,5),R(4,5));
staticRun(intP([[0,0],[2,5],[1,3],[-1,4],[5,3]]),"outside",4);
staticRun(intP([[0,0],[5,0],[1,1],[-2,0],[0,4],[0,-3]]),"zero-support-and-axis",8);
staticRun([Z,...circle(48)],"narrow-fine-net",4,R(9999,10001),R(200,10001));
let seed=194951,rand=()=>((seed=(1664525*seed+1013904223)>>>0)%2001)-1000;
for(let k=0;k<13;k++){let P=[];while(P.length<8+k%10){let v=[R(rand()),R(rand())];if(!P.some(p=>eqvec(p,v)))P.push(v)}staticRun(P,"random-"+k,1+k%4,R(4,5),R(3,5))}
function dynamicRun(P,name,m=2){M=m;N=4*M;C=R(4,5);S=R(3,5);let prev=[],oldCounts=[],sumNet=0,sumF=0,peak=0,record=[];for(let n=1;n<=P.length;n++){let V=P.slice(0,n),rows=V.map((_,x)=>actualRow(V,x));let netEdits=0,changed=0,markEd=0;for(let x=0;x<n;x++){let old=prev[x],row=rows[x],fa=new Map((old?.F??[]).map(f=>[f.key,f])),fb=new Map(row.F.map(f=>[f.key,f])),Aold=new Set((old?.labels??[]).filter(i=>i>=0)),Bnew=new Set(row.labels.filter(i=>i>=0)),ed=0;for(let i of Aold)if(!Bnew.has(i))ed++;for(let i of Bnew)if(!Aold.has(i))ed++;netEdits+=ed;
let count=new Map(oldCounts[x]??[]),num=0;function mod(f,d){if(!f.active)return;for(let i of f.ii){let v=(count.get(i)||0)+d;A(v>=0);if(v)count.set(i,v);else count.delete(i);markEd++}}
for(let [key,f] of fa){if(!fb.has(key)){mod(f,-1);num++}else{let g=fb.get(key);A(f.active===g.active,"same feature independent state");stats.unchangedFeatures++}}
for(let [key,g] of fb)if(!fa.has(key)){mod(g,1);num++}
A(sameCounts(count,countMark(row.F)),"local feature refcount fails");
A(num<=20*ed+10);if(ed===0&&old)A(num===0);
oldCounts[x]=count;changed+=num;
}
for(let x=0;x<n;x++)for(let i of rows[x].labels)if(i>=0)A(rows[i].labels.includes(x));
A(netEdits%2===0);sumNet+=netEdits/2;sumF+=changed;peak=Math.max(peak,changed);stats.prefixes++;stats.editedStrongEdges+=netEdits/2;stats.changedFeatures+=changed;stats.markRefChanges+=markEd;record.push({n,netStrongEdits:netEdits/2,featuresChanged:changed,markChanges:markEd});prev=rows;
}
return {name,n:P.length,M,sumNet,sumF,peak,record}
}
let dynamic=[];
for(let k=0;k<12;k++){let P=[];while(P.length<13+k%8){let v=[R(rand()),R(rand())];if(!P.some(p=>eqvec(v,p)))P.push(v)}dynamic.push(dynamicRun(P,"dynamic-"+k,2+k%3))}
dynamic.push(dynamicRun(circle(18).concat([Z]),"last-center-degenerate",2));
dynamic.push(dynamicRun([Z,...circle(18)],"first-center-degenerate",2));
return {stats,banks,dynamic};

})(),null,2));