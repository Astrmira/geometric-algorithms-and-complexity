function actualActivationDiagnostic(input,cap=8){
 const {n,rows,seed}=input,counts=Array.from({length:n},()=>[0,0]);for(const row of rows)for(const [v,s]of row)counts[v][s]++;
 const gauge=counts.map(x=>x[0]<x[1]?0:1),R=[],C=[],H=[],F=[],triggers=Array.from({length:n},()=>[]);
 for(let ri=0;ri<rows.length;ri++){const p=[],m=[];for(const [v,s]of rows[ri])(s===gauge[v]?p:m).push(v);if(p.length===3)R.push({p,ri});else if(p.length===2)C.push({p,tail:m[0],ri});else if(p.length===1)H.push({head:p[0],tails:m,ri});else F.push({r:m,ri})}
 R.forEach(({p,ri},g)=>p.forEach((v,o)=>triggers[v].push({group:g,mode:o,parents:[],ri})));C.forEach(({p,tail,ri},i)=>p.forEach((v,o)=>triggers[v].push({group:R.length+i,mode:o,parents:[tail],ri})));H.forEach(({head,tails,ri})=>triggers[head].push({parents:tails,ri}));
 const sizes=R.map(()=>3).concat(C.map(()=>2));if(triggers.some(a=>a.length>2))throw Error("positive occurrence bound");
 let upper=new Set();for(;;){let ch=false;for(let v=0;v<n;v++)if(!upper.has(v)&&triggers[v].some(t=>t.parents.every(w=>upper.has(w)))){upper.add(v);ch=true}if(!ch)break}const rawTriggers=triggers.map(a=>a.slice());for(let v=0;v<n;v++)triggers[v]=triggers[v].filter(t=>t.parents.every(w=>upper.has(w)));const indeg=triggers.map(a=>new Set(a.flatMap(t=>t.parents)).size),adj=Array.from({length:n},()=>[]);for(let v=0;v<n;v++)for(let w of new Set(triggers[v].flatMap(t=>t.parents)))adj[w].push(v);let topo=indeg.map((v,i)=>v===0?i:-1).filter(x=>x>=0);for(let i=0;i<topo.length;i++)for(let v of adj[topo[i]])if(--indeg[v]===0)topo.push(v);
 const T=new Map(),report=[],unknown=[];
 function decode(k,gs){return gs.map(g=>{const x=k%sizes[g];k=Math.floor(k/sizes[g]);return x})}
 function get(v,gs,u){const a=T.get(v);let k=0,m=1;for(let g of a.groups){k+=m*u[gs.indexOf(g)];m*=sizes[g]}return a.table[k]}
 function deg(a,p){let x=a.table.slice(),stride=1;for(let g of a.groups){let d=sizes[g];for(let k=0;k<x.length;k+=stride*d)for(let j=k;j<k+stride;j++){const c=x[j],b=x[j+stride];x[j+stride]=(b-c+p)%p;if(d===3){const e=x[j+2*stride];if(p===2)x[j+2*stride]=(e-c+2)%2;else{const l=(e-b+3)%3;x[j+stride]=l;x[j+2*stride]=(b-c-l+6)%3}}}stride*=d}
 let m=0,s=0;for(let k=0;k<x.length;k++)if(x[k]){const mode=decode(k,a.groups),d=mode.reduce((z,x)=>z+(p===2?Number(x!==0):x),0);m=Math.max(m,d);s++}return {degree:m,support:s}}
 let tableChecks=0;
 for(let v of topo){const tr=triggers[v],parents=[...new Set(tr.flatMap(t=>t.parents))];if(parents.some(w=>!T.has(w))){unknown.push({v,reason:"unknown predecessor"});continue}let gs=[...new Set(tr.flatMap(t=>[...(t.group===undefined?[]:[t.group]),...t.parents.flatMap(w=>T.get(w).groups)]))].sort((a,b)=>a-b);
 if(gs.length>cap){unknown.push({v,reason:"support cap",groups:gs.length});continue}
 let L=gs.reduce((a,g)=>a*sizes[g],1),table=new Uint8Array(L);for(let k=0;k<L;k++){let u=decode(k,gs);table[k]=Number(tr.some(t=>(t.group===undefined||u[gs.indexOf(t.group)]===t.mode)&&t.parents.every(w=>get(w,gs,u))));tableChecks++}
 // Exact minimal essential group support reduction.
 for(let j=gs.length-1;j>=0;j--){let str=gs.slice(0,j).reduce((m,g)=>m*sizes[g],1),d=sizes[gs[j]],dep=false;for(let b=0;b<table.length&&!dep;b+=str*d)for(let k=0;k<str&&!dep;k++)for(let r=1;r<d;r++)if(table[b+k]!==table[b+k+r*str]){dep=true;break}
 if(!dep){let a=new Uint8Array(table.length/d),w=0;for(let b=0;b<table.length;b+=str*d)for(let k=0;k<str;k++)a[w++]=table[b+k];table=a;gs.splice(j,1)}}
 const a={groups:gs,table};T.set(v,a);let d2=deg(a,2),d3=deg(a,3);report.push({v,groups:gs,degree2:d2.degree,degree3:d3.degree,support2:d2.support,support3:d3.support});
 }
 for(let v=0;v<n;v++)if(!topo.includes(v))unknown.push({v,reason:"cycle or downstream"});
 let Rlow=new Map(report.map(a=>[a.v,a.degree2<=2||a.degree3<=2]));
 // independent compare direct least closure for sampled actual source policies:
 let state=(seed^0x8c4fd21)>>>0;function rng(p){state^=state<<13;state^=state>>>17;state^=state<<5;return(state>>>0)%p}
 let sampled=256,checks=0,clauses=0;for(let it=0;it<sampled;it++){let modes=sizes.map(rng),x=new Uint8Array(n);for(let g=0;g<R.length;g++)x[R[g].p[modes[g]]]=1;for(;;){let y=x.slice();for(let i=0;i<C.length;i++)if(x[C[i].tail])y[C[i].p[modes[R.length+i]]]=1;for(let {head,tails}of H)if(tails.every(v=>x[v]))y[head]=1;if(x.every((v,i)=>v===y[i]))break;x=y}
 let z=0;for(let [w,t]of T){let i=0,m=1;for(let g of t.groups){i+=m*modes[g];m*=sizes[g]}if(t.table[i]!==x[w])throw Error("actual closure mismatch");checks++}
 for(let row of rows){if(row.every(([v,s])=>x[v]!==Number(s===gauge[v])))z++;clauses++}if(z!==F.filter(a=>a.r.every(v=>x[v])).length)throw Error("actual bad row mismatch");}
 return {seed,n,m:rows.length,roots:R.length,binaryGroups:C.length,negativeRows:F.length,upperReachable:upper.size,topological:topo.length,verifiedTables:T.size,degree2GF2:report.filter(x=>x.degree2<=2).length,degree2GF3:report.filter(x=>x.degree3<=2).length,degree2Either:report.filter(x=>x.degree2<=2||x.degree3<=2).length,negativeRowsAllExact:F.filter(x=>x.r.every(v=>T.has(v))).length,negativeRowsAllQuadratic:F.filter(x=>x.r.every(v=>Rlow.get(v))).length,cap,tableChecks,sampled,checks,clauses,report,unknown};
}
if(typeof require!=="undefined"){const s=JSON.parse(require("fs").readFileSync(process.argv[2],"utf8")).sources;console.log(JSON.stringify(s.map(u=>actualActivationDiagnostic(u)),null,2))}
