function replay(){
const A=(x,m)=>{if(!x)throw Error(m)},sqrt=n=>{if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(1){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}},orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),d2=(a,b)=>(a[0]-b[0])**2n+(a[1]-b[1])**2n,K=10n**18n;
const out={banks:[],counts:{pairDistances:0,orientations:0,rows:0,nearestRows:0,admissibilityTests:0,subsetNodes:0,costPruned:0,feasibleFreeSubsets:0,feasiblePlaneSubsets:0,fullWitnessRows:0}};
let old=[[22,27],[-49,44],[-83,37],[-85,36],[-111,-22],[-113,-32],[-53,-46],[21,-47],[145,-16]],base=[[22000,27000],[-34011,48912],[-87822,36348],[-87825,36347],[-114004,-23265],[-117144,-34872],[-53000,-46000],[21000,-47000],[81474,-2103]];
function inspect(pp,tag,Fexpect,Uexpect,Cexpect,ratioNum,ratioDen,generic){
let p=pp.map(v=>v.map(BigInt)),n=p.length,D=p.map(a=>p.map(b=>d2(a,b))),all=[],F=[];
for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=D[i][j],lo=sqrt(d*K*K);all.push({i,j,id:''+i+j,d,lo,hi:lo+(lo*lo==d*K*K?0n:1n),mask:0n});out.counts.pairDistances++;for(let k=j+1;k<n;k++){A(orient(p[i],p[j],p[k])>0n,'strict convex triple');out.counts.orientations++}}
if(generic)A(new Set(all.map(e=>String(e.d))).size==all.length,'all pair distances distinct');
let nearest=[];for(let t=0;t<n;t++){let m=null;for(let s=0;s<n;s++)if(s!=t&&(m===null||D[s][t]<m))m=D[s][t];let ns=[];for(let s=0;s<n;s++)if(s!=t&&D[s][t]==m){let e=all.find(e=>e.i==Math.min(s,t)&&e.j==Math.max(s,t));if(!F.includes(e))F.push(e);ns.push(s)}nearest.push(ns);out.counts.nearestRows++;if(generic)A(ns.length==1,'unique nearest')}
A(F.map(e=>e.id).sort().join(',')==Fexpect.slice().sort().join(','),'expected forced union');
const serve=(e,s,t)=>e.i==s?D[e.j][t]<D[s][t]:e.j==s?D[e.i][t]<D[s][t]:false,cross=(e,f)=>e.i!=f.i&&e.i!=f.j&&e.j!=f.i&&e.j!=f.j&&((e.i<f.i&&f.i<e.j)!=(e.i<f.j&&f.j<e.j));let rows=[];
for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!=t){out.counts.rows++;if(!F.some(e=>serve(e,s,t)))rows.push([s,t])}
let full=(1n<<BigInt(rows.length))-1n;for(let e of all)if(!F.includes(e)){for(let r=0;r<rows.length;r++)if(serve(e,...rows[r]))e.mask|=1n<<BigInt(r)}
let useful=all.filter(e=>!F.includes(e)&&e.mask),legal=[];for(let e of useful){let failures=[];for(let v=0;v<n;v++)for(let t=0;t<n;t++)if(v!=e.i&&v!=e.j&&t!=e.i&&t!=e.j&&((e.i<v&&v<e.j)!=(e.i<t&&t<e.j))){out.counts.admissibilityTests++;if(D[e.i][t]>=D[v][t]&&D[e.j][t]>=D[v][t])failures.push([v,t])}e.adm=failures.length==0;if(e.adm)legal.push(e.id)}
let U=Uexpect.map(id=>all.find(e=>e.id==id)),C=Cexpect.map(id=>all.find(e=>e.id==id)),cost=es=>es.reduce((a,e)=>[a[0]+e.lo,a[1]+e.hi],[0n,0n]),Uc=cost(U),Cc=cost(C),sqKey=es=>es.map(e=>String(e.d)).sort().join(',');
for(let es of [U,C])for(let s=0;s<n;s++)for(let t=0;t<n;t++)if(s!=t){A(F.concat(es).some(e=>serve(e,s,t)),'full explicit witness');out.counts.fullWitnessRows++}
A(U.every(e=>e.adm),'unrestricted optimum individually admissible');A(C.every(e=>e.adm),'plane optimum individually admissible');A(U.some((e,i)=>U.slice(i+1).some(f=>cross(e,f))),'crossing optimal witness');A(!F.concat(C).some((e,i,a)=>a.slice(i+1).some(f=>cross(e,f))),'plane witness no crossing');
let both=[],planes=[],checked=0,pruned=0;
function check(i,mask,chosen,lo,hi,plane){
out.counts.subsetNodes++;if(lo>Cc[1]){out.counts.costPruned++;pruned++;return}
if(i==useful.length){if(mask!=full)return;checked++;out.counts.feasibleFreeSubsets++;let key=sqKey(chosen);A(lo>=Uc[1]||key==sqKey(U),'unrestricted witness globally minimal');
if(key==sqKey(U))both.push(chosen.map(e=>e.id));if(plane){out.counts.feasiblePlaneSubsets++;A(lo>=Cc[1]||key==sqKey(C),'plane witness globally minimal');if(key==sqKey(C))planes.push(chosen.map(e=>e.id))}
return}
let e=useful[i];check(i+1,mask,chosen,lo,hi,plane);check(i+1,mask|e.mask,chosen.concat(e),lo+e.lo,hi+e.hi,plane&&!F.some(f=>cross(e,f))&&!chosen.some(f=>cross(e,f)));
}
check(0,0n,[],0n,0n,true);A(both.length&&planes.length,'both optimum mask controls');A(Cc[0]*BigInt(ratioDen)>Uc[1]*BigInt(ratioNum),'certified strict ratio threshold');
return{tag,points:pp,nearest,forced:F.map(e=>e.id).sort(),unpaidRows:rows.map(([s,t])=>({s,t,options:useful.filter(e=>serve(e,s,t)).map(e=>e.id)})),useful:useful.map(e=>e.id),admissible:legal,U:Uexpect,C:Cexpect,Ucost:Uc.map(String),Ccost:Cc.map(String),ratioLower:[String(Cc[0]),String(Uc[1])],checkedFeasible:checked,prunedBranches:pruned,freeOptMasks:both,planeOptMasks:planes};
}
out.banks.push(inspect(old,'small tied',['01','12','23','45','56','07','67','78'],['24','36'],['34','36','46'],1397,1000,false));
let F0=['01','12','23','45','56','07','67','08'];
out.banks.push(inspect(base,'strong tied',F0,['24','36'],['34','26','46'],14213,10000,false));
for(let [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){let pp=base.map(v=>v.slice());pp[7][0]+=dx;pp[7][1]+=dy;let extra=dx>0||dy>0?'67':'07',F=F0.filter(x=>x!=extra);out.banks.push(inspect(pp,'generic '+dx+','+dy,F,[extra,'24','36'],[extra,'34','26','46'],1284,1000,true))}
return out;
}
if(typeof module!=='undefined')module.exports=replay;if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));
