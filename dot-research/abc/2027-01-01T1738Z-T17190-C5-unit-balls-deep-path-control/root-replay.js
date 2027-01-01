function unitBallExactControl(pars){
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},rat=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denom");if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},parse=s=>{let t=String(s).split("/");return rat(t[0],t[1]||1)},add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]),div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),str=a=>String(a[0])+(a[1]===1n?"":"/"+String(a[1])),sum=a=>a.reduce(add,rat(0)),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,abs=a=>a[0]<0n?neg(a):a,one=rat(1),two=rat(2),four=rat(4),zero=rat(0),half=rat(1,2),ten=rat(10),min=(a,b)=>a===null||cmp(b,a)<0?b:a,max=(a,b)=>a===null||cmp(b,a)>0?b:a,sgn=a=>a[0]>0n?1:a[0]<0n?-1:0;
 const template=pars.case==="graph3"?{P:[[zero,zero,zero],[half,rat(-1),zero],[one,zero,zero]],W:[{a:rat(1,10),u:rat(1,4),C:rat(-3,10),labs:[0,1]},{a:rat(1,10),u:rat(3,4),C:rat(1,5),labs:[1,2]},{a:one,u:half,C:rat(-1,10),labs:[0,2]}]}:{P:[[zero,zero,zero],[half,zero,zero],[one,zero,zero]],W:[{a:one,u:half,C:rat(-1),labs:[0,1,2]}]};
 const k=pars.k,m=template.P.length,q=rat(1,200),e=rat(1,25),lamL=[one];for(let l=1;l<k;l++)lamL.push(mul(q,lamL[l-1]));
 const qa=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]],qm=(a,b)=>[a[0]*b[0],a[1]*b[1]],qn=a=>[-a[0],a[1]],qs=(a,b)=>qa(a,qn(b)),qq=a=>qm(a,a),qd=(a,b)=>b[0]>0n?[a[0]*b[1],a[1]*b[0]]:[-a[0]*b[1],-a[1]*b[0]];function modelScore(p,w){let [x,y,z]=p;return qa(qs(qs(qs(qq(x),qm(two,qm(w.a,y))),qm(qq(w.a),z)),qm(two,qm(w.u,x))),w.C);}
 let templateChecks=0;for(let w of template.W)for(let i=0;i<m;i++){let f=modelScore(template.P[i],w),err=add(mul(two,mul(abs(sub(template.P[i][0],w.u)),e)),sq(e));if(!f[0]||((f[0]<0n)!==w.labs.includes(i))||cmp(err,abs(f))>=0)throw Error("template strict robust");templateChecks++;}
 let P=[],rootDigits=[],paths=[],W=[],stage=[];
 function roots(L){if(L.length===k){let x=sum(L.map((i,j)=>mul(lamL[j],template.P[i][0]))),id=P.length;P.push([x,zero]);rootDigits.push(L);paths.push([id]);return;}for(let i=0;i<m;i++)roots([...L,i]);}roots([]);
 let gap=null;for(let i=1;i<P.length;i++)gap=min(gap,sub(P[i][0],P[i-1][0]));if(gap[0]<=0n)throw Error("root order");let slope=mul(half,gap);
 for(let p of P)W.push({x:p[0],Y:p[1],m:slope});
 stage.push({ids:P.map((_,i)=>i),lev:0,Y:zero,parents:[]});
 const pathScore=(p,w)=>{let d=sub(p[0],w.x);return add(sub(sub(p[1],w.Y),mul(w.m,d)),sq(d));};
 function isqrt(n){if(n<0n)throw Error("negative sqrt");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
 const sqrtDen=10n**BigInt(pars.sqrtDigits||80);
 function sqrtFloor(x){return rat(isqrt(x[0]*sqrtDen*sqrtDen/x[1]),sqrtDen)}
 function choices(ids){
  if(!pars.limit){let out=[];function r(j,v){if(j===ids.length){out.push(v);return}for(let i=j;i<j+m;i++)r(j+m,[...v,ids[i]])}r(0,[]);return out}
  let blocks=ids.length/m,patterns=[];for(let p=0;p<m;p++)patterns.push(Array.from({length:blocks},(_,j)=>ids[j*m+p]));patterns.push(Array.from({length:blocks},(_,j)=>ids[j*m+(j%m)]));return patterns.slice(0,pars.limit);
 }
 let pathConstructionChecks=0,deltaLog=[],DxLim=div(mul(e,lamL[k-1]),rat(8*k));
 for(let si=0;si<stage.length;si++){
  let S=stage[si];if(S.lev===k-1)continue;
  let all=choices(S.ids),delta=rat(1,10n**5n),old=P.length;
  for(let attempt=0;attempt<80;attempt++,delta=div(delta,ten)){
   let Q=[],WW=[],PP=[],DD=[],SS=[],ok=true;
   for(let j=0;j<all.length;j++){
    let dj=mul(delta,rat(BigInt(all.length+1+j),BigInt(all.length+1))),ys=add(S.Y,dj),ids=[];
    if(stage.some(t=>cmp(t.Y,ys)===0)){ok=false;break}
    for(let par of all[j]){
     let p=P[par],w=W[par],L=sub(dj,mul(half,delta)),dx=mul(half,sub(sqrtFloor(add(sq(w.m),mul(four,L))),w.m));
     if(dx[0]<=0n||cmp(dx,DxLim)>=0){ok=false;break}
     let x=add(p[0],dx),mq=add(w.m,mul(two,dx)),id=old+Q.length;
     Q.push([x,ys]);WW.push({x,Y:ys,m:mq});PP.push([...paths[par],id]);DD.push(rootDigits[par]);ids.push(id);
    }
    if(!ok)break;SS.push({ids,lev:S.lev+1,Y:ys,parents:[...all[j]]});
   }
   if(!ok)continue;
   let T=[...P,...Q],local=0;
   for(let i=0;i<old&&ok;i++)for(let p of Q){if(pathScore(p,W[i])[0]<=0n){ok=false;break}local++;}
   for(let j=0;j<Q.length&&ok;j++){let path=PP[j];for(let i=0;i<T.length;i++){let f=pathScore(T[i],WW[j]);if(i===old+j){if(f[0]){ok=false;break}}else if(!f[0]||((f[0]<0n)!==path.includes(i))){ok=false;break}local++;}}
   if(ok){P.push(...Q);W.push(...WW);paths.push(...PP);rootDigits.push(...DD);stage.push(...SS);pathConstructionChecks+=local;deltaLog.push(str(delta));break}
   if(attempt===79)throw Error("path failed");
  }
  if(P.length===old)throw Error("path insertion failed");
 }
 if(new Set(P.map(p=>str(p[0]))).size!==P.length)throw Error("coincident abscissae control");
 const fullPaths=[];for(let S of stage)if(S.lev===k-1)for(let id of S.ids){
  let w=W[id],labs=paths[id],margin=null;for(let i=0;i<P.length;i++)if(!labs.includes(i))margin=min(margin,pathScore(P[i],w));if(!margin||margin[0]<=0n)throw Error("full path outside");
  let pad=div(margin,four),U=add(w.x,mul(half,w.m)),C=sub(add(add(sq(w.x),mul(w.m,w.x)),neg(w.Y)),pad);
  fullPaths.push({U,C,labs,kind:"path"});
 }
 let pathChecks=0;for(let w of fullPaths)for(let i=0;i<P.length;i++){let [x,Y]=P[i],f=add(sub(add(sq(x),Y),mul(two,mul(w.U,x))),w.C);if(!f[0]||((f[0]<0n)!==w.labs.includes(i)))throw Error("strict parabola path");pathChecks++;}
 // fixed preliminary model embedding lambda
 let lam=rat(1,100),mu,SS,base,modelPaths,stageOf=Array(P.length);for(let i=0;i<stage.length;i++)for(let id of stage[i].ids)stageOf[id]=i;
 let baselineChecks=0;
 for(let attempt=0;attempt<80;attempt++,lam=div(lam,ten)){
  mu=sq(lam);
  SS=stage.map(S=>{let Y=sub(mul(mu,S.Y),one),a=add(one,div(half,Y));if(a[0]<=0n||cmp(a,one)>=0)throw Error("stage parameter");return{Y,a,w:[neg(div(add(Y,sq(Y)),two)),sq(Y)],v:[div(one,a),neg(div(one,sq(a)))]};});
  base=P.map(([x,_],i)=>{let xx=mul(lam,x),S=SS[stageOf[i]],w=S.w.map((v,j)=>add(v,mul(S.v[j],sq(xx))));return[xx,...w]});
  modelPaths=fullPaths.map(w=>({a:one,u:div(mul(mu,w.U),lam),C:add(mul(mu,w.C),one),labs:w.labs,kind:"path"}));
  let ok=true,ck=0;
  for(let w of modelPaths){for(let i=0;i<base.length;i++){let f=modelScore(base[i],w);if(!f[0]||((f[0]<0n)!==w.labs.includes(i))){ok=false;break}ck++;}if(!ok)break;}
  if(ok){baselineChecks=ck;break}if(attempt===79)throw Error("baseline failed");
 }
 // block metadata and exact horizontal bounds
 let blocks=[],blockOf=Array(P.length),templateOf=Array(P.length),horizontalChecks=0;
 for(let si=0;si<stage.length;si++){let S=stage[si],L=k-S.lev-1;
  for(let j=0;j<S.ids.length;j+=m){let ids=S.ids.slice(j,j+m),d=rootDigits[ids[0]],b=sum(d.slice(0,L).map((i,l)=>mul(lamL[l],template.P[i][0]))),xb=mul(lam,b),ell=mul(lam,lamL[L]),idx=blocks.length;
   for(let h=0;h<m;h++){let id=ids[h],X=div(sub(base[id][0],xb),ell);if(cmp(abs(sub(X,template.P[h][0])),mul(half,e))>=0)throw Error("lex block error");horizontalChecks++;blockOf[id]=idx;templateOf[id]=h;}
   blocks.push({si,ids,xb,ell});
  }
 }
 // stage gaps and exact support identity
 function g(a,Y){return add(mul(a,Y),mul(mul(a,sub(one,a)),sq(Y)));}
 let stageGapChecks=0;
 for(let i=0;i<SS.length;i++)for(let j=0;j<SS.length;j++)if(i!==j){let a=SS[i].a,d=sub(g(a,SS[j].Y),g(a,SS[i].Y)),expected=mul(mul(a,sub(one,a)),sq(sub(SS[j].Y,SS[i].Y)));if(d[0]<=0n||cmp(d,expected)!==0)throw Error("stage gap");stageGapChecks++;}
 let eps=rat(1,10n**8n),data,modelW,modelMin=null,modelChecks=0,blockChecks=0,failureLog=[];
 for(let attempt=0;attempt<100;attempt++,eps=div(eps,rat(100))){
  data=base.map(p=>p.slice());let deltaW=Array(P.length),eps2=sq(eps);modelW=modelPaths.map(w=>({...w}));
  for(let B of blocks){let S=SS[B.si],a=S.a,M=div(sq(B.ell),sq(a));
   for(let i=0;i<m;i++){let id=B.ids[i],[_,Y,Z]=template.P[i],H1=mul(mul(M,eps2),Z),H2=mul(mul(two,mul(M,eps)),Y),dz=div(sub(mul(a,H2),H1),sq(a)),dy=div(sub(H2,mul(two,mul(a,dz))),two);deltaW[id]=[dy,dz];data[id][1]=add(data[id][1],dy);data[id][2]=add(data[id][2],dz);}
   for(let w of template.W){let ap=add(a,div(eps,w.a)),A=div(eps2,mul(sq(a),sq(w.a))),u=mul(A,add(B.xb,mul(B.ell,w.u))),C=sub(mul(A,sum([sq(B.xb),mul(two,mul(mul(B.ell,w.u),B.xb)),mul(sq(B.ell),w.C)])),g(ap,S.Y));modelW.push({a:ap,u,C,labs:w.labs.map(i=>B.ids[i]),kind:"block",B,tw:w,A});}
  }
  let ok=true,ck=0,mm=null;
  for(let w of modelW){for(let i=0;i<data.length;i++){let f=modelScore(data[i],w);if(!f[0]||((f[0]<0n)!==w.labs.includes(i))){ok=false;failureLog.push([str(eps),w.kind,i]);break}mm=min(mm,abs(f));ck++;}if(!ok)break;}
  if(ok){
   modelMin=mm;modelChecks=ck;
   // independent same-stage normalised exact identity and different-stage limiting gap
   for(let w of modelW)if(w.kind==="block"){let B=w.B,S=SS[B.si],tw=w.tw;
    for(let i=0;i<data.length;i++){if(stageOf[i]===B.si){let T=div(sub(data[i][0],B.xb),B.ell),p=template.P[templateOf[i]],f=modelScore([T,p[1],p[2]],tw),res=div(mul(sq(S.a),deltaW[i][1]),sq(B.ell)),act=qd(modelScore(data[i],w),qm(w.A,qq(B.ell)));if(cmp(act,qs(f,res))!==0)throw Error("normalised identity");blockChecks++;}else{let Q=SS[stageOf[i]],A=sq(sub(one,div(S.a,Q.a))),limit=add(mul(A,sq(data[i][0])),sub(g(S.a,Q.Y),g(S.a,S.Y)));if(limit[0]<=0n)throw Error("different stage limit");blockChecks++}}
   }
   break;
  }
  if(attempt===99)throw Error("model perturbation failed");
 }
 // optional exact combinatorial non-3-colouring control for K3 base
 let graphCases=0;
 if(pars.case==="graph3"){
  if(stage.length!==28||P.length!==90||modelW.length!==171)throw Error("forest count");
  const eset=new Set(modelW.map(w=>w.labs.slice().sort((a,b)=>a-b).join(","))),perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
  for(let p of perms)for(let q of perms)for(let r of perms){let par=[p.indexOf(0),3+q.indexOf(0),6+r.indexOf(0)],S=stage.find(s=>s.lev===1&&s.parents.every((v,i)=>v===par[i]));if(!S)throw Error("red stage absent");for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(!eset.has([S.ids[i],S.ids[j]].join(",")))throw Error("child triangle absent");for(let i=0;i<3;i++)if(!eset.has([par[i],S.ids[i]].slice().sort((a,b)=>a-b).join(",")))throw Error("ancestor path absent");graphCases++;}
  for(let B of blocks)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(!eset.has([B.ids[i],B.ids[j]].slice().sort((a,b)=>a-b).join(",")))throw Error("block triangle");
 }
 // exact rational circle reduction
 let zeta=rat(1,10),zmax=data.map(p=>abs(p[2])).reduce(max,null);while(cmp(div(mul(sq(zeta),zmax),four),mul(half,modelMin))>=0)zeta=div(zeta,ten);
 let rankP=data.map(([x,y,z])=>[x,add(mul(half,sq(x)),div(mul(sq(zeta),z),four)),div(mul(zeta,y),two)]),rankW=[],rankChecks=0,rankMin=null,wMax=null,Dmax=zero;
 for(let w of modelW){let h=div(zeta,mul(two,w.a)),H=sq(h),den=add(one,H),n=[div(sub(one,H),den),div(mul(two,h),den)],A=sub(one,n[0]),U=mul(A,w.u),K=mul(A,w.C),D=sub(K,sq(U));if(cmp(add(sq(n[0]),sq(n[1])),one)!==0||A[0]<=0n)throw Error("unit normal");rankW.push({n,U,K,D,labs:w.labs,A});Dmax=max(Dmax,abs(D));}
 function rankScore(p,w){let [x,y,z]=p;return qa(qs(qs(qq(x),qm(two,qa(qm(w.n[0],y),qm(w.n[1],z)))),qm(two,qm(w.U,x))),w.K);}
 for(let j=0;j<rankW.length;j++){let w=rankW[j];for(let i=0;i<rankP.length;i++){let f=rankScore(rankP[i],w),expected=qa(modelScore(data[i],modelW[j]),qd(qm(qq(zeta),data[i][2]),four));if(cmp(qd(f,w.A),expected)!==0||!f[0]||((f[0]<0n)!==w.labs.includes(i)))throw Error("rank identity");rankMin=min(rankMin,abs(f));rankChecks++;}}
 for(let p of rankP)wMax=max(wMax,add(abs(p[1]),abs(p[2])));
 let delta=rat(1,10),errBound=add(mul(two,mul(Dmax,wMax)),sq(wMax));while(cmp(mul(sq(delta),Dmax),half)>=0||cmp(mul(sq(delta),errBound),mul(half,rankMin))>=0)delta=div(delta,ten);
 const d2=sq(delta),physical=rankP.map(p=>[mul(delta,p[0]),mul(d2,p[1]),mul(d2,p[2])]),physicalBalls=[];let physicalChecks=0;
 function radicalSign(a,b,r){if(!a[0])return sgn(b);if(!b[0])return sgn(a);let sa=sgn(a),sb=sgn(b);if(sa===sb)return sa;let ca=a[0]*a[0]*b[1]*b[1]*r[1],cb=b[0]*b[0]*a[1]*a[1]*r[0];return ca===cb?0:ca>cb?sa:sb;}
 for(let w of rankW){let rad=add(one,mul(d2,w.D)),cx=mul(delta,w.U);if(rad[0]<=0n)throw Error("radicand");for(let i=0;i<physical.length;i++){let [x,y,z]=physical[i],Q=qa(qa(qq(qs(x,cx)),qa(qq(y),qq(z))),qs(rad,one)),S=qn(qm(two,qa(qm(w.n[0],y),qm(w.n[1],z)))),sig=radicalSign(Q,S,rad);if(!sig||((sig<0)!==w.labs.includes(i)))throw Error("actual UNIT BALL sign");physicalChecks++;}physicalBalls.push({labels:w.labs,centerX:str(cx),centerYZUnitDirection:w.n.map(str),centerYZNormSquared:str(rad),radiusSquared:"1"});}
 return{case:pars.case,n:P.length,witnesses:modelW.length,stages:stage.length,blocks:blocks.length,paths:fullPaths.length,templateChecks,pathConstructionChecks,pathChecks,baselineChecks,horizontalChecks,stageGapChecks,modelChecks,blockChecks,graphCases,rankChecks,physicalChecks,lambda:str(lam),epsilon:str(eps),zeta:str(zeta),delta:str(delta),deltaLog,failureCount:failureLog.length,stock:physical.map(p=>p.map(str)),balls:physicalBalls};
}
function verifyUnitBallRaw(stock,balls,graph3=true){
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a},lcm=(a,b)=>a/gcd(a,b)*b,parse=s=>{let z=String(s).split("/");let n=BigInt(z[0]),d=BigInt(z[1]||"1");if(d<=0n)throw Error("denominator");return[n,d]},common=arr=>{let q=arr.map(parse),d=q.map(x=>x[1]).reduce(lcm,1n);return[q.map(x=>x[0]*(d/x[1])),d]},sgn=a=>a>0n?1:a<0n?-1:0,sq=a=>a*a;
 const P=stock.map(common),ballList=balls.map(b=>{let [cx,cd]=parse(b.centerX),[[ny,nz],nd]=common(b.centerYZUnitDirection),[rn,rd]=parse(b.centerYZNormSquared);if(b.radiusSquared!=="1"||rn<=0n||sq(ny)+sq(nz)!==sq(nd))throw Error("not unit sphere");return{cx,cd,ny,nz,nd,rn,rd,labels:b.labels};});
 function powerSign(p,b){let [[px,py,pz],pd]=p,{cx,cd,ny,nz,nd,rn,rd}=b;let qd=sq(pd)*sq(cd)*rd,qn=sq(px*cd-cx*pd)*rd+(sq(py)+sq(pz))*sq(cd)*rd+(rn-rd)*sq(pd)*sq(cd),sd=pd*nd,sn=-2n*(py*ny+pz*nz);let a=sgn(qn),c=sgn(sn);if(!a)return c;if(!c)return a;if(a===c)return a;let l=sq(qn)*sq(sd)*rd,r=sq(sn)*sq(qd)*rn;return l===r?0:l>r?a:c;}
 let signs=0,primalStabbed=0,dualStabbed=0;
 if(new Set(P.map(([[x,y,z],d])=>[x,y,z,d].map(String).join("/"))).size!==P.length)throw Error("duplicate physical points");
 for(let p of P){let [[x,y,z],d]=p;if(sq(x)+sq(y)+sq(z)>=sq(d))throw Error("dual not stabbed");dualStabbed++;}
 let stab=common(["0","1/2","0"]);
 for(let b of ballList){if(powerSign(stab,b)>=0)throw Error("primal not stabbed");primalStabbed++;
  let labs=[...b.labels].sort((a,b)=>a-b);if(new Set(labs).size!==labs.length||labs.some(i=>i<0||i>=P.length))throw Error("invalid labels");
  for(let i=0;i<P.length;i++){let s=powerSign(P[i],b);if(!s||((s<0)!==labs.includes(i)))throw Error("strict actual unit sphere incidence "+i);signs++;}
 }
 let graphCases=0,graphEdges=0;if(graph3){if(P.length!==90||balls.length!==171||balls.some(b=>b.labels.length!==2))throw Error("graph size");let E=new Set(balls.map(b=>b.labels.slice().sort((a,b)=>a-b).join(",")));if(E.size!==171)throw Error("duplicate edges");graphEdges=E.size;const edge=(i,j)=>E.has([i,j].sort((a,b)=>a-b).join(",")),tri=(i,j,k)=>edge(i,j)&&edge(i,k)&&edge(j,k);
 for(let j=0;j<3;j++)if(!tri(3*j,3*j+1,3*j+2))throw Error("root triangle");
 const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
 for(let A of perms)for(let B of perms)for(let C of perms){let i=A.indexOf(0),j=B.indexOf(0),k=C.indexOf(0),idx=i*9+j*3+k,b=9+3*idx;if(!tri(b,b+1,b+2)||!edge(i,b)||!edge(3+j,b+1)||!edge(6+k,b+2))throw Error("monochromatic path graph certificate");graphCases++;}
 }
 return{n:P.length,balls:balls.length,signs,primalStabbed,dualStabbed,graphEdges,graphCases};
}
const fs=require('fs'),crypto=require('crypto'),e=JSON.parse(fs.readFileSync('result.json')),r=unitBallExactControl(JSON.parse(fs.readFileSync('parameters.json')));const v=JSON.stringify({stock:r.stock,balls:r.balls}),hash={sha256:crypto.createHash('sha256').update(v).digest('hex'),bytes:Buffer.byteLength(v)};for(const k of Object.keys(e))if(k!=='stockAndBallsSHA256'&&k!=='independent'&&JSON.stringify(e[k])!==JSON.stringify(r[k]))throw Error('count or control mismatch '+k);if(JSON.stringify(hash)!==JSON.stringify(e.stockAndBallsSHA256))throw Error('physical hash mismatch '+JSON.stringify(hash));const i=verifyUnitBallRaw(r.stock,r.balls,false);if(JSON.stringify(e.independent)!==JSON.stringify(i))throw Error('independent mismatch '+JSON.stringify(i));fs.writeFileSync('actual-stock-balls.json',v);console.log('PASS',hash,i);
