function enumerate(qbudget){
function side(p,r,g,q,exclusive=false){let out=new Map;function go(x,y,z,S){if(x===p&&y===r&&z===g-q){let key=JSON.stringify(S);out.set(key,S.map(x=>x.slice()));return}
for(let m=1;m<8;m++){let a=x+(m&1?1:0),b=y+(m&2?1:0),c=z+(m&4?1:0);if(a>p||b>r||c>g-q)continue;if(x===0&&y===0&&z===0&&!(m&1))continue;if((m&1)&&y>=r)continue;if(g-c<Math.max(q,r-b)||g-c>q+r-b)continue;if(g-z<Math.max(q,r-y)||g-z>q+r-y)continue;
if(exclusive&&(g-z!==r-y||g-c!==r-b))continue;
if(m&1)S.push([r-y,g-z]);go(a,b,c,S);if(m&1)S.pop()}}
go(0,0,0,[]);return [...out.values()].map(x=>JSON.parse(JSON.stringify(x)))}
function shape(L,R,u,v){let out=[];for(let i=0;i<L.length;i++)out[i]=Math.max(L[i][1],v+L[i][0]);for(let j=0;j<R.length;j++){let w=Math.max(R[j][1],u+R[j][0]);for(let i=0;i<w;i++)out[i]=Math.max(out[i]||0,j+1)}return out}
function criterion(S){let w=S.length,h=S[0],area=S.reduce((a,b)=>a+b,0);return Math.min(w,h)<=2||area===w+h-1||area===w*h}
let stat={qbudget,dimensions:0,profiles:0,optimal:0,baseSolved:0,markerSolved:0,residual:0,shape:{},opts:{},witness:{}};
for(let p=1;p<=qbudget;p++)for(let q=1;q<=qbudget;q++)for(let r=1;r<=qbudget;r++)for(let s=1;s<=qbudget;s++){
if(p+s<3||q+r<3||p+q+r+s>qbudget+3)continue;stat.dimensions++;
for(let g1=Math.max(p,s);g1<=p+s;g1++)for(let g2=Math.max(q,r);g2<=q+r;g2++){
if((p===1&&q===1||r===1&&s===1)&&g1===p+s&&g2===q+r)continue;
let L=side(p,r,g2,q,false),R=side(q,s,g1,p,false);
for(let l of L)for(let rr of R){let orig=shape(l,rr,0,0),pal=orig.reduce((a,b)=>a+b,0),min=Infinity,opts=[];
if(orig[0]!==g2||orig.length!==g1)throw Error("shape ranks");
if(p===1&&r===1&&g2===q+1&&rr.some(x=>x[0]!==x[1]))continue;
if(q===1&&s===1&&g1===p+1&&l.some(x=>x[0]!==x[1]))continue;
stat.profiles++;
for(let u=1;u<=p;u++)for(let v=1;v<=q;v++){let S=shape(l,rr,u,v),Q=S.reduce((a,b)=>a+b,0)-u*v;if(S.length!==Math.max(g1,u+s)||S[0]!==Math.max(g2,v+r))throw Error("joined rank");
if(Q<min){min=Q;opts=[]}if(Q===min)opts.push([u,v,S])}
if(min!==qbudget)continue;stat.optimal++;
if(pal<=qbudget&&criterion(orig)){stat.baseSolved++;continue}
if(opts.some(o=>criterion(o[2]))){stat.markerSolved++;continue}
stat.residual++;opts.sort((a,b)=>{let ia=a[2].reduce((x,y)=>x+y,0)-a[2].length-a[2][0]+1,ib=b[2].reduce((x,y)=>x+y,0)-b[2].length-b[2][0]+1;return ia-ib||a[0]*a[1]-b[0]*b[1]||a[0]-b[0]||a[1]-b[1]})
let k=opts[0][2].join(",");stat.shape[k]=(stat.shape[k]||0)+1;let ks=opts.map(o=>o[2].join(",")).join("/");stat.opts[ks]=(stat.opts[ks]||0)+1;if(!stat.witness[k])stat.witness[k]={p,q,r,s,g1,g2,orig,l,rr,opts};
}}
}
return stat}

console.log(JSON.stringify([enumerate(5),enumerate(6)],null,2));
