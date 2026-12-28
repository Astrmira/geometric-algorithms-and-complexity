# Lift verified raw odd phase degree3 identity to all-material Boolean cube by exact tracked parity elimination.
import json,sys,hashlib,collections
raw=open(sys.argv[1],'rb').read();D=json.loads(raw);R=D['rows'] if 'rows' in D else D['physicalRows'];n=len(R);P=json.load(open(sys.argv[2]));assert P['raw_sha256']==hashlib.sha256(raw).hexdigest() and P['status']=='exact_degree3_odd_NO'
def bits(v):
 while v:
  b=v&-v;v^=b;yield b.bit_length()-1
B={}
for j,r in enumerate(R):
 v=sum(1<<i for i in r);q=1<<j
 while v:
  k=v.bit_length()-1
  if k in B:a,b=B[k];v^=a;q^=b
  else:B[k]=(v,q);break
expr=[];trace=[];free=[]
for i in range(n):
 if i not in B:expr.append(1<<i);trace.append(0);free.append(i);continue
 v,q=B[i];z=0
 for j in bits(v^(1<<i)):z^=expr[j];q^=trace[j]
 expr.append(z);trace.append(q)
 # trace j xor row parity exactly z_i + expr_i
 vv=0
 for r in bits(q):vv^=sum(1<<a for a in R[r])
 assert vv==(1<<i)^z
assert len(free)==P['odd_chart_d']
def xor(z,v):
 if v in z:z.remove(v)
 else:z.add(v)
# pair tester (1+z_i)(1+z_j)*z_free or constant multiplier. On full cube it is x_i x_j * multiplier, bad own row.
T=set();poly={0}
for r,k in P['exact_multiplier_certificate']:
 i,j,l=R[r];mult=1<<free[k] if k>=0 else 0;tag=(0,r,mult);xor(T,tag)
 for v in [0,1<<i,1<<j,(1<<i)|(1<<j)]:xor(poly,v|mult)
# Substitute raw pivot z_i by free expr_i, recording parity-row multipliers on every eliminated monomial.
for i in sorted(B,reverse=True):
 v=1<<i;hit=[m for m in poly if m&v]
 for m in hit:
  poly.remove(m);u=m^v
  for j in bits(expr[i]):xor(poly,u|(1<<j))
  for r in bits(trace[i]):xor(T,(1,r,u))
assert not poly
# Independently expand all selected supported tester polys using raw physical rows, verify XOR=1.
S=set()
for typ,r,u in sorted(T):
 i,j,l=R[r];terms=[0,1<<i,1<<j,(1<<i)|(1<<j)] if typ==0 else [1<<k for k in R[r]]
 for m in terms:xor(S,m|u)
assert S=={0};load=collections.Counter(r for t,r,u in T);L=max(load.values());out={'raw_sha256':P['raw_sha256'],'N':n,'odd_d':len(free),'original_odd_selected_testers':len(P['exact_multiplier_certificate']),'lifted_pair_testers':sum(t==0 for t,r,u in T),'lifted_parity_testers':sum(t==1 for t,r,u in T),'max_owner_load':L,'distinct_paid_owner_ids':len(load),'actual_degree_bound':3,'exact_allword_xor_identity':True,'Qfail_rational_lower':f'1/{L}','integer_Qfail_lower':2 if n%3==0 else 1,'selected_testers':[{'type':'pair_xi_xj' if t==0 else 'parity_zsum','row':r,'multiplier_z_ids':list(bits(u))} for t,r,u in sorted(T)]}
open(sys.argv[3],'w').write(json.dumps(out,indent=2)+'\n');print({k:v for k,v in out.items() if k!='selected_testers'})
