from fractions import Fraction as F
from itertools import combinations
import json
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def point(t):
 t=F(t);x=(1-t*t)/(1+t*t);y=2*t/(1+t*t);r=1+F(1,100)*(4*x**3-3*x)
 return r*x,r*y
def transform(P,mode):
 p=point(0)
 if mode=='one':return [(y,p[0]-x)for x,y in P]
 q=point(1);U=sub(q,p);s=dot(U,U)
 return [(dot(sub(x,p),U)/s,det(U,sub(x,p))/s)for x in P]
def coeff(P,indices,mode):
 pts=[P[i]for i in indices];a,b,c,d=pts
 # Compare interpolation of quadratic heights on crossing diagonals a-c and b-d.
 U=sub(c,a);W=sub(d,b);D=sub(b,a);den=det(U,W);assert den
 t=det(D,W)/den;s=det(D,U)/den
 assert 0<t<1 and 0<s<1
 # variance difference U minus W, zero at tie. xi=y-z*x (z/2 for one-arc).
 a0=U[1];a1=-U[0]*(F(1,2)if mode=='one' else 1)
 b0=W[1];b1=-W[0]*(F(1,2)if mode=='one' else 1)
 x=t*(1-t);y=s*(1-s)
 return (x*a0*a0-y*b0*b0,2*(x*a0*a1-y*b0*b1),x*a1*a1-y*b1*b1)
def isolate(C):
 a,b,c=C
 def val(z):return a+b*z+c*z*z
 lo=-F(1,100);hi=F(1,100);assert val(lo)<0 and val(hi)>0,(C,val(lo),val(hi))
 # derivative positive throughout small chosen interval isolates exactly one zero
 assert b+2*c*lo>0 and b+2*c*hi>0
 for i in range(180):
  m=(lo+hi)/2;v=val(m)
  if v==0:return m,m
  if v<0:lo=m
  else:hi=m
 return lo,hi
def pair(P,Q,i,j):
 p,q=P[i],P[j];m=tuple((x+y)/2 for x,y in zip(p,q));u=tuple((x-y)/2 for x,y in zip(p,q));L=[];U=[]
 def g(x):return Q[0]*x[0]**2+2*Q[1]*x[0]*x[1]+Q[2]*x[1]**2
 for k,x in enumerate(P):
  if k in(i,j):continue
  X=sub(x,m);y=det(u,X);assert y
  z=(g(u)-g(X))/y;(L if y>0 else U).append(z)
 return not L or not U or max(L)<min(U)
def check_case(D):
 modes=D['mode'];raw=[F(x)for x in D['A']+D['B']+D['outsiders']];P=transform([point(x)for x in raw],modes);m=len(D['A'])-2;n=len(D['B'])-2
 # A and B endpoint arrays include actual guard sites, as part of the literal full stock.
 off=m+2;aidx=list(range(off));bidx=list(range(off,off+n+2))
 assert all(P[aidx[i]][0]<P[aidx[i+1]][0]for i in range(m+1))if modes=='one'else all(P[aidx[i]][1]>P[aidx[i+1]][1]for i in range(m+1))
 assert all(P[bidx[i]][0]<P[bidx[i+1]][0]for i in range(n+1))if modes=='one'else all(P[bidx[i]][1]<P[bidx[i+1]][1]for i in range(n+1))
 Z={}
 for i in range(m+1):
  for j in range(n+1):
   C=coeff(P,(aidx[i],aidx[i+1],bidx[j],bidx[j+1]),modes)
   z=isolate(C);Z[i,j]=z
 for i,j in Z:
  if i<m:assert Z[i,j][1]<Z[i+1,j][0]
  if j<n:assert Z[i,j][1]<Z[i,j+1][0]
 # All distinct grid endpoint roots separated in these literal stocks.
 order=sorted(Z,key=lambda p:Z[p][0]);assert all(Z[a][1]<Z[b][0]for a,b in zip(order,order[1:]));rank={p:i for i,p in enumerate(order)}
 windows=[((i-1,j-1),(i,j),i,j)for i in range(1,m+1)for j in range(1,n+1)]
 # Exact earliest-upper greedy on endpoint order, then choose rational just before its true algebraic endpoint.
 todo=windows[:];bank=[];guards=0
 while todo:
  l,u,i,j=min(todo,key=lambda w:rank[w[1]])
  E=[w for w in todo if rank[w[0]]<rank[u]]
  x=max(Z[w[0]][1]for w in E);z=(x+Z[u][0])/2;assert all(Z[w[0]][1]<z<Z[w[1]][0]for w in E)
  b=-z/2 if modes=='one'else -z
  Q=(b*b,b,F(1))
  for _,__,i,j in E:assert pair(P,Q,aidx[i],bidx[j]),(D,i,j,z);guards+=len(P)-2
  delta=F(1,2**220)
  for step in range(120):
   Q1=(Q[0]+delta,Q[1],Q[2]+delta)
   if all(pair(P,Q1,aidx[i],bidx[j])for _,__,i,j in E):break
   delta/=2
  else:raise AssertionError('SPD')
  assert Q1[0]*Q1[2]>Q1[1]*Q1[1];bank.append(len(E));todo=[w for w in todo if w not in E]
 assert 4*len(bank)<=(m+1)*(n+1)
 return {'mode':modes,'core_sizes':[m,n],'full_stock':len(P),'distinct_rank1_roots':len(Z),'bank_size':len(bank),'requests':sum(bank),'rank1_outsiders':guards,'SPD_outsiders':guards,'bank_loads':bank}
def check(d):return {'cases':[check_case(D)for D in d]}
if __name__=='__main__':
 from pathlib import Path
 print(json.dumps(check(json.loads(Path(__file__).with_name('stocks.json').read_text())),sort_keys=True))
