const R=[[4,0],[0,1],[1,2],[2,3],[3,4]],c=[1,0,1,0,0],x=[0,0,1,-1,1];if(!R.every((r,i)=>r.reduce((a,v)=>a+x[v],0)===c[i]))throw Error("integer");let n=0;for(let t=0;t<32;t++)if(R.every((r,i)=>r.reduce((a,v)=>a+((t>>v)&1),0)===c[i]))n++;if(n)throw Error("Boolean");const out={rows:R,required_counts:c,integer_solution:x,Boolean_solutions:n,odd_cycle_even_rhs:true};
console.log(JSON.stringify(out));
