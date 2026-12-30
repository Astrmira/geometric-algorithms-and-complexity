function replay(){
const A=(x,m)=>{if(!x)throw Error(m)},D=(a,b)=>(a[0]-b[0])**2n+(a[1]-b[1])**2n,ori=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),cross=(a,b,c,d)=>ori(a,b,c)*ori(a,b,d)<0n&&ori(c,d,a)*ori(c,d,b)<0n;
let seed=0x7131589a;function R(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
function hull(p){let a=p.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]),l=[],u=[];let turn=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);for(let v of a){while(l.length>1&&turn(l[l.length-2],l[l.length-1],v)<=0)l.pop();l.push(v)}for(let v of a.slice().reverse()){while(u.length>1&&turn(u[u.length-2],u[u.length-1],v)<=0)u.pop();u.push(v)}return l.slice(0,-1).concat(u.slice(0,-1))}
const out={counts:{stocks:0,convexTriples:0,chords:0,witnessTests:0,failedChords:0,witnesses:0,endpointRowTransfers:0,shorteningSteps:0,doubleEndpointReplacements:0,forcedSeparation:0},maxChain:{length:0},leastSquaredSlack:null,banks:[]};
function bank(pp,tag){
 let p=pp.map(v=>v.map(BigInt)),n=p.length,ds=p.map(a=>p.map(b=>D(a,b))),fail=Array.from({length:n},()=>Array.from({length:n},()=>[])),F=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){A(ori(p[i],p[j],p[k])>0n,'strict convex bank');out.counts.convexTriples++}
 for(let t=0;t<n;t++){let m=null;for(let s=0;s<n;s++)if(s!=t&&(m==null||ds[s][t]<m))m=ds[s][t];for(let s=0;s<n;s++)if(s!=t&&ds[s][t]==m){let i=Math.min(s,t),j=Math.max(s,t);if(!F.some(([a,b])=>a==i&&b==j))F.push([i,j])}}
 let fc=0,wc=0,maxL=0;
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){
  out.counts.chords++;for(let v=0;v<n;v++)for(let t=0;t<n;t++)if(v!=a&&v!=b&&t!=a&&t!=b&&((a<v&&v<b)!=(a<t&&t<b))){
   out.counts.witnessTests++;if(ds[a][t]<ds[v][t]||ds[b][t]<ds[v][t])continue;
   A(cross(p[a],p[b],p[v],p[t]),'physical crossing witness');
   A(ds[a][v]+ds[b][v]<ds[a][b],'diameter disk exact squared contraction');
   let slack=ds[a][b]-ds[a][v]-ds[b][v];if(out.leastSquaredSlack===null||slack<BigInt(out.leastSquaredSlack))out.leastSquaredSlack=String(slack);
   for(let q=0;q<n;q++){
    if(q!=a&&ds[b][q]<ds[a][q]){A(ds[v][q]<ds[a][q],'a all-row transfer');out.counts.endpointRowTransfers++}
    if(q!=b&&ds[a][q]<ds[b][q]){A(ds[v][q]<ds[b][q],'b all-row transfer');out.counts.endpointRowTransfers++}
   }
   fail[a][b].push([v,t]);fail[b][a].push([v,t]);out.counts.witnesses++;wc++;
  }
  if(fail[a][b].length){out.counts.failedChords++;fc++}
  else for(let [i,j] of F){A(!cross(p[a],p[b],p[i],p[j]),'admissible chord never crosses any forced edge');out.counts.forcedSeparation++}
 }
 for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(fail[a][b].length){
   let v=fail[a][b][0][0],len0=ds[a][b];function chain(s,u){let seq=[u];while(fail[s][u].length){let w=fail[s][u][0][0];A(ds[s][w]<ds[s][u],'strict directed shortening');u=w;seq.push(u);out.counts.shorteningSteps++;A(seq.length<n,'finite directed chain')}return seq}
   let x=chain(a,v),y=chain(b,v),u=x.at(-1),w=y.at(-1);A(!fail[a][u].length&&!fail[b][w].length,'final admissible spokes');A(ds[a][u]+ds[b][w]<len0,'joint squared contraction retained');
   for(let q=0;q<n;q++){if(q!=a&&ds[b][q]<ds[a][q])A(ds[u][q]<ds[a][q],'a full original group covered');if(q!=b&&ds[a][q]<ds[b][q])A(ds[w][q]<ds[b][q],'b full original group covered')}
   out.counts.doubleEndpointReplacements++;maxL=Math.max(maxL,x.length,y.length);
   if(maxL>out.maxChain.length)out.maxChain={length:maxL,tag,points:pp,edge:[a,b],firstWitness:v,chains:[x,y]};
 }
 out.counts.stocks++;out.banks.push({tag,n,failed:fc,witnesses:wc,maxChain:maxL});
}
bank([[-1,12],[-23,0],[-20,-6],[8,-11],[23,-2],[23,0]],'main six');
bank([[22,27],[-49,44],[-83,37],[-85,36],[-111,-22],[-113,-32],[-53,-46],[21,-47],[145,-16]],'admissible crossing nine');
for(let z=0;z<400;z++){
 let X=10+(R()%1000),Y=10+(R()%1000),pp=[];
 for(let j=0;j<25;j++)pp.push([Number(R()%(2*X+1))-X,Number(R()%(2*Y+1))-Y]);let p=hull(pp);if(p.length>=4)bank(p,"integer hull "+z);
}
return out;
}
if(typeof module!=='undefined')module.exports=replay;if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));
