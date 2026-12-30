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

def cert_branch(R,o):
 n=o['n'];rows=R[:n];M={};mmin=None
 for K in itertools.combinations(range(n),4):
  d=det([r[:4] for i,r in enumerate(rows) if i in K]);assert d
  M[K]=(d>0)-(d<0);q=Q(abs(d),math.prod(rows[i][4] for i in K))
  if mmin is None or q<mmin:mmin=q
 assert len(M)==math.comb(n,4)
 circuits=[]
 for K in itertools.combinations(range(n),5):
  A=mask(i for j,i in enumerate(K) if M[tuple(x for x in K if x!=i)]*(-1 if j%2 else 1)>0)
  # Exact baseline wall signs from the full homogeneous determinant (no reconstruction of search coefficients).
  d=det([rows[i] for i in K]);assert d
  circuits.append((mask(K),A,(d>0)-(d<0)))
 # Expanding the last column of a five-row determinant gives the direction circuit's wall:
 # with 0-based j, cofactor parity (-1)^(j+4) = (-1)^j.
 W=len(circuits);TRI=[mask(K) for K in itertools.combinations(range(16),3)]
 nv=W+2*len(TRI)
 def decode(v):
  j=v-W-1;assert 0<=j<2*len(TRI)
  return TRI[j//2],(1 if j%2 else -1)
 COV=set()
 for F in itertools.combinations(range(16),5):
  f=mask(F);COV.add(frozenset(v for v in range(W+1,nv+1) if decode(v)[0]&f==decode(v)[0]))
 # Independent baseline full strict cap proof from the circuit condition, compared to full face support enumeration.
 base=[];modes=0
 for t in TRI:
  req=set()
  for M0,A,q in circuits:
   if t&M0==A:req.add(q)
   elif t&M0==M0^A:req.add(-q)
  if len(req)<=1:base.append(t);modes+=2 if not req else 1
 expected,sup=strict_bank(rows)
 assert sorted(base)==expected and len(base)==208
 safe=sum(not any(mask(K)&t==t for t in base) for K in itertools.combinations(range(16),5));assert safe==7
 # Independently inspect each core clause's precise meaning.
 head,C=read_cnf(o['cnf']);assert head[0]==nv
 types={'fiveCover':0,'homogeneousPositive':0,'directionCircuit':0}
 for c in C:
  assert len(c)==len(set(c)) and not any(-v in c for v in c)
  if all(v>W for v in c):
   assert frozenset(c) in COV;types['fiveCover']+=1;continue
  if len(c)==1:
   v=c[0];assert 1<=abs(v)<=W
   M0,A,_=circuits[abs(v)-1]
   assert (A==M0 and v>0) or (A==0 and v<0)
   types['homogeneousPositive']+=1;continue
  assert len(c)==2
  a=[v for v in c if 1<=abs(v)<=W];b=[v for v in c if abs(v)>W]
  assert len(a)==len(b)==1 and b[0]<0;w=a[0]
  T,beta=decode(-b[0]);M0,A,_=circuits[abs(w)-1];side=T&M0
  assert side in (A,M0^A)
  needed=beta*(1 if side==A else -1)
  assert needed*w>0
  types['directionCircuit']+=1
 # RUP checker uses exact Boolean literal operations.
 pr=lrat_check(C,o['lrat'])
 return {'nDirections':n,'rank4Signs':len(M),'circuits':W,'baselineModes':modes,'baseStrictCatalog':len(base),'baseSafe5':safe,'core':len(C),'semantic':types,'RUP':pr,'minUnitDirectionDeterminant':str(mmin),'robustRadius':str(mmin/64)}
if __name__=='__main__':
 z=json.load(gzip.open(os.path.join(DIR,'cert.json.gz'),'rt'));P=z['P'];K=z['K']
 R=[[2*K*x for x in p]+[sum(x*x for x in p)-K*K,sum(x*x for x in p)+K*K] for p in P]+[[0,0,0,1,1]]
 assert all(sum(x*x for x in r[:4])==r[4]**2 and r[4]>0 for r in R)
 out=[]
 for o in z['branches']:
  q=cert_branch(R,o)
  if 'expected'in o:assert q==o['expected']
  out.append(q);print(json.dumps(q),flush=True)
 # Three actual non-cospherical radial controls, always on the same positive rays.
 ctrl=[]
 for k in (1,2,3):
  A=[]
  for i,r in enumerate(R[:16]):
   t=Q(1+(i+1)%k,1+(2*i+1)%(k+1)) if k>1 else Q(i+1,1)
   A.append([t.numerator*x for x in r[:4]]+[t.denominator*r[4]])
  T,n=strict_bank(A);safe=sum(not any(mask(K)&t==t for t in T) for K in itertools.combinations(range(16),5));assert safe>0
  ctrl.append({'k':k,'actualUnsigned':len(T),'actualSafe5':safe,'supports':n})
 print(json.dumps({'controls':ctrl}),flush=True)
 q={'MATCH':True,'branches':len(out),'coreClauses':sum(x['core'] for x in out),'RUPAdditions':sum(x['RUP']['adds'] for x in out),'RUPHints':sum(x['RUP']['hints'] for x in out),'RUPliterals':sum(x['RUP']['literals'] for x in out)}
 if 'summary' in z:assert q==z['summary']
 print(json.dumps(q),flush=True)
