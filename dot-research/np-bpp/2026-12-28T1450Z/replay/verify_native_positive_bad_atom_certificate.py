# Verify nonnegative atom decomposition pointwise after independently expanding squarefree monomials.
import json,sys,itertools,collections
from fractions import Fraction as Q
D=json.load(open(sys.argv[1]));R=json.load(open(sys.argv[2]));C=D['core_clauses'];assert R['raw_sha256']==D['raw_sha256'] and R['status']=='exact_positive_bad_atom_certificate';beta=Q(R['beta'])
def expand(V,a):
 vals=[Q(int(x==a)) for x in range(1<<len(V))]
 for j in range(len(V)):
  for x in range(1<<len(V)):
   if x>>j&1:vals[x]-=vals[x^(1<<j)]
 return {tuple(v for j,v in enumerate(V) if a>>j&1):z for a,z in enumerate(vals) if z}
F=collections.defaultdict(Q)
for c in C:
 V=sorted(map(abs,c));x={abs(l):int(l<0) for l in c};a=sum(x[v]<<i for i,v in enumerate(V))
 for k,v in expand(V,a).items():F[k]+=v
G=collections.defaultdict(Q);G[()]=beta
for t in R['positive_atoms']:
 V=t['scope'];a=t['assignment'];v=Q(t['coefficient']);assert v>=0;Cj=C[t['false_clause_witness']];x={q:(a>>i)&1 for i,q in enumerate(V)};assert all(abs(l) in x and bool(x[abs(l)])!=(l>0) for l in Cj)
 for k,u in expand(V,a).items():G[k]+=v*u
assert all(F[k]==G[k] for k in set(F)|set(G))
if 'rows' in D:
 for a in range(1<<D['N']):
  x=[(a>>i)&1 for i in range(D['N'])];Qfail=sum(sum(x[i] for i in row)!=1 for row in D['rows']);cf=sum(not any(bool(x[abs(l)-1])==(l>0) for l in c) for c in C);assert cf==Qfail and Qfail>=beta
print(json.dumps({'exact_beta':str(beta),'nonnegative_atom_count':len(R['positive_atoms']),'exact_coefficient_identity':True,'allword_native_row_check':1<<D['N'] if 'rows' in D else None,'ceil_Qfail':(beta.numerator+beta.denominator-1)//beta.denominator,'ceil_legal_D':(2*beta.numerator+3*beta.denominator-1)//(3*beta.denominator)}))
