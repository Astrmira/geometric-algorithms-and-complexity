"""Exact generic equality rank controls and non-generic multi-target event bank."""
from fractions import Fraction as F
from itertools import combinations
from collections import Counter
import random,json
C=Counter();R=random.Random(120482)
def rank(A):
 A=[list(map(F,x)) for x in A]
 i=0
 for j in range(len(A[0]) if A else 0):
  k=next((k for k in range(i,len(A)) if A[k][j]),None)
  if k is None:continue
  A[i],A[k]=A[k],A[i]
  for k in range(i+1,len(A)):
   if A[k][j]:
    q=A[k][j]/A[i][j]
    A[k]=[x-q*y for x,y in zip(A[k],A[i])]
  i+=1
  if i==len(A):break
 return i
def ddvec(x,T):
 a,b,c=T
 return [1/((x[i]-x[j])*(x[i]-x[h])) if i in T else F(0) for i in range(len(x)) for j,h in [tuple(q for q in T if q!=i) if i in T else (0,0)]]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def union_independent(rows):
 m=len(rows)
 for mask in range(1<<m):
  A=[x for i,x in enumerate(rows) if mask>>i&1];B=[x for i,x in enumerate(rows) if not mask>>i&1]
  if rank(A)==len(A) and rank(B)==len(B):return True
 return False
# Check determinant-monomial matroid union against exact rank of generic
# concrete rational times, with retries on accidental specializations.
for k in range(3,8):
 for _ in range(15):
  x=list(map(F,sorted(R.sample(range(1,100),k))))
  T=list(combinations(range(k),3))
  m=R.randint(1,min(2*(k-2)+3,12))
  triples=[R.choice(T) for i in range(m)]
  l=[ddvec(x,t) for t in triples]
  assert all(dot(a,[z*z for z in x])==1 for a in l)
  # Exact matroid union rank = maximum size partitionable subset.
  r=0
  for j in range(min(m,2*(k-2)),0,-1):
   if any(union_independent([l[i] for i in I]) for I in combinations(range(m),j)):
    r=j;break
  for _trial in range(3):
   v=list(map(F,R.sample(range(1,10000000),m)))
   A=[a+[z*y for y in a] for a,z in zip(l,v)]
   ra=rank(A)
   assert ra<=r
   aug=rank([a+[-z*z] for a,z in zip(A,v)])
   if ra==r and aug==r+int(r<m):break
  else:raise AssertionError((triples,r,ra,aug))
  C['exact_generic_union_rank_matches']+=1
  C['exact_generic_consistent_instances']+=int(r==m)
  C['exact_generic_inconsistent_instances']+=int(r<m)
  C['literal_generic_event_rows']+=m

# Explicit rational simple events, followed by adding one rightmost
# label at a time with two new far-right event roots.
B=[F(0),F(0),F(46),F(106)]
G=[F(0),F(0),F(264),F(468)]
ev=[((0,1,2),F(-12)),((0,1,2),F(-11)),((0,1,3),F(-9)),((0,1,3),F(-26,3)),((1,2,3),F(-10)),((1,2,3),F(3))]
def H(B,G,v):return [F(i+1)**2*v*v+s*v+t for i,(s,t) in enumerate(zip(B,G))]
def valid(B,G,ev,check=True):
 for (a,b,c),v in ev:
  h=H(B,G,v);line=lambda i:h[a]+F(i-a,c-a)*(h[c]-h[a])
  if h[b]!=line(b) or any(h[i]<=line(i) for i in range(len(B)) if i not in (a,b,c)):return False
  x=list(map(F,range(1,len(B)+1)));l=ddvec(x,(a,b,c))
  if 2*v+dot(l,B)==0:return False
  if check:
   # Strict lower hull everywhere else (the one simple flat triple).
   stack=[]
   for i,y in enumerate(h):
    while len(stack)>=2 and (h[stack[-1]]-h[stack[-2]])*(i-stack[-1])>(y-h[stack[-1]])*(stack[-1]-stack[-2]):stack.pop()
    stack.append(i)
   flats=[tuple(stack[j:j+3]) for j in range(len(stack)-2) if (h[stack[j+1]]-h[stack[j]])*(stack[j+2]-stack[j+1])==(h[stack[j+2]]-h[stack[j+1]])*(stack[j+1]-stack[j])]
   assert flats==[(a,b,c)]
   C['exact_strict_event_other_label_signs']+=len(B)-3
   C['exact_simple_event_derivative_checks']+=1
 return True
family=[]
for k in range(4,13):
 assert len(B)==k and len(ev)==2*k-2 and len({v for I,v in ev})==len(ev)
 assert valid(B,G,ev)
 family.append((B[:],G[:],ev[:]))
 C['rational_nongeneric_event_banks']+=1
 C['rational_distinct_simple_events']+=len(ev)
 if k==12:break
 M=1+max(abs(v) for I,v in ev);M=max(10,(M.numerator+M.denominator-1)//M.denominator)
 while True:
  r,s=F(M),F(M+1)
  B1=B+[2*B[-1]-B[-2]-2*(r+s)]
  G1=G+[2*G[-1]-G[-2]+2*r*s]
  e1=ev+[((k-2,k-1,k),r),((k-2,k-1,k),s)]
  if valid(B1,G1,e1,False):break
  M*=2
 B,G,ev=B1,G1,e1
print(json.dumps(dict(C),sort_keys=True))
