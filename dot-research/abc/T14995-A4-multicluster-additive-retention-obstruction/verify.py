from fractions import Fraction as F
from itertools import combinations,combinations_with_replacement
from collections import Counter
import json
def det(a,b,p):return (b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])
def mix(p,q,t):return tuple(a+t*(b-a) for a,b in zip(p,q))
def clip(C,a,b):
 D=[]
 for p,q in zip(C,C[1:]+C[:1]):
  x,y=det(a,b,p),det(a,b,q)
  if x>=0:D.append(p)
  if x*y<0:D.append(mix(p,q,x/(x-y)))
 out=[]
 for p in D:
  if not out or out[-1]!=p:out.append(p)
 if len(out)>1 and out[0]==out[-1]:out.pop()
 return out
def area(C):return sum(a[0]*b[1]-a[1]*b[0] for a,b in zip(C,C[1:]+C[:1]))
def center(C):return tuple(sum(p[i] for p in C)/len(C) for i in (0,1))
def cells(P):
 n=len(P);C=P[:]
 for i in range(n):C=clip(C,P[i-1],P[(i+1)%n])
 assert len(C)>=3 and area(C)>0
 L=[C]
 for i,j in combinations(range(n),2):
  Z=[]
  for c in L:
   for x,y in [(i,j),(j,i)]:
    d=clip(c,P[x],P[y])
    if len(d)>=3 and area(d)>0:Z.append(d)
  L=Z
 return [center(c) for c in L]
def cap(P,p,i,j):return int(det(P[i],P[j],p)<0)
def cap_target(n,l):return max(0,min(l-2,n-4))
coarse=[(F(0),F(0)),(F(2),F(1)),(F(3),F(2)),(F(-3),F(2)),(F(-2),F(1))]
old=(F(0),F(6,5))
assert all(det(*T)>0 for T in combinations(coarse,3))
assert all(det(coarse[i],coarse[j],old)!=0 and cap(coarse,old,i,j)==cap_target(5,j-i) for i,j in combinations(range(5),2))
def verify(r,D):
 P=[(F(t,D),F(t*t,D*D)) for t in range(r)]+coarse[1:];n=len(P)
 E=list(combinations(range(n),2))
 assert all(det(*T)>0 for T in combinations(P,3))
 assert all(det(P[i],P[(i+1)%n],old)>0 and det(P[i-1],P[(i+1)%n],old)>0 for i in range(n))
 assert all(det(P[i],P[j],old)!=0 for i,j in E)
 for t in range(r):
  for j in range(1,5):
   assert cap(P,old,t,r+j-1)==cap(coarse,old,0,j)
 assert cap(P,old,0,r-1)==0
 T=[[cap_target(n,r-1-t+j)-cap_target(5,j) for t in range(r)] for j in range(1,5)]
 assert T==[[max(0,r-t-2) for t in range(r)],[r-t-1 for t in range(r)],[r-t-1 for t in range(r)],[min(r-t,r-1) for t in range(r)]]
 need=sum(T[3][t]-T[0][t] for t in range(r));assert need==2*(r-1)
 X=cells(P)
 Y=[tuple(cap(P,p,i,j) for i,j in E) for p in X]
 assert len(set(Y))==len(Y)
 assert all(det(P[i],P[j],p)!=0 for p in X for i,j in E)
 H=Counter();eligible=[]
 for i,p in enumerate(X):
  if not all(cap(P,p,t,r+1)==cap(P,p,t,r+2) for t in range(r)):continue
  if cap(P,p,0,r+1)!=1 or cap(P,p,r-1,r+1)!=0:continue
  inner=cap(P,p,0,r-1)
  Fval=sum(cap(P,p,t,r+3)-cap(P,p,t,r) for t in range(r))
  H[inner,Fval]+=1;eligible.append(i)
  assert Fval<=1 if inner else Fval<=2
 result=dict(r=r,D=D,cells=len(X),eligible=len(eligible),hist={f'{k[0]},{k[1]}':v for k,v in sorted(H.items())},needed=need,bound=r+1,strict_cell_sign_checks=len(X)*len(E))
 if r>=4: assert need>r+1
 if r==3:
  target=[cap_target(n,j-i)-cap(P,old,i,j) for i,j in E]
  W=next((pair for pair in combinations_with_replacement(eligible,2) if [a+b for a,b in zip(Y[pair[0]],Y[pair[1]])]==target),None)
  result['additive_integer_witness']=list(W) if W else None
 if r==4 and D==10000:
  # Literal small rational independent full physical witness, no LP search.
  Z=[tuple(F(z,10**9) for z in p) for p in [[99974,25],[750337366,500149938],[-1557628165,1038466865],[223252,13456]]]
  assert all(det(P[i],P[(i+1)%n],p)>0 and det(P[i-1],P[(i+1)%n],p)>0 for i in range(n) for p in Z)
  assert all(det(P[i],P[j],p)!=0 for i,j in E for p in Z)
  assert all(sum(cap(P,p,i,j) for p in Z)==cap_target(n,j-i) for i,j in E)
  for i,j,k in combinations(range(n),3):
   e=sum((b-a)%n in (1,n-1) for a,b in [(i,j),(j,k),(i,k)])
   assert sum(det(P[i],P[j],p)>0 and det(P[j],P[k],p)>0 and det(P[k],P[i],p)>0 for p in Z)==2-e
  result['positive_global_literal_cap_checks']=len(E)
  result['positive_global_literal_triangle_checks']=4*n*(n-1)*(n-2)//6
 return result
# Boundary r=3 plus actual r≥4 banks at one or two separated rational scales.
out=[verify(r,D) for r,D in [(3,10000),(4,100),(4,10000),(5,10000),(6,10000),(7,10000),(8,10000)]]
print(json.dumps(out,sort_keys=True))
