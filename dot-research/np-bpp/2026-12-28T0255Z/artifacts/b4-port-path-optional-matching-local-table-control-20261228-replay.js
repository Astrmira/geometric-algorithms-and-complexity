// Pure finite local required/optional matching checks.
const result = (()=>{
const vals=[Infinity,-1,0,1];let pairTables=0,pairChecks=0,planeTables=0,planeChecks=0,glueChecks=0,weightedCoverChecks=0;
function localOpt(req,edges){let ans=Infinity;for(let m=0;m<(1<<edges.length);m++){let u=0,c=0,ok=true;for(let i=0;i<edges.length;i++)if(m>>i&1){const[a,b,w]=edges[i],mask=(1<<a)|(1<<b);if(u&mask){ok=false;break}u|=mask;c+=w}if(ok&&(u&req)===req)ans=Math.min(ans,c)}return ans}
for(let k=0;k<4**4;k++){let a=[],z=k;for(let i=0;i<4;i++){a.push(vals[z%4]);z=Math.floor(z/4)}let b=a.findIndex(x=>x<Infinity);if(b<0)continue;pairTables++;
for(let s=0;s<4;s++){const y=s^b,ed=[];for(const[m,u,v]of [[1,0,2],[2,1,2],[3,0,1]])if((y&m)===m&&a[b^m]<Infinity)ed.push([u,v,a[b^m]-a[b]]);const c=localOpt(y,ed)+a[b];if(c!==a[s])throw Error("pair fail");pairChecks++}
const pat=[0,3,5,6];let b0=pat[b];planeTables++;
for(let s=0;s<8;s++){const y=s^b0,ed=[];for(let j=0;j<4;j++){const q=pat[j]^b0;if(!q||(q&y)!==q||a[j]===Infinity)continue;const ends=[0,1,2].filter(i=>q>>i&1);ed.push([ends[0],ends[1],a[j]-a[b]])}const target=pat.includes(s)?a[pat.indexOf(s)]:Infinity;const c=localOpt(y,ed)+a[b];if(c!==target)throw Error("plane fail");planeChecks++}
}
// Normalized port bits y are internally matched iff 1. Interface must cover exactly the zero-valued endpoints.
for(let p=0;p<2;p++)for(let q=0;q<2;q++)for(let x=0;x<2;x++)for(let y=0;y<2;y++){let a=x^p,b=y^q,d=p^q;let req=(a?0:1)|(b?0:2)|(d?4:0),ed=d?[[0,2,0],[1,2,0]]:[[0,1,0]];ed=ed.filter(([u,v])=>(req>>u&1)&&(req>>v&1));let exists=localOpt(req,ed)<Infinity;if(exists!==(x===y))throw Error("gluing fail");glueChecks++}
// Exact objective reduction: 64 deterministic tiny graphs, every matching enumerated, require some vertices.
for(let t=0;t<64;t++){const n=4,req=t%15+1,edges=[];let m=0;for(let u=0;u<n;u++)for(let v=u+1;v<n;v++,m++)if((t>>(m%6)&1)||m%3===0)edges.push([u,v,((13*t+7*m)%9)-4]);const M=edges.reduce((a,e)=>a+Math.abs(e[2]),0),B=2*M+1;
let best=Infinity,mmax=-Infinity,opts=[];for(let z=0;z<(1<<edges.length);z++){let u=0,c=0,ok=true;for(let i=0;i<edges.length;i++)if(z>>i&1){const[a,b,w]=edges[i],mask=(1<<a)|(1<<b);if(u&mask){ok=false;break}u|=mask;c+=w}if(!ok)continue;let k=0;for(let q=u&req;q;q&=q-1)k++;if((u&req)===req)best=Math.min(best,c);let val=B*k-c;if(val>mmax){mmax=val;opts=[]}if(val===mmax)opts.push({u,c})}
if(best<Infinity){if(opts.some(o=>(o.u&req)!==req||o.c!==best))throw Error("bonus fail");}else if(opts.some(o=>(o.u&req)===req))throw Error("false cover");weightedCoverChecks++}
return{pairTables,pairChecks,planeTables,planeChecks,glueChecks,weightedCoverChecks}
})();
if(typeof module!=="undefined")module.exports=result;
if(typeof console!=="undefined")console.log(JSON.stringify(result,null,2));
