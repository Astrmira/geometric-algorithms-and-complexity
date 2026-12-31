function main(){
 const abs=a=>a<0n?-a:a,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a},R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]},A=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),S=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),M=(a,b)=>R(a[0]*b[0],a[1]*b[1]),D=(a,b)=>R(a[0]*b[1],a[1]*b[0]),C=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t<0n?-1:t>0n?1:0},dot=(a,b)=>a.reduce((r,x,i)=>A(r,M(x,b[i])),R(0)),sub=(a,b)=>a.map((x,i)=>S(x,b[i])),mul=(a,s)=>a.map(x=>M(x,s)),len=(a,b)=>dot(sub(a,b),sub(a,b)),V=p=>p.map(x=>R(x));
 const stats={asserts:0,gridBanks:0,gridRows:0,gridScales:0,gridComparisons:0,gridRequired:0,clusterBanks:0,clusterRows:0,clusterQueries:0,clusterForeign:0,clusterRequired:0};const ass=(p,m)=>{stats.asserts++;if(!p)throw Error(m)};
 let grids=[];
 // Gamma=3/4 -> accepted node distance<=R/2 -> radial range [R/2,3R/2]; choose base4.
 for(let d of [1,2,3])for(let side of (d===1?[17,65,129]:d===2?[9,17,33]:[5,9])){
   let P=[];function gen(a){if(a.length===d){P.push(a);return}for(let z=0;z<side;z++)gen([...a,z])}gen([]);
   const sq=(a,b)=>a.reduce((s,x,j)=>s+(x-b[j])**2,0);
   let mandatory=0,queries=0,pairs=0,min=1e9,max=0;
   for(let x of P){
    let dir=x[0]<(side-1)/2?1:-1,reach=Math.max(x[0],side-1-x[0]),seen=new Uint8Array(P.length),cnt=0;
    for(let r=1;r<=reach;r*=4){
      let q=x.slice();q[0]+=dir*r;ass(q[0]>=0&&q[0]<side,"grid target outside");let pot=0;queries++;cnt++;
      for(let [i,v] of P.entries()){
        let Q=sq(v,q);
        pairs++;
        if(4*Q>r*r)continue;
        let E=sq(x,v);ass(4*E>=r*r&&4*E<=9*r*r,"radial constraint");ass(!seen[i],"one candidate meets two scales");seen[i]=1;pot++;
      }
      ass(pot>0,"grid no witness")
    }
    min=Math.min(min,cnt);max=Math.max(max,cnt);mandatory+=cnt
   }
   stats.gridBanks++;stats.gridRows+=P.length;stats.gridScales+=queries;stats.gridComparisons+=pairs;stats.gridRequired+=mandatory;
   grids.push({d,side,n:P.length,aspectSq:d*(side-1)**2,minScale:min,maxScale:max,mandatory,queries,comparisons:pairs})
 }
 let clusters=[];
 for(let m of [4,8])for(let h of [2,3])for(let width of [3,5]){
   let eps=R(1,m*m),lambda=A(R(1),eps),lamP=A(R(1),M(R(2),eps)),t=D(lamP,A(R(1),lamP)),s=S(M(R(2),t),R(1)),g=R(1,8),g0=R(1,32);
   let K=BigInt(256*m*m),a=D(M(g,s),M(R(32),A(R(1),s)));
   // use near cluster [-a/2,a/2]^2, whose true radius is <a.
   let core=[];for(let i=0;i<width;i++)for(let j=0;j<width;j++)core.push([M(a,R(2*i-width+1,2*width)),M(a,R(2*j-width+1,2*width))]);
   let dirs=[];for(let j=-Math.floor(m/2);j<=Math.floor(m/2);j++){let z=R(j,m),z2=M(z,z),den=A(R(1),z2);dirs.push([D(S(R(1),z2),den),D(M(R(2),z),den)])}
   let ext=[];for(let k=0;k<h;k++)for(let u of dirs)ext.push(mul(u,R(K**BigInt(k))));
   let P=[...core,...ext],foreign=0,queries=0,minSep=null,diam=R(0);
   for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let z=len(P[i],P[j]);ass(z[0]>0n,"collision");if(minSep===null||C(z,minSep)<0)minSep=z;if(C(z,diam)>0)diam=z}
   for(let x of core)for(let p of ext){
      let q=mul(p,t),dx=len(q,x),r=len(q,p),G=S(dx,r);ass(C(dx,M(M(lambda,lambda),r))>0,"not bad");queries++;
      for(let v of P)if(v!==p){foreign++;ass(C(S(dx,len(q,v)),M(g,G))<0,"foreign label meets progress")}
   }
   stats.clusterBanks++;stats.clusterRows+=core.length;stats.clusterQueries+=queries;stats.clusterRequired+=queries;stats.clusterForeign+=foreign;
   clusters.push({m,h,width,core:core.length,ext:ext.length,n:P.length,mandatory:queries,foreign,lambda:lambda.map(String),gamma:g.map(String),a:a.map(String),K:String(K),minSepSq:minSep.map(String),diamSq:diam.map(String)})
 }
 return {stats,grids,clusters}
}
console.log(JSON.stringify(main(),null,2));