/* Exact two monotone chain clique capacity; sphere certificates and strip-compression controls. */
const ck=(x,m)=>{if(!x)throw Error(m)},und=(a,b)=>a<b?a+','+b:b+','+a;
function lower(a,b){
 let cells=[];for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)if(i===0||i===a||j===0||j===b)cells.push([i,j]);
 const n=cells.length,t=a+b;ck(n===2*t,'boundary cell count');
 const id=new Map(cells.map(([i,j],k)=>[i+','+j,k])),at=(i,j)=>id.get(i+','+j),pole=(k,s)=>n+2*k+s;
 const PA=Array.from({length:2*a},(_,i)=>pole(i>>1,1-(i&1))),PB=Array.from({length:2*b},(_,i)=>pole(a+(i>>1),1-(i&1)));
 let matching=[],hidden=[],contacts=[];
 for(let k=0;k<t;k++)matching.push([pole(k,0),pole(k,1)]);
 for(let i=0;i+1<a;i++)hidden.push([pole(i,0),pole(i+1,1)]);
 for(let j=0;j+1<b;j++)hidden.push([pole(a+j,0),pole(a+j+1,1)]);
 for(let k=0;k<n;k++){let [i,j]=cells[k];if(i>0)contacts.push([k,pole(i-1,0)]);if(i<a)contacts.push([k,pole(i,1)]);if(j>0)contacts.push([k,pole(a+j-1,0)]);if(j<b)contacts.push([k,pole(a+j,1)])}
 ck(contacts.length===6*t-4,'contact cost');
 let F=[];
 function side(path,h,olds,rev){
  let m=path.length/2,faces=[];
  for(let i=0;i<m;i++)faces.push([olds[i],path[2*i],path[2*i+1],olds[i+1],h]);
  for(let i=1;i<m;i++)faces.push([path[2*i-1],path[2*i],olds[i]]);
  for(let f of faces)F.push(rev?f.slice().reverse():f)
 }
 // First disk: A spine, B extreme hubs; second disk: B spine, A extreme hubs.
 side(PA,PB[0],Array.from({length:a+1},(_,i)=>at(i,0)),false);
 side(PA,PB.at(-1),Array.from({length:a+1},(_,i)=>at(i,b)),true);
 side(PB,PA[0],Array.from({length:b+1},(_,j)=>at(0,j)),false);
 side(PB,PA.at(-1),Array.from({length:b+1},(_,j)=>at(a,j)),true);
 const E=new Set(matching.concat(hidden,contacts).map(([x,y])=>und(x,y))),darts=new Set(),V=n+2*t;
 for(let f of F)for(let i=0;i<f.length;i++){let x=f[i],y=f[(i+1)%f.length],k=x+','+y;ck(E.has(und(x,y))&&!darts.has(k),'sphere edge dart');darts.add(k)}
 ck(darts.size===2*E.size&&V-E.size+F.length===2,'sphere Euler');
 for(let v=0;v<V;v++){let R=new Map();for(let f of F)for(let i=0;i<f.length;i++)if(f[i]===v){let x=f[(i+f.length-1)%f.length],y=f[(i+1)%f.length];ck(!R.has(x),'repeat vertex corner');R.set(x,y)}
  let deg=matching.concat(hidden,contacts).filter(e=>e.includes(v)).length;ck(R.size===deg,'vertex incidence');let s=R.keys().next().value,x=s,c=0;do{ck(R.has(x)&&c<R.size,'broken link');x=R.get(x);c++}while(x!==s);ck(c===R.size,'single vertex link')
 }
 // Exact physical signed reaches, matching edges impose opposite poles only.
 const cmp=p=>p<n?p+V:p<V?n+((p-n)^1):p-V,G=Array.from({length:V+n},()=>[]);
 for(let [x,y] of hidden.concat(contacts)){G[x].push(cmp(y));G[y].push(cmp(x))}
 let ordered=0;
 for(let i=0;i<n;i++){let S=new Set([i]),Q=[i];for(let j=0;j<Q.length;j++)for(let v of G[Q[j]])if(!S.has(v)){S.add(v);Q.push(v)}
  ck(!S.has(V+i),'old self reach');for(let j=0;j<n;j++)if(j!==i){ck(S.has(V+j),'missing old clique edge');ordered++}
 }
 return {a,b,old:n,pairs:t,vertices:V,edges:E.size,faces:F.length,contacts:contacts.length,ordered}
}
let lowerChecks=[],ordered=0;
for(let a=1;a<=12;a++)for(let b=1;b<=12;b++){let q=lower(a,b);lowerChecks.push(q);ordered+=q.ordered}
// Rectangles are inclusive integer cut-index boxes [loA,hiA,loB,hiB].
function overlap(x,y){return x[0]<=y[1]&&y[0]<=x[1]&&x[2]<=y[3]&&y[2]<=x[3]}
function cost(x,a,b){return 4-Number(x[0]===0)-Number(x[1]===a)-Number(x[2]===0)-Number(x[3]===b)}
let compressionSteps=0,noStripTests=0,oneAxisTests=0;
function compress(F,a,b){
 ck(F.every((x,i)=>F.every((y,j)=>i===j||!overlap(x,y))),'packing');
 if(a===0||b===0){ck(F.length<=Math.max(a,b)+1,'one-axis interval bound');oneAxisTests++;return}
 if(!F.length)return;
 let strips=F.filter(x=>x[0]===0&&x[1]===a),swap=false;
 if(!strips.length){strips=F.filter(x=>x[2]===0&&x[3]===b);if(strips.length){swap=true;F=F.map(x=>[x[2],x[3],x[0],x[1]]);[a,b]=[b,a];strips=F.filter(x=>x[0]===0&&x[1]===a)}}
 if(!strips.length){let d=F.reduce((s,x)=>s+cost(x,a,b),0);ck(d>=3*F.length-4,'four-corner deficit');noStripTests++;return}
 let deleted=new Set();for(let x of strips)for(let j=x[2];j<=x[3];j++)deleted.add(j);
 ck(deleted.size>=strips.length,'disjoint strip row count');
 let rest=F.filter(x=>!strips.includes(x)),ret=Array.from({length:b+1},(_,i)=>i).filter(i=>!deleted.has(i));
 if(!rest.length)return;
 ck(ret.length>0,'retained rows');
 let R=rest.map(x=>{let lo=ret.indexOf(x[2]),hi=ret.indexOf(x[3]);ck(lo>=0&&hi-lo===x[3]-x[2],'surviving interval exact');return [x[0],x[1],lo,hi]});
 ck(R.length-2*(a+ret.length-1)>=F.length-2*(a+b)+strips.length,'excess gain');
 compressionSteps++;compress(R,a,ret.length-1)
}
let families=0;
for(let a=1;a<=2;a++)for(let b=1;b<=2;b++){
 let boxes=[];for(let i=0;i<=a;i++)for(let j=i;j<=a;j++)for(let k=0;k<=b;k++)for(let l=k;l<=b;l++)boxes.push([i,j,k,l]);
 function rec(start,F){families++;compress(F,a,b);for(let i=start;i<boxes.length;i++)if(F.every(x=>!overlap(x,boxes[i])))rec(i+1,F.concat([boxes[i]]))}
 rec(0,[])
}
let seed=0x5a8c1d3e,rand=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0};
for(let z=0;z<1000;z++){let a=1+rand()%12,b=1+rand()%12,F=[];for(let i=0;i<80;i++){let l=rand()%(a+1),r=l+rand()%(a-l+1),p=rand()%(b+1),q=p+rand()%(b-p+1),x=[l,r,p,q];if(F.every(y=>!overlap(x,y)))F.push(x)}compress(F,a,b)}
console.log(JSON.stringify({lowerCases:lowerChecks.length,orderedReachChecks:ordered,largest:lowerChecks.at(-1),lowerChecks,compression:{exhaustiveFamilies:families,randomFamilies:1000,compressionSteps,noStripTests,oneAxisTests}},null,2));