import functools,itertools,json,collections
assert __debug__
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sgn(x):return (x>0)-(x<0)
def cmp(a,b):
 q=lambda x:0 if x[1]>0 or(x[1]==0 and x[0]>0)else 1
 if q(a)!=q(b):return -1 if q(a)<q(b)else 1
 return -sgn(cross(a,b))
def chambers(R):
 L=[v for a in R for v in [(a[1],-a[0]),(-a[1],a[0])]]
 L.sort(key=functools.cmp_to_key(cmp));Y=[(x[0]+y[0],x[1]+y[1])for x,y in zip(L,L[1:]+L[:1])]
 assert len(Y)==12 and all(dot(r,y) for r in R for y in Y)
 return Y
T=[sum(1<<i for i in J)for J in itertools.combinations(range(6),3)]
H=collections.Counter();data=[];nn=0;allpairs=0;alltriples=0;maximum=0
for s in itertools.product((-1,1),repeat=6):
 G=[(e,e*(i+1))for i,e in enumerate(s)]
 if any(all(dot(g,y)>0 for g in G)for y in chambers(G)):continue
 # Circuit coefficient vector c_j = g_j dot w, where w is perpendicular to g_i.
 W=[(a[1],-a[0])for a in G];Y=chambers(W);M={}
 R={}
 for t in T:
  L=[]
  for w in W:
   for b in (w,(-w[0],-w[1])):
    if all(dot(g,b)<=0 if t>>i&1 else dot(g,b)>=0 for i,g in enumerate(G)):L.append(b)
  R[t]=L;M[t]=sum(1<<j for j,y in enumerate(Y)if all(dot(r,y)>0 for r in L))
  assert M[t]
 for a,b in itertools.combinations(T,2):
  assert bool(M[a]&M[b])!=(any(cross(x,y)==0 and dot(x,y)<0 for x in R[a]for y in R[b]));allpairs+=1
 C=[]
 for a,b,c in itertools.combinations(T,3):
  alltriples+=1
  if M[a]&M[b] and M[a]&M[c] and M[b]&M[c] and not(M[a]&M[b]&M[c]):
   C.append((a,b,c))
   assert a|b|c==63 and a&b&c==0 and all((x&y).bit_count()==1 for x,y in itertools.combinations((a,b,c),2))
 assert len(C)%2==0
 n=len(C);H[n]+=1;maximum=max(maximum,n)
 nn+=1;data.append(dict(signs=''.join('+' if x>0 else '-'for x in s),obstructions=C))
print(json.dumps(dict(MATCH=True,admissibleTypes=nn,unorientedLineOrderTypes=64,pairChecks=allpairs,tripleChecks=alltriples,counts=dict(sorted(H.items())),maxObstructions=maximum,types=data)))
