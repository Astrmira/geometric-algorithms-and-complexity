# Exact physical catalog and conformal circuit obstruction families.
import itertools,json,math
from fractions import Fraction as F
from pathlib import Path
D=Path(__file__).resolve().parent
def mask(x):return sum(1<<i for i in x)
def lab(m):return [i for i in range(17)if m>>i&1]
def dot(x,y):return sum(a*b for a,b in zip(x,y))
def det(A):
 A=[list(r)for r in A];n=len(A);s=1;d=1
 for k in range(n-1):
  h=next((q for q in range(k,n)if A[q][k]),None)
  if h is None:return 0
  if h!=k:A[h],A[k]=A[k],A[h];s=-s
  b=A[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    v=A[i][j]*b-A[i][k]*A[k][j];assert v%d==0;A[i][j]=v//d
   A[i][k]=0
  d=b
 return s*A[-1][-1]
def solve(A,b):
 d=det(A);assert d
 return [F(det([[b[i]if j==k else a for j,a in enumerate(r)]for i,r in enumerate(A)]),d)for k in range(3)]
def catalogue(P):
 Q=set();n=0
 for I in itertools.combinations(range(16),4):
  a=P[I[0]];A=[[2*(x-y)for x,y in zip(P[i],a)]for i in I[1:]];b=[dot(P[i],P[i])-dot(a,a)for i in I[1:]];c=solve(A,b);r=dot([x-y for x,y in zip(a,c)],[x-y for x,y in zip(a,c)])
  assert r>0;pos=[];Z=[]
  for i,p in enumerate(P):
   e=r-sum((x-y)**2 for x,y in zip(p,c));n+=1
   if e>0:pos.append(i)
   if not e:Z.append(i)
  assert tuple(Z)==I
  if len(pos)>3:continue
  for J in itertools.combinations(Z,3-len(pos)):Q.add(mask(pos+list(J)))
 H=[mask(I)for I in itertools.combinations(range(16),5)if not any(mask(j)in Q for j in itertools.combinations(I,3))]
 return Q,H,n
def build():
 P=json.loads((D/'points.json').read_text());T,H,checks=catalogue(P);assert len(T)==208 and len(H)==7
 Y=[[*p,1,dot(p,p)]for p in P]+[[0,0,0,0,1]];J5=list(itertools.combinations(range(17),5));ids={I:i for i,I in enumerate(J5)};ds=[det([Y[i]for i in I])for I in J5];assert all(ds)
 Cands=sorted({mask(I)for f in H for I in itertools.combinations(lab(f),3)});assert len(Cands)==61 and not(set(Cands)&T)
 E={t:set()for t in Cands};J6=list(itertools.combinations(range(17),6));edges=[];co_checks=0
 for k,J in enumerate(J6):
  ii=[ids[J[:i]+J[i+1:]]for i in range(6)];co=[(-1)**i*ds[ii[i]]for i in range(6)]
  assert all(co) and all(sum(co[i]*Y[j][a]for i,j in enumerate(J))==0 for a in range(5));co_checks+=5
  # Extreme points in sphere: both cofactor signs have at least two members.
  assert min(sum(x>0 for x in co),sum(x<0 for x in co))>=2
  edges.append(frozenset(ii))
  for dr in (-1,1):
   pos=mask(i for i,s in zip(J,co)if dr*s>0);neg=mask(i for i,s in zip(J,co)if dr*s<0)
   if pos>>16 or pos.bit_count()>3:continue
   for t in Cands:
    if t&pos==pos and not t&neg:E[t].add(k)
 assert all(E.values())
 C={t:mask(i for i,f in enumerate(H)if f&t==t)for t in Cands}
 return {'P':P,'T':T,'H':H,'checks':checks,'J5':J5,'J6':J6,'edges':edges,'E':E,'C':C,'co_checks':co_checks}
