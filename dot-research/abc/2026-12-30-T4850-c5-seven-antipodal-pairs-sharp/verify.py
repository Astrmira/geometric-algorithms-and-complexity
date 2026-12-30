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

def semantic(m):
 S=decode(7,m);Fives=list(itertools.combinations(range(7),5));H={};T={};nv=0
 for K in Fives:
  for E in itertools.combinations(K,2):nv+=1;H[(K,E)]=nv
 for K in itertools.combinations(range(7),3):
  for s in itertools.product((-1,1),repeat=3):nv+=1;T[(K,s)]=nv
 assert nv==490
 D={}
 def put(c,t):
  q=frozenset(c);assert len(q)==len(c) and not any(-x in q for x in q);D.setdefault(q,t)
 for F in itertools.combinations(range(14),5):
  L=set(F);put([v for (K,s),v in T.items() if all(2*i+(h<0) in L for i,h in zip(K,s))],'cover')
 for K in Fives:
  for a,b in itertools.combinations(list(itertools.combinations(K,2)),2):
   if not set(a)&set(b):put([-H[(K,a)],-H[(K,b)]],'heavy')
 for (I,s),v in T.items():
  for K in Fives:
   J=tuple(i for i in I if i in K)
   if len(J)<2:continue
   relative={S[tuple(x for x in K if x!=j)]*(-1 if K.index(j)%2 else 1)*s[I.index(j)] for j in J}
   if len(relative)!=1:continue
   W=tuple(i for i in K if i not in J)
   put([-v,H[(K,W)] if len(J)==3 else -H[(K,J)]],'kernel')
 return D,H,T,nv
def exact_weight_cert(H,cert):
 M={K:i for i,K in enumerate(bases(7))};rev={v:(K,E) for (K,E),v in H.items()}
 R=[0]*len(M);b=0;L=[];keys=set();n=0
 for key,y in cert['cert']:
  assert isinstance(y,int) and y>0;n+=1
  if isinstance(key,list):
   assert len(key)==2 and key[0]=='positive' and isinstance(key[1],int) and 0<=key[1]<len(M)
   R[key[1]]+=y;b+=y
  else:
   assert isinstance(key,int) and abs(key) in rev
   K,E=rev[abs(key)]
   for i in K:R[M[tuple(j for j in K if j!=i)]]+=y*(1 if i in E else -1)*sign(key)
   b+=y*(key>0);L.append(-key)
  kk=tuple(key) if isinstance(key,list) else key
  assert kk not in keys;keys.add(kk)
 assert R==[0]*len(M) and b>0
 assert set(L)==set(cert['clause']) and len(L)==len(cert['clause'])
 return frozenset(L),{'terms':n,'rhs':b}
def local_sat_control(m,row,H,T,D):
 # The old abstract trace assignment is valid with minimal required heavy bits,
 # illustrating why the common weights are not redundant in this relaxation.
 V={v for (K,s),v in T.items() if mask(2*i+(h<0) for i,h in zip(K,s)) in set(row['trace'])}
 heavy=set()
 for c,t in D.items():
  if t!='kernel':continue
  a=next(x for x in c if abs(x)>len(H));b=next(x for x in c if abs(x)<=len(H))
  if -a in V and b>0:heavy.add(b)
 Y=V|heavy
 assert all(any((v>0)==(abs(v) in Y) for v in c) for c in D)
 return {'trueAbstractTriples':len(V),'requiredHeavy':len(heavy)}
def sharp_stock(o):
 P=o['P'];U=P[::2];n=len(P);m=len(U);assert n==12 and m==6 and len(set(map(tuple,P)))==n
 assert all(P[2*i+1]==[-x for x in p] for i,p in enumerate(U))
 D=math.isqrt(sum(x*x for x in P[0]));assert all(sum(x*x for x in p)==D*D for p in P)
 assert all(det([U[i] for i in K]) for K in itertools.combinations(range(m),4))
 T,sup=strict_bank([p+[1] for p in P],ins=n);assert T==o['T']
 # Independently derive via exact signed nullspace circuits.
 A=set();nc=0
 for K in itertools.combinations(range(m),5):
  lam=[0]*m
  for j,i in enumerate(K):lam[i]=(-1 if j%2 else 1)*det([U[v] for v in K if v!=i])
  assert all(sum(lam[i]*U[i][k] for i in range(m))==0 for k in range(4));nc+=1
  for I in itertools.combinations(range(m),3):
   if 2*sum(abs(lam[i]) for i in I)<sum(map(abs,lam)):continue
   for q in (-1,1):
    for s in itertools.product((-1,1),repeat=3):
     if all(lam[i]*q*h>=0 for i,h in zip(I,s)):A.add(mask(2*i+(h<0) for i,h in zip(I,s)))
 B={mask(K) for K in itertools.combinations(range(n),3) if len({i//2 for i in K})<3}
 assert set(T)=={mask(K) for K in itertools.combinations(range(n),3)}-A-B
 safe=[mask(K) for K in itertools.combinations(range(n),5) if not any(t&mask(K)==t for t in T)]
 assert len(safe)==0
 # Include distinct physical ordinary-ball check, not a sharp ordinary-ball assertion.
 R=[]
 for p in P:
  a=D-p[3];assert a>0
  R.append([p[i]*a for i in range(3)]+[-sum(x*x for x in p[:3]),a*a])
 BT,bsup=strict_bank(R+[[0,0,0,-1,0]],ins=n)
 CP,csup=strict_bank([p+[D] for p in P]+[[0,0,0,D,D]],ins=n);assert BT==CP and set(BT)<=set(T)
 bs=sum(not any(t&mask(K)==t for t in BT) for K in itertools.combinations(range(n),5))
 return {'n':n,'unsignedTriples':len(T),'safe5':len(safe),'literalCircuits':nc,'unsignedTripleComparisons':math.comb(n,3),'unsignedFiveComparisons':math.comb(n,5),'ordinaryTriples':len(BT),'ordinarySafe5':bs,'supports':[sup,bsup,csup]}
def alternate_pole(o,pole):
 P=o['P'];D=math.isqrt(sum(x*x for x in P[0]));q=pole['pole'];d=pole['den'];assert d>0 and sum(x*x for x in q)==d*d
 assert all(any(x*d!=D*z for x,z in zip(p,q)) for p in P)
 T,sp=strict_bank([p+[D] for p in P]+[q+[d]],ins=12);assert T==pole['T'] and set(T)<=set(o['T'])
 v=[q[i]-(d if i==3 else 0) for i in range(4)];a=sum(x*x for x in v);assert a>0
 def H(p):return [a*p[i]-2*v[i]*sum(x*y for x,y in zip(p,v)) for i in range(4)]
 assert H(q)==[0,0,0,a*d]
 N=D*a;X=[H(p) for p in P];assert all(sum(z*z for z in p)==N*N for p in X)
 R=[]
 for p in X:
  b=N-p[3];assert b>0
  R.append([p[i]*b for i in range(3)]+[-sum(x*x for x in p[:3]),b*b])
 B,sb=strict_bank(R+[[0,0,0,-1,0]],ins=12)
 assert B==T and len(B)==88
 safe=sum(not any(t&mask(K)==t for t in B) for K in itertools.combinations(range(12),5));assert safe==0
 return {'ordinaryTriples':len(B),'ordinarySafe5':safe,'supports':[sp,sb],'spherePoleDenominator':d}
if __name__=='__main__':
 cert=json.load(gzip.open(os.path.join(DIR,'cert.json.gz'),'rt'))
 lev,reps=cover_signs(cert['classes']);print(json.dumps({'levels':lev}),flush=True)
 result=[];W=[]
 for i,o in enumerate(cert['proofs']):
  m=reps[i];assert m==o['rep'];D,H,T,nv=semantic(m)
  if i==2:
   ab=local_sat_control(m,cert['localSAT'],H,T,D);print(json.dumps({'abstractControl':ab}),flush=True)
   for x in cert['weight']:
    c,z=exact_weight_cert(H,x);assert c not in D;D[c]='weight';W.append(z)
  hd,C=read_cnf(o['cnf']);assert hd[0]==nv
  counts={x:0 for x in ('cover','heavy','kernel','weight')}
  for c in C:
   q=frozenset(c);assert len(c)==len(q) and q in D;counts[D[q]]+=1
  r={'i':i,'rep':m,'core':len(C),'semantic':counts,'RUP':lrat_check(C,o['lrat'])}
  if 'expected' in o:assert r==o['expected']
  result.append(r);print(json.dumps(r),flush=True)
 sharp=sharp_stock(cert['sharp']);print(json.dumps({'sharp':sharp}),flush=True)
 p=alternate_pole(cert['sharp'],cert['sharpPole']);print(json.dumps({'sharpPole':p}),flush=True)
 q={'MATCH':True,'classes':len(reps),'weightCertificates':W,'coreClauses':sum(r['core'] for r in result),'semantic':{k:sum(r['semantic'][k] for r in result) for k in result[0]['semantic']},'RUPAdditions':sum(r['RUP']['adds'] for r in result),'RUPHints':sum(r['RUP']['hints'] for r in result),'RUPliterals':sum(r['RUP']['literals'] for r in result)}
 if 'summary' in cert:assert q==cert['summary']
 print(json.dumps(q),flush=True)
