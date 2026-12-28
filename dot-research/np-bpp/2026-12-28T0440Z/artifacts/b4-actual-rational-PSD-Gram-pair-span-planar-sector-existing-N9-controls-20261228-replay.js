const out=(()=>{

const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
const q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]};
const ad=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),ng=a=>q(-a[0],a[1]),su=(a,b)=>ad(a,ng(b)),mu=(a,b)=>q(a[0]*b[0],a[1]*b[1]),di=(a,b)=>q(a[0]*b[1],a[1]*b[0]),sq=a=>mu(a,a),sg=a=>a[0]>0n?1:a[0]<0n?-1:0,cmp=(a,b)=>sg(su(a,b)),eq=(a,b)=>cmp(a,b)===0,show=x=>x[1]===1n?String(x[0]):String(x[0])+'/'+String(x[1]);
const n=9,rows=[...Array.from({length:3},(_,i)=>[3*i,3*i+1,3*i+2]),...Array.from({length:3},(_,j)=>[j,3+j,6+j]),...Array.from({length:3},(_,k)=>Array.from({length:3},(_,i)=>3*i+(i+k)%3))],
col=Array.from({length:n},(_,v)=>(Math.floor(v/3)+v%3)%3),
M0=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>col[i]===col[j]?q(1):q(-1,2)));
const mix=(M,eps)=>M.map((r,i)=>r.map((a,j)=>ad(mu(su(q(1),eps),a),i===j?eps:q(0))));
function evaluate(M,name,bestLeak){
 let R=q(0);for(let r of rows)for(let i of r)for(let j of r)R=ad(R,M[i][j]);
 let e2=q(0),e3=q(0),sumW=q(0),best=null,pairs=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let c=M[i][j],det=su(q(1),sq(c));if(sg(det)<0)throw Error('PSD pair');if(!sg(det))continue;
 pairs++;e2=ad(e2,det);let leak=q(n);
 for(let k=0;k<n;k++)leak=su(leak,ad(sq(M[i][k]),di(sq(su(M[j][k],mu(c,M[i][k]))),det)));
 if(sg(leak)<0)throw Error('negative leakage');sumW=ad(sumW,mu(det,leak));
 if(!best||cmp(leak,best.leak)<0)best={i,j,c,det,leak};}
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
 let x=M[i][j],y=M[i][k],z=M[j][k],det=su(ad(q(1),mu(q(2),mu(x,mu(y,z)))),ad(sq(x),ad(sq(y),sq(z))));if(sg(det)<0)throw Error('PSD triple');e3=ad(e3,det)}
 if(!eq(sumW,mu(q(3),e3)))throw Error('minor volume identity');
 const rankOne=!best;
 if(rankOne){best={i:0,j:null,c:q(0),det:q(1),leak:q(0)};}
 if(cmp(best.leak,mu(q(3),bestLeak))>0)throw Error('tail bound');
 let G=di(q(3),best.det),F=(a,b=q(0))=>[a,b],fa=(a,b)=>F(ad(a[0],b[0]),ad(a[1],b[1])),fn=a=>F(ng(a[0]),ng(a[1])),fs=(a,b)=>fa(a,fn(b)),fm=(a,b)=>F(ad(mu(a[0],b[0]),mu(G,mu(a[1],b[1]))),ad(mu(a[0],b[1]),mu(a[1],b[0]))),
  fsign=a=>{let x=sg(a[0]),y=sg(a[1]);if(!x)return y;if(!y||x===y)return x;let t=cmp(sq(a[0]),mu(G,sq(a[1])));return !t?0:t>0?x:y};
 const g=F(q(0),q(1)),s2g=F(q(0),best.det),rot=v=>[fn(fa(v[0],fm(g,v[1]))),fs(fm(s2g,v[0]),v[1])],
 cross=(x,y)=>fsign(fs(fm(x[0],y[1]),fm(x[1],y[0]))),E=[F(q(1)),F(q(0))],rays=[E,rot(E),rot(rot(E))];
 const v=[],classes=[],mod=[];
 for(let k=0;k<n;k++){
 let a=M[best.i][k],b=rankOne?q(0):su(M[best.j][k],mu(best.c,a));let p=[F(a),F(b)];if(!sg(a)&&!sg(b))p=E;v.push(p);
 let s=-1;for(let i=0;i<3;i++)if(cross(rays[i],p)>=0&&cross(p,rays[(i+1)%3])>0){if(s>=0)throw Error('multiple sectors');s=i}
 if(s<0)throw Error('no sector');classes.push(s);let r=p;for(let k=0;k<(3-s)%3;k++)r=rot(r);if(cross(E,r)<0||cross(r,rays[1])<=0)throw Error('reduce');mod.push(r);
 }
 let inds=Array.from({length:n},(_,i)=>i).sort((i,j)=>-cross(mod[i],mod[j])||i-j),
 bad=colors=>rows.filter(r=>new Set(r.map(i=>colors[i])).size!==3).length,
 cur=classes.slice(),bestB=Infinity,bestClasses=null,states=[];
 let st=0;if(cross(E,mod[inds[0]])!==0){bestB=bad(cur);bestClasses=cur.slice();states.push(bestB)}
 while(st<n){let en=st+1;while(en<n&&!cross(mod[inds[st]],mod[inds[en]]))en++;
 for(let a=st;a<en;a++)cur[inds[a]]=(cur[inds[a]]+2)%3;
 let b=bad(cur);states.push(b);if(b<bestB){bestB=b;bestClasses=cur.slice()}st=en;}
 let legal=[],D=[],trim=0,W=[];
 for(let a=0;a<3;a++){let sel=bestClasses.map((x,i)=>x===a?i:-1).filter(i=>i>=0);let t=Math.max(0,sel.length-3);trim+=t;sel=sel.slice(0,sel.length-t);W.push(sel.length);let set=new Set(sel);D.push(rows.filter(r=>r.filter(i=>set.has(i)).length%2===0).length);legal.push(sel)}
 if(3*trim>2*bestB||D.some(d=>d>3*bestB)||3*D.reduce((a,b)=>a+b,0)>15*bestB)throw Error('trim theorem');
 return {name,R:show(R),Lbest:show(bestLeak),positivePairs:pairs,e2:show(e2),e3:show(e3),weightedLeakSum:show(sumW),bestPair:[best.i,best.j],pairLeak:show(best.leak),states,bad:bestB,classes:bestClasses,trim,W,D,legal,rankOne}
}
return {rows,knownRainbow:col,controls:[evaluate(M0,'exact rainbow Gram',q(0)),evaluate(mix(M0,q(1,100)),'synthetic rational Gram perturbation',q(7,100)),evaluate(Array.from({length:n},()=>Array(n).fill(q(1))),'rank1 allsame synthetic Gram fallback',q(0))]}

})();
console.log(JSON.stringify(out,null,2));
