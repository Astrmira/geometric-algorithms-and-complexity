const p=[[1,0],[0,1],[-1,0],[0,-1],[2,0],[0,2],[-2,0],[0,-2]], E=[];let assertions=0;function ck(x,m){assertions++;if(!x)throw Error(m)}
for(let i=0;i<4;i++){E.push([i,i+4],[i,(i+1)%4],[i,4+(i+1)%4])}
function o(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])}
function on(a,b,c){return o(a,b,c)===0&&Math.min(a[0],b[0])<=c[0]&&Math.max(a[0],b[0])>=c[0]&&Math.min(a[1],b[1])<=c[1]&&Math.max(a[1],b[1])>=c[1]}
function d(a,b){return (a[0]-b[0])**2+(a[1]-b[1])**2}
for(let [u,v] of E)for(let t=0;t<8;t++)if(t!==u&&t!==v)ck(!on(p[u],p[v],p[t]),"through");
for(let i=0;i<E.length;i++)for(let j=0;j<i;j++){let [u,v]=E[i],[r,s]=E[j];if([r,s].includes(u)||[r,s].includes(v))continue;let a=p[u],b=p[v],c=p[r],d=p[s];ck(!(o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0)&&!on(a,b,c)&&!on(a,b,d)&&!on(c,d,a)&&!on(c,d,b),"crossing")}
let targets=0;for(let s=0;s<8;s++)for(let t=0;t<8;t++)if(s!==t){targets++;ck(E.some(([u,v])=>u===s&&d(p[v],p[t])<d(p[s],p[t])||v===s&&d(p[u],p[t])<d(p[s],p[t])),"nav")}
let precedences=[];for(let i=0;i<4;i++){let outgoing=E[3*i+2],incoming=E[3*((i+3)%4)+2];ck(outgoing[0]===i&&incoming[1]===i+4,"radial order");precedences.push([i,(i+3)%4])}
console.log(JSON.stringify({sites:p.length,edges:E.length,targets,precedences,assertions},null,2));