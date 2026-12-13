from itertools import combinations
# Literal coordinates of notes/39, sec. 7. Arithmetic is self-contained.
P=((22,-7,-19),(-19,5,2),(-8,-26,31),(21,6,15),(15,-11,-16),
   (4,-16,5),(36,4,27),(2,7,4),(-9,10,1),(5,7,7),
   (-35,25,-16),(15,6,12),(7,-14,-4),(23,-9,-35),(8,-5,5))
def dot(a,b): return sum(x*y for x,y in zip(a,b))
def sub(a,b): return tuple(x-y for x,y in zip(a,b))
def cross(a,b):
 x,y,z=a; u,v,w=b
 return y*w-z*v,z*u-x*w,x*v-y*u
def geoms(P):
 n=len(P)
 Q=[dot(p,p) for p in P]
 B={p:set() for p in combinations(range(n),2)}
 T=set()
 H={p:set() for p in B}
 for I in combinations(range(n),4):
  O=P[I[0]]
  u,v,w=(sub(P[i],O) for i in I[1:])
  C=(cross(v,w),cross(w,u),cross(u,v))
  d=dot(u,C[0]); assert d
  b=tuple(sum((Q[I[j+1]]-Q[I[0]])*C[j][k] for j in range(3)) for k in range(3))
  if d<0: d=-d;b=tuple(-x for x in b)
  c=d*Q[I[0]]-dot(b,O)
  f=[dot(b,p)+c-d*q for p,q in zip(P,Q)]
  assert [i for i,v in enumerate(f) if v==0]==list(I)
  S=tuple(i for i,x in enumerate(f) if x>0)
  for j in (2,3):
   if len(S)>j:continue
   for U in combinations(I,j-len(S)):
    a=tuple(sorted(S+U))
    if j==2:B[a].add((d,*b,c))
    else:T.add(a)
 for I in combinations(range(n),3):
  O=P[I[0]];b=cross(sub(P[I[1]],O),sub(P[I[2]],O))
  for b in (b,tuple(-x for x in b)):
   c=-dot(b,O); f=[dot(b,p)+c for p in P]
   assert [i for i,v in enumerate(f) if v==0]==list(I)
   S=tuple(i for i,v in enumerate(f) if v>0)
   if len(S)>2: continue
   for U in combinations(I,2-len(S)):H[tuple(sorted(S+U))].add((*b,c))
 F=[S for S in combinations(range(n),4) if all(t not in T for t in combinations(S,3))]
 return B,T,H,F
