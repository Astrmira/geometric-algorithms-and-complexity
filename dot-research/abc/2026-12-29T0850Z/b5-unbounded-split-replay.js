/* B5 arbitrary-size minimal bad signed split family. Integer sphere face verification. */
const ck=(x,m)=>{if(!x)throw Error(m)},und=(a,b)=>a<b?a+','+b:b+','+a;
const background=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[2,5]];
const P=i=>6+2*i,M=i=>7+2*i;
function skeleton(k){
 let E=background.map(e=>e.slice());
 for(let i=0;i<k;i++)E.push([P(i),M(i)]);
 const L=[0,...Array.from({length:k},(_,i)=>P(i)),3],R=[1,...Array.from({length:k},(_,i)=>M(i)),4];
 for(let a of [L,R])for(let i=0;i+1<a.length;i++)E.push([a[i],a[i+1]]);
 return E
}
function physical(k){
 const oldCount=6+2*(k-1),pairCount=k+7,match=[],contact=[];
 function pole(i,s){return oldCount+2*i+s}
 for(let i=0;i<pairCount;i++)match.push([pole(i,0),pole(i,1)]);
 contact.push([0,pole(0,0)],[3,pole(k-1,0)],[1,pole(0,1)],[4,pole(k-1,1)]);
 for(let i=0;i<k-1;i++)for(let s=0;s<2;s++){let o=6+2*i+s;contact.push([o,pole(i,s)],[o,pole(i+1,s)])}
 for(let i=0;i<7;i++){let [a,b]=background[i];contact.push([a,pole(k+i,0)],[b,pole(k+i,1)])}
 const per=Array.from({length:oldCount},()=>new Set());for(let [a,b] of contact){let i=(b-oldCount)>>1;ck(a<oldCount&&b>=oldCount&&!per[a].has(i),'old contact consistent');per[a].add(i)}
 return {oldCount,pairCount,matching:match.length,contacts:contact.length}
}
function certificate(k,j){
 const z=P(j),map=x=>x===M(j)?z:x,E=new Set(skeleton(k).map(([a,b])=>[map(a),map(b)]).filter(([a,b])=>a!==b).map(([a,b])=>und(a,b)));
 const V=new Set(E.size?[...E].flatMap(s=>s.split(',').map(Number)):[]);
 const A=[0,...Array.from({length:j},(_,i)=>P(i))],B=[1,...Array.from({length:j},(_,i)=>M(i))],C=[3,...Array.from({length:k-j-1},(_,i)=>P(k-1-i))],D=[4,...Array.from({length:k-j-1},(_,i)=>M(k-1-i))];
 let F=[];
 function ladder(a,b){for(let i=0;i+1<a.length;i++)F.push([a[i],b[i],b[i+1],a[i+1]]);F.push([a.at(-1),b.at(-1),z])}
 ladder(A,B);ladder(C,D);
 F.push([1,2,...C,z,...B.slice(1).reverse()],[4,5,...A,z,...D.slice(1).reverse()],[2,1,0,5],[5,4,3,2]);
 let darts=new Set();for(let f of F)for(let i=0;i<f.length;i++){let [a,b]=[f[i],f[(i+1)%f.length]],key=a+','+b;ck(E.has(und(a,b))&&!darts.has(key),'edge dart');darts.add(key)}
 ck(darts.size===2*E.size&&V.size-E.size+F.length===2,'sphere Euler');
 for(let v of V){let R=new Map();for(let f of F)for(let i=0;i<f.length;i++)if(f[i]===v){let a=f[(i+f.length-1)%f.length],b=f[(i+1)%f.length];ck(!R.has(a),'repeat corner');R.set(a,b)}
  let deg=[...E].filter(e=>e.split(',').map(Number).includes(v)).length;ck(R.size===deg,'vertex link degree');let s=R.keys().next().value,x=s,n=0;do{ck(R.has(x)&&n<R.size,'link break');x=R.get(x);n++}while(x!==s);ck(n===R.size,'one vertex link')
 }
 return {vertices:V.size,edges:E.size,faces:F.length}
}
let cases=[],planeCertificates=0;
for(let k=1;k<=32;k++){
 let sph=[];for(let j=0;j<k;j++){sph.push(certificate(k,j));planeCertificates++}
 // Full split skeleton contains all nine paths of K33 after removing the rungs.
 let left=[0,2,4],right=[1,3,5],base=new Set(background.map(([a,b])=>und(a,b)));
 base.add(und(0,3));base.add(und(1,4));
 for(let a of left)for(let b of right)ck(base.has(und(a,b)),'K33 edge');
 ck(base.size===9,'exact K33 subdivision');
 const actual=physical(k),q=sph[0];ck(sph.every(x=>x.vertices===q.vertices&&x.edges===q.edges&&x.faces===q.faces),'all rung choices');
 cases.push({k,...actual,skeletonFull:{vertices:6+2*k,edges:skeleton(k).length},eachSingleContraction:q,planeCertificates:k,minimumBadSplitSize:k})
}
console.log(JSON.stringify({cases,planeCertificates,largest:cases.at(-1)},null,2));