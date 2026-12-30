'use strict';
const assert=(x,m)=>{if(!x)throw Error(m||"assert")},abs=x=>x<0n?-x:x,gcd=(a,b)=>b?gcd(b,a%b):abs(a);
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d;}let g=gcd(n,d);this.n=n/g;this.d=d/g;}add(q){return new Q(this.n*q.d+q.n*this.d,this.d*q.d);}sub(q){return new Q(this.n*q.d-q.n*this.d,this.d*q.d);}mul(q){return new Q(this.n*q.n,this.d*q.d);}sq(){return this.mul(this);}sign(){return this.n<0n?-1:this.n>0n?1:0;}cmp(q){return this.sub(q).sign();}}
const q=(a,b=1)=>new Q(a,b),zero=q(0),one=q(1),two=q(2),sum=L=>L.reduce((x,y)=>x.add(y),zero),norm=P=>sum(P.map(x=>x.sq())),sub=(P,Q)=>P.map((x,i)=>x.sub(Q[i]));
function dot(x,y){return sum(x.map((z,i)=>z.mul(y[i])));}function add(x,y){return x.map((z,i)=>z.add(y[i]));}function sc(x,a){return x.map(z=>z.mul(a));}function key(P){return P.map(x=>String(x.n)+"/"+String(x.d)).join(",");}function divQ(a,b){return new Q(a.n*b.d,a.d*b.n);}
const radial=[[q(1),zero],[q(-1),zero],[zero,q(1)],[zero,q(-1)],[q(3,5),q(4,5)],[q(-3,5),q(-4,5)]];
function physicalStock(mode){
 let P=[],rows=[];
 for(let k=0;k<8;k++){let center2=[q((k%2)*5),q((Math.floor(k/2)%2)*5)],z=q(Math.floor(k/4)*5),h=mode==="palette"?zero:q(3,4),c=[...center2,z.add(h)],r2=one.add(h.sq()),ids=[];
  for(let [i,r] of radial.entries()){let pos=[r[0].add(center2[0]),r[1].add(center2[1]),z],v=[h.mul(r[0]),h.mul(r[1]),one],L=norm(v),unit=mode==="palette"?v:sc(v,q(4,5)),comp=mode==="meridians"?Math.floor(i/2):0;assert(norm(unit).cmp(one)===0&&dot(sub(pos,c),v).sign()===0);ids.push(P.length);P.push({p:pos,v,unit,comp});}
  rows.push({c,r2,ids,h});
 }
 let trueMisses=0,trueContacts=0;for(let r of rows)for(let i=0;i<P.length;i++){let f=norm(sub(P[i].p,r.c)).sub(r.r2);if(r.ids.includes(i)){assert(f.sign()===0);trueContacts++;}else{assert(f.sign()>0,"true empty sphere");trueMisses++;}}
 return{P,rows,trueMisses,trueContacts};
}
function cross(a,b){return[a[1].mul(b[2]).sub(a[2].mul(b[1])),a[2].mul(b[0]).sub(a[0].mul(b[2])),a[0].mul(b[1]).sub(a[1].mul(b[0]))];}
function circum(a,b,c){let u=sub(b,a),v=sub(c,a),n=cross(u,v),N=norm(n);if(!N.sign())return null;let d=two.mul(N),w=add(sc(cross(v,n),norm(u)),sc(cross(n,u),norm(v)));let z=add(a,w.map(x=>divQ(x,d)));return{z,r2:norm(sub(z,a))};}
function planarFamily(P,ids,t){let seen=new Map();for(let a=0;a<ids.length;a++)for(let b=a+1;b<ids.length;b++)for(let c=b+1;c<ids.length;c++){let C=circum(P[ids[a]].p,P[ids[b]].p,P[ids[c]].p);if(!C)continue;let F=[],ok=true;for(let i of ids){let s=norm(sub(P[i].p,C.z)).cmp(C.r2);if(s<0){ok=false;break;}if(s===0)F.push(i);}if(ok&&F.length>=3)seen.set(F.join(","),F);}
 let mass=[...seen.values()].reduce((s,F)=>s+F.length,0);assert(mass<=6*ids.length,"planar Delaunay mass");return{mass,faces:seen.size,rich:[...seen.values()].filter(F=>F.length>=t)};
}
function control(mode){
 let {P,rows,trueMisses,trueContacts}=physicalStock(mode),groups=new Map(),net=new Set(),mass=0,faceCount=0,rich=0;
 let D=mode==="meridians"?3:1; // three non-contained meridians vs one contained direction circle.
 for(let i=0;i<P.length;i++){let x=P[i],h=dot(x.unit,x.p),key0="v:"+key(x.unit)+":"+key([h]);if(!groups.has(key0))groups.set(key0,[]);groups.get(key0).push(i);
  if(mode==="contained"){let key1="c:"+x.comp+":"+key([x.p[2]]);if(!groups.has(key1))groups.set(key1,[]);groups.get(key1).push(i);}
 }
 if(mode==="meridians"){for(const row of rows)for(let l=0;l<3;l++){let count=row.ids.filter(i=>P[i].comp===l).length;assert(count===2);}}
 if(mode==="contained"){for(const row of rows){assert(row.ids.every(i=>P[i].unit[2].cmp(q(4,5))===0));}}
 const t=3;
 for(let ids of groups.values()){let F=planarFamily(P,ids,t);mass+=F.mass;faceCount+=F.faces;for(let r of F.rich){net.add(r[0]);rich++;}}
 // Meridians use 6 distinct classes, two each; exact contact threshold in each class is <3,
 // so the abstract small-k case can simply use the entire original stock.
 if(mode==="meridians"){assert(net.size===0);P.forEach((_,i)=>net.add(i));}
 assert(rows.every(row=>row.ids.some(i=>net.has(i))),"all true base rows hit");
 return{mode,N:P.length,rows:rows.length,trueMisses,trueContacts,groups:groups.size,faceMass:mass,faceCount,richFaces:rich,net:net.size};
}
const result={banks:["palette","contained","meridians"].map(control)};
console.log(JSON.stringify(result,null,2));