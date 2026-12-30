from itertools import combinations,product
from functools import cmp_to_key
from fractions import Fraction as F
P=[(F(0),F(0)),(F(4),F(0)),(F(0),F(4)),(F(1),F(1))]
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def add(a,b):return (a[0]+b[0],a[1]+b[1])
def neg(a):return (-a[0],-a[1])
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def half(v):return v[1]<0 or v[1]==0 and v[0]<0
def cmp(a,b):
 if half(a)!=half(b):return 1 if half(a) else -1
 z=cross(a,b);return -1 if z>0 else 1 if z<0 else 0
def vertexstates(i):
 N=sorted([j for j in range(4) if j!=i],key=cmp_to_key(lambda a,b:cmp(sub(P[a],P[i]),sub(P[b],P[i]))))
 D=[sub(P[j],P[i]) for j in N];rays=sorted(D+[neg(d) for d in D],key=cmp_to_key(cmp));sgs=set()
 for a,b in zip(rays,rays[1:]+rays[:1]):
  v=add(a,b)
  if v==(0,0):v=(-a[1],a[0])
  sg=tuple(1 if cross(d,v)>0 else -1 for d in D);sgs.add(sg)
 States=set()
 for sg in sgs:
  Pats={(1,1,1),(2,2,2)}
  for a,b in combinations(range(6),2):
   for flip in (0,1):
    if a%2==0 and sg[a//2]!=(1 if not flip else -1):continue
    if b%2==0 and sg[b//2]!=(-1 if not flip else 1):continue
    P0=[]
    for j in range(3):
      t=2*j;z=3 if t in (a,b) else (2 if a<t<b else 1)
      if flip and z!=3:z=3-z
      P0.append(z)
    Pats.add(tuple(P0))
  # Exact unbounded hull-facet sign: the far ray is metric independent.
  for k,j in enumerate(N):
   ds=[cross(sub(P[j],P[i]),sub(P[l],P[i])) for l in range(4) if l not in (i,j)]
   if all(x>0 for x in ds) or all(x<0 for x in ds):
    far=(-sg[k] if all(x>0 for x in ds) else sg[k]);bit=2 if far>0 else 1
    Pats={p for p in Pats if p[k]&bit}
  for X,Y in product(Pats,repeat=2):
   states=tuple((N[j],sg[j],X[j],Y[j]) for j in range(3))
   # Normalize plus/minus label swap by lexicographic min with global sign reversal.
   alt=tuple((n,-s,3-x if x!=3 else 3,3-y if y!=3 else 3) for n,s,x,y in states)
   States.add(min(states,alt))
 return [dict((n,(s,x,y)) for n,s,x,y in st) for st in States]
S=[vertexstates(i) for i in range(4)]
print("vertex states",list(map(len,S)),flush=True)
def mask(p,q,s,t):
 # labels 1=minus,2=plus; common increasing t winner order determined by s,t
 # for q, local traversal direction is opposite global t.
 if p==3 and q==3:
    a,b=(1,2) if s>0 else (2,1);c,d=(1,2) if t>0 else (2,1)
    bit=lambda i,j:1<<((i-1)*2+j-1)
    return [bit(a,c)|bit(a,d)|bit(b,d),bit(a,c)|bit(b,c)|bit(b,d)]
 return [sum(1<<((i-1)*2+j-1) for i in (1,2) for j in (1,2) if p&i and q&j)]
C={}
for i,j in combinations(range(4),2):
 C[i,j]=[]
 for A in S[i]:
  v=[]
  for h,B in enumerate(S[j]):
    sa,x,y=A[j];sb,z,w=B[i]
    M=mask(x,z,sa,-sb);N=mask(y,w,sa,-sb)
    if any((m|n)==15 for m in M for n in N):v.append(h)
  C[i,j].append(set(v))
 print("pair",i,j,"compatible",sum(map(len,C[i,j])))
cnt=0;example=None
for a in range(len(S[0])):
 for b in C[0,1][a]:
  Cs=C[0,2][a]&C[1,2][b];Ds=C[0,3][a]&C[1,3][b]
  for c in Cs:
   good=Ds&C[2,3][c];cnt+=len(good)
   if good and example is None:example=[S[0][a],S[1][b],S[2][c],S[3][next(iter(good))]]
print("abstract combinatorial assignments",cnt,"example",example)
