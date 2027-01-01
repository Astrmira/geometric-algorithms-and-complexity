import itertools, numpy as np
from scipy.optimize import linprog
from scipy.sparse import csr_matrix
import json

def solve(w,kind,e):
    m=len(w); words=list(itertools.product(range(1,5),repeat=m)); W={s:i for i,s in enumerate(words)}; L=len(words); n=4*L*3
    def vec(r,s,A,D):
        a=np.zeros(n); start=3*((r-1)*L+W[s]); a[start:start+3]=([1+e*D*D,A,D] if kind==0 else [1,A+e*D*D,D] if kind==1 else [1,A,D+e*A*A]); return a
    eq=[]; ub=[]
    for T in itertools.product(range(5),repeat=m):
        A=sum(w[i]*t for i,t in enumerate(T) if t); D=sum(w[i] for i,t in enumerate(T) if t==0)
        selected=[]
        for r in range(1,5):
            s=tuple(r if t==0 else t for t in T); v=vec(r,s,A,D); selected.append(v)
            for o in words:
                if o!=s: ub.append(vec(r,o,A,D)-v)
        eq.extend((selected[0]-2*selected[1]+selected[2],selected[1]-2*selected[2]+selected[3]))
    eq=csr_matrix(eq); ub=csr_matrix(ub)
    res=linprog(np.zeros(n),A_ub=ub,b_ub=-np.ones(ub.shape[0]),A_eq=eq,b_eq=np.zeros(eq.shape[0]),bounds=[(None,None)]*n,method='highs')
    out={'weights':w,'kind':kind,'epsilon':e,'vars':n,'eq':eq.shape[0],'ineq':ub.shape[0],'status':res.status,'message':res.message}
    if res.success: out.update(max_equality_error=float(np.max(np.abs(eq@res.x))),min_margin=float(np.min(-ub@res.x)))
    return out

for kind in range(3):
 for w in [(1,5),(2,3),(1,100)]:
  for e in [1,.1,.01]: print(json.dumps(solve(w,kind,e)),flush=True)
