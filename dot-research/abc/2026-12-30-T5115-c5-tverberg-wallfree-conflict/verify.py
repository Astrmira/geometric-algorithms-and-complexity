import itertools,math,json,gzip,os
from fractions import Fraction as Q
from geometry import partition,det,mask,strict_bank
assert __debug__
DIR=os.path.dirname(os.path.abspath(__file__))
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


def one(P,B,stock,o):
    data,T,c=partition(P,B); assert T==stock or sorted(T)==stock
    F=set(mask(K) for K in B if len(K)<5)
    V=[[x-y for x,y in zip(p,c)] for p in P]
    D=tuple(tuple(int(x*math.lcm(*(a.denominator for a in v))) for x in v) for v in V)
    M={}
    for J in itertools.combinations(range(16),4):
        z=det([D[i] for i in J]);f=mask(J)
        assert bool(z)==(not any(f&g==g for g in F))
        M[J]=sign(z)
    allowed=[]
    for J in itertools.combinations(range(16),3):
        t=mask(J)
        if not any(t&g==g for g in F):allowed.append(t)
    idx={t:i+1 for i,t in enumerate(allowed)}
    Cross=set();t23=0
    # Independently inspect each circuit itself and all opposite triple completions.
    for J in itertools.combinations(range(16),5):
        f=mask(J)
        if any(f&g==g for g in F):continue
        lam=[(-1 if j%2 else 1)*det([D[i] for i in J if i!=v]) for j,v in enumerate(J)]
        assert all(lam) and all(sum(lam[j]*D[i][k] for j,i in enumerate(J))==0 for k in range(4))
        A=mask(i for i,l in zip(J,lam) if l>0);B=f^A
        if sorted((A.bit_count(),B.bit_count()))!=[2,3]:continue
        t23+=1
        if A.bit_count()==3:A,B=B,A
        if B not in idx:continue
        for k in range(16):
            if f>>k&1:continue
            t=A|1<<k
            if t in idx:Cross.add(frozenset((t,B)))
    S=set(T);assert all(not e<=S for e in Cross)
    covers=set()
    for J in itertools.combinations(range(16),5):
        f=mask(J);covers.add(frozenset(idx[t] for t in allowed if f&t==t))
    # Every retained CNF clause is one geometric necessity (no auxiliary vars).
    head,C=read_cnf(o['cnf']);assert head[0]==len(allowed)
    nc=0;ng=0
    for c0 in C:
        assert len(c0)==len(set(c0))
        if all(v>0 for v in c0):
            assert frozenset(c0) in covers;nc+=1
        else:
            assert len(c0)==2 and all(v<0 for v in c0)
            S0=frozenset(allowed[-v-1] for v in c0)
            assert S0 in Cross;ng+=1
    pr=lrat_check(C,o['lrat'])
    return dict(sizes=data['sizes'],allowed=len(allowed),mixed23=t23,crossingPairs=len(Cross),core=len(C),cover=nc,conflict=ng,RUP=pr)
if __name__=='__main__':
    z=json.load(open(os.path.join(DIR,'input.json')));K=z['physicalScale'];R=[[2*K*x for x in p]+[sum(x*x for x in p)-K*K,sum(x*x for x in p)+K*K] for p in z['P']]
    P=[[Q(r[j],r[4]) for j in range(4)] for r in R];assert len(P)==16 and all(sum(x*x for x in p)==1 for p in P)
    T,sup=strict_bank(R);assert len(T)==208
    A=json.load(gzip.open(os.path.join(DIR,'cert.json.gz'),'rt'));results=[]
    for B,o in zip(z['partitions'],A):
        q=one(P,B,T,o);results.append(q);print(json.dumps(q),flush=True)
    print(json.dumps(dict(MATCH=True,types=len(results),core=sum(q['core'] for q in results),adds=sum(q['RUP']['adds'] for q in results),hints=sum(q['RUP']['hints'] for q in results),actualCaps=len(T))),flush=True)
