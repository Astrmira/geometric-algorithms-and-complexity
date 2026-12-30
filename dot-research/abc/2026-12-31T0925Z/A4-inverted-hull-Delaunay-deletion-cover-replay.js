/* Exact polytope deletion-cover lemma controls and strict inverted coverage propagation. */
const G=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let z=a%b;a=b;b=z}return a};
const add=(x,y)=>x.map((z,i)=>z+y[i]),sub=(x,y)=>x.map((z,i)=>z-y[i]),mul=(x,k)=>x.map(z=>z*k),dot=(x,y)=>x.reduce((s,z,i)=>s+z*y[i],0n),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],det=(a,b,c)=>dot(a,cross(b,c)),assert=x=>{if(!x)throw Error("assert")};
const pts={
 tetra:[[0,0,0],[3,0,0],[0,3,0],[0,0,3]],
 squarePyramid:[[-2,-2,0],[2,-2,0],[2,2,0],[-2,2,0],[0,0,3]],
 bipyramid:[[0,0,3],[0,0,-3],[3,0,0],[-1,2,0],[-1,-2,0]],
 octahedron:[[2,0,0],[-2,0,0],[0,2,0],[0,-2,0],[0,0,2],[0,0,-2]],
 prism:[[0,0,0],[2,0,0],[0,2,0],[0,0,2],[2,0,2],[0,2,2]],
 pentPyramid:[[0,0,3],[0,2,0],[2,0,0],[1,-2,0],[-1,-2,0],[-2,0,0]],
 cube:Array.from({length:8},(_,i)=>[i&1?2:0,i&2?2:0,i&4?2:0]),
 stackedOcta:[[2,0,0],[-2,0,0],[0,2,0],[0,-2,0],[0,0,2],[0,0,-2],[1,1,1]]
};
const bit=i=>1<<i,pop=x=>{let c=0;for(;x;x&=x-1)c++;return c},inds=(m,n)=>Array.from({length:n},(_,i)=>i).filter(i=>m&bit(i));
function simplexContains(V,S,p){let ix=inds(S,V.length),a=V[ix[0]],u=sub(p.v,mul(a,p.d));if(ix.length===1)return u.every(z=>!z);
 let b=sub(V[ix[1]],a);if(ix.length===2){if(cross(u,b).some(z=>z))return false;let t=dot(u,b),d=p.d*dot(b,b);return t>=0n&&t<=d}
 let c=sub(V[ix[2]],a),w=cross(b,c);if(ix.length===3){if(w.every(z=>!z)||dot(u,w))return false;let den=p.d*dot(w,w),s=dot(cross(u,c),w),t=dot(cross(b,u),w);return s>=0n&&t>=0n&&s+t<=den}
 let d=sub(V[ix[3]],a),D=det(b,c,d);if(!D)return false;let x=det(u,c,d),y=det(b,u,d),z=det(b,c,u),den=p.d*D;if(den<0n){den=-den;x=-x;y=-y;z=-z}return x>=0n&&y>=0n&&z>=0n&&x+y+z<=den;
}
function normP(v,d){let g=v.reduce(G,d);return {v:v.map(x=>x/g),d:d/g}}
let results=[],total={poly:0,pairs:0,anticomplete:0,coveredSamples:0,crossEdgeWitnesses:0,simplexChecks:0,coverageChecks:0};
for(let [name,raw] of Object.entries(pts)){let V=raw.map(p=>p.map(BigInt)),n=V.length,all=(1<<n)-1,F=new Set();
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){let a=cross(sub(V[j],V[i]),sub(V[k],V[i]));if(a.every(z=>!z))continue;let val=V.map(v=>dot(a,sub(v,V[i])));if(val.some(x=>x>0n)&&val.some(x=>x<0n))continue;F.add(val.reduce((s,x,i)=>x===0n?s|bit(i):s,0))}
 let E=new Set(),fl=[...F];for(let i=0;i<fl.length;i++)for(let j=i+1;j<fl.length;j++){let m=fl[i]&fl[j];if(pop(m)===2)E.add(m)}
 assert(V.every((_,i)=>fl.some(m=>m&bit(i))&&[...E].filter(m=>m&bit(i)).length>=3));
 let samples=new Map();for(let s=1;s<=all;s++){let p=normP(inds(s,n).reduce((a,i)=>add(a,V[i]),[0n,0n,0n]),BigInt(pop(s)));samples.set(p.v.join(",")+"/"+p.d,p)}
 let bank=[];for(let p of samples.values()){let containing=[];for(let s=1;s<=all;s++)if(pop(s)<=4){total.simplexChecks++;if(simplexContains(V,s,p))containing.push(s)}assert(containing.length);bank.push({p,containing})}
 let mid=new Map();for(let e of E){let p=normP(inds(e,n).map(i=>V[i]).reduce(add),2n);let b=bank.find(b=>b.p.v.join(",")+"/"+b.p.d===p.v.join(",")+"/"+p.d);assert(b);mid.set(e,b)}
 let counts={pairs:0,anticomplete:0,coveredSamples:0,crossEdgeWitnesses:0};for(let a=1;a<=all;a++)for(let b=a+1;b<=all;b++)if(!(a&b)){counts.pairs++;let edge=[...E].find(e=>(e&a)&&(e&b));
 if(edge){let x=mid.get(edge);assert(!x.containing.some(s=>!(s&a))&&!x.containing.some(s=>!(s&b)));counts.crossEdgeWitnesses++}
 else{counts.anticomplete++;for(let x of bank){assert(x.containing.some(s=>!(s&a)||!(s&b)));counts.coveredSamples++}}
 }
 // Any candidate ball through zero covering the chosen vertices also covers every tested nonzero point in their hull plus zero.
 let cov=0;for(let q0 of [...V,[1n,1n,1n],[6n,6n,6n],[-2n,1n,3n]]){if(q0.every(x=>!x))continue;let C=V.reduce((m,v,i)=>2n*dot(q0,v)>dot(v,v)?m|bit(i):m,0),Z=V.findIndex(v=>v.every(z=>!z));if(Z>=0)C|=bit(Z);for(let x of bank)if(x.p.v.some(z=>z)&&x.containing.some(s=>!(s&~C))){assert(2n*x.p.d*dot(q0,x.p.v)>dot(x.p.v,x.p.v));cov++}}
 total.poly++;for(let k of Object.keys(counts))total[k]+=counts[k];total.coverageChecks+=cov;results.push({name,vertices:n,facets:fl.map(m=>inds(m,n)),edges:[...E].map(m=>inds(m,n)),samples:bank.length,...counts,coverageChecks:cov});
}
const R={results,total};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("hullDeleteResult",R);text({total,results:results.map(r=>({name:r.name,vertices:r.vertices,edges:r.edges.length,pairs:r.pairs,anti:r.anticomplete,samples:r.samples,cross:r.crossEdgeWitnesses,cov:r.coverageChecks}))})}
