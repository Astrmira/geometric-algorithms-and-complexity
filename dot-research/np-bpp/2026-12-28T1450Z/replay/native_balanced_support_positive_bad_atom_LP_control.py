# Support-selected nonnegative local bad-state atom LP. Equivalent to semantic charge when each atom
# has a verified containing support and residual original clause atom allowed. Numerical LP proposed
# certificate, independent exact coefficient validation. Not generic or new SA proof system.
import json,sys,itertools,collections
from fractions import Fraction as Q
import numpy as np
from scipy.optimize import linprog
from scipy.sparse import lil_matrix
D=json.load(open(sys.argv[1]));R=json.load(open(sys.argv[2]));C=[tuple(c) for c in D['core_clauses']];assert R['raw_sha256']==D['raw_sha256'];supports=list(map(tuple,R['generators'])) if isinstance(R.get('generators'),list) else [tuple(r['clauses']) for r in R['cycle']]
# Atom (variable scope tuple, assignment encoded binary), with verified witness of a locally false clause.
atoms={}
for j,c in enumerate(C):
 V=tuple(sorted(map(abs,c)));x={abs(l):int(l<0) for l in c};a=sum(x[v]<<i for i,v in enumerate(V));atoms[V,a]=j
for S in supports:
 V=tuple(sorted({abs(l) for j in S for l in C[j]}));idx={v:i for i,v in enumerate(V)}
 for a in range(1<<len(V)):
  j=next((j for j in S if all(bool(a>>idx[abs(l)]&1)!=(l>0) for l in C[j])),None)
  if j is not None:atoms.setdefault((V,a),j)
def coeff(V,a):
 ones=tuple(v for i,v in enumerate(V) if a>>i&1);zeros=tuple(v for i,v in enumerate(V) if not a>>i&1)
 return {tuple(sorted(ones+tuple(zeros[i] for i in range(len(zeros)) if b>>i&1))):(-1)**b.bit_count() for b in range(1<<len(zeros))}
F=collections.Counter()
for c in C:
 V=tuple(sorted(map(abs,c)));x={abs(l):int(l<0) for l in c};a=sum(x[v]<<i for i,v in enumerate(V));F.update(coeff(V,a))
L=sorted(atoms);co=[coeff(V,a) for V,a in L];mon=sorted(set(F).union(*(set(x) for x in co)));idx={v:i for i,v in enumerate(mon)};A=lil_matrix((len(mon),len(L)+1),dtype=np.int64);A[idx[()],0]=1
for j,r in enumerate(co,1):
 for k,v in r.items():A[idx[k],j]=v
z=linprog(c=[-1]+[0]*len(L),A_eq=A.tocsr(),b_eq=[F.get(m,0) for m in mon],bounds=[(None,None)]+[(0,None)]*len(L),method='highs',options={'time_limit':60});out={'raw_sha256':D['raw_sha256'],'supports':len(supports),'distinct_atoms':len(L),'monomial_rows':len(mon),'LP_status':z.status,'LP_numeric_bound':-z.fun if z.success else None,'status':'UNKNOWN'}
if z.success:
 x=[Q(float(t)).limit_denominator(10**6) for t in z.x];G=collections.defaultdict(Q);G[()]=x[0];sel=[]
 for (V,a),r,t in zip(L,co,x[1:]):
  if not t:continue
  sel.append({'scope':V,'assignment':a,'coefficient':str(t),'false_clause_witness':atoms[V,a]})
  for k,v in r.items():G[k]+=v*t
 if all(t>=0 for t in x[1:]) and all(G[m]==F.get(m,0) for m in set(G)|set(F)):out.update(status='exact_positive_bad_atom_certificate',beta=str(x[0]),positive_atoms=sel)
open(sys.argv[3],'w').write(json.dumps(out,indent=2)+'\n');print({k:v for k,v in out.items() if k!='positive_atoms'})
