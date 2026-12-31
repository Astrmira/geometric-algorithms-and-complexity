
from collections import Counter
import hashlib,json,itertools
N=6;U=set(range(1<<N))
def span(vs):
 out={0}
 for v in vs:out|={x^v for x in list(out)}
 return frozenset(out)
def all_subspaces():
 level={frozenset({0})};out=set(level)
 for k in range(N):
  new=set()
  for W in level:
   rem=set(U)-set(W)
   while rem:
    a=min(rem);X={x^a for x in W};rem-=X;new.add(W|X)
  out|=new;level=new
 assert len(out)==2825
 return out
def hull(S):
 if not S:return frozenset()
 a=min(S);return frozenset(x^a for x in span(x^a for x in S))
def value(x,f):
 m,c=f;return ((x&m).bit_count()&1)^c
def rule_points(S,A,B):
 # Test image and apply only the algebraic propagation cases.
 X={value(x,A)for x in S};Y={value(x,B)for x in S}
 same=all(value(x,A)==value(x,B)for x in S)
 if X=={1} or Y=={1}:return S,'sat'
 if X=={0}:return frozenset(x for x in S if value(x,B)),'forceB'
 if Y=={0}:return frozenset(x for x in S if value(x,A)),'forceA'
 if same:return frozenset(x for x in S if value(x,A)),'forceSame'
 return S,'open'
# Reduction in canonical affine coordinates, independently implemented:
def eliminate(eq):
 B={}
 for m,c in eq:
  while m:
   j=m.bit_length()-1
   if j not in B:B[j]=(m,c);break
   a,b=B[j];m^=a;c^=b
  if not m and c:return None
 return B
def reduce(B,m,c=0):
 rem=0
 while m:
  i=m.bit_length()-1
  if i in B:a,b=B[i];m^=a;c^=b
  else:t=1<<i;m^=t;rem|=t
 return rem,c
def rule_linear(S,A,B):
 a=min(S);eq=[]
 for m in range(1,64):
  z={(x&m).bit_count()&1 for x in S}
  if len(z)==1:eq.append((m,next(iter(z))))
 P=eliminate(eq);assert P is not None
 x,u=reduce(P,*A);y,v=reduce(P,*B)
 if not x and u or not y and v or x==y and u!=v:return S
 if not x:r,k=y,1^v
 elif not y:r,k=x,1^u
 elif x==y:r,k=x,1^u
 else:return S
 return frozenset(s for s in S if (s&r).bit_count()&1==k)
sub=all_subspaces();cnt=Counter();dims=Counter();sha=hashlib.sha256()
# Three signed GP products: x0+x1, x2+x3, x4+x5; signs absorbed into x labels.
A=(0b001111,0);B=(0b110011,0)
for W in sorted(sub,key=lambda x:(len(x),tuple(sorted(x)))):
 rest=set(U)
 while rest:
  a=min(rest);S=frozenset(x^a for x in W);rest-=S
  Y=frozenset(x for x in S if value(x,A)or value(x,B))
  Q,kind=rule_points(S,A,B);Z=rule_linear(S,A,B)
  assert Q==Z==hull(Y)
  cnt[kind]+=1;dims[len(S).bit_length()-1]+=1
  sha.update(bytes([len(S),len(Y),len(Q)]));sha.update(bytes(sorted(S)));sha.update(bytes(sorted(Q)))
assert sha.hexdigest()=='d49db677aa7855b1412f18b9af7d21463542b1e9009e3723bf4f98088d416fd3'
print('EXACT_AFFINE_HULL',len(sub),sum(cnt.values()),dict(sorted(cnt.items())),dict(sorted(dims.items())),sha.hexdigest(),flush=True)
# A strict pair-DSU example: x0=x2, x1=x3, forcing x0+x1+x4+x5=1.
S=frozenset(x for x in U if ((x>>0)^(x>>2))&1==0 and ((x>>1)^(x>>3))&1==0)
Q,_=rule_points(S,A,B)
assert len(S)==16 and len(Q)==8
# New equality is not a pairwise equality: pair-status table is unchanged.
def pairfacts(S):
 return {(i,j,next(iter(v)))for i,j in itertools.combinations(range(N),2)if len(v:= {((x>>i)^(x>>j))&1 for x in S})==1}
assert pairfacts(S)==pairfacts(Q)=={(0,2,0),(1,3,0)}
# Incomplete global example: exclude each of four points on GF2^2.
S=frozenset(range(4))
for a in S:
 f=(1,a&1);g=(2,(a>>1)&1);assert rule_points(S,f,g)[0]==S
assert not {x for x in S if all(value(x,(1,a&1))or value(x,(2,(a>>1)&1))for a in S)}
print('STRICT_AND_INCOMPLETE',len(Q),len(pairfacts(Q)),flush=True)
