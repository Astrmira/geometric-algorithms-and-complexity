// Exact BigInt rational strict/weak nearest-contact sphere interval classifier.
// Run node replay.js > results.json or with a JSON config array argument.
const qg=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
const R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b}let g=qg(a,b);return [a/g,b/g]};
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];const sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]);const div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const sg=a=>a[0]>0n?1:a[0]<0n?-1:0, cmp=(a,b)=>sg(sub(a,b));
const Z=R(0),O=R(1),T=R(2);
const dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Z);
const diff=(a,b)=>a.map((x,i)=>sub(x,b[i])), sq=a=>dot(a,a);
const exp=(q,k)=>k<0?R(1n,q**BigInt(-k)):R(q**BigInt(k));
const fmt=a=>a[0]+'/'+a[1];

const H=R(1,2),F=R(3,2),four=R(4);
const less=(a,b)=>cmp(a,b)<0, ge=(a,b)=>cmp(a,b)>=0, max=A=>A.reduce((a,b)=>cmp(a,b)>=0?a:b),min=A=>A.reduce((a,b)=>cmp(a,b)<=0?a:b);
const arc=(m,e)=>Array.from({length:m},(_,i)=>{let t=mul(e,add(O,R(i,2*m))),z=add(O,mul(t,t));return [div(mul(T,t),z),div(sub(O,mul(t,t)),z)]});
function arcInterval(A,start,count,e){
 let S=A.slice(start,start+count),first=count?S[0]:A[0],last=count?S.at(-1):A[0],h=div(add(first[0],last[0]),add(first[1],last[1]));
 let vals=A.map(p=>add(mul(h,p[0]),p[1])),I=vals.slice(start,start+count),O0=vals.filter((_,i)=>i<start||i>=start+count);
 let u=count?O0.length?div(add(min(I),max(O0)),T):div(add(min(I),O),T):add(max(vals),mul(e,e));
 if(cmp(u,O)<=0)throw Error('u>1 condition');for(let i=0;i<A.length;i++)if(cmp(vals[i],u)!==(i>=start&&i<start+count?1:-1))throw Error('bad arc interval');
 return {h,u}
}
function lineInterval(A,start,count,e){
 let x=count?div(add(A[start],A[start+count-1]),T):e,vals=A.map(a=>mul(sub(a,x),sub(a,x))),I=vals.slice(start,start+count),O0=vals.filter((_,i)=>i<start||i>=start+count),u=count?O0.length?div(add(max(I),min(O0)),T):add(max(I),mul(mul(e,e),R(1,8))):neg(mul(e,e));
 if(cmp(mul(x,x),u)<=0)throw Error('x^2>tA');for(let i=0;i<A.length;i++)if(cmp(vals[i],u)!==(i>=start&&i<start+count?-1:1))throw Error('bad line interval');
 return {x,u}
}
function cases({name,m,l,a,b,D,mode},e){
 const A=arc(m,e),B=arc(l,e),line=Array.from({length:m},(_,i)=>mul(e,add(O,R(i,2*m)))),p=[];
 if(mode==='plane'){for(let x of line)p.push([x,Z,Z]);for(let [s,c] of B)p.push([Z,mul(b,s),sub(D,mul(b,c))]);}
 else{
  for(let [s,c] of A)p.push([mul(a,s),Z,mul(a,c)]);
  for(let [s,c] of B)p.push([Z,mul(b,s),mode==='face'?sub(D,mul(b,c)):add(D,mul(b,c))]);
 }
 let centers=[],checks=0;for(let iCount=0;iCount<=3;iCount++){let jCount=3-iCount;if(iCount>m||jCount>l)continue;
 for(let i=0;i<(iCount?m-iCount+1:1);i++)for(let j=0;j<(jCount?l-jCount+1:1);j++){
 let B1=arcInterval(B,j,jCount,e),u,v=B1.u,hB=B1.h,z,x,y,rs;
 if(mode==='plane'){
   let A1=lineInterval(line,i,iCount,e);x=A1.x;u=A1.u;
   let den=mul(T,sub(D,mul(b,v)));if(!sg(den))return null;
   z=div(sub(sub(add(add(mul(x,x),mul(D,D)),mul(b,b)),mul(mul(mul(T,b),D),v)),u),den);
   if(!less(z,D))return null;
   y=mul(sub(D,z),hB);rs=add(u,add(mul(y,y),mul(z,z)));
 }else{
   let A1=arcInterval(A,i,iCount,e);u=A1.u;
   if(mode==='face'){
     let den=mul(T,sub(sub(D,mul(a,u)),mul(b,v)));if(!sg(den))return null;
     z=div(sub(add(sub(mul(D,D),mul(a,a)),mul(b,b)),mul(mul(mul(T,D),b),v)),den);
     if(!less(Z,z)||!less(z,D))return null;y=mul(sub(D,z),hB);
   }else{
     let den=mul(T,add(sub(D,mul(a,u)),mul(b,v)));if(!sg(den))return null;
     z=div(add(add(sub(mul(D,D),mul(a,a)),mul(b,b)),mul(mul(mul(T,D),b),v)),den);
     if(!less(Z,z)||!less(D,z))return null;y=mul(sub(z,D),hB);
   }
   x=mul(z,A1.h);rs=sub(add(add(add(mul(x,x),mul(y,y)),mul(z,z)),mul(a,a)),mul(mul(mul(T,a),z),u));
 }
 if(sg(rs)<=0)throw Error('bad R²');let U=[...Array.from({length:iCount},(_,k)=>i+k),...Array.from({length:jCount},(_,k)=>m+j+k)],c=[x,y,z];
 for(let k=0;k<p.length;k++){
  let s=cmp(sq(diff(p[k],c)),rs);
  if(s!==(U.includes(k)?-1:1))throw Error('actual physical check failed '+name+' '+U);checks++;
 }
 centers.push({U,c:c.map(fmt),R2:fmt(rs)})
 }}
 if(centers.length!==2*m*l-4)throw Error('count');return {name,m,l,a:fmt(a),b:fmt(b),D:fmt(D),mode,e:fmt(e),n:p.length,count:centers.length,checks,P:p.map(q=>q.map(fmt)),centers}
}
const specs=[
 {name:'equal-disjoint-near',m:5,l:6,a:R(1),b:R(1),D:R(2001,1000),mode:'face'},
 {name:'unequal-disjoint',m:6,l:6,a:R(2),b:R(3),D:R(7),mode:'face'},
 {name:'equal-external-tangent',m:6,l:5,a:R(1),b:R(1),D:R(2),mode:'face'},
 {name:'unequal-external-tangent',m:6,l:6,a:R(2),b:R(3),D:R(5),mode:'face'},
 {name:'unequal-transverse',m:7,l:5,a:R(2),b:R(3),D:R(4),mode:'face'},
 {name:'equal-transverse-near-coincident',m:5,l:5,a:R(1),b:R(1),D:R(1,1000),mode:'face'},
 {name:'near-internal-tangent-outside',m:5,l:6,a:R(2),b:R(1),D:R(10001,10000),mode:'face'},
 {name:'internally-tangent',m:6,l:5,a:R(3),b:R(1),D:R(-2),mode:'same'},
 {name:'strictly-nested',m:6,l:6,a:R(4),b:R(1),D:R(-2),mode:'same'},
 {name:'concentric-distinct',m:7,l:5,a:R(2),b:R(3,2),D:R(0),mode:'same'},
 {name:'plane-disjoint-sphere',m:6,l:6,a:R(0),b:R(2),D:R(3),mode:'plane'},
 {name:'plane-tangent-sphere',m:7,l:5,a:R(0),b:R(2),D:R(2),mode:'plane'},
 {name:'plane-crossing-sphere',m:6,l:5,a:R(0),b:R(2),D:R(1),mode:'plane'},
 {name:'plane-through-center',m:5,l:6,a:R(0),b:R(2),D:R(0),mode:'plane'},
 {name:'plane-near-tangent-exterior',m:6,l:5,a:R(0),b:R(2),D:R(20001,10000),mode:'plane'}
];
let outputs=[];for(let S of specs){let result=null;for(let k=2;k<=12;k++){result=cases(S,R(1,10n**BigInt(k)));if(result)break}if(!result)throw Error(' failed to construct '+S.name);outputs.push(result)}
console.log(JSON.stringify(outputs,null,2));
