/* Exact finite-parameter and carrier-triangle obstruction controls. */
const G=(a,b)=>{a=a<0n?-a:a;return b?G(b,a%b):a};class Q{constructor(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0){a=-a;b=-b}let g=G(a,b);this.a=a/g;this.b=b/g}add(x){return new Q(this.a*x.b+x.a*this.b,this.b*x.b)}sub(x){return new Q(this.a*x.b-x.a*this.b,this.b*x.b)}mul(x){return new Q(this.a*x.a,this.b*x.b)}div(x){return new Q(this.a*x.b,this.b*x.a)}cmp(x){let z=this.a*x.b-x.a*this.b;return z<0n?-1:z>0n?1:0}toString(){return this.a+"/"+this.b}}
const q=(a,b=1)=>new Q(a,b),assert=x=>{if(!x)throw Error("assert")},delta=q(3,14),bit=i=>1<<i,pop=m=>{let k=0;for(;m;m&=m-1)k++;return k},inds=(m,h)=>Array.from({length:h},(_,i)=>i).filter(i=>m&bit(i));
let scenarios=0,rejected={},survivors=[],supportBoundChecks=0;
function reject(name){rejected[name]=(rejected[name]||0)+1}
for(let N=4;N<=13;N++)for(let h=1;h<=N;h++)for(let a=1;a<=Math.min(4,h);a++)for(let r=1;r<=N-h;r++)for(let n=r+3;n<=N;n++){scenarios++;
 if(h<=4||h===5){reject("hull_extreme_count");continue}
 if(r<4){reject("buried_count");continue}
 if(delta.mul(q(h+a)).cmp(q(2))<0){reject("singleton_mass");continue}
 if(delta.cmp(q(4,n+r+3))<0){reject("support_size");continue}supportBoundChecks++;
 // t = number of genuinely non-extreme vertices among chosen refined local triangle. These are distinct from its r buried labels.
 for(let t=0;t<=Math.min(3,N-h-r);t++){let residual=N-h-r-t;
 if(residual===0&&a>0){reject("joint4_local_plus_singleton");continue}
 if(residual===1&&h-a<3-t){reject("joint4_local_plus_residual");continue}
 // If n=N, local face is a full positive radial face. When t=0 choose its full-hull triangulation to include T.
 if(n===N){
   let occupiedUpper=t===0?1+residual:Math.max(1,h-a+2-2)+residual; // if t>0, facet has <= h-a+2 nonzero extreme vertices when facet size>=4; triangles <= h-a. Triangle facet also bound 1.
   // for h=6, a=4, this last bound is 2+residual.
   let occupiedLower=a===4?4:a>=2?3:a>=1?2:0;
   if(occupiedUpper<occupiedLower){reject("carrier_triangle_count");continue}
 }
 survivors.push({N,h,a,r,n,t,residual});
 }
}
assert(survivors.every(s=>s.N>=13));
function carrierEnumeration(h,a,lim){let masks=[];for(let v=1;v<(1<<h);v++)if(pop(v)===3)masks.push(v);let req=[];for(let i=0;i<a;i++){for(let M=1;M<(1<<h);M++)if(pop(M)===h-4&&!(M&bit(i)))req.push([bit(i),M]);for(let j=i+1;j<a;j++)req.push([bit(i),bit(j)])}
 let all=(1n<<BigInt(req.length))-1n,cover=masks.map(m=>req.reduce((z,[A,B],i)=>z|((m&A)&&(m&B)?1n<<BigInt(i):0n),0n)),tests=0,hit=0,cert=null;
 function dfs(start,depth,acc,faces){if(depth){tests++;if(acc===all){hit++;if(!cert)cert=faces.map(i=>inds(masks[i],h))}}if(depth===lim)return;for(let i=start;i<masks.length;i++)dfs(i+1,depth+1,acc|cover[i],[...faces,i])}
 dfs(0,0,0n,[]);return {h,a,lim,requirements:req.length,tests,hit,cert};
}
let caps=[carrierEnumeration(6,4,3),carrierEnumeration(7,3,2),carrierEnumeration(7,4,2),carrierEnumeration(8,2,2)];assert(caps.every(c=>c.hit===0));let witnesses=[carrierEnumeration(6,4,4),carrierEnumeration(7,3,3)];assert(witnesses.every(c=>c.hit>0));
const R={delta:String(delta),scenarios,rejected,supportBoundChecks,survivors,carrierObstruction:caps,carrierSharpnessControls:witnesses};
if(typeof module!=="undefined"&&module.exports)console.log(JSON.stringify(R,null,2));else{store("smallStockBoundResult",R);text({scenarios,rejected,supportBoundChecks,survivors,caps,witnesses})}
