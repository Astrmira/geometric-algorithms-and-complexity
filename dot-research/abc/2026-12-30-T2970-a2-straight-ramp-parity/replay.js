function replay(){
 const A=(v,m)=>{if(!v)throw Error(m)},d2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2,key=p=>p.join(','),point=(type,i)=>type=='B'?[100*i,-100]:[100*i+50,65],mv=p=>p[1]==-100&&p[0]%100==0?[0,-p[0]/100]:p[1]==65&&(p[0]-50)%100==0?[0,(p[0]-50)/100]:[0,0],kind=p=>p[1]==-100&&p[0]%100==0?'B':p[1]==65&&(p[0]-50)%100==0?'T':null,idx=p=>kind(p)=='B'?p[0]/100:(p[0]-50)/100;
 const C={patches:0,sites:0,nearestTargets:0,selectedRows:0,oldStrictCandidates:0,exactTieControls:0,coMarkZeroControls:0,nonDistinguishedDirectionChecks:0,distinguishedDirectionChecks:0,parityControls:0};
 let banks=[];
 function build(lo,hi){let p=[];for(let x=100*lo;x<=100*hi;x+=100)for(let y=-600;y<=600;y+=100)if(y!=0)p.push([x,y]);for(let i=lo;i<hi;i++)p.push(point('T',i));return p}
 function coef(p,q){let a=mv(p),b=mv(q),dx=p[0]-q[0],dy=p[1]-q[1],vx=a[0]-b[0],vy=a[1]-b[1];return[2n*(BigInt(dx)*BigInt(vx)+BigInt(dy)*BigInt(vy)),BigInt(vx*vx+vy*vy)]}
 for(let g of [1,2,3,7,15,31,64,101]){
  // g ordinary live positions, both outside endpoints and generous local halo
  let il=-Math.floor(g/4)-5,ih=Math.ceil(g/4)+6,p=build(il-6,ih+6),n=p.length,at=new Map(p.map((x,i)=>[key(x),i])),near=Array(n).fill(null);
  // Compute exact nearest for every point that could share a marked row with selected columns.
  for(let t=0;t<n;t++){let a=[],mn=Infinity;for(let s=0;s<n;s++)if(s!=t){let d=d2(p[s],p[t]);if(d<mn){mn=d;a=[s]}else if(d==mn)a.push(s)}near[t]=a;C.nearestTargets++}
  let co=new Map();for(let t=0;t<n;t++)for(let a=0;a<near[t].length;a++)for(let b=a+1;b<near[t].length;b++){let i=near[t][a],j=near[t][b],k=i<j?i+','+j:j+','+i;if(!co.has(k))co.set(k,[]);co.get(k).push(t)}
  let live=[];for(let i=il;i<ih;i++){live.push(at.get(key(point('B',i))),at.get(key(point('T',i))))}let selected=new Map(),types=[];
  for(let s of live){let x=p[s],i=idx(x),type=kind(x),t=at.get(key(type=='B'?point('T',i):point('B',i+1))),r=d2(x,p[t]),us=[],ties=[];
   for(let u=0;u<n;u++)if(u!=s){let D=d2(p[u],p[t]);if(D<r)us.push(u);if(D==r){let [a,b]=coef(p[u],p[t]),[c,d]=coef(x,p[t]),lin=a-c,quad=b-d;A(lin==330n,'unique right tie first derivative +330');ties.push({u:p[u],lin:String(lin),quad:String(quad)});C.exactTieControls++}}
   A(ties.length==1&&key(ties[0].u)==key(type=='B'?point('B',i+1):point('T',i+1)),'all old relevant ties listed');
   let liveUs=us.filter(u=>kind(p[u])!=null).map(u=>key(p[u])).sort(),expected=(type=='B'?[point('T',i-1),point('T',i),point('T',i+1)]:[point('B',i),point('B',i+1),point('B',i+2)]).map(key).sort();A(liveUs.join(';')==expected.join(';'),'exact directed right row live candidates');
   for(let u of us){let kk=Math.min(s,u)+','+Math.max(s,u);A(!near[s].includes(u)&&!near[u].includes(s),'no old forced column in right row');A(!co.has(kk),'selected candidate cannot carry any old nearest mark');C.coMarkZeroControls++}
   selected.set(s,new Set(us));C.selectedRows++;C.oldStrictCandidates+=us.length;
   if(i==0)types.push({source:x,target:p[t],candidates:us.map(u=>p[u]),tie:ties[0]});
  }
  for(let i=0;i<live.length;i++)for(let j=i+1;j<live.length;j++){let a=selected.get(live[i]).has(live[j]),b=selected.get(live[j]).has(live[i]);if(j==i+1){A(a&&b,'distinguished both directions');C.distinguishedDirectionChecks++}else{A(!(a&&b),'nondistinguished at most one paid direction');C.nonDistinguishedDirectionChecks++}}
  // Alternating parity dual on actual contiguous run of g vertices;
  // all adjacent distinguished column contributions are exactly their incidence count, and all other columns <=1.
  let start=Math.floor((live.length-g)/2),run=live.slice(start,start+g),ports=[live[start-1],live[start+g]];
  for(let parity=0;parity<2;parity++){
   let marked=run.filter((_,j)=>j%2==parity),charge=new Map();for(let s of marked)for(let u of selected.get(s)){let e=Math.min(s,u)+','+Math.max(s,u);charge.set(e,(charge.get(e)??0)+1)}
   A([...charge.values()].every(x=>x<=1),'actual alternating marked column capacities');for(let j=0;j<g-1;j++){let k=Math.min(run[j],run[j+1])+','+Math.max(run[j],run[j+1]);A(charge.get(k)==1,'internal distinguished exactly once')}
   let left=Math.min(ports[0],run[0])+','+Math.max(ports[0],run[0]),right=Math.min(ports[1],run.at(-1))+','+Math.max(ports[1],run.at(-1));A((charge.get(left)??0)==(parity==0?1:0)&&(charge.get(right)??0)==((g-1)%2==parity?1:0),'port parities');C.parityControls++;
  }
  C.patches++;C.sites+=n;banks.push({g,siteCount:n,sourceTypes:types});
 }
 return{counts:C,banks};
}
if(typeof module!=='undefined')module.exports=replay;if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));
