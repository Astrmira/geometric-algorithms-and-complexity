import itertools,math,json,gzip,os
from fractions import Fraction as Q
assert __debug__
DIR=os.path.dirname(os.path.abspath(__file__))
def mask(K):return sum(1<<i for i in K)
PERM={}
for n in range(1,6):
    PERM[n]=[(p,(-1 if sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))%2 else 1)) for p in itertools.permutations(range(n))]
def det(A):
    s=0
    for p,sign in PERM[len(A)]:
        z=sign
        for i,j in enumerate(p):z*=A[i][j]
        s+=z
    return s
def cofactor(R):
    n=len(R[0])
    return [(-1 if k%2 else 1)*det([[r[j] for j in range(n) if j!=k] for r in R]) for k in range(n)]
def strict_bank(R,ins=16):
    # Every admissible weak kernel ray is listed; OR of strictly signed
    # labels on these rays verifies every required strict inequality.
    n=len(R);N=(1<<n)-1;G={};sup=0
    assert any(det([R[i] for i in K]) for K in itertools.combinations(range(n),5))
    for K in itertools.combinations(range(n),4):
        u=cofactor([R[i] for i in K])
        if not any(u):continue
        sup+=1
        h=[sum(x*y for x,y in zip(r,u)) for r in R]
        I=mask(i for i,v in enumerate(h) if v>0);J=mask(i for i,v in enumerate(h) if v<0)
        for A,B in ((I,J),(J,I)):
            if A.bit_count()>3 or A>>ins:continue
            Z=(N^(A|B))&((1<<ins)-1)
            for L in itertools.combinations([i for i in range(ins) if Z>>i&1],3-A.bit_count()):
                t=A|mask(L);G[t]=G.get(t,0)|A|B
    return sorted(t for t,z in G.items() if z==N),sup
def read_cnf(s):
 C=[];head=None
 for l in s.splitlines():
  a=l.split()
  if not a or a[0]=='c':continue
  if a[0]=='p':head=(int(a[2]),int(a[3]));continue
  x=list(map(int,a));assert x[-1]==0 and 0 not in x[:-1];C.append(x[:-1])
 assert head and len(C)==head[1] and all(0<abs(v)<=head[0] for c in C for v in c)
 return head,C
def sign(x):return (x>0)-(x<0)
def lrat_check(C,s):
 F={i+1:c for i,c in enumerate(C)};a=d=h=z=0;empty=False
 for l in s.splitlines():
  x=l.split()
  if not x or x[0]=='c':continue
  idx=int(x[0])
  if x[1]=='d':
   assert x[-1]=='0'
   for j in map(int,x[2:-1]):assert j in F;del F[j];d+=1
   continue
  xs=list(map(int,x[1:]));k=xs.index(0);c=xs[:k];H=xs[k+1:-1]
  assert xs[-1]==0 and all(i>0 for i in H) and idx not in F
  assignment={};conf=False
  for v in c:
   w=-sign(v);v=abs(v)
   if v in assignment and assignment[v]!=w:conf=True;break
   assignment[v]=w
  for j in H:
   if conf:break
   h+=1;q=F[j];pending=[];sat=False
   for v in q:
    z+=1;b=assignment.get(abs(v))
    if b is None:pending.append(v)
    elif b==sign(v):sat=True;break
   assert not sat and len(pending)<=1
   if not pending:conf=True;break
   v=pending[0];assignment[abs(v)]=sign(v)
  assert conf
  F[idx]=c;a+=1
  if not c:empty=True;break
 assert empty
 return {'adds':a,'deletes':d,'hints':h,'literals':z}

if __name__=='__main__':
 P=json.load(open(os.path.join(DIR,'main7.json')));K=10_000_000
 R=[[2*K*x for x in p]+[sum(x*x for x in p)-K*K,sum(x*x for x in p)+K*K] for p in P]
 M={}
 for K in itertools.combinations(range(16),4):
  d=det([R[i][:4] for i in K]);assert d;M[K]=sign(d)
 C=[]
 for K in itertools.combinations(range(16),5):
  A=mask(i for j,i in enumerate(K) if M[tuple(x for x in K if x!=i)]*((-1)**j)>0)
  C.append((mask(K),A))
 W=len(C);TRI=[mask(K) for K in itertools.combinations(range(16),3)];F=[mask(K) for K in itertools.combinations(range(16),5)]
 n0=W+2*len(TRI);Y=list(range(n0+1,n0+len(F)+1));nv=Y[-1]
 def decode(v):
  j=v-W-1;assert 0<=j<2*len(TRI)
  return TRI[j//2],(1 if j%2 else -1)
 # Independent necessary truncated balanced counting tree.
 G=set();naux=[nv]
 def tree(leaves):
  if len(leaves)==1:return leaves
  h=len(leaves)//2;L=tree(leaves[:h]);R=tree(leaves[h:]);p=min(len(L)+len(R),7)
  Z=list(range(naux[0]+1,naux[0]+p+1));naux[0]+=p
  for i in range(len(L)+1):
   for j in range(len(R)+1):
    if i+j:
     G.add(frozenset(([-L[i-1]] if i else [])+([-R[j-1]] if j else [])+[Z[min(i+j,p)-1]]))
  return Z
 rt=tree(Y);G.add(frozenset([-rt[6]]));nv=naux[0]
 head,S=read_cnf(open(os.path.join(DIR,'core.cnf')).read());assert head[0]==nv
 types={'directionCircuit':0,'positive':0,'coverSlack':0,'counter':0}
 for c in S:
  q=frozenset(c);assert len(q)==len(c) and not any(-v in q for v in q)
  if q in G:types['counter']+=1;continue
  if all(v>W for v in c):
   y=[v for v in c if v>n0];assert len(y)==1 and y[0] in Y
   f=F[y[0]-n0-1];target={y[0]}|{v for v in range(W+1,n0+1) if decode(v)[0]&f==decode(v)[0]}
   assert q==target;types['coverSlack']+=1;continue
  if len(c)==1:
   v=c[0];assert 1<=abs(v)<=W
   m,a=C[abs(v)-1];assert (a==m and v>0) or (a==0 and v<0);types['positive']+=1;continue
  assert len(c)==2
  a=[v for v in c if 1<=abs(v)<=W];b=[v for v in c if W<abs(v)<=n0]
  assert len(a)==len(b)==1 and b[0]<0
  v=a[0];t,beta=decode(-b[0]);m,A=C[abs(v)-1];side=t&m;assert side in (A,m^A)
  assert v*beta*(1 if side==A else -1)>0;types['directionCircuit']+=1
 T,sup=strict_bank(R);assert len(T)==208
 holes=[f for f in F if not any(t&f==t for t in T)];assert len(holes)==7
 out={'MATCH':True,'coreClauses':len(S),'clauseTypes':types,'rank4Signs':len(M),'directionCircuits':len(C),'counterVariables':nv-Y[-1],'actualBaseTriples':len(T),'actualBaseSafe5':len(holes),'baseSafeMasks':holes}
 print(json.dumps(out))
