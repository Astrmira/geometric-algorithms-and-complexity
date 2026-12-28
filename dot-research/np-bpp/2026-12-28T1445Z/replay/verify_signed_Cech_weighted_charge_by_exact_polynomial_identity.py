# Independent certificate verification WITHOUT any Cech chain implementation: expand each local
# signed table into exact rational multilinear Boolean coefficients, verify global constant and charge.
import json,sys,collections,itertools
from fractions import Fraction as Q
D=json.load(open(sys.argv[1]));R=json.load(open(sys.argv[2]));C=D['core_clauses'];assert D['raw_sha256']==R['raw_sha256'] and R['status']=='exact_rational_lower_certificate';z=list(map(Q,R['z']));u={(r['generator'],r['clause']):Q(r['u']) for r in R['charges']};assert all(v>=0 for v in u.values());beta=Q(R['beta']);coef=collections.defaultdict(Q);checks=0
for i,g in enumerate(R['signed_columns']):
 S=g['S'];V=g['V'];F={tuple(r['assignment']):r['coeff'] for r in g['F']};n=len(V);w=[z[i]*F.get(tuple((a>>j)&1 for j in range(n)),0) for a in range(1<<n)]
 for a,v in enumerate(w):
  x={k:(a>>j)&1 for j,k in enumerate(V)};bad=[j for j in S if not any(bool(x[abs(l)])==(l>0) for l in C[j])];assert v<=sum(u.get((i,j),Q(0)) for j in bad);checks+=1
 for k in range(n):
  for a in range(1<<n):
   if a>>k&1:w[a]-=w[a^(1<<k)]
 for a,v in enumerate(w):coef[tuple(k for j,k in enumerate(V) if a>>j&1)]+=v
for j in range(len(C)):assert sum(v for (i,k),v in u.items() if k==j)<=1
assert coef[()]==beta and all(not v for k,v in coef.items() if k)
print(json.dumps({'global_nonconstant_coefficients_zero':True,'exact_constant':str(beta),'exact_local_charge_checks':checks,'actual_clause_owner_caps':len(C),'integer_min_unsatisfied_lower_bound':(beta.numerator+beta.denominator-1)//beta.denominator,'source_only':True}))
