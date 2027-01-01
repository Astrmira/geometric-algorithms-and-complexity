import itertools as it,collections as co,json
import sympy as sp
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ
edges=[(0,1),(1,0),(0,2),(2,0),(1,2),(2,1)];mult=[12,12,12,12,6,6]
def acyclic(S):
 A=[[0]*3 for _ in range(3)]
 for j,(a,b) in enumerate(edges):
  if S>>j&1:A[a][b]=1
 for k in range(3):
  for i in range(3):
   for j in range(3):A[i][j]|=A[i][k]&A[k][j]
 return not any(A[i][i] for i in range(3))
betti=co.Counter();cases=[]
for J in range(1,64):
 fixed=63^J
 if not acyclic(fixed):continue
 F=[];S=J
 while 1:
  if acyclic(S|fixed):F.append(S)
  if not S:break
  S=(S-1)&J
 Fs=co.defaultdict(list)
 for s in F:Fs[s.bit_count()-1].append(s)
 ranks={-1:0};tors={}
 for d in sorted(Fs):
  if d<0:continue
  pre={s:i for i,s in enumerate(Fs[d-1])};A=sp.zeros(len(pre),len(Fs[d]))
  for j,s in enumerate(Fs[d]):
   k=s;c=1
   while k:
    b=k&-k;k^=b;A[pre[s^b],j]=c;c=-c
  D=smith_normal_form(A,domain=ZZ);di=[abs(int(D[i,i])) for i in range(min(D.rows,D.cols)) if D[i,i]]
  ranks[d]=len(di);tors[d]=[x for x in di if x>1]
 H={d:len(Fs[d])-ranks[d]-ranks.get(d+1,0) for d in Fs if len(Fs[d])-ranks[d]-ranks.get(d+1,0)}
 assert not any(tors.values())
 if H:
  m=sum(mult[i] for i in range(6) if J>>i&1)
  for d,r in H.items():betti[m-d-2]+=r
  cases.append({'J':J,'types':[edges[i] for i in range(6) if J>>i&1],'A_J_H':H})
print(json.dumps({'compressed_cases':63,'nonzero':len(cases),'homology_torsion_free':True,'link_betti':dict(sorted(betti.items())),'total_reduced_betti':sum(betti.values()),'cases':cases},sort_keys=True))
