# Exact standard-library certificate verifier, independent extension engine.
import itertools,math,json,gzip,os
assert __debug__
DIR=os.path.dirname(os.path.abspath(__file__))
def bases(n):return list(itertools.combinations(range(n),4))
def parity(K):return -1 if sum(K[i]>K[j] for i in range(len(K)) for j in range(i+1,len(K)))%2 else 1
def gp_sets(n):
 for B in itertools.combinations(range(n),2):
  for a,b,c,d in itertools.combinations([i for i in range(n) if i not in B],4):
   yield [B+(a,b),B+(c,d),B+(a,c),B+(b,d),B+(a,d),B+(b,c)]
def decode(n,m):
 assert 0<=m<1<<len(bases(n))
 return {K:1 if m>>i&1 else -1 for i,K in enumerate(bases(n))}
def norm(n,S,perm=None):
 # Explicit gauge: use original basis orientation and column sign switches.
 if perm is None:perm=tuple(range(n))
 def v(K):
  A=tuple(perm[i] for i in K);return parity(A)*S[tuple(sorted(A))]
 B=(0,1,2,3);o=v(B)
 if n==4:return 1
 a=[1]*n
 for j in range(4,n):a[j]=o*v((1,2,3,j))
 for i in range(1,4):a[i]=o*a[4]*v(tuple(j for j in B if j!=i)+(4,))
 orient=o*math.prod(a[j] for j in B)
 N={K:v(K)*orient*math.prod(a[j] for j in K) for K in bases(n)}
 assert N[B]==1 and all(N[(1,2,3,j)]==1 for j in range(4,n))
 assert all(N[tuple(j for j in B if j!=i)+(4,)]==1 for i in range(1,4))
 return sum(1<<j for j,K in enumerate(bases(n)) if N[K]>0)
def all_extensions(n,old):
 # Each bit position represents one assignment to every new minor.
 # Independent of DPLL: exact packed truth-table elimination of GP violations.
 new=[K for K in bases(n) if K[-1]==n-1];m=len(new);N=1<<m
 assert m<=20
 full=(1<<N)-1;P={}
 for i,K in enumerate(new):
  if N<8:
   P[K]=sum(1<<j for j in range(N) if j>>i&1)
  elif i<3:P[K]=int.from_bytes(bytes([0xaa,0xcc,0xf0][i:i+1])*(N//8),'little')
  else:
   q=1<<(i-3);P[K]=int.from_bytes((bytes(q)+bytes([255])*q)*(N//(16*q)),'little')
 assert all(P[k].bit_count()==N//2 for k in new)
 def positive(K):
  B=tuple(sorted(K))
  z=P[B] if B in P else (full if old[B]>0 else 0)
  return z if parity(K)>0 else full^z
 V=full
 for X in gp_sets(n):
  p=[positive(K) for K in X]
  a=full^(p[0]^p[1]);b=p[2]^p[3];c=full^(p[4]^p[5])
  V&=full^((a&b&c)|((full^a)&(full^b)&(full^c)))
 out=[]
 while V:
  z=V&-V;j=z.bit_length()-1;V-=z
  S=dict(old);S.update({K:1 if j>>i&1 else -1 for i,K in enumerate(new)})
  out.append(norm(n,S))
 return out
def cover_signs(cert):
 prev=[1];out=[]
 for level in cert['levels']:
  n=level['n'];assert n==len(out)+5
  A=set();counts=[]
  for m in prev:
   L=all_extensions(n,decode(n-1,m));counts.append(len(L));A.update(L)
  assert [q['extensions'] for q in level['stats']]==counts and level['candidate']==len(A)
  U=set();rep=[]
  for o in level['orbits']:
   a=o['rep'];assert a in A and a==norm(n,decode(n,a))
   O={norm(n,decode(n,a),p) for p in itertools.permutations(range(n))}
   assert not U&O and len(O)==o['orbit'] and len(A&O)==o['extensionTypes']
   U|=O;rep.append(a)
  assert A<=U
  out.append({'n':n,'extensions':sum(counts),'normalized':len(A),'classes':len(rep)})
  prev=rep
 assert prev==cert['reps'] and len(prev)==11
 return out,prev
def mask(K):return sum(1<<i for i in K)
def semantic():
 # Reconstruct necessary clauses from their mathematical meanings.
 M={K:i+1 for i,K in enumerate(bases(8))};nv=len(M);H={};T={}
 Fives=list(itertools.combinations(range(8),5))
 for K in Fives:
  for E in itertools.combinations(K,2):
   nv+=1;H[(K,E)]=nv
 for K in itertools.combinations(range(8),3):
  for s in itertools.product((-1,1),repeat=3):
   nv+=1;T[(K,s)]=nv
 assert nv==1078
 D={}
 def put(c,tag):
  c=frozenset(c);assert not any(-x in c for x in c)
  D.setdefault(c,tag)
 # Cover: every five signed labels contains a cap triple.
 for F in itertools.combinations(range(16),5):
  g=set(F);put([v for (K,s),v in T.items() if all(2*i+(h<0) in g for i,h in zip(K,s))],'cover')
 # Heavy pair means strictly above half the circuit mass; no disjoint heavy pairs.
 for K in Fives:
  for a,b in itertools.combinations(list(itertools.combinations(K,2)),2):
   if not set(a)&set(b):put([-H[(K,a)],-H[(K,b)]],'heavy')
 # Exact signed-majority theorem implies the necessary constraints on each true cap.
 for (I,s),v in T.items():
  for K in Fives:
   J=tuple(i for i in I if i in K)
   if len(J)<2:continue
   W=tuple(i for i in K if i not in J)
   heavy=H[(K,W)] if len(J)==3 else -H[(K,J)]
   V=[M[tuple(i for i in K if i!=j)] for j in J]
   for ss in itertools.product((-1,1),repeat=len(J)):
    relative={ss[k]*(-1 if K.index(j)%2 else 1)*s[I.index(j)] for k,j in enumerate(J)}
    if len(relative)==1:put([-v,heavy]+[-w*a for w,a in zip(V,ss)],'kernel')
 # Direct truth-table GP sign necessities for all eight columns.
 for X in gp_sets(8):
  V=[M[tuple(sorted(K))] for K in X]
  for ss in itertools.product((-1,1),repeat=6):
   p=[a*parity(K) for a,K in zip(ss,X)]
   if p[0]*p[1]==-p[2]*p[3]==p[4]*p[5]:
    put([-v*a for v,a in zip(V,ss)],'GP')
 # Gauge units, valid for each normalized prefix and reorientation of last column.
 put([M[(0,1,2,3)]],'norm')
 for j in range(4,8):put([M[(1,2,3,j)]],'norm')
 return D,M,nv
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
 cert=json.load(gzip.open(os.path.join(DIR,'cert.json.gz'),'rt'))
 levels,reps=cover_signs(cert['classes']);print(json.dumps({'levels':levels}),flush=True)
 D,M,nv=semantic();R=[]
 for i,o in enumerate(cert['proofs']):
  m=reps[i];assert m==o['rep'];S=decode(7,m)
  units={frozenset([M[K]*v]) for K,v in S.items()}
  head,C=read_cnf(o['cnf']);assert head[0]==nv
  counts={x:0 for x in ('cover','heavy','kernel','GP','norm','prefix')}
  for c in C:
   t=frozenset(c);assert len(t)==len(c) and not any(-x in t for x in t)
   if t in D:counts[D[t]]+=1
   else:
    assert t in units,('unjustified clause',c);counts['prefix']+=1
  assert counts['GP']==0
  v=lrat_check(C,o['lrat']);r={'i':i,'rep':m,'clauses':len(C),'semantic':counts,'proof':v}
  if 'expected' in o:assert r==o['expected']
  R.append(r);print(json.dumps(r),flush=True)
 q={'MATCH':True,'classes':len(reps),'allNecessaryClauseTypes':{x:sum(t==x for t in D.values()) for x in set(D.values())},'coreCount':sum(x['clauses'] for x in R),'semantic':{k:sum(x['semantic'][k] for x in R) for k in R[0]['semantic']},'RUPAdditions':sum(x['proof']['adds'] for x in R),'RUPHints':sum(x['proof']['hints'] for x in R),'RUPliterals':sum(x['proof']['literals'] for x in R)}
 # Deterministic print ordering independent of hash seed.
 q['allNecessaryClauseTypes']=dict(sorted(q['allNecessaryClauseTypes'].items()))
 if 'summary' in cert:assert q==cert['summary']
 print(json.dumps(q),flush=True)
