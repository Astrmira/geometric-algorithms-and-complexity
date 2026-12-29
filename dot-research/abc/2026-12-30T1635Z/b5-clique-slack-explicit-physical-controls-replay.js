"use strict";
const output=(()=>{
const ck=(x,m)=>{if(!x)throw Error(m)};
function check(name,V0,M0,W0,I0,addAt){
 let V=V0.map((p,i)=>({id:i,x:p[0],y:p[1]})),M=M0.map(x=>x.slice()),W=W0.map(x=>({old:x.old,req:x.req.slice()})),I=I0.map(x=>x.slice()),edge=[],seg=[],direction=new Map();
 function add(x,y){let id=V.length;V.push({id,x,y});return id;}
 for(let i=0;i<addAt.length;i++){let a=addAt[i],o=W.find(w=>w.old===a),p=V[a],h=add(Math.round(p.x*.8),Math.round(p.y*.8)),q=add(Math.round(p.x*.6),Math.round(p.y*.6));M.push([h,q]);o.req.push(h);}
 function edgeAdd(a,b,t,poly=[a,b]){edge.push({a,b,t});for(let i=1;i<poly.length;i++)seg.push([poly[i-1],poly[i]]);direction.set(a+":"+b,poly[1]);direction.set(b+":"+a,poly.at(-2));}
 for(let [a,b] of M)edgeAdd(a,b,"M");for(let x of W)for(let h of x.req)edgeAdd(x.old,h,"C");
 for(let [a,b,...bends] of I){let P=[a,...bends.map(p=>add(...p)),b];edgeAdd(a,b,"I",P);}
 const ori=(a,b,c)=>(V[b].x-V[a].x)*(V[c].y-V[a].y)-(V[b].y-V[a].y)*(V[c].x-V[a].x);
 function on(a,b,c){return ori(a,b,c)===0&&Math.min(V[a].x,V[b].x)<=V[c].x&&V[c].x<=Math.max(V[a].x,V[b].x)&&Math.min(V[a].y,V[b].y)<=V[c].y&&V[c].y<=Math.max(V[a].y,V[b].y);}
 function crossing([a,b],[c,d]){let common=[a,b].filter(x=>x===c||x===d),z=[ori(a,b,c),ori(a,b,d),ori(c,d,a),ori(c,d,b)];if(common.length===2)return true;if(common.length){if(z.every(x=>x===0)){let h=common[0],u=[a,b].find(x=>x!==h),v=[c,d].find(x=>x!==h);return on(h,u,v)||on(h,v,u);}return false;}return z[0]*z[1]<0&&z[2]*z[3]<0||z[0]===0&&on(a,b,c)||z[1]===0&&on(a,b,d)||z[2]===0&&on(c,d,a)||z[3]===0&&on(c,d,b);}
 let checks=0;for(let i=0;i<seg.length;i++)for(let j=i+1;j<seg.length;j++){checks++;ck(!crossing(seg[i],seg[j]),"plane "+name+" "+JSON.stringify([seg[i],seg[j]]));}
 for(let v of V)for(let e of seg)if(!e.includes(v.id))ck(!on(e[0],e[1],v.id),"vertex intersects");
 let states=[];for(let y=0;y<2**M.length;y++){let N=new Set(M.map((p,i)=>p[(y>>i)&1]));if(I.every(([a,b])=>N.has(a)||N.has(b)))states.push(N);}
 let traces=W.map(x=>states.filter(N=>x.req.every(h=>N.has(h))));for(let i=0;i<W.length;i++){ck(traces[i].length,"nonempty");for(let j=0;j<i;j++)ck(!traces[i].some(N=>traces[j].includes(N)),"disjoint");for(let h of W[i].req)ck(states.some(N=>!N.has(h)&&W[i].req.every(k=>k===h||N.has(k))),"irred");}for(let p of M)for(let h of p)ck(states.some(N=>N.has(h)),"all signs");
 let R=Array.from({length:V.length},()=>[]),idx=new Map(W.map((w,i)=>[w.old,i]));for(let e of edge)if(e.t!=="I"){R[e.a].push(e.b);R[e.b].push(e.a);}
 for(let a=0;a<R.length;a++)R[a].sort((b,c)=>{let B=V[direction.get(a+":"+b)],C=V[direction.get(a+":"+c)],A=V[a];return Math.atan2(B.y-A.y,B.x-A.x)-Math.atan2(C.y-A.y,C.x-A.x);});
 let darts=new Set(edge.filter(x=>x.t!=="I").flatMap(x=>[x.a+":"+x.b,x.b+":"+x.a])),faces=[],corners=[];
 while(darts.size){let[a,b]=darts.values().next().value.split(":").map(Number),F=[];while(darts.delete(a+":"+b)){F.push(a);let L=R[b],c=L[(L.indexOf(a)-1+L.length)%L.length];a=b;b=c;}faces.push(F);}
 let count=W.map(()=>0),Bcount=0,Kcount=0,Acount=0,used=new Set();for(let F of faces)for(let k=0;k<F.length;k++)if(idx.has(F[k])){
  let L=F.length,o=idx.get(F[k]),h=F[(k+L-1)%L],l=F[(k+1)%L],A=idx.get(F[(k+L-2)%L]),B=idx.get(F[(k+2)%L]);
  if(A!==undefined&&B!==undefined){ck(A!==o&&B!==o,"ordinary neighbors");let x=traces[A].some(N=>N.has(l)),y=traces[B].some(N=>N.has(h));ck(x||y,"local Jordan violation");ck(W[o].req.length>2,"degree2 doubleordinary");count[o]++;corners.push({F,old:W[o].old,h,l,A:W[A].old,B:W[B].old,compat:[x,y],nonSimple:new Set(F).size!==F.length});}
  else{Kcount++;let a0=A===undefined,b0=B===undefined;if(a0&&b0)Bcount++;Acount+=Number(a0)+Number(b0);if(a0){let u=F[(k+L-2)%L],key=u+":"+h+":head";ck(M.some(p=>p.includes(u)&&p.includes(h))&&!used.has(key),"badhead");used.add(key);}if(b0){let v=F[(k+2)%L],key=l+":"+v+":tail";ck(M.some(p=>p.includes(l)&&p.includes(v))&&!used.has(key),"badtail");used.add(key);}}
 }
 for(let i=0;i<W.length;i++)ck(count[i]<=W[i].req.length-2,"eligible capacity");
 let Lcount=M.flat().filter(h=>!W.some(w=>w.req.includes(h))).length,delta=W.reduce((a,w,i)=>a+w.req.length-2-count[i],0);ck(Kcount===2*W.length+delta,"marked identity");ck(Acount===Kcount+Bcount&&used.size===Acount,"incidence identity");ck(Acount===4*M.length-2*Lcount,"unused incidence identity");ck(2*(2*M.length-W.length)===2*Lcount+Bcount+delta,"slack identity");
 return {name,Lcount,Bcount,delta,Kcount,Acount,slack:2*(2*M.length-W.length),V,M,W,I,states:states.length,traceSizes:traces.map(z=>z.length),checks,faces,corners,ordinary:corners.length,nonSimpleOrdinary:corners.filter(z=>z.nonSimple).length,count};
}
let hexV=[[1000,0],[500,866],[-500,866],[-1000,0],[-500,-866],[500,-866],[1450,0],[-725,1256],[-725,-1256],[1050,1819],[1825,3161],[-2100,0],[-3650,0],[1050,-1819],[1825,-3161]],hexM=[[0,6],[2,7],[4,8],[9,10],[11,12],[13,14]],hexW=[{old:1,req:[0,2,9]},{old:3,req:[2,4,11]},{old:5,req:[4,0,13]}],hexI=[[10,12],[12,14],[10,14]];
let msV=[[1000,0],[623,782],[-223,975],[-901,434],[-901,-434],[-223,-975],[623,-782],[-1306,629],[-323,-1414],[-1892,-911],[-3289,-1584],[1309,-1642],[2276,-2854]],msM=[[0,1],[3,7],[5,8],[9,10],[11,12]],msW=[{old:2,req:[1,3]},{old:4,req:[3,5,9]},{old:6,req:[5,0,11]}],msI=[[10,0,[-5000,-1584],[-5000,5000],[5000,5000],[5000,0]],[10,12]];
return [
 check("all-C hexagon",hexV,hexM,hexW,hexI,[]),
 check("all-C hexagon with one internal paid branch",hexV,hexM,hexW,hexI,[1]),
 check("all-C hexagon with two internal paid branches",hexV,hexM,hexW,hexI,[1,3]),
 check("actual one-M/S heptagon",msV,msM,msW,msI,[]),
 check("actual one-M/S heptagon with one internal paid branch",msV,msM,msW,msI,[6])
];
})();console.log(JSON.stringify(output));