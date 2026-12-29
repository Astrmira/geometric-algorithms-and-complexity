"use strict";
function audit(S){
const P=S.P.map(p=>p.map(BigInt)),n=P.length,all=(1<<n)-1,N=P.map(p=>p.reduce((a,b)=>a+b*b,0n)),X=P.map(p=>[1n,...p]),ok=(b,msg)=>{if(!b)throw Error(S.key+" "+msg)},sort=a=>[...a].sort((a,b)=>a-b),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),ids=m=>Array.from({length:n},(_,i)=>i).filter(i=>m&(1<<i)),count=m=>{let r=0;for(;m;m&=m-1)r++;return r};
const C=Array.from({length:5},()=>[]);for(let m=1;m<=all;m++){let k=count(m);if(k<=4)C[k].push(m)}
const faces=(m,k)=>{let a=[];for(let t=m;t;t=(t-1)&m)if(count(t)===k)a.push(t);return a},edges=T=>new Set(T.flatMap(t=>faces(t,2)));
function det(R){if(R.length===1)return R[0][0];return R[0].reduce((d,x,j)=>d+(j&1?-1n:1n)*x*det(R.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)}
function interp(M,Y){let D=det(M);ok(D!==0n,"affine rank");let A=M[0].map((_,k)=>det(M.map((r,i)=>r.map((x,j)=>j===k?Y[i]:x))));if(D<0n){D=-D;A=A.map(z=>-z)}return [D,A]}
const dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0n);
let rawOriginal=0,rawInverse=0,strictContacts=0,markSigns=0,markCount=0,MARK=new Map,FULL=[],SPHERE=new Map;
for(let m of C[4]){
 let I=ids(m),[D,A]=interp(I.map(i=>X[i]),I.map(i=>N[i])),pos=0,ties=0;
 for(let i=0;i<n;i++){let s=dot(A,X[i])-D*N[i];rawOriginal++;if(s>0n)pos|=1<<i;else if(!s)ties|=1<<i}ok(ties===m,"original sphere tie");if(!pos)FULL.push(m);SPHERE.set(m,pos);
 if(count(pos)===1){markCount++;MARK.set(m|pos,(MARK.get(m|pos)||0)|pos);
  for(let b=m;;b=(b-1)&m){
   let target=pos|b,[D2,W]=interp(I.map(i=>X[i]),I.map(i=>b&(1<<i)?1n:-1n));ok(D===D2,"mark perturbation rank");
   let K=1n;for(let x of X){let w=dot(W,x);if(w<0n)w=-w;if(w>=K)K=w+1n}
   let Z=A.map((z,j)=>K*z+W[j]),d=K*D;ok(Z.slice(1).reduce((s,x)=>s+x*x,0n)+4n*d*Z[0]>0n,"mark positive radius");
   for(let i=0;i<n;i++){let f=dot(Z,X[i])-d*N[i];markSigns++;ok(target&(1<<i)?f>0n:f<0n,"mark subtrace")}
   if(!b)break;
  }
 }
}
function boundary(T){let F=new Map;for(let t of T)for(let f of faces(t,3))F.set(f,(F.get(f)||0)+1);return [...F].filter(x=>x[1]===1).map(x=>x[0]);}
const EH=edges(FULL),hullF=boundary(FULL),hullMask=hullF.reduce((a,b)=>a|b,0),h=count(hullMask),result={key:S.key,h,rawOriginal,rawInverse:0,strictContacts:0,vertices:[],interior:0,boundary:0,realCompletions:0,syntheticCompletions:0,linkPairChecks:0,upperTetra:0,degreeBounds:0};
for(let v=0;v<n;v++){
 const bit=1<<v,isHull=!!(bit&hullMask),U=P.map(p=>p.map((x,j)=>x-P[v][j])),D=U.map((u,i)=>i===v?1n:dot(u,u)),Z=U.map((u,i)=>[D[i],...u]),W=U.map((u,i)=>i===v?0n:1n);
 let upper=[];
 for(let m of C[4]){
  let I=ids(m),[d,A]=interp(I.map(i=>Z[i]),I.map(i=>W[i])),negative=0,ties=0;
  for(let i=0;i<n;i++){let s=dot(A,Z[i])-d*W[i];rawInverse++;if(s<0n)negative|=1<<i;else if(!s)ties|=1<<i}ok(ties===m,"inverse sphere tie");strictContacts++;
  if(!negative)upper.push(m);
 }
 let H=boundary(upper),Hmask=H.reduce((a,b)=>a|b,0),HE=edges(H),UE=edges(upper),Uinternal=[...UE].filter(e=>!HE.has(e)),Ureal=Uinternal.filter(e=>!(e&bit)),Usynth=Uinternal.filter(e=>e&bit),q=Usynth.length,c=Ureal.length,d=count(Hmask)-(isHull?1:0),r=[...HE].filter(e=>e&bit).length;
 let neighMask=[...EH].filter(e=>e&bit).reduce((a,b)=>a|(b^bit),0);
 ok(Hmask===(neighMask|(isHull?bit:0)),"inverse hull/neighbor correspondence");
 let link=FULL.filter(t=>t&bit).map(t=>t^bit),cap=isHull?hullF.filter(t=>t&bit):[];
 ok(same(sort(H),sort([...link,...cap])),"capped boundary sphere");
 let after=[...SPHERE].filter(([m,p])=>!(m&bit)&&!(p&~bit)).map(x=>x[0]),AE=edges(after),added=[...AE].filter(e=>!EH.has(e)),postHull=boundary(after).reduce((a,b)=>a|b,0),exposed=postHull&~hullMask;
 ok(same(sort(added),sort(Ureal)),"real upper inverse interior edges");
 ok(same(sort(ids(exposed)),sort(Usynth.map(e=>ids(e^bit)[0]))),"synthetic upper inverse interior edges");
 ok(q===(isHull?count(postHull)-h+1:0),"hull exposure count");
 let exactTwoNeighborTriples=S.triples.filter(t=>(t&bit)&&((t^bit)&neighMask)===(t^bit)).map(t=>t^bit);
 ok(same(sort(exactTwoNeighborTriples),sort([...UE].filter(e=>!(e&bit)))),"all neighbor link triples");
 let realT=upper.filter(t=>!(t&bit)),syntheticT=upper.length-realT.length,expectedReal=[...SPHERE].filter(([m,p])=>p===bit).map(x=>x[0]);
 ok(same(sort(realT),sort(expectedReal)),"single blocker tetra vs inverse");
 ok(syntheticT===(isHull?2*q+r-2:0)&&realT.length===(isHull?d+c-q-r:d+c-3),"synthetic disk and mark count");
 let ctot=c+q,nd=d+(isHull?1:0),T=upper.length,inner=new Map;for(let t of upper)for(let f of faces(t,3))inner.set(f,(inner.get(f)||0)+1);let Fi=[...inner].filter(x=>x[1]===2).length;
 ok(T===nd-3+ctot&&Fi===nd-4+2*ctot&&Fi-T+1===ctot,"upper cavity Euler");
 let degrees=ids(Hmask).map(i=>[...HE].filter(e=>e&(1<<i)).length),n3=degrees.filter(z=>z===3).length,n4=degrees.filter(z=>z===4).length,min=Math.min(...degrees);
 ok(ctot>2||min<=4,"low rank degree");if(ctot===0)ok(min<=3,"tree link");if(ctot===1&&min>=4)ok(n4>=nd-2,"suspension");
 let endMask=Uinternal.reduce((a,b)=>a|b,0),s=0;for(let i=0;i<ctot;i++)for(let j=0;j<i;j++)if(Uinternal[i]&Uinternal[j])s++;
 let sig=C[3].filter(t=>!H.includes(t)&&faces(t,2).every(e=>HE.has(e))).length,sf=[...inner].filter(([t,k])=>k===2&&faces(t,2).every(e=>HE.has(e))).length;
 ok(sf<=sig&&nd-n3-n4<=count(endMask)+2*s+3*sf&&count(endMask)+2*s<=(ctot?ctot*ctot+1:0),"upper cavity separator inequality");
 for(let e of Uinternal){let st=upper.filter(t=>(t&e)===e),sF=boundary(st),A=sF.filter(f=>inner.get(f)===2).length;ok(st.length<=2*A+n4&&A<=2*ctot-2+n3,"edge-star bounds");result.degreeBounds++}
 let realLinkCount=[...UE].filter(e=>!(e&bit)).length;ok(realLinkCount===(isHull?3*d-3-r+c:3*d-6+c),"neighbor triple count");
 result[isHull?"boundary":"interior"]++;result.realCompletions+=c;result.syntheticCompletions+=q;result.linkPairChecks+=exactTwoNeighborTriples.length;result.upperTetra+=upper.length;
 result.vertices.push({v,isHull,d,r,c,q,total:ctot,upperTetra:T,interiorFaces:Fi,min,n3,n4,sigma:sig,separatorFaces:sf,realLinkCount,markedTetra:realT.length,syntheticTetra:syntheticT,real:sort(Ureal),synthetic:sort(Usynth),capped:sort(H)});
}
result.rawInverse=rawInverse;result.strictContacts=strictContacts;result.markSigns=markSigns;result.markCount=markCount;
 ok(markCount===2*EH.size+result.realCompletions-3*n-3*h+12-result.syntheticCompletions,"global marked five count");
 ok(result.syntheticCompletions<=3*(n-h),"new hull exposure bound");
 let markHist=[0,0,0,0],sat=[];for(let [m,b] of MARK){let k=count(b);ok(k<=3,"too many marks");markHist[k]++;if(k===3){let missing=m^b;ok(!EH.has(missing),"three mark missing pair");sat.push(missing);
  for(let i of ids(b))ok(S.triples.includes(missing|(1<<i)),"three marked pair saturation");
 }}
 let actualSat=C[2].filter(e=>!EH.has(e)&&S.triples.filter(t=>(t&e)===e).length===3);
 ok(same(sort(sat),sort(actualSat)),"three marks iff saturated pairs");result.markHist=markHist;result.saturated=actualSat.length;

return result;
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs");let input=JSON.parse(fs.readFileSync(process.argv[2]||"input.json","utf8"));console.log(JSON.stringify(input.map(audit),null,2));}
