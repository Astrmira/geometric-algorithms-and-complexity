'use strict';let n=7,E=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)E.push([a,b]);const idx=new Map(E.map((e,i)=>[e.join(','),i])),bit=(a,b)=>1<<idx.get([Math.min(a,b),Math.max(a,b)].join(','));
 function subsets(k){let S=[];function f(a,i){if(a.length===k){S.push(a);return}for(let j=i;j<=n-(k-a.length);j++)f([...a,j],j+1)}f([],0);return S}
 const loc=[];for(let [a,b,c,d]of subsets(4))loc.push({e:bit(a,c)|bit(b,d),p:bit(a,d)|bit(b,c),q:bit(a,b)|bit(c,d)});
 let bad5=new Set,bad6=new Set;for(let L of subsets(5))for(let o=0;o<5;o++)for(let v of [1,-1]){
   const a=i=>L[(o+v*i+5)%5];let P=0,Q=0;for(let [i,j]of [[0,1],[0,2],[0,4],[1,2],[1,3],[1,4],[2,3]])P|=bit(a(i),a(j));for(let [i,j]of [[0,3],[2,4]])Q|=bit(a(i),a(j));bad5.add(P+','+Q)}
 for(let L of subsets(6))for(let z of [0,1]){let A=[z,z+2,z+4].map(i=>L[i]),B=[1-z,3-z,5-z].map(i=>L[i]),base=0,Q=0;for(let a of A)for(let b of B)base|=bit(a,b);for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)Q|=bit(A[i],A[j]);for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)bad6.add((base|bit(B[i],B[j]))+','+Q)}
 let B5=[...bad5].map(s=>s.split(',').map(Number)),B6=[...bad6].map(s=>s.split(',').map(Number)),ok7=new Uint8Array(1<<E.length),good7=[];
 for(let mask=0;mask<1<<E.length;mask++){
  if(loc.some(x=>(mask&x.e)===x.e&&(mask&x.p)!==x.p&&(mask&x.q)!==x.q))continue;
  if(B5.some(([p,q])=>(mask&p)===p&&!(mask&q)))continue;
  if(B6.some(([p,q])=>(mask&p)===p&&!(mask&q)))continue;
  ok7[mask]=1;good7.push(mask);
 }
 let F=[];for(let a=0;a<8;a++)for(let b=a+1;b<8;b++)F.push([a,b]);let jdx=new Map(F.map((e,i)=>[e.join(','),i])),bit8=(a,b)=>1<<jdx.get([Math.min(a,b),Math.max(a,b)].join(','));
 function tables(map){let L=new Uint32Array(1<<14),R=new Uint32Array(1<<14);for(let i=1;i<1<<14;i++){let b=i&-i,j=31-Math.clz32(b);L[i]=L[i^b]|map[j];R[i]=R[i^b]|map[j+14]}return [L,R]}
 let dels=[];for(let d=0;d<7;d++)dels.push(tables(F.map(([a,b])=>a===d||b===d?0:bit(a-(a>d),b-(b>d)))));
 let perms=[];for(let s of [1,-1])for(let off=0;off<8;off++)perms.push(tables(F.map(([a,b])=>bit8((a*s+off+8)%8,(b*s+off+8)%8))));
 const rem=(x,T)=>T[0][x&16383]|T[1][x>>>14];
 let added=Array.from({length:128},(_,z)=>Array.from({length:7},(_,i)=>i).filter(i=>z>>i&1).reduce((s,i)=>s|bit8(i,7),0)),mapOld=E.map(([a,b])=>bit8(a,b));
 let stats={good7:good7.length,extensions:0,after:0,canonical:0,C:[]}; 
 for(let x of good7){let y=0,v=x;while(v){let b=v&-v,i=31-Math.clz32(b);v^=b;y|=mapOld[i]}
  for(let a of added){let m=y|a;stats.extensions++;let ok=true;for(let T of dels)if(!ok7[rem(m,T)]){ok=false;break}if(!ok)continue;stats.after++;
    let can=true;for(let T of perms)if(rem(m,T)<m){can=false;break}if(can){stats.canonical++;stats.C.push(m)} }
 }
 console.log(JSON.stringify(stats));