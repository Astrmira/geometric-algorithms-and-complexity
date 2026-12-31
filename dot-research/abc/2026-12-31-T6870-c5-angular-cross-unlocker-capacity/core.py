# Exact far addition obstruction, including independent true full core triple catalogue.
import itertools,json,math
from fractions import Fraction as F
from pathlib import Path
D=Path(__file__).resolve().parent
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return [x-y for x,y in zip(a,b)]
def mask(I):return sum(1<<i for i in I)
def det(A):
 A=[list(r)for r in A];n=len(A);s=1;d=1
 for k in range(n-1):
  h=next((i for i in range(k,n)if A[i][k]),None)
  if h is None:return 0
  if h!=k:A[h],A[k]=A[k],A[h];s=-s
  b=A[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    v=A[i][j]*b-A[i][k]*A[k][j];assert v%d==0;A[i][j]=v//d
   A[i][k]=0
  d=b
 return s*A[-1][-1]
def row(x):
 d=math.lcm(*(a.denominator for a in x));return [int(a*d)for a in x]
def kernel(R):
 return [(-1)**j*det([[r[k]for k in range(5)if k!=j]for r in R])for j in range(5)]
def catalogue(P):
 # General degenerate as well as GP actual ball-score cone extreme rays.
 n=len(P);Y=[row([*p,F(1),dot(p,p)])for p in P]+[[0,0,0,0,1]];N=(1<<(n+1))-1;LL=(1<<n)-1
 assert any(det([Y[i]for i in I])for I in itertools.combinations(range(n+1),5))
 B={};checks=0;Rays=[]
 for I in itertools.combinations(range(n+1),4):
  w=kernel([Y[i]for i in I])
  if not any(w):continue
  h=[dot(w,p)for p in Y];checks+=n+1
  A=mask(i for i,v in enumerate(h)if v>0);C=mask(i for i,v in enumerate(h)if v<0);Rays.append((A,C,w))
  for a,b in ((A,C),(C,A)):
   if a>>n or a.bit_count()>3:continue
   Z=[i for i in range(n)if not((a|b)>>i&1)]
   for J in itertools.combinations(Z,3-a.bit_count()):
    t=a|mask(J);B[t]=B.get(t,0)|a|b
 T={t for t,q in B.items()if q==N}
 # Direct strict raw-score summation witnesses for every real core trace,
 # independently check every physical squared distance in the actual ball.
 ws=[]
 for t in sorted(T):
  U=[0]*5;cov=0
  for a,b,w0 in Rays:
   for aa,bb,dr in ((a,b,1),(b,a,-1)):
    if aa&~t or bb&t or ((aa|bb)|cov)==cov:continue
    w=[dr*x for x in w0];U=[x+y for x,y in zip(U,w)];cov|=aa|bb
    if cov==N:break
   if cov==N:break
  assert cov==N and U[-1]<0
  c=[F(x,-2*U[-1])for x in U[:3]];r2=dot(c,c)+F(U[3],-U[-1]);assert r2>0
  assert all((r2-dot(sub(c,p),sub(c,p)))*(1 if t>>i&1 else -1)>0 for i,p in enumerate(P))
  ws.append({'triple':t,'center':[str(x)for x in c],'radius2':str(r2)})
 return T,checks,ws
def cross(a,b):return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
def facets(P,I):
 assert any(det([row([*P[i],F(1)])for i in J])for J in itertools.combinations(I,4))
 O=[]
 for a,b,c in itertools.combinations(I,3):
  n=cross(sub(P[b],P[a]),sub(P[c],P[a]))
  if not any(n):continue
  d=dot(n,P[a]);w=[dot(n,P[i])-d for i in I]
  if all(x<=0 for x in w):pass
  elif all(x>=0 for x in w):n=[-x for x in n];d=-d
  else:continue
  N=row([*n,d]);g=math.gcd(*N);N=tuple(x//g for x in N);O.append(N)
 O=sorted(set(O));assert O
 return O
def robust_pair(P,C):
 I=[i for i in range(len(P))if i not in C];H=facets(P,I);i,j=C;lo=F(0);hi=F(1)
 for *n,d in H:
  a=d-dot(n,P[i]);b=-dot(n,sub(P[j],P[i]))
  if b==0:
   if a<=0:return None
  elif b>0:lo=max(lo,-a/b)
  else:hi=min(hi,-a/b)
 if lo>=hi:return None
 u=(lo+hi)/2;assert 0<=u<=1;x=[a+u*(b-a)for a,b in zip(P[i],P[j])]
 delta=min(F(d-dot(n,x),sum(abs(a)for a in n))for *n,d in H)/2;assert delta>0
 # Uniform closed Euclidean delta-ball inside conv(P\C), checked facetwise.
 assert all(d-dot(n,x)>delta*sum(abs(a)for a in n)for *n,d in H)
 return {'lambda':str(u),'point':[str(a)for a in x],'delta':str(delta),'facet_count':len(H),'support_facets':H}
def main():
 S=json.loads((D/'input.json').read_text());P=[[F(a)for a in p]for p in S['P']];n=len(P);assert n==12 and len(set(map(tuple,P)))==n
 T,checks,ws=catalogue(P);assert T==set(S['T']) and len(T)==88
 H5=[I for I in itertools.combinations(range(n),5)if all(mask(J)not in T for J in itertools.combinations(I,3))];assert not H5
 H4=[I for I in itertools.combinations(range(n),4)if all(mask(J)not in T for J in itertools.combinations(I,3))]
 R={C:q for C in itertools.combinations(range(n),2)if (q:=robust_pair(P,C))is not None}
 safe=[I for I in H4 if all(C in R for C in itertools.combinations(I,2))]
 used=sorted({C for I in safe for C in itertools.combinations(I,2)});assert safe
 delta=min(F(R[C]['delta']) for C in used)
 M=max(sum(abs(a)for a in p)for p in P);R0=M*M/delta+2*M;assert R0>0
 print(json.dumps(dict(core_triples=len(T),true_core_scores=checks,explicit_ball_witnesses=ws,core_safe4_count=len(H4),core_safe5_count=0,robust_pair_count=len(R),robust_safe4_count=len(safe),robust_safe4=[list(I)for I in safe],used_pairs=[list(C)for C in used],radial_uniform_threshold_exact=str(R0),radial_uniform_threshold_float=float(R0),delta=str(delta),M=str(M),robust_certificates={str(C):R[C]for C in used}),indent=2,sort_keys=True))
if __name__=='__main__':main()
