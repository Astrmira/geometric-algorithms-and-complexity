
// Pure GFp rank2 structural shared-anchor proof checks, independent finite controls.
function run(){
 let seed=651179,rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed>>>8};
 function runp(p){
   const mod=x=>((x%p)+p)%p,inv=x=>{for(let i=1;i<p;i++)if(mod(x*i)==1)return i;throw Error("inverse zero")};
   const zero=n=>Array(n).fill(0),add=(a,b,s=1)=>a.map((x,i)=>mod(x+s*b[i])),mul=(a,s)=>a.map(x=>mod(s*x)),nz=a=>a.findIndex(x=>x!==0),key=a=>a.join(","),norm=a=>{let i=nz(a);return i<0?null:mul(a,inv(a[i]))};
   function basisInfo(vs){
     let piv=new Map(),ids=[];for(let j=0;j<vs.length;j++){let v=[...vs[j]];for(let i=0;i<v.length;i++)if(v[i]){let q=piv.get(i);if(q)v=add(v,q,-v[i]);else{piv.set(i,mul(v,inv(v[i])));ids.push(j);break}}}return ids
   }
   const rank=vs=>basisInfo(vs).length;
   function express(B,v){
     let piv=new Map(),k=B.length;
     for(let j=0;j<k;j++){let w=[...B[j]],a=zero(k);a[j]=1;
       for(let i=0;i<w.length;i++)if(w[i]){let q=piv.get(i);if(q){let c=w[i];w=add(w,q.w,-c);a=add(a,q.a,-c)}else{let c=inv(w[i]);piv.set(i,{w:mul(w,c),a:mul(a,c)});break}}
     }
     let w=[...v],a=zero(k);for(let i=0;i<w.length;i++)if(w[i]){let q=piv.get(i);if(!q)throw Error("not expressible");let c=w[i];w=add(w,q.w,-c);a=add(a,q.a,c)}
     if(nz(w)>=0)throw Error("bad solve");return a
   }
   function sum(vs,c){let v=zero(vs[0].length);for(let i=0;i<vs.length;i++)if(c[i])v=add(v,vs[i],c[i]);return v}
   function relation(vs){
     const ids=basisInfo(vs),j=vs.findIndex((_,i)=>!ids.includes(i));if(j<0)throw Error("independent");
     let c=zero(vs.length);c[j]=1;const a=express(ids.map(i=>vs[i]),vs[j]);ids.forEach((i,k)=>c[i]=mod(-a[k]));return c
   }
   function lines(B){
     B=basisInfo(B).map(i=>B[i]);let M=new Map();
     for(let j=1;j<p**B.length;j++){let x=j,c=[];for(let i=0;i<B.length;i++){c.push(x%p);x=Math.floor(x/p)}
       let v=norm(sum(B,c));if(v)M.set(key(v),v)
     }return [...M.values()].sort((a,b)=>key(a).localeCompare(key(b)))
   }
   function canon(F){return [...new Map(F.map(P=>[P.map(key).join(";"),P])).values()]}
   function recognize(F){
     F=canon(F);let forced=new Map(),cnt=new Map();
     for(const P of F){if(P.length===1)forced.set(key(P[0]),P[0]);else for(const a of P){let k=key(a);cnt.set(k,(cnt.get(k)||0)+1)}}
     for(const P of F)for(const a of P)if((cnt.get(key(a))||0)>=2)forced.set(key(a),a);
     let A=new Map(forced);
     for(const P of F.filter(P=>P.length>1)){
       let R=P.filter(a=>forced.has(key(a)));if(R.length>2)return {ok:false,forced,local:true};
       for(const a of P)if(R.length<2&&!R.some(b=>key(a)===key(b)))R.push(a);R.forEach(a=>A.set(key(a),a))
     }
     let vs=[...A.values()];return {ok:rank(vs)===vs.length,forced,local:false}
   }
   function minimal(F){let Q=canon(F);for(let i=0;i<Q.length;){let R=Q.filter((_,j)=>j!==i);if(!recognize(R).ok)Q=R;else i++}return Q}
   function sharedAnchor(M,cover,t){
     let outsidePiv=new Map();
     for(let j=0;j<M.length;j++){let out=[];for(let i=0;i<M[j].length;i++)if(M[j][i]&&!cover.has(i))out.push(i);if(out.length>1)throw Error("not cover");
       if(out.length&&!outsidePiv.has(out[0]))outsidePiv.set(out[0],j)}
     const piv=new Set(outsidePiv.values()),R=[],orig=[],own=[];
     for(let j=0;j<M.length;j++)if(!piv.has(j)){
       let i=M[j].findIndex((x,i)=>x&&!cover.has(i)),z=[...M[j]],alpha=0,pi=-1;
       if(i>=0){pi=outsidePiv.get(i);alpha=mod(M[j][i]*inv(M[pi][i]));z=add(z,M[pi],-alpha)}
       if(z.some((x,i)=>x&&!cover.has(i)))throw Error("reduced outside");R.push(z);orig.push(j);own.push([pi,alpha])
     }
     let B=basisInfo(R),anchors=new Set();for(let j of B){anchors.add(orig[j]);if(own[j][0]>=0)anchors.add(own[j][0])}
     if(anchors.size>2*cover.size)throw Error("anchor size");
     const rel=[];
     for(let j=0;j<R.length;j++)if(!B.includes(j)){
       let c=zero(M.length);c[orig[j]]=1;let [q,a]=own[j];if(q>=0)c[q]=mod(-a);
       let x=express(B.map(i=>R[i]),R[j]);B.forEach((i,h)=>{c[orig[i]]=mod(c[orig[i]]-x[h]);let[q,a]=own[i];if(q>=0)c[q]=mod(c[q]+x[h]*a)})
       if(nz(sum(M,c))>=0)throw Error("anchor kernel");rel.push(c)
     }
     if(rank(rel)!==rel.length||rel.length!==M.length-rank(M))throw Error("anchor complete");
     let take=rel.slice(0,t+1),support=new Set(take.flatMap(c=>c.map((x,i)=>x?i:-1).filter(i=>i>=0)));
     if(support.size>2*cover.size+2*(t+1))throw Error("shared support")
     return rel
   }
   let controls=0,incompat=0,local=0,anchor=0,short=0,witness=0,maxRatio=0,maxSupportRatio=0;
   for(let c=1;c<=3;c++)for(let j=0;j<30;j++){
     let d=c+3,M=[];
     for(let i=0;i<16;i++){let v=zero(d),a=rand()%d,b=rand()%c;if(i%7){v[a]=1+rand()%(p-1);if(a!==b&&i%3)v[b]=1+rand()%(p-1)}M.push(v)}
     sharedAnchor(M,new Set(Array.from({length:c},(_,i)=>i)),3);anchor++;
   }
   for(let t0=1;t0<=3;t0++)for(let d=3;d<=5;d++)for(let j=0;j<71;j++){
     const n=d+t0;let F=[];
     for(let k=0;k<12;k++){let a=zero(n),b=zero(n),i=rand()%d,l=(i+1+rand()%(d-1))%d;a[i]=1;b[l]=1;
       for(let z=d;z<n;z++){a[z]=rand()%p;b[z]=rand()%p}
       if(k%7==0){if(rand()%2){b=zero(n);b[d+rand()%t0]=1}else{F.push(lines([a]));continue}}
       F.push(lines([a,b]))
     }
     let special=(j===70&&d===4&&t0===2);
     if(j===70&&!special)continue;
     if(special){
       F=[];let ends=[0,2,2,0],tails=[0,1,0,-1];
       for(let i=0;i<4;i++){
         let a=zero(n);a[i]=1;a[(i+1)%4]=p-1;a[d+1]=mod(tails[i]);
         let b=zero(n);b[ends[i]]=1;let c=[...b];c[d]=1;F.push(lines([a,b]),lines([a,c]));
       }
     }
     F=canon(F);controls++;if(recognize(F).ok){if(special)throw Error("special compatible");continue}incompat++;
     if(!special)F=minimal(F);let U=F.flat(),t=rank(U)-rank(U.map(a=>a.slice(0,d))),u=rank(U);
     if(!t||u>32*t)throw Error("minimal core rank");maxRatio=Math.max(maxRatio,u/t);
     let O=recognize(F);if(O.local){if(special)throw Error('special local');local++;continue}
     const A=new Map(O.forced),chosen=new Map();
     for(const P of F.filter(P=>P.length>1)){
       let R=P.filter(a=>O.forced.has(key(a))),order=[...P].sort((a,b)=>a.slice(0,d).filter(x=>x).length-b.slice(0,d).filter(x=>x).length);
       for(const a of order)if(R.length<2&&!R.some(b=>key(a)==key(b)))R.push(a);
       R.forEach(a=>A.set(key(a),a));chosen.set(P.map(key).join(";"),R)
     }
     let av=[...A.values()],M=av.map(a=>a.slice(0,d)),zeros=[],sing=new Map(),pairs=new Set(),shortRel=[];
     for(let i=0;i<M.length;i++){
       let s=M[i].map((x,j)=>x?j:-1).filter(j=>j>=0);
       if(!s.length){let z=zero(M.length);z[i]=1;shortRel.push(z)}
       else if(s.length===1){if(!sing.has(s[0]))sing.set(s[0],[]);sing.get(s[0]).push(i)}
       else if(s.length===2)pairs.add(s.join(","));
       else throw Error("image support")
     }
     let cover=new Set();
     for(const [i,ls] of sing)if(ls.length>1){cover.add(i);for(let j of ls.slice(1)){let c=zero(M.length);c[j]=1;c[ls[0]]=mod(-M[j][i]*inv(M[ls[0]][i]));shortRel.push(c)}}
     const badPairs=new Set();
     for(const ps of pairs){
       const pair=ps.split(",").map(Number),ids=M.map((v,i)=>v.every((x,j)=>!x||pair.includes(j))&&nz(v)>=0?i:-1).filter(i=>i>=0);
       let types=new Map();for(let i of ids){let k=key(norm(M[i]));if(!types.has(k))types.set(k,[]);types.get(k).push(i)}
       let D;
       for(const l of types.values())if(l.length>1&&M[l[0]].filter(x=>x).length===2){D=l.slice(0,2);break}
       if(!D&&types.size>=3)D=[...types.values()].slice(0,3).map(l=>l[0]);
       if(D){let r=relation(D.map(i=>M[i])),c=zero(M.length);D.forEach((i,j)=>c[i]=r[j]);shortRel.push(c);badPairs.add(ps);cover.add(pair[0])}
     }
     if(rank(shortRel)!==shortRel.length||shortRel.some(c=>nz(sum(M,c))>=0))throw Error("bad short bank")
     let ker;
     if(shortRel.length>t){if(special)throw Error('special did not require anchor');ker=shortRel;short++}
     else {
       for(const ps of pairs)if(!ps.split(",").map(Number).some(i=>cover.has(i)))throw Error("uncovered nonaxis");
       ker=sharedAnchor(M,cover,t);anchor++
     }
     if(ker.length<=t)throw Error("image kernel too small");
     const R=ker.slice(0,t+1),images=R.map(c=>sum(av,c)),rr=relation(images),actual=sum(R,rr);
     if(nz(actual)<0||nz(sum(av,actual))>=0)throw Error("no actual dependence");
     const involved=actual.map((x,i)=>x?i:-1).filter(i=>i>=0);if(involved.length>4*(t+1))throw Error("linear support");maxSupportRatio=Math.max(maxSupportRatio,involved.length/t);
     let core=[];
     for(let i of involved){let a=av[i],owners=F.filter(P=>P.some(b=>key(a)===key(b)));
       let unary=owners.find(P=>P.length===1);
       if(unary)core.push(unary);else if(O.forced.has(key(a)))core.push(...owners.slice(0,2));else core.push(owners[0]);
     }
     if(recognize(core).ok)throw Error("actual witness not incompatible");witness++;
   }
   return {p,controls,incompat,local,anchor,short,witness,maxRatio,maxSupportRatio}
 }
 return [runp(2),runp(3),runp(5)]
}

console.log(JSON.stringify(run()));
