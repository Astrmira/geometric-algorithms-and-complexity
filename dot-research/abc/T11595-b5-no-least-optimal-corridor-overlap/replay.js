'use strict';
const ck=(b,s)=>{if(!b)throw Error(s||'assert')};
function physicalAudit(comp,match,rot,old,ring,expected=null){
 const mate=new Map;for(let [a,b] of match){ck(!mate.has(a)&&!mate.has(b));mate.set(a,b);mate.set(b,a)}for(let x of old){ck(!mate.has(x));mate.set(x,'z:'+x);mate.set('z:'+x,x)}
 let O=new Map;function arc(a,b){let z=O.get(a)||[];z.push(b);O.set(a,z)}
 for(let[a,b]of comp){ck(mate.has(a)&&mate.has(b),'endpoint mate');arc(a,mate.get(b));arc(b,mate.get(a))}
 let H=[],self=[];for(let i=0;i<old.length;i++){let Q=[old[i]],S=new Set(Q);for(let j=0;j<Q.length;j++)for(let v of O.get(Q[j])||[])if(!S.has(v)){S.add(v);Q.push(v)}if(S.has(mate.get(old[i])))self.push(i);for(let j=i+1;j<old.length;j++)if(S.has(mate.get(old[j])))H.push([i,j]);}
 if(expected){ck(!self.length,'graft self');ck(JSON.stringify(H)===JSON.stringify(expected),'graft support')}
 let seen=new Set,darts=0,F=[];for(let v of Object.keys(rot))for(let w of rot[v]){ck(rot[w]?.includes(v),'twin dart');darts++;let k=v+'>'+w;if(seen.has(k))continue;let a=v,b=w,Z=[];do{let j=a+'>'+b;ck(!seen.has(j),'face walk');seen.add(j);Z.push(a);let L=rot[b],c=L[(L.indexOf(a)+1)%L.length];a=b;b=c}while(a+'>'+b!==k);F.push(Z)}
 ck(darts===2*(comp.length+match.length+ring.length),'edge count');let components=0,seenV=new Set;for(let v of Object.keys(rot))if(!seenV.has(v)){components++;let Q=[v];seenV.add(v);for(let k=0;k<Q.length;k++)for(let w of rot[Q[k]])if(!seenV.has(w)){seenV.add(w);Q.push(w)}}ck(Object.keys(rot).length-darts/2+F.length===2*components,'plane Euler components');ck(F.some(Z=>Z.length===ring.length&&Z.every(v=>ring.includes(v))),'fixed outer ring');
 return {H,self,darts,faces:F.length,paid:match.length,vertices:Object.keys(rot).length}
}

function portCoreGraph(base){
 let n=base.old.length,rot=Object.fromEntries(Object.entries(base.rot).map(([v,A])=>[v,A.slice()])),ring=[];
 for(let i=0;i<n;i++){let a=base.old[i],b=base.old[(i+1)%n],p='bd:'+((i+n-1)%n),v='bd:'+i;rot[a]=[p,v,...rot[a]];rot[v]=[a,b];ring.push(a,v)}return{rot,ring}
}

function auditBase(base){let {rot,ring}=portCoreGraph(base);return physicalAudit(base.comp,base.match,rot,base.old,ring)}

function fromCoordinates(old,coord,match,comp){let phys=v=>v.startsWith('o')?v:v.slice(0,-1),arms=new Map,rot={};for(let[a,b]of comp){let u=phys(a),v=phys(b);if(!arms.has(u))arms.set(u,[]);if(!arms.has(v))arms.set(v,[]);arms.get(u).push({pole:a,dest:b});arms.get(v).push({pole:b,dest:a})}
 const vec=(a,b)=>[coord[b][0]-coord[a][0],coord[b][1]-coord[a][1]],half=([x,y])=>y>0||y===0&&x>=0?0:1,cmpVec=(a,b)=>half(a)-half(b)||Math.sign(b[0]*a[1]-b[1]*a[0]);
 for(let[v,A]of arms){let L=A.slice().sort((a,b)=>cmpVec(vec(v,phys(a.dest)),vec(v,phys(b.dest))));if(v.startsWith('o')){let i=old.indexOf(v),marker=old[(i+1)%old.length];L.push({marker:true,dest:marker});L.sort((a,b)=>cmpVec(vec(v,phys(a.dest)),vec(v,phys(b.dest))));let p=L.findIndex(x=>x.marker);rot[v]=L.slice(p+1).concat(L.slice(0,p)).map(x=>x.dest)}
 else for(let pole of [v+'+',v+'-']){let Q=L.filter(a=>a.pole===pole);if(!Q.length){rot[pole]=[v+(pole.endsWith('+')?'-':'+')];continue}if(Q.length!==L.length){let i=L.findIndex((a,j)=>a.pole===pole&&L[(j+L.length-1)%L.length].pole!==pole);ck(i>=0);let Z=L.slice(i).concat(L.slice(0,i));Q=Z.filter(a=>a.pole===pole);ck(Z.slice(0,Q.length).every(a=>a.pole===pole));}rot[pole]=Q.map(x=>x.dest).concat(v+(pole.endsWith('+')?'-':'+'))}}
 for(let a of old)if(!rot[a])rot[a]=[];let B={old,comp,match,rot},q=auditBase(B);ck(!q.self.length);B.H=q.H;return{coord,B,q}
}

function literalData(B){let mt=new Map,O=new Map;for(let [a,b]of B.match){mt.set(a,b);mt.set(b,a)}for(let a of B.old){mt.set(a,'z:'+a);mt.set('z:'+a,a)}for(let[a,b]of B.comp)for(let[u,v]of [[a,mt.get(b)],[b,mt.get(a)]]){if(!O.has(u))O.set(u,[]);O.get(u).push(v)}
 function bfs(a){let Q=[a],S=new Set(Q);for(let v of Q)for(let w of O.get(v)||[])if(!S.has(w)){S.add(w);Q.push(w)}return S}
 let reach=new Map([...mt.keys()].map(v=>[v,bfs(v)])),desc=new Map([...mt.keys()].map(v=>[v,B.old.filter(a=>reach.get(v).has(mt.get(a)))])),size=[...reach.values()].reduce((s,v)=>s+v.size,0);return{mt,reach,desc,size}
}

function signatureAudit(B){let C=literalData(B),H=B.match.flat(),count=0,origins=0,equalSCC=0,joinChecks=0,meetChecks=0;
 let sets=new Map([...C.desc].map(([v,A])=>[v,new Set(A)])),incl=(a,b)=>[...a].every(x=>b.has(x)),meet=(a,b)=>[...a].filter(x=>b.has(x));
 for(let p of H){let A=sets.get(p),B=sets.get(C.mt.get(p));ck(A.size&&B.size,'all optimal banks productive');for(let q of H){let U=sets.get(q),V=sets.get(C.mt.get(q)),r=C.reach.get(p).has(q),cond=incl(U,A)&&incl(B,V);ck(r===cond,'global product signature reach');count++;
  if(meet(B,V).length){ck(r===incl(U,A));origins++;if(U.size===A.size&&incl(U,A)){ck(C.reach.get(q).has(p));equalSCC++}}
  if(p<q&&meet(A,U).length&&meet(B,V).length){
   let L=meet(A,U),J=H.filter(v=>C.reach.get(p).has(v)&&C.reach.get(q).has(v)&&sets.get(v).size===L.length&&L.every(x=>sets.get(v).has(x)));
   // Singleton common descendant can be an old terminal rather than a hidden bank; check including that terminal.
   if(!J.length&&L.length===1)J=['z:'+L[0]];ck(J.length>0);let w=J[0];for(let z of J)ck(C.reach.get(w).has(z)&&C.reach.get(z).has(w),'unique meet SCC');for(let u of H)if(C.reach.get(p).has(u)&&C.reach.get(q).has(u))ck(C.reach.get(w).has(u),'least common hidden descendant');joinChecks++;
  }
 }}
 return{count,origins,equalSCC,joinChecks,reach:C.size}
}

function triangleLeastControl(){
 let old=['o0','o1','o2'],examples=[],union=new Set,I=null;
 for(let c=0;c<3;c++){
  let [x,y,z]=[old[c],old[(c+1)%3],old[(c+2)%3]],coord={[x]:[0,8],[y]:[-6,-4],[z]:[6,-4],f:[0,3],h:[0,-3]},match=[['f+','f-'],['h+','h-']],comp=[[x,'f-'],['f+',y],['f+',z],[y,'h-'],['h+',z]],W=fromCoordinates(old,coord,match,comp),B=W.B;
  ck(B.H.length===3);let audit=signatureAudit(B),D=literalData(B),e=[];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)e.push([old[i],old[j]]);
  let ekey=(a,b)=>a+'>'+b,U=[];
  for(let i=0;i<e.length;i++)for(let j=0;j<i;j++)if(B.match.flat().some(v=>[e[i],e[j]].every(([a,b])=>D.reach.get(a).has(v)&&D.reach.get(v).has(D.mt.get(b)))))U.push([ekey(...e[i]),ekey(...e[j])].sort().join('|'));
  ck(U.length===2);for(let u of U){ck(!union.has(u));union.add(u)}I=I===null?new Set(U):new Set(U.filter(u=>I.has(u)));
  examples.push({W,audit,U});
 }
 ck(union.size===6&&I.size===0);return{examples,union:[...union],intersection:[...I],conclusion:'no least U among minimum-price saturated witnesses'}
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(triangleLeastControl(),null,2));
