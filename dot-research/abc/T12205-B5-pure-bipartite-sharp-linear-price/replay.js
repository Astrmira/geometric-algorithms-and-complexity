
'use strict';
const ck=(v,s='assert')=>{if(!v)throw Error(s)}, key=(a,b)=>a<b?a+'|'+b:b+'|'+a, clone=x=>JSON.parse(JSON.stringify(x));
function graphPlane(old,edges,rot){
 let A=clone(rot),rim=[];for(let i=0;i<old.length;i++){let a=old[i],b=old[(i+1)%old.length],p='rim:'+((i+old.length-1)%old.length),q='rim:'+i;ck(!A[q]);A[a]=[p,q,...A[a]];A[q]=[a,b];rim.push(a,q)}
 let seen=new Set,faces=[],darts=0,verts=Object.keys(A),E=new Set(edges.map(e=>key(...e)));ck(E.size===edges.length,'simple actual graph');
 for(let a of Object.keys(rot))for(let b of rot[a])ck(E.has(key(a,b))&&rot[b].includes(a),'actual rotation adjacency');
 for(let a of verts)for(let b of A[a]){ck(A[b].includes(a),'twin');darts++;let k=a+'>'+b;if(seen.has(k))continue;let u=a,v=b,F=[];do{let z=u+'>'+v;ck(!seen.has(z),'face duplicate dart');seen.add(z);F.push(u);let w=A[v][(A[v].indexOf(u)+1)%A[v].length];u=v;v=w}while(u!==a||v!==b);faces.push(F)}
 ck(darts===2*(edges.length+rim.length),'physical edges count');
 let connected=new Set([old[0]]),Q=[old[0]];for(let a of Q)for(let b of A[a])if(!connected.has(b)){connected.add(b);Q.push(b)}
 ck(connected.size===verts.length,'all components meet old boundary');ck(verts.length-darts/2+faces.length===2,'plane Euler');ck(faces.some(F=>F.length===rim.length&&F.every(v=>rim.includes(v))&&new Set(F).size===rim.length),'outer rim face');
 return{darts,facesDisk:faces.length-1,freeFaces:faces.length-2};
}
function digraphReach(V,E){let O=new Map(V.map(v=>[v,[]]));for(let[a,b]of E){ck(O.has(a)&&O.has(b));O.get(a).push(b)}let R=new Map;for(let v of V){let Q=[v],S=new Set(Q);for(let u of Q)for(let w of O.get(u))if(!S.has(w)){S.add(w);Q.push(w)}R.set(v,S)}return R}
function plabicAudit(P){
 let V=Object.keys(P.rot),inD=new Map(V.map(v=>[v,0])),outD=new Map(V.map(v=>[v,0]));for(let[a,b]of P.E){outD.set(a,outD.get(a)+1);inD.set(b,inD.get(b)+1)}
 for(let v of V){if(P.old.includes(v))ck(inD.get(v)+outD.get(v)===1,'old degree one');else ck(P.col[v]===0?outD.get(v)===1:P.col[v]===1&&inD.get(v)===1,'black one out white one in')}
 let X=P.old.filter(v=>outD.get(v)===1),Y=P.old.filter(v=>inD.get(v)===1),R=digraphReach(V,P.E),H=[];for(let i=0;i<P.old.length;i++)for(let j=i+1;j<P.old.length;j++){let a=P.old[i],b=P.old[j];if(X.includes(a)&&Y.includes(b)&&R.get(a).has(b)||X.includes(b)&&Y.includes(a)&&R.get(b).has(a))H.push([i,j])}
 let g=graphPlane(P.old,P.E,P.rot),d=P.E.length-(V.length-P.old.length);ck(d===g.freeFaces,'E minus internal count equals disk faces minus one');let cyc=P.E.some(([a,b])=>R.get(b).has(a));return{X,Y,H,R,d,cyc,g};
}
function literalData(B){let mt=new Map;for(let[a,b]of B.match){ck(!mt.has(a)&&!mt.has(b));mt.set(a,b);mt.set(b,a)}for(let a of B.old){mt.set(a,'z:'+a);mt.set('z:'+a,a)}let arcs=[];for(let[a,b]of B.comp)arcs.push([a,mt.get(b)],[b,mt.get(a)]);let reach=digraphReach([...mt.keys()],arcs);return{mt,reach}}
function auditB5(B){
 let d=literalData(B),H=[],self=[];for(let i=0;i<B.old.length;i++){let a=B.old[i];if(d.reach.get(a).has(d.mt.get(a)))self.push(i);for(let j=i+1;j<B.old.length;j++){let b=B.old[j],r=d.reach.get(a).has(d.mt.get(b));ck(r===d.reach.get(b).has(d.mt.get(a)));if(r)H.push([i,j])}}
 let g=graphPlane(B.old,B.comp.concat(B.match),B.rot);ck(g.freeFaces===B.comp.length-B.match.length);return{H,self,g,d}
}
function sortH(H){return H.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1])}
function sameH(a,b){return JSON.stringify(a)===JSON.stringify(b)}
function thinOne(B){
 let D=literalData(B),H=new Set(B.match.flat()),A=new Map([...H].map(v=>[v,[]]));for(let[u,v]of B.comp){if(H.has(u))A.get(u).push(v);if(H.has(v))A.get(v).push(u)}
 let p=[...H].find(v=>A.get(v).length===1&&H.has(A.get(v)[0])&&A.get(v)[0]!==D.mt.get(v));if(!p)return null;
 let q=A.get(p)[0],r=D.mt.get(p),R=D.mt.get(q),nbr=A.get(r);ck(!nbr.includes(q),'coherent no same-pole loop');let isDuplicate=z=>B.comp.some(([a,b])=>a===q&&b===z||a===z&&b===q),skip=new Set(nbr.filter(z=>z===R||isDuplicate(z))),after=(L,x)=>{let i=L.indexOf(x);ck(i>=0);return L.slice(i+1).concat(L.slice(0,i))},comp=B.comp.filter(e=>!e.includes(p)&&!e.includes(r)).concat(nbr.filter(z=>!skip.has(z)).map(z=>[q,z])),match=B.match.filter(e=>!e.includes(p)),rot={};
 for(let[v,L]of Object.entries(B.rot))if(v!==p&&v!==r){if(v===q){rot[v]=after(L,p).concat(after(B.rot[r],p).filter(z=>!skip.has(z)));continue}rot[v]=L.flatMap(z=>z!==r?[z]:skip.has(v)?[]:[q])}
 let W={old:B.old,comp,match,rot,col:Object.fromEntries(Object.entries(B.col).filter(([v])=>v!==p&&v!==r))},z=auditB5(W);ck(!z.self.length&&sameH(z.H,B.H),'all old exact after plane contraction');W.H=z.H;let checks=0;for(let u of z.d.mt.keys())for(let v of z.d.mt.keys()){ck(D.reach.get(u).has(v)===z.d.reach.get(u).has(v),'all retained literal reach exact');checks++}for(let[a,b]of comp)if(W.col[a]!==undefined&&W.col[b]!==undefined)ck(W.col[a]!==W.col[b],'coherent comparison coloring preserved');ck(W.comp.length-W.match.length<=B.comp.length-B.match.length,'face potential nonincrease');return{W,checks}
}
function prune(B,X,Y){
 let D=literalData(B),del=new Set,oldPaid=B.match.length;for(let[a,b]of B.match){let v=B.col[a]===1?a:b;ck(B.col[v]===1);let prod=X.some(x=>D.reach.get(x).has(v))&&Y.some(y=>D.reach.get(v).has(D.mt.get(y)));if(!prod){del.add(a);del.add(b)}}
 let comp=B.comp.filter(e=>!e.some(v=>del.has(v))),match=B.match.filter(e=>!e.some(v=>del.has(v))),rot=Object.fromEntries(Object.entries(B.rot).filter(([v])=>!del.has(v)).map(([v,L])=>[v,L.filter(w=>!del.has(w))])),W={old:B.old,comp,match,rot,col:Object.fromEntries(Object.entries(B.col).filter(([v])=>!del.has(v)))};
 ck(B.comp.length-comp.length>=oldPaid-match.length,'deleted comps pay for deleted bank set');let z=auditB5(W);ck(!z.self.length&&sameH(z.H,B.H),'productive prune exact');W.H=z.H;return{W,removed:oldPaid-match.length}
}
function subdivide(P,i,col){
 let[u,v]=P.E[i],w='i:'+P.next++;ck(!P.rot[w]);P.E[i]=[u,w];P.E.push([w,v]);P.col[w]=col;P.rot[w]=[u,v];P.rot[u]=P.rot[u].map(x=>x===v?w:x);P.rot[v]=P.rot[v].map(x=>x===u?w:x);return w
}
function spur(P){
 let v=Object.keys(P.col).find(x=>P.col[x]===1);if(!v)return false;let x='i:'+P.next++,y='i:'+P.next++;P.col[x]=0;P.col[y]=1;P.E.push([v,x],[x,y]);P.rot[v].push(x);P.rot[x]=[v,y];P.rot[y]=[x];return true
}
function matroidBases(P){
 let I=Object.keys(P.col),O=new Set(P.old),V=Object.keys(P.rot),U=new Map(V.map(v=>[v,[]]));for(let[a,b]of P.E){U.get(a).push(b);U.get(b).push(a);if(!O.has(a)&&!O.has(b))ck(P.col[a]!==P.col[b],'enumeration bipartite internal')}
 ck(P.E.every(e=>!e.every(v=>O.has(v))),'direct old pair handled separately');let used=new Set,match=new Set,bases=new Map,count=0,cc=v=>O.has(v)?1-P.col[U.get(v)[0]]:P.col[v];
 function rec(){let v=I.find(v=>!used.has(v));if(v===undefined){count++;let X=[],E=P.E.map(([a,b])=>{let m=match.has(key(a,b)),dir=(cc(a)===0)===m?[a,b]:[b,a];if(O.has(dir[0]))X.push(dir[0]);return dir}),k=P.old.filter(v=>X.includes(v)).join('|');if(!bases.has(k))bases.set(k,E);return;}
 used.add(v);for(let w of U.get(v))if(!used.has(w)){used.add(w);match.add(key(v,w));rec();match.delete(key(v,w));used.delete(w)}used.delete(v)}
 rec();return{bases,count};
}
function adapt(P,expected,modify=true,makeSpur=false){
 P=clone(P);let z0=plabicAudit(P),d=z0.d,addedSame=0,addedBoundary=0,addedDirect=0,spurAdded=0;if(modify){let lim=P.E.length;for(let i=0;i<lim;i++)if(i%3===0){let[a,b]=P.E[i],v=P.col[a]!==undefined?a:P.col[b]!==undefined?b:null;if(v!==null){subdivide(P,i,P.col[v]);addedSame++}}}
 if(makeSpur)spurAdded=+spur(P);
 let z1=plabicAudit(P);ck(z1.d===d&&sameH(z1.H,expected),'same-color subdivisions / unused spur invariant');
 // Bipartize all internal equal-color edges; each subdivision adds one edge and one internal vertex.
 for(let i=0;i<P.E.length;i++){let[a,b]=P.E[i];if(P.col[a]!==undefined&&P.col[a]===P.col[b])subdivide(P,i,1-P.col[a])}
 // Every oriented boundary leg must be unpaired. If boundary-boundary, insert two internal matched poles.
 for(let i=0;i<P.E.length;i++){let[a,b]=P.E[i];if(P.old.includes(a)&&P.old.includes(b)){subdivide(P,i,0);subdivide(P,P.E.length-1,1);addedDirect++}else if(P.old.includes(a)&&P.col[b]===1){subdivide(P,i,0);addedBoundary++}else if(P.old.includes(b)&&P.col[a]===0){subdivide(P,i,1);addedBoundary++}}
 let z2=plabicAudit(P);ck(z2.d===d&&sameH(z2.H,expected)&&z2.X.join()===z0.X.join(),'all subdivision orientation/conservation');
 let match=[],comp=[];for(let[a,b]of P.E){if(P.col[a]===0&&P.col[b]===1)match.push([a,b]);else{ck((P.old.includes(a)&&P.col[b]===0)||(P.col[a]===1&&P.old.includes(b))||(P.col[a]===1&&P.col[b]===0),'comparison coherent, no old-old');comp.push([a,b])}}
 ck(match.length*2===Object.keys(P.col).length&&new Set(match.flat()).size===match.length*2,'all and only internal matched');let B={old:P.old,rot:P.rot,match,comp,col:P.col},z3=auditB5(B);ck(!z3.self.length&&sameH(z3.H,expected)&&comp.length-match.length===d,'B5 exact and face dimension');B.H=z3.H;
 let p=prune(B,z2.X,z2.Y);B=p.W;let contractions=0,checks=0;for(;;){let v=thinOne(B);if(!v)break;B=v.W;contractions++;checks+=v.checks}
 let t=B.match.length,C=B.comp.length,thin=0,hd=0,od=0;for(let[a,b]of B.comp)od+=+B.old.includes(a)+ +B.old.includes(b);for(let v of B.match.flat()){let E=B.comp.filter(e=>e.includes(v));ck(E.length>=1,'productive both poles');hd+=E.length;if(E.length===1){thin++;ck(E[0].some(w=>B.old.includes(w)))}}
 ck(od>=thin&&hd+od===2*C&&C>=2*t&&t<=C-t&&C-t<=d&&C<=2*d,'final t<=d and C<=2d');
 return {d,t,C,ct:C-t,oldT:match.length,oldC:comp.length,contractions,checks,addedSame,addedBoundary,addedDirect,spurAdded,pruned:p.removed,cyc:z0.cyc,faces:z2.g.facesDisk}
}
function leOK(p,q,S,start){let has=(i,j)=>S.has(i*q+j);for(let i=0;i<p;i++)for(let j=start[i];j<q;j++)if(!has(i,j)){let above=false,right=false;for(let k=0;k<i;k++)above||=has(k,j);for(let k=j+1;k<q;k++)right||=has(i,k);if(above&&right)return false}for(let i=0;i<p;i++)if(!Array.from({length:q},(_,j)=>j).some(j=>has(i,j)))return false;for(let j=0;j<q;j++)if(!Array.from({length:p},(_,i)=>i).some(i=>has(i,j)))return false;return true}
function leGraph(p,q,S,start){
 let old=[];for(let i=0;i<p;i++){old.push('b'+i);for(let j=start[i];j<(i+1<p?start[i+1]:q);j++)old.push('a'+j)}ck(old.length===p+q&&new Set(old).size===old.length);let rot=Object.fromEntries(old.map(v=>[v,[]])),E=[],col={},at=(i,j)=>'g'+i+'_'+j,has=(i,j)=>S.has(i*q+j);
 for(let i=0;i<p;i++)for(let j=0;j<q;j++)if(has(i,j)){let v=at(i,j);col[v+'-']=0;col[v+'+']=1;E.push([v+'-',v+'+'])}
 for(let i=0;i<p;i++){let u='b'+i;for(let j=0;j<q;j++)if(has(i,j)){let v=at(i,j);E.push([u,v+'-']);if(u.startsWith('b'))rot[u].push(v+'-');u=v+'+'}}
 for(let j=0;j<q;j++){let u=null;for(let i=0;i<p;i++)if(has(i,j)){let v=at(i,j);if(u)E.push([u,v+'-']);u=v+'+'}if(u){E.push([u,'a'+j]);rot['a'+j].push(u)}}
 for(let i=0;i<p;i++)for(let j=0;j<q;j++)if(has(i,j)){let v=at(i,j),up=null,left='b'+i,down='a'+j,right=null;for(let k=0;k<i;k++)if(has(k,j))up=at(k,j)+'+';for(let k=0;k<j;k++)if(has(i,k))left=at(i,k)+'+';for(let k=p-1;k>i;k--)if(has(k,j))down=at(k,j)+'-';for(let k=q-1;k>j;k--)if(has(i,k))right=at(i,k)+'-';rot[v+'-']=[up,left,v+'+'].filter(Boolean);rot[v+'+']=[down,right,v+'-'].filter(Boolean)}
 let P={old,E,rot,col,next:0};let z=plabicAudit(P);ck(z.d===S.size&&z.X.length===p,'actual Le network degree/face count');return P
}
function cycleGraph(r){
 let P={old:[],E:[],rot:{},col:{},next:0};for(let i=0;i<r;i++){let a='g'+i+'+',b='g'+i+'-',prev='g'+((i+r-1)%r)+'+',next='g'+((i+1)%r)+'-',s='b'+i,t='a'+i;P.old.push(s,t);P.col[b]=0;P.col[a]=1;P.E.push([b,a],[s,b],[a,t]);if(r>1)P.E.push([a,next]);P.rot[s]=[b];P.rot[t]=[a];P.rot[b]=[...(r>1?[prev]:[]),s,a];P.rot[a]=[t,...(r>1?[next]:[]),b]}plabicAudit(P);return P
}
function allShapes(p,q){let out=[],S=[0];function rec(){if(S.length===p){out.push(S.slice());return}for(let j=S.at(-1);j<q;j++){S.push(j);rec();S.pop()}}rec();return out}

function fromB5Fan(B,X){
 let az=auditB5(B);ck(!az.self.length);let used=new Set(B.comp.flat()),old=B.old.filter(v=>used.has(v)),drop=B.old.length-old.length;ck(old.length>=2);let col=clone(B.col),rot=Object.fromEntries(Object.entries(B.rot).filter(([v])=>!B.old.includes(v)||old.includes(v)).map(([v,L])=>[v,L.slice()])),E=B.match.map(([a,b])=>col[a]===0?[a,b]:[b,a]).concat(B.comp.map(([a,b])=>X.includes(a)||col[a]===1?[a,b]:[b,a])),P={old,E,rot,col,next:0};let d0=E.length-Object.keys(col).length,fan=0;
 for(let v of old){let L=P.rot[v].slice();if(L.length<=1)continue;let a='i:'+P.next++,b='i:'+P.next++;P.col[a]=0;P.col[b]=1;let hub=X.includes(v)?b:a;for(let e of P.E){if(e[0]===v)e[0]=hub;if(e[1]===v)e[1]=hub}for(let w of L)P.rot[w]=P.rot[w].map(x=>x===v?hub:x);
 if(X.includes(v)){P.E.push([v,a],[a,b]);P.rot[v]=[a];P.rot[a]=[v,b];P.rot[b]=L.concat(a)}else{P.E.push([a,b],[b,v]);P.rot[v]=[b];P.rot[b]=[a,v];P.rot[a]=L.concat(b)}fan++}
 let q=plabicAudit(P),expected=az.H.map(([a,b])=>[old.indexOf(B.old[a]),old.indexOf(B.old[b])]);ck(expected.every(e=>e.every(i=>i>=0)));ck(sameH(q.H,expected)&&q.X.join()===old.filter(v=>X.includes(v)).join()&&q.d===d0,'actual boundary fan preserves exact natural source set/support and face budget');return{P,fan,drop,d:d0,expected}
}
function wedgePhysical(k,iso=false){
 let b='b0',x='x',old=[b],col={'z0-':0,'z0+':1},match=[['z0-','z0+']],comp=[[b,'z0-'],['z0+',x]],rot={[b]:['z0-'],[x]:['z0+'],'z0-':[b,'z0+'],'z0+':[]},X=[b];
 for(let i=1;i<=k;i++){let a='a'+i,c='c'+i,d='d'+i,u='z'+i+'-',v='z'+i+'+';old.push(a,c,d);X.push(c);col[u]=0;col[v]=1;match.push([u,v]);comp.push([c,u],[v,a],[v,d],['z0+',a],['z0+',d]);rot[c]=[u];rot[a]=[v,'z0+'];rot[d]=['z0+',v];rot[u]=[c,v];rot[v]=[d,a,u];rot['z0+'].push(a,d)}
 old.push(x);rot['z0+'].push(x,'z0-');if(iso){old.splice(1,0,'iso0');old.push('iso1');rot.iso0=[];rot.iso1=[]}
 let B={old,match,comp,rot,col},z=auditB5(B);ck(!z.self.length&&z.H.length===4*k+1);B.H=z.H;return{B,X}
}


function lollipopControl(){
 let P=leGraph(2,2,new Set([0,1,2,3]),[0,0]),z=plabicAudit(P),d=z.d;
 for(let [o,v,c]of [['isoS','isoW',1],['isoT','isoB',0]]){P.old.push(o);P.col[v]=c;P.rot[o]=[v];P.rot[v]=[o];P.E.push(c===1?[o,v]:[v,o])}
 let q=plabicAudit(P);ck(q.d===d&&sameH(q.H,z.H)&&q.X.includes('isoS')&&q.Y.includes('isoT'));let M=matroidBases(P);for(let k of M.bases.keys())ck(k.split('|').includes('isoS')&&!k.split('|').includes('isoT'),'lollipop fixed basis roles');
 let v=adapt(P,q.H,false,false);ck(v.pruned===2&&v.d===d,'boundary lollipop adapters pruned');return{bases:M.bases.size,orientations:M.count,adapt:v}
}
function packet(mode='default'){
 let st={graphs:0,Le:0,cyclic:0,orientations:0,bases:0,exchangeChecks:0,actualCyclicChoices:0,faceBudget:0,demandEdges:0,convertedBanks:0,finalBanks:0,finalComparisons:0,contractions:0,retainedChecks:0,sameColorInsertions:0,boundaryInsertions:0,directInsertions:0,spurs:0,pruned:0,maxT:0,maxD:0,topCellBases:0,fanInputs:0,fanInsertions:0,isolatesRemoved:0},sample=[];
 function add(P,kind,full=false){let a=plabicAudit(P),M=matroidBases(P),d=a.d;st.graphs++;st[kind]++;st.orientations+=M.count;ck(M.bases.size>0);if(full){let n=P.old.length,k=a.X.length,bc=1;for(let i=1;i<=k;i++)bc=bc*(n-k+i)/i;ck(M.bases.size===bc,'full top cell all bases');st.topCellBases+=M.bases.size}
 for(let[k,E]of M.bases){let Q={...clone(P),E:clone(E)},z=plabicAudit(Q),H=new Set(z.H.map(e=>e.join(',')));ck(z.X.join('|')===k&&z.d===d);
  for(let b of z.X)for(let a of z.Y){let S=new Set(z.X);S.delete(b);S.add(a);let next=P.old.filter(v=>S.has(v)).join('|'),i=P.old.indexOf(b),j=P.old.indexOf(a),want=M.bases.has(next),got=H.has([i,j].sort((a,b)=>a-b).join(','));ck(want===got,'perfect source set exchange iff actual directed reach');st.exchangeChecks++}
  ck(kind!=='Le'||d<=z.H.length,'Le dimension <= exchange support');
  let v=adapt(Q,z.H,true,st.bases%9===0);st.bases++;st.actualCyclicChoices+=+v.cyc;st.faceBudget+=v.d;st.demandEdges+=z.H.length;st.convertedBanks+=v.oldT;st.finalBanks+=v.t;st.finalComparisons+=v.C;st.contractions+=v.contractions;st.retainedChecks+=v.checks;st.sameColorInsertions+=v.addedSame;st.boundaryInsertions+=v.addedBoundary;st.directInsertions+=v.addedDirect;st.spurs+=v.spurAdded;st.pruned+=v.pruned;st.maxT=Math.max(st.maxT,v.t);st.maxD=Math.max(st.maxD,v.d);if(sample.length<4&&v.addedBoundary>0&&v.contractions>0)sample.push({kind,k,H:z.H,v});
 }
 }
 for(let p=1;p<=3;p++)for(let q=1;q<=3;q++)for(let start of allShapes(p,q)){if(mode==='small'&&p*q>6)continue;let cells=[];for(let i=0;i<p;i++)for(let j=start[i];j<q;j++)cells.push(i*q+j);for(let mask=0;mask<1<<cells.length;mask++){let S=new Set(cells.filter((_,i)=>mask>>i&1));if(!leOK(p,q,S,start))continue;add(leGraph(p,q,S,start),'Le',start.every(v=>v===0)&&S.size===p*q)}}
 for(let r=2;r<=(mode==='small'?3:5);r++)add(cycleGraph(r),'cyclic');
 for(let k=1;k<=(mode==='small'?2:4);k++){let {B,X}=wedgePhysical(k,true),v=fromB5Fan(B,X);st.fanInsertions+=v.fan;st.isolatesRemoved+=v.drop;add(v.P,'fanInputs')}
 let direct={old:['b','a'],E:[['b','a']],rot:{b:['a'],a:['b']},col:{},next:0},dz=adapt(direct,[[0,1]],false,false);ck(dz.addedDirect===1&&dz.d===1&&dz.t===1);
 return{st,sample,direct:dz,lollipops:lollipopControl()};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(packet(process.argv[2]||'default'),null,2));
