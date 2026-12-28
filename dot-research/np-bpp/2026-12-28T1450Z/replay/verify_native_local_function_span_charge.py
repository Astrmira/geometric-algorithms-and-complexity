# Independent exact coefficient and physical five-pattern semantics check.
import json,sys,collections,itertools
from fractions import Fraction as Q
D=json.load(open(sys.argv[1]));R=json.load(open(sys.argv[2]));assert R['raw_sha256']==D['raw_sha256'] and R['status']=='exact_local_function_span_charge_certificate';C=D['core_clauses'];beta=Q(R['beta']);coeff=collections.defaultdict(Q);owner=collections.defaultdict(Q);checks=0
for r in R['local']:
 S=r['S'];V=r['V'];n=len(V);F={a['assignment']:Q(a['value']) for a in r['F']};u={int(j):Q(t) for j,t in r['charges'].items()};assert set(u)<=set(S) and all(t>=0 for t in u.values())
 for j,t in u.items():owner[j]+=t
 y=[F.get(a,Q(0)) for a in range(1<<n)]
 for a,val in enumerate(y):
  x={v:(a>>i)&1 for i,v in enumerate(V)};bad=[j for j in S if not any(bool(x[abs(l)])==(l>0) for l in C[j])];assert val<=sum(u.get(j,Q(0)) for j in bad);assert bad or val==0;checks+=1
 for k in range(n):
  for a in range(1<<n):
   if a>>k&1:y[a]-=y[a^(1<<k)]
 for a,val in enumerate(y):coeff[tuple(v for i,v in enumerate(V) if a>>i&1)]+=val
assert coeff[()]==beta and all(not v for k,v in coeff.items() if k) and all(v<=1 for v in owner.values())
if 'rows' in D:
 for a in range(1<<D['N']):
  x=[(a>>i)&1 for i in range(D['N'])];bad=sum(sum(x[i] for i in row)!=1 for row in D['rows']);cf=sum(not any(bool(x[abs(l)-1])==(l>0) for l in c) for c in C);assert cf==bad and bad>=beta
out={'exact_constant':str(beta),'no_nonconstant_coefficients':True,'exact_local_inequalities':checks,'owner_caps':len(C),'physical_allword_row_count_lower':str(beta) if 'rows' in D else None,'legal_D_lower_ceiling':(2*beta.numerator+3*beta.denominator-1)//(3*beta.denominator) if 'rows' in D else None};print(json.dumps(out))
