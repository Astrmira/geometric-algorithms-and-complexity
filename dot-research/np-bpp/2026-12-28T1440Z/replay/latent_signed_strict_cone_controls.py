# Known linear-autarky strict signed-cone control; numerical LP only proposes exact integer certificate.
# No assertion of nonexistence from a zero numerical margin, no hardness claim.
import sys,json,collections,hashlib
import numpy as np
from scipy.optimize import linprog
from scipy.sparse import lil_matrix
D=json.load(open(sys.argv[1]));out=[]
for F in D['formulas']:
 C=F['clauses'];n=max(abs(l) for c in C for l in c);m=len(C);A=lil_matrix((m,n+1))
 for j,c in enumerate(C):
  for l in c:A[j,abs(l)-1]=-1 if l>0 else 1
  A[j,n]=1
 z=linprog(c=[0]*n+[-1],A_ub=A.tocsr(),b_ub=np.zeros(m),bounds=[(-1,1)]*n+[(0,3)],method='highs')
 rec={'seed':F['seed'],'n':n,'m':m,'LP_status':z.status,'margin_numeric':float(z.x[-1]) if z.success else None}
 if z.success:
  y=np.rint(z.x[:n]*10**7).astype(np.int64).tolist();row=[int(sum(y[abs(l)-1]*(1 if l>0 else -1) for l in c)) for c in C]
  if min(row)>0:
   bits=[int(v>=0) for v in y];assert all(any(bool(bits[abs(l)-1])==(l>0) for l in c) for c in C);rec.update(status='exact_strict_cone_YES',integer_vector=y,min_exact_signed_sum=min(row),word=bits)
  else:rec['status']='no_exact_positive_margin_certificate_UNKNOWN'
 else:rec['status']='LP_UNKNOWN'
 out.append(rec)
open(sys.argv[2],'w').write(json.dumps({'scope':'known strict linear autarky signed-cone positive certificate finite regular source controls only','records':out},indent=2)+'\n');print([(r['seed'],r['margin_numeric'],r.get('min_exact_signed_sum'),r['status']) for r in out])
