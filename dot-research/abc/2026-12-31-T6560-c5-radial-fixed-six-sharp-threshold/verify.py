"""Literal rational 6D trig-moment ray stock and all two-group triple certificates."""
from fractions import Fraction as F
from itertools import combinations as C
import json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cmul(a,b):return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def direction(t):
 z=((1-t*t)/(1+t*t),2*t/(1+t*t));x=[];w=(F(1),F(0))
 for j in range(3):
  w=cmul(w,z);x+=w
 assert dot(x,x)==3
 return x
def fourier_support(V,J):
 p={0:(F(1),F(0))}
 for j in J:
  u,v=V[j][:2];q={0:(F(1),F(0)),1:(-u/2,v/2),-1:(-u/2,-v/2)}
  a={}
  for k,b in p.items():
   for l,c in q.items():a[k+l]=add(a.get(k+l,(0,0)),cmul(b,c))
  p=a
 c0,im=p[0];assert c0>0 and im==0
 w=[]
 for k in (1,2,3):
  a,b=p.get(k,(0,0));w+= [-2*a,2*b]
 assert all((dot(w,v)==c0 if j in J else dot(w,v)<c0)for j,v in enumerate(V))
 return w,c0
def solve(A,b):
 n=len(A);M=[list(r)+[v]for r,v in zip(A,b)]
 for j in range(n):
  k=next(k for k in range(j,n)if M[k][j]);M[j],M[k]=M[k],M[j]
  a=M[j][j];M[j]=[x/a for x in M[j]]
  for k in range(n):
   if k!=j:
    a=M[k][j];M[k]=[u-a*v for u,v in zip(M[k],M[j])]
 return [r[-1]for r in M]
def stock(r,ap):
 V=[direction(F(j+1,r+1))for j in range(r)]
 A=([[1,2]for _ in range(r-1)]+[[1,2,3]])if ap else ([[2,3]for _ in range(r-1)]+[[1,2,3,4]])
 P=[];G=[];T=[]
 for j,a in enumerate(A):
  for t in a:P.append([t*x for x in V[j]]);G.append(j);T.append(t)
 if ap:P.append([F(0)]*6);G.append(-1);T.append(0)
 n=len(P);k=r-1
 near=list(range(0,2*k,2)) + ([2*k] if ap else [2*k,2*k+1])
 if ap:near.append(n-1)
 far=[i for i in range(n)if i not in near]
 assert len(near)==len(far)==r+1
 return V,A,P,G,T,near,far
def table(ap,side,O,L):
 if not ap:
  if side==0:return (F(1),F(5,2))if L==[1]else((F(2),F(3))if L==[1,2]else(F(3),F(7,2)))
  return (F(13),F(22,3))if L==[4]else((F(12),F(7))if L==[3,4]else(F(9),F(6)))
 if side==0:return (F(-1,2),F(1,2))if O else(F(1),F(2))
 return (F(7),F(11,2))if L==[3]else((F(6),F(5))if L==[2,3]else(F(4),F(4)))
def ball(V,A,P,G,T,Q,ap,side):
 r=len(V);n=len(P);O=ap and n-1 in Q;L=sorted(T[i]for i in Q if G[i]==r-1)
 R,b=table(ap,side,O,L);assert b>0
 J=sorted({G[i]for i in Q if G[i]>=0})
 z,c0=fourier_support(V,J);w=[x*b/c0 for x in z]
 D=[];bounds=[]
 for j in range(r):
  gl=[F(T[i])+R/T[i]for i in range(n)if G[i]==j and i in Q]
  gu=[F(T[i])+R/T[i]for i in range(n)if G[i]==j and i not in Q]
  l=max(gl)if gl else None;h=min(gu)if gu else None;bounds.append((l,h))
  if j in J:
   assert(l is not None and l<=b and(h is None or b<=h)and(h is None or l<h))
   D.append(F(1)if l==b else F(-1)if h==b else F(0))
  else:assert l is None and h is not None and h>=b
 gram=[[dot(V[i],V[j])for j in J]for i in J]
 a=solve(gram,D);z=[sum(a[k]*V[j][i]for k,j in enumerate(J))for i in range(6)]
 assert [dot(z,V[j])for j in J]==D
 eta=F(1)
 for j,(l,h)in enumerate(bounds):
  p=dot(w,V[j]);q=dot(z,V[j])
  if q>0 and h is not None:
   assert h>p;eta=min(eta,(h-p)/(2*q))
  if q<0 and l is not None:
   assert l<p;eta=min(eta,(p-l)/(-2*q))
 assert eta>0
 w=[p+eta*q for p,q in zip(w,z)];s=[dot(w,v)for v in V]
 assert all((l is None or l<s[j])and(h is None or s[j]<h)for j,(l,h)in enumerate(bounds))
 c=[F(3,2)*p for p in w];r2=dot(c,c)-3*R;assert r2>0
 gap=min((r2-sum((x-y)**2 for x,y in zip(c,P[i])))*(1 if i in Q else -1) for i in range(n))
 assert gap>0
 return dict(triple=list(Q),R=str(R),center=list(map(str,c)),radius2=str(r2),gap=str(gap),eta=str(eta))
def one(r,ap):
 V,A,P,G,T,near,far=stock(r,ap);n=len(P);W=[]
 for j,S in enumerate((near,far)):
  for Q in C(S,3):W.append(ball(V,A,P,G,T,Q,ap,j))
 Qs={tuple(x['triple'])for x in W};assert len(Qs)==len(W)
 k=0
 for S in C(range(n),5):
  assert any(Q in Qs for Q in C(S,3));k+=1
 return dict(rays=r,apex=ap,dimension=6,N=n,P=[[str(a)for a in p]for p in P],witness_count=len(W),strict_distances=len(W)*n,every_five_covered=k,near=near,far=far,physical_balls=W)
if __name__=='__main__':
 O=[]
 for r in (5,7,8,12,16):
  for ap in (0,1):
   z=one(r,ap);O.append(z);print(r,ap,z['N'],z['witness_count'],z['strict_distances'],z['every_five_covered'],flush=True)
 with open('replay.json','w')as f:json.dump(O,f,indent=2,sort_keys=True)
