function replay(){
const A=(x,m)=>{if(!x)throw Error(m)},sqrt=n=>{if(n<0n)throw Error("sqrt");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}},abs=x=>x<0n?-x:x,orient=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),d2=(a,b)=>(a[0]-b[0])**2n+(a[1]-b[1])**2n,edge=(i,j)=>i<j?i+''+j:j+''+i;
const out={banks:[],counts:{distanceChecks:0,orientations:0,nearestRows:0,masks:0,navigableMasks:0,planeNavigableMasks:0,rowChecks:0,exactCostControls:0,genericBanks:0}};
const K=10n**15n;
function intervals(ds,es){let lo=0n,hi=0n;for(let [i,j] of es){let z=ds[i][j]*K*K,x=sqrt(z);lo+=x;hi+=x+(x*x==z?0n:1n)}return[lo,hi]}
function inspect(p,L,expectGeneric,q){
 let ds=p.map(a=>p.map(b=>d2(a,b))),all=[],F=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){all.push([i,j]);out.counts.distanceChecks++}
 let uniq=new Set(all.map(([i,j])=>String(ds[i][j])));if(expectGeneric&&uniq.size!=15)return null;
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++){if(orient(p[i],p[j],p[k])<=0n)return null;out.counts.orientations++}
 for(let t=0;t<6;t++){let lo=null;for(let s=0;s<6;s++)if(s!=t&&(lo===null||ds[s][t]<lo))lo=ds[s][t];let near=[];for(let s=0;s<6;s++)if(s!=t&&ds[s][t]==lo){let e=edge(s,t);if(!F.includes(e))F.push(e);near.push(s)}if(expectGeneric&&near.length!=1)return null;out.counts.nearestRows++}
 F.sort();if(F.join(",")!="01,12,34,45")return null;
 let rows=[];for(let s=0;s<6;s++)for(let t=0;t<6;t++)if(s!=t)rows.push([s,t]);let res=all.filter(([i,j])=>!F.includes(edge(i,j))),f=all.filter(([i,j])=>F.includes(edge(i,j))),cross=(a,b)=>{let [i,j]=a,[k,l]=b;return i!=k&&i!=l&&j!=k&&j!=l&&((i<k&&k<j)!=(i<l&&l<j))},serve=(es,[s,t])=>es.some(([i,j])=>i==s&&ds[j][t]<ds[s][t]||j==s&&ds[i][t]<ds[s][t]);
 let marks=[[0,3],[2,3],[3,0],[5,0]];A(marks.every(r=>!serve(f,r)),"all four source marks genuinely unpaid");let opts=marks.map(r=>res.filter(e=>serve([e],r)).map(e=>edge(...e)));
 const U=[[0,3],[2,5]],C=[[0,3],[0,2],[3,5]],Ucost=intervals(ds,U),Ccost=intervals(ds,C);A(rows.every(r=>serve(f.concat(U),r))&&rows.every(r=>serve(f.concat(C),r)),'both explicit solutions navigate all rows');A(f.concat(C).every((e,i,a)=>a.every((h,j)=>i==j||!cross(e,h))),'explicit plane');
 let sorted=res.slice().sort((a,b)=>ds[a[0]][a[1]]<ds[b[0]][b[1]]?-1:ds[a[0]][a[1]]>ds[b[0]][b[1]]?1:0),lb3=intervals(ds,sorted.slice(0,3));A(lb3[0]>Ucost[1],"three residual edges cost more than two-edge witness");let minAll=null,minPlane=null,nav=0,plan=0,two=[],minAllLabels=[],minPlaneLabels=[];
 for(let mask=0;mask<(1<<res.length);mask++){
  out.counts.masks++;let e=res.filter((_,i)=>mask>>i&1),es=f.concat(e),ok=true;for(let r of rows){out.counts.rowChecks++;if(!serve(es,r)){ok=false;break}}if(!ok)continue;
  nav++;out.counts.navigableMasks++;if(e.length<=2)two.push(e.map(x=>edge(...x)).sort());let cost=intervals(ds,e);if(!minAll||cost[0]<minAll[0]){minAll=cost;minAllLabels=e.map(x=>edge(...x))}
  if(es.some((a,i)=>es.slice(i+1).some(b=>cross(a,b))))continue;plan++;out.counts.planeNavigableMasks++;if(!minPlane||cost[0]<minPlane[0]){minPlane=cost;minPlaneLabels=e.map(x=>edge(...x))}
 }
 A(two.length==1&&two[0].join(',')=='03,25','unique two-edge navigation solution by exhaustive rows');
 A(minAll[0]==Ucost[0]&&minAll[1]==Ucost[1],'exact unrestricted optimum interval');
 A(minPlane&&minPlane[0]>=lb3[0]&&minPlane[0]<=Ccost[1],'plane optimum bounded by 3 least and witness');
 if(!expectGeneric)A(Ccost[0]==lb3[0]&&Ccost[1]==lb3[1]&&minPlane[0]==Ccost[0]&&minPlane[1]==Ccost[1],'exact symmetric plane optimum');
 out.counts.exactCostControls+=expectGeneric?3:4;
 return{q,kind:expectGeneric?'generic':'symmetric',scale:String(L),points:p.map(a=>a.map(String)),forced:F,markedRows:marks,options:opts,residualCount:res.length,navigableMasks:nav,planeMasks:plan,uniqueTwo:two[0],minAllLabels,minPlaneLabels,Ucost:Ucost.map(String),Cwitness:Ccost.map(String),CminInterval:minPlane.map(String),lowerThree:lb3.map(String),ratioLower:[String(lb3[0]),String(Ucost[1])],ratioUpper:[String(Ccost[1]),String(Ucost[0])]};
}
let seed=0x91f37a11;function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
for(let q of [30,50,100,300,1000,3000,10000,100000,1000000]){
 let n=BigInt(q),D=n**3n,L=20n*D,S=sqrt(3n*D*D),sL=10n*S,eL=L/n;
 // s=S/(2D), b=(-s/2-1/10, 3/4+s/5)
 let a=[0n,L],b=[-sL/2n-L/10n,3n*L/4n+sL/5n],c=[-sL-eL,L/2n+eL],d=[0n,0n],e=[-b[0],L-b[1]],f=[-c[0],L-c[1]],p=[a,b,c,d,e,f];
 let base=inspect(p,L,false,q);A(base,'actual symmetric family');out.banks.push(base);
 let scale=10000n*n,found=null;
 for(let j=0;j<10&&!found;j++){
   let pp=p.map(v=>v.map(x=>scale*x+BigInt(Number(rand()%99)-49)));
   found=inspect(pp,L*scale,true,q);
 }
 A(found,"generic exact family");out.counts.genericBanks++;out.banks.push(found)
}
return out;
}
if(typeof module!=='undefined')module.exports=replay;if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));
