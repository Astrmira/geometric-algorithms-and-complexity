function fastkit(){
function norm(P){let all=[0,1,2].map(r=>P.map(p=>p[r]).sort((a,b)=>a-b));return P.map(p=>p.map((x,r)=>all[r].indexOf(x))).sort((a,b)=>a[0]-b[0])}
function B(P,r){let n=P.length,a=new Int32Array(n);for(let p of P)a[p[(r+1)%3]]=p[r];let old=new Int32Array(n+1),f=[];for(let u=n-1;u>=0;u--){let fen=new Int32Array(n+1),prev=0,cur=new Int32Array(n+1);for(let v=0;v<n;v++){let x=a[v];if(x>=u){let t=0;for(let i=x;i;i-=i&-i)t=Math.max(t,fen[i]);for(let i=x+1;i<=n;i+=i&-i)fen[i]=Math.max(fen[i],t+1);prev=Math.max(prev,t+1)}cur[v+1]=prev;let z=cur[v+1]-cur[v]-old[v+1]+old[v];if(z===1)f.push([u,v]);else if(z!==0)throw Error("bad mixed")}old=cur;}return f}
function K(P){let F=[0,1,2].map(r=>B(P,r)),K=0;for(let x of F[0])for(let y of F[1])if(x[1]<=y[0])for(let z of F[2])if(y[1]<=z[0]&&z[1]<=x[0])K++;return K}
function join(A,B,h,r){let k=A.length,m=B.length;A=norm(A.map(p=>[p[r],p[(r+1)%3],p[(r+2)%3]]));B=norm(B.map(p=>[p[r],p[(r+1)%3],p[(r+2)%3]]));return norm(A.map(([a,c,d])=>[a,c+m,d+(d>=h?m:0)]).concat(B.map(([a,c,d])=>[a+k,c,d+h])).map(p=>[p[(3-r)%3],p[(4-r)%3],p[(5-r)%3]]))}
function key(P){return P.map(p=>p.slice(1).join(",")).join(";")}
function ok(P){for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){if(P[i][1]<P[j][1]&&P[i][2]<P[j][2])return false;for(let k=j+1;k<P.length;k++)if(P[j][1]<P[k][1]&&P[k][1]<P[i][1]&&P[k][2]<P[i][2]&&P[i][2]<P[j][2])return false}return true}
return {norm,B,K,join,key,ok}}

function run(){
let s=fastkit(),all=[[],[{P:[[0,0,0]],K:1}]],ans={};for(let n=2;n<=7;n++){let M=new Map,checks=0,fail=0,superfail=0,revfail=0,min=100,minmargin=100;for(let k=1;k<n;k++)for(let A of all[k])for(let B of all[n-k])for(let r=0;r<3;r++)for(let h=0;h<=k;h++){let P=s.join(A.P,B.P,h,r),id=s.key(P),a=M.get(id);if(!a){if(!s.ok(P))throw Error("bad");a={P,K:s.K(P)};M.set(id,a)}checks++;let m=a.K-B.K-k;fail+=m<0;superfail+=a.K<A.K+B.K;revfail+=a.K<A.K+B.P.length;minmargin=Math.min(minmargin,m);min=Math.min(min,a.K)}all[n]=[...M.values()];ans[n]={count:M.size,checks,fail,superfail,revfail,min,minmargin};}
let physical=[[0,3,-3],[1,10,-11],[2,-2,0],[3,4,-7]],A=physical.filter((_,i)=>i!==1),B=[physical[1]],dets=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<4;k++){let p=physical[i],q=physical[j],r=physical[k],z=(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);if(!z)throw Error("GP");dets.push(z)}
let pa=s.norm(A),pb=s.norm(B),P=s.norm(physical),h=A.filter(p=>p[0]<B[0][0]).length;
if(s.key(s.join(pa,pb,h,1))!==s.key(P)||!s.ok(P))throw Error("physical shift");
return {exhaustive:ans,physical:{P:physical,dets,rank:P,A:pa,B:pb,role:1,h,K:[s.K(pa),s.K(pb),s.K(P)]}};
}
console.log(JSON.stringify(run(),null,2));
