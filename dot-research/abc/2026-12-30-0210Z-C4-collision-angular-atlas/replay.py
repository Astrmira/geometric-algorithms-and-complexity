
"""Read-only exact replay; no LP optimizer required."""
from pathlib import Path
from fractions import Fraction as F
from itertools import combinations
import json,tempfile,subprocess,sys
from angular_rows import make
HERE=Path(__file__).resolve().parent
if not __debug__:raise RuntimeError("Keep assertions")
def check():
 for n in (6,7):
    with tempfile.TemporaryDirectory() as td:
       path=Path(td)/"cases.json"
       subprocess.run([sys.executable,str(HERE/"case-gen.py"),str(n),str(path)],check=True)
       recs=json.loads(path.read_text())
    known=json.loads((HERE/f"cases{n}.json").read_text());assert recs==known
    ct=[0,0];terms=0;remain=[]
    for i,rec in enumerate(recs):
       data=json.loads((HERE/f"proof-{n}-{i:02d}.json").read_text())
       rows=list(make(n,rec));assert len(rows)==len(data)
       for (o,R,names,N,_),D in zip(rows,data):
          assert list(o)==D["order"]
          W=2*N+2;M=W-2;K=W-1
          assert all(len(row)==W for row in R)
          if "x" in D:
             X=list(map(F,D["x"]));assert len(X)==W and min(X)>=0 and X[K]==1 and X[M]>0
             assert max(sum(a*b for a,b in zip(row,X)) for row in R)<=0
             ct[1]+=1;remain.append((i,list(o)))
          else:
             T=[0]*W;c=D["farkas"];k=c["co"];assert k in (M,K)
             for j,a in c["weights"]:
                assert type(j)==type(a)==int and 0<=j<len(R) and a>0
                for l,b in enumerate(R[j]):T[l]+=a*b
                terms+=1
             assert min(T)>=0 and T[k]>0
             assert [[j,a] for j,a in enumerate(T) if a]==c["target"]
             ct[0]+=1
    assert (ct,terms)==(([26,4],150) if n==6 else ([921,27],6339))
    print("exact chart reductions",n,ct,"positive weights",terms,"remaining",remain,flush=True)
if __name__=="__main__":check()

