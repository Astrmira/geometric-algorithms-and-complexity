#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product,combinations
from random import Random
from math import lcm,gcd
import json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(v):
 d=0
 for x in v:d=gcd(d,abs(x))
 return tuple(x//d for x in v)
def main():
 rng=Random(618013);letters=[0,1,4,13,37,101];D=2**24;U=2**20;K=1009;d=(1,K);M=6
 P=list(product(letters,repeat=2));n=len(P);u=rng.sample(range(-U//8,U//8),n)
 scale=U*D*D
 def A(i,t):
  x,y=P[i];X=D*x+t;Y=D*y+K*t;v=u[i]
  return (D*(U*X+v),D*(U*Y+K*v),U*X*X+2*v*X,U*X*Y+v*(Y+K*X),U*Y*Y+2*v*K*Y)
 O=[A(i,t)for i in range(n)for t in range(1,M+1)]
 C=[A(i,t)for i in range(n)for t in [0,M+1]]
 for i,j in combinations(range(n),2):
  x,y=P[i];X,Y=P[j];e=(X-x,Y-y);v=(-e[1],e[0])
  center=(scale*(x+X)//2,scale*(y+Y)//2,scale*(x+X)**2//4,scale*(x+X)*(y+Y)//4,scale*(y+Y)**2//4);C.append(center)
  S=1+max([2*abs(dot(v,z))//abs(dot(e,z))+1 for z in [(1,0),(0,1),(1,-1)]if dot(e,z)]+[1])
  for sign in [-1,1]:
   a=S*e[0]**2+sign*2*e[0]*v[0];b=S*e[0]*e[1]+sign*(e[0]*v[1]+e[1]*v[0]);c=S*e[1]**2+sign*2*e[1]*v[1]
   C.append(tuple(z+scale*q for z,q in zip(center,[0,0,a,b,c])))
 C=sorted(set(C))
 i=P.index((0,0));j=P.index((101,101));w=norm(tuple(a-b-c+d for a,b,c,d in zip(A(i,1),A(i,0),A(j,1),A(j,0))))
 a=-2*F(u[i]-u[j],U*(P[i][0]-P[j][0]));c=F(1);assert c>a*a/4
 alpha=(F(K,K-1),F(-1,K-1));beta=(F(-1,K-1),F(1,K-1));de=F(1,D)
 H=[[de*de*c*alpha[i]*alpha[j]+de*a*(alpha[i]*beta[j]+alpha[j]*beta[i])/2+beta[i]*beta[j]for j in range(2)]for i in range(2)]
 gens=[w]+[tuple(int(i==j)for i in range(5))for j in range(5)]
 # Collect exact strict-exposure inequalities, choose small tau.
 st={"targets":0,"original_signs":0,"center_signs":0,"normal_orthogonality":0,"perturbed_signs":0};threshold=0;records=[]
 for h,(x,y) in enumerate(P):
  if x==y:continue
  assert all((X-x)!=(Y-y)for X,Y in P if (X,Y)!=(x,y))
  for t in range(1,M+1):
   z=(F(x)+de*t,F(y)+de*K*t);L=tuple(-2*dot(row,z)for row in H)
   nn=[*L,H[0][0],2*H[0][1],H[1][1]];den=lcm(*(v.denominator for v in nn));nn=tuple(int(v*den)for v in nn)
   assert dot(nn,w)==0;st["normal_orthogonality"]+=1
   p=A(h,t);h0=dot(nn,p);assert min(dot(nn,q)-h0 for q in O)==0
   margin=min(dot(nn,q)-h0 for q in O if q!=p);m=min(dot(nn,q)-h0 for q in C)
   assert margin>0 and m>0;st["original_signs"]+=len(O);st["center_signs"]+=len(C)
   # perturb towards +/-w, keeping unique old vertex
   V=max(abs(dot(w,tuple(x-y for x,y in zip(q,p))))for q in O+C)
   T=2*V//min(margin,m)+2
   for sg in [-1,1]:
    v=tuple(T*x+sg*y for x,y in zip(nn,w));const=dot(v,p)
    assert sg*dot(v,w)>0
    assert min(dot(v,q)-const for q in O if q!=p)>0
    m2=min(dot(v,q)-const for q in C);assert m2>0
    sup=sum(abs(dot(v,g))for g in gens);threshold=max(threshold,2*sup//m2+1);st["perturbed_signs"]+=len(O)+len(C)
    records.append((m2,sup))
   st["targets"]+=1
 # preserve designated squares on G as well
 for normal in [(1,0),(0,1),(1,-1)]:
  vals=letters if normal!=(1,-1)else [0]
  for value in vals:
   for t in range(1,M+1):
    a0,b0=normal;h=D*value+t*(a0+K*b0)
    v=(-2*D*h*a0,-2*D*h*b0,D*D*a0*a0,2*D*D*a0*b0,D*D*b0*b0);const=h*h*scale
    m=min(dot(v,q)+const for q in C);assert m>0
    S=sum(abs(dot(v,g))for g in gens);threshold=max(threshold,2*S//m+1)
 Ttau=threshold+1
 assert all(m*Ttau>S for m,S in records)
 # Exact G edge: normal in w-perp, unique exposed center and all other
 # segment signs strict, so exposed face is the literal w segment.
 ww=dot(w,w)
 for trial in range(100):
  z=[rng.randrange(-1000,1001)for i in range(5)]
  v=tuple(ww*x-dot(z,w)*y for x,y in zip(z,w))
  assert dot(v,w)==0
  if not all(dot(v,g)for g in gens[1:]):continue
  vals=[dot(v,p)for p in C];h=min(vals)
  if vals.count(h)!=1:continue
  p=C[vals.index(h)]
  shift=tuple(-sum((1 if dot(v,g)>0 else -1)*g[j]for g in gens[1:])for j in range(5))
  ends=[tuple(Ttau*p[j]+shift[j]+sign*w[j]for j in range(5))for sign in [-1,1]]
  assert tuple(ends[1][j]-ends[0][j]for j in range(5))==tuple(2*x for x in w)
  assert dot(v,ends[0])==dot(v,ends[1])==Ttau*h-sum(abs(dot(v,g))for g in gens)
  st["literal_G_edge_center_signs"]=len(vals)
  st["literal_G_edge_other_segment_signs"]=len(gens)-1
  st["literal_G_edge_direction"]=list(w)
  break
 else:raise AssertionError("no exact isolated edge normal")
 print(json.dumps({**st,"macro_labels":n,"suffix":M,"originals":len(O),"auxiliary_centers":len(C),"duplicate_fraction":F(st["targets"],len(O)).__str__(),"verified_opposite_exposures":2*st["targets"],"tau_denominator":Ttau},indent=2))
if __name__=="__main__":main()
