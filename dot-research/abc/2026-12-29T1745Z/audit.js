function sphereCatalog(P){
const n=P.length, all=(1<<n)-1, norm=p=>p.reduce((a,x)=>a+x*x,0n), choose=(n,k)=>{let A=[];function f(i,a){if(a.length===k){A.push(a.slice());return}for(let j=i;j<=n-(k-a.length);j++){a.push(j);f(j+1,a);a.pop()}}f(0,[]);return A}, bit=a=>a.reduce((m,i)=>m|(1<<i),0),pc=m=>{let r=0;while(m){m&=m-1;r++}return r},det3=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]); P=P.map(x=>x.map(BigInt));
const norms=P.map(norm), tr=new Set(),pa=new Set(),tets=[], hull=new Set(), stats={orient:0,pow:0,zeroD:0,zeroP:0};
for(const Q of choose(n,4)){
 let [i,j,k,l]=Q, U=Q.slice(1).map(q=>P[q].map((x,t)=>x-P[i][t])), rhs=Q.slice(1).map(q=>norms[q]-norms[i]), D=det3(...U);stats.orient++;if(!D){stats.zeroD++;continue}
 let C=[0,1,2].map(t=>det3(...U.map((u,j)=>u.map((x,s)=>s===t?rhs[j]:x)))), neg=0, M=bit(Q);
 for(let q=0;q<n;q++)if(!(M&(1<<q))){const power=(norms[q]-norms[i])*D-C.reduce((a,x,t)=>a+x*(P[q][t]-P[i][t]),0n);stats.pow++;if(!power)stats.zeroP++;else if(power*D<0n)neg|=1<<q;}
 if(neg===0)tets.push(M);for(let x=M; ; x=(x-1)&M){let r=pc(neg|x);if(r===3)tr.add(neg|x);if(r===2)pa.add(neg|x);if(!x)break;}
}
for (const Q of choose(n,3)){let [i,j,k]=Q,U=P[j].map((x,t)=>x-P[i][t]),V=P[k].map((x,t)=>x-P[i][t]),s=0,ok=true;for(let l=0;l<n;l++)if(!Q.includes(l)){let D=det3(U,V,P[l].map((x,t)=>x-P[i][t]));if(!D){ok=false;break;}let z=D>0n?1:-1;if(s&&s!==z){ok=false;break} s=z}if(ok)Q.forEach(i=>hull.add(i));}
let triples=[...tr].sort((a,b)=>a-b),pairs=[...pa].sort((a,b)=>a-b),safe=[],h=[0,0,0,0,0];let H=bit([...hull]);for(let Q of choose(n,5)){let M=bit(Q);if(!triples.some(t=>(M&t)===t)){safe.push(M);h[pc(M&H)]++}}
return {stats,pairs,triples,safe,h,tets,hull:[...hull].sort((a,b)=>a-b)};
}
function routeAudit(stocks){
 let ids=(M,n=16)=>Array.from({length:n},(_,i)=>i).filter(i=>M&(1<<i)),bit=A=>A.reduce((m,i)=>m|(1<<i),0),pc=m=>{let c=0;for(;m;m&=m-1)c++;return c},sub=(a,b)=>a.map((x,i)=>x-b[i]),det=(a,b,c)=>a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]),ori=(a,b,c,d)=>det(sub(b,a),sub(c,a),sub(d,a)),sg=x=>x>0n?1:x<0n?-1:0;
 let reports=[];
 for(let S of stocks){let C=sphereCatalog(S.P),P=S.P.map(p=>p.map(BigInt)),n=P.length,v=S.v??5,x=S.x??6,pairs=new Set(C.pairs),trip=new Set(C.triples);
 let faces=[...new Set(C.tets.flatMap(m=>ids(m).map(i=>m^(1<<i))))],stat={key:S.key,pairs:C.pairs.length,triples:C.triples.length,missing:0,actualCompletions:0,oneFaceSlots:0,globalIntersectionSlots:0,routeCounts:[0,0,0,0],zeroRoute:0,maxCross:0,mandatoryOutsideOne:0,mandatoryOutsideFull:0,mandatoryOldOver3:0,mandatoryFullCount:0,mandatoryOutsideOneV:0,mandatoryOutsideFullV:0,vGroups:{},vCompletionSlots:0,vActual:0,oneFaceSafe:0,fullRouteSafe:0,actualSafe:C.safe.length};
 let intersect=(a,b,F)=>{if(F&(1<<a)||F&(1<<b))return false;let [i,j,k]=ids(F),A=ori(P[i],P[j],P[k],P[a]),B=ori(P[i],P[j],P[k],P[b]);if(sg(A)===sg(B))return false;let z=[ori(P[a],P[b],P[i],P[j]),ori(P[a],P[b],P[j],P[k]),ori(P[a],P[b],P[k],P[i])].map(sg);return z[0]&&z.every(t=>t===z[0]);};
 let H=Array(n).fill(0);for(let i=0;i<16;i++)for(let j=i+1;j<16;j++)if(!pairs.has(bit([i,j]))){H[i]|=1<<j;H[j]|=1<<i}
 let oneTrace=new Set(faces),fullTrace=new Set(faces),details=[];
 function originFace(a,b){let F=C.tets.filter(m=>m&(1<<a)).map(m=>m^(1<<a)).filter(m=>!(m&(1<<b))&&intersect(a,b,m));if(F.length!==1)throw Error("bad star exit "+JSON.stringify({a,b,F}));return F[0]}
 for(let i=0;i<16;i++)for(let j=i+1;j<16;j++){let m=bit([i,j]),route=faces.filter(F=>intersect(i,j,F));if(pairs.has(m)){if(route.length)throw Error("true pair route face");continue}if(!route.length)throw Error("missing pair no route");
 let f0=originFace(i,j),f1=originFace(j,i),I=route.reduce((x,y)=>x&y,65535),actual=C.triples.filter(t=>(t&m)===m).map(t=>t^m).reduce((x,y)=>x|y,0),forced=0;
 for(let k=0;k<16;k++)if(k!==i&&k!==j&&pc(H[i]&H[j]&H[k])>=2)forced|=1<<k;
 if(actual&~I)throw Error("completion outside route");if(!(route.includes(f0)&&route.includes(f1)))throw Error("star exit not route");
 // A true triple is connected, so discard candidate completions without both pairs exact.
 let Conn=65535&~(H[i]|H[j]|m),O=(f0&Conn),Q=(I&Conn);
 stat.missing++;stat.actualCompletions+=pc(actual);stat.oneFaceSlots+=pc(O);stat.globalIntersectionSlots+=pc(Q);stat.routeCounts[pc(I)]++;stat.maxCross=Math.max(stat.maxCross,route.length);stat.mandatoryOutsideOne+=pc(forced&~O);stat.mandatoryOutsideFull+=pc(forced&~Q);stat.mandatoryFullCount+=pc(forced);if(pc(forced)>3)stat.mandatoryOldOver3++;
 for(let k of ids(O))oneTrace.add(m|(1<<k));for(let k of ids(Q))fullTrace.add(m|(1<<k));
 if(i===v||j===v){let y=i===v?j:i,F=i===v?f0:f1;stat.vGroups[F]??=[];stat.vGroups[F].push(y);stat.vCompletionSlots+=pc(F&Conn);stat.vActual+=pc(actual);stat.mandatoryOutsideOneV+=pc(forced&~(F&Conn));stat.mandatoryOutsideFullV+=pc(forced&~Q);
 details.push({y,first:F,route:route.slice().sort((a,b)=>a-b),intersection:Q,actual,forced,excludedByVStar:forced&~(F&Conn),excludedByRoute:forced&~Q});}
 }
 let one=[...oneTrace],full=[...fullTrace];for(let t of trip)if(!oneTrace.has(t)||!fullTrace.has(t))throw Error("upper trace lost");
 for(let a=0;a<16;a++)for(let b=a+1;b<16;b++)for(let c=b+1;c<16;c++)for(let d=c+1;d<16;d++)for(let e=d+1;e<16;e++){let m=bit([a,b,c,d,e]);if(!one.some(t=>(m&t)===t))stat.oneFaceSafe++;if(!full.some(t=>(m&t)===t))stat.fullRouteSafe++}
 stat.oneFaceUpper=oneTrace.size;stat.fullRouteUpper=fullTrace.size;
 reports.push({stat,details});
 }
 return reports;
}
const fs=require('fs');console.log(JSON.stringify(routeAudit(JSON.parse(fs.readFileSync(process.argv[2],'utf8'))),null,2));
