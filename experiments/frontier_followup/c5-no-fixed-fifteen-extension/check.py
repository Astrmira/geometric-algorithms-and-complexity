"""Entire fixed 15-point extension proof with integer polynomial box maxima."""
from pre import *
from math import isqrt
from collections import Counter
B,T,H,F=geoms(P)
assert (sum(map(bool,B.values())),len(T),len(F),sum(map(bool,H.values())))==(82,178,198,17)
assert (sum(map(len,B.values())),sum(map(len,H.values())))==(1198,134)
pairs=list(B); I={a:i for i,a in enumerate(pairs)}
active=[(1<<I[a],tuple(sorted(B[a])),tuple(sorted(H[a]))) for a in pairs]
FW=[sum(1<<I[a] for a in combinations(S,2)) for S in F]
R=55; outer=(1,11,13,14)
assert outer in F
for a in combinations(outer,2):
 assert not H[a]
 for d,b1,b2,b3,c in B[a]:
  bs=(b1,b2,b3)
  # Both center and full radius are included; strict bound on all sphere closures.
  assert max(map(abs,bs))+isqrt(sum(b*b for b in bs)+4*d*c)+1<2*d*R
def topball(b,l,h,D):
 d,*bs,c=b
 y=4*d*c*D*D
 for x,a,z in zip(bs,l,h):
  u=x*D
  if u<=2*d*a:y+=4*d*a*(u-d*a)
  elif u>=2*d*z:y+=4*d*z*(u-d*z)
  else:y+=u*u
 return y
def topplane(g,l,h,D):
 return g[3]*D+sum(x*(b if x>=0 else a) for x,a,b in zip(g,l,h))
def certify(l,h,D):
 pair=0
 for f,bs,hs in active:
  if any(topplane(g,l,h,D)>=0 for g in hs) or any(topball(b,l,h,D)>=0 for b in bs):
   pair|=f
 # >=0 above means every discarded candidate is certified STRICTLY negative.
 for j,v in enumerate(FW):
  if pair&v==0:return j
 return None
def bfs():
 todo=[((-R,)*3,(R,)*3)]
 counts=Counter(); D=1
 for lev in range(35):
  Q=[]
  for l,h in todo:
   witness=certify(l,h,D)
   if witness is not None:
    counts[witness]+=1
    continue
   k=lev%3
   a=[2*x for x in l];b=[2*x for x in h]
   s=list(a);t=list(b);s[k]=t[k]=l[k]+h[k]
   Q.extend([(tuple(a),tuple(t)),(tuple(s),tuple(b))])
  D*=2
  print(lev,len(todo)-len(Q)//2,len(Q))
  todo=Q
  if not Q:
   print('strict leaf count',sum(counts.values()),'distinct omission witnesses',len(counts),'max depth',lev)
   return
 raise AssertionError('could not certify all boxes')
if __name__=='__main__':bfs()
