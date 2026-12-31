
import itertools,math,json,gzip,base64,hashlib,collections,random,time
from fractions import Fraction as F
from functools import cmp_to_key
from fractions import Fraction as F
from functools import cmp_to_key
C=itertools.combinations
def det(A):
 X=[list(r)for r in A];n=len(X);sg=1;last=1
 for j in range(n-1):
  ii=next((i for i in range(j,n)if X[i][j]),-1)
  if ii<0:return 0
  if ii!=j:X[j],X[ii]=X[ii],X[j];sg=-sg
  a=X[j][j]
  for i in range(j+1,n):
   b=X[i][j]
   for k in range(j+1,n):
    z=a*X[i][k]-b*X[j][k];q,r=divmod(z,last);assert not r;X[i][k]=q
   X[i][j]=0
  last=a
 return sg*X[n-1][n-1]
def actual(Y):
 V=tuple(range(len(Y)));D={J:det([Y[i]for i in J])for J in C(V,5)}
 assert all(D.values())
 assert all(r[0]>0 and sum(x*x for x in r[1:])==r[0]*r[0]for r in Y)
 def sg(J):return (D[tuple(sorted(J))]>0)^(sum(a>b for i,a in enumerate(J)for b in J[i+1:])&1)
 Q={J for J in C(V,4)if len({sg(J+(x,))for x in V if x not in J})==1}
 E={e for q in Q for e in C(q,2)};T={t for q in Q for t in C(q,3)}
 assert len(Q)==len(E)-len(V)
 incidence=collections.defaultdict(list)
 for q in Q:
  for t in C(q,3):incidence[t].append(q)
 assert all(len(q)==2 for q in incidence.values())
 return E,T,Q,incidence,len(D)
def order_cycle(e,T,Q):
 X={x for t in T if set(e)<=set(t)for x in t if x not in e}
 adj={x:set()for x in X}
 for q in Q:
  if not set(e)<=set(q):continue
  a,b=[x for x in q if x not in e];adj[a].add(b);adj[b].add(a)
 assert len(X)>=3 and all(len(x)==2 for x in adj.values())
 a=min(X);O=[a,min(adj[a])]
 while True:
  x=next(y for y in adj[O[-1]]if y!=O[-2])
  if x==a:break
  assert x not in O;O.append(x)
 assert set(O)==X
 return O
def canon_cycle(O):
 if not O:return ()
 i=O.index(min(O));z=tuple(O[i:]+O[:i]);return min(z,z[:1]+z[:0:-1])


def project(Y,S):
 P=[[F(x,r[0])for x in r[1:]]for r in Y]
 a,b,c=S;u=[x-y for x,y in zip(P[b],P[a])];v=[x-y for x,y in zip(P[c],P[a])]
 i,j=next((i,j)for i,j in C(range(4),2)if u[i]*v[j]!=u[j]*v[i]);d=u[i]*v[j]-u[j]*v[i]
 Z={}
 for x in range(len(Y)):
  if x in S:continue
  w=[q-t for q,t in zip(P[x],P[a])]
  al=w[i]*v[j]-w[j]*v[i];be=u[i]*w[j]-u[j]*w[i]
  r=[d*w[k]-al*u[k]-be*v[k]for k in range(4)if k not in (i,j)];den=math.lcm(*[q.denominator for q in r]);Z[x]=tuple(int(den*q)for q in r)
 return Z
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def angular(Z):
 def half(x):return int(x[1]<0 or x[1]==0 and x[0]<0)
 def cmp(i,j):
  a,b=Z[i],Z[j];x,y=half(a),half(b)
  if x!=y:return -1 if x<y else 1
  d=cross(a,b);assert d;return -1 if d>0 else 1
 return sorted(Z,key=cmp_to_key(cmp))

def test_overlap(Y,idx):
 V=set(range(len(Y)));E,T,Q,I,nd=actual(Y);deg={v:sum(v in e for e in E)for v in V}
 tight={e:tuple(order_cycle(e,T,Q))for e in E if len(order_cycle(e,T,Q))==3};TQ={e:tuple(sorted(s))for e,s in tight.items()}
 H={e:set()for e in TQ};S0={};ct=collections.Counter()
 # Complete actual Radon circuit catalogue once, supports for all 3+3 sides.
 SUP=collections.defaultdict(list);RAD={}
 for J in C(sorted(V),6):
  z=[(-1)**i*det([Y[x]for x in J if x!=v])for i,v in enumerate(J)]
  assert all(z);a=frozenset(v for v,w in zip(J,z)if w>0);b=frozenset(J)^a;assert len(a)>=2 and len(b)>=2;RAD[J]=(a,b)
  if len(a)==3:
   SUP[tuple(sorted(a))].append(b);SUP[tuple(sorted(b))].append(a)
 cores={S:set.intersection(*(set(x)for x in ss))for S,ss in SUP.items()if ss}
 for F0 in Q:
  L=[e for e in C(F0,2)if e in H]
  for e,f in C(L,2):
   W=set(e)&set(f)
   if W:
    a=next(iter(W));assert deg[a]==4;ct['adjacent_tight_pairs']=ct.get('adjacent_tight_pairs',0)+1
    continue
   S=set(TQ[e]);T1=set(TQ[f]);assert set(f)<=S and set(e)<=T1 and not S&T1
   J=tuple(sorted(S|T1));a,b=RAD[J]
   assert {frozenset(S),frozenset(T1)}=={a,b};ct['complement_shared_radon']+=1
   H[e].add(f);H[f].add(e)
   u=cores[tuple(sorted(S))];v=cores[tuple(sorted(T1))]
   ct['overlap_max_core_count_'+str(int(set(e)==u)+int(set(f)==v))]+=1
 assert all(len(x)<=3 for x in H.values())
 for e,S in TQ.items():
  gap=None
  if S not in T:
   pages={v for v in V-set(S)if all(tuple(sorted((v,*ab)))in T for ab in C(S,2))}
   if pages==set(e):
    Z=project(Y,S);O=angular(Z);p,q=e
    if O[(O.index(q)+1)%len(O)]==p:p,q=q,p
    assert O[(O.index(p)+1)%len(O)]==q and cross(Z[p],Z[q])>0
    gap=(Z,p,q);ct['exact_empty_gap_cases']+=1
  for x in V-set(e)-set(S):
   J=tuple(sorted((*e,*S,x)));a,b=RAD[J]
   if frozenset(S) in (a,b):
    assert frozenset((*e,x))in(a,b);ct['tight_local33']+=1
   else:
    p,q=e;assert frozenset((x,p))in(a,b)or frozenset((x,q))in(a,b);ct['tight_local24']+=1
    assert not all(tuple(sorted((x,y)))in E for y in e)
   if gap is not None:
    Z,p,q=gap;w=tuple(-z for z in Z[x]);assert (frozenset(S)in (a,b))==(cross(Z[p],w)>0 and cross(w,Z[q])>0);ct['exact_gap33_checks']+=1
   if all(tuple(sorted((x,y)))in E for y in e):
    assert frozenset(S)in (a,b);ct['tight_common_neighbor33']+=1
  ct['tight_edges']+=1
 cycles4=set()
 # all ordered paths of length up to4 and check closures.
 for a in sorted(H):
  for b in H[a]:
   for c in H[b]-{a}:
    assert a not in H[c]
    for d in H[c]-{a,b}:
     if a in H[d]:
      cycles4.add((a,b,c,d))
     for e in H[d]-{a,b,c}:assert a not in H[e]
 # canonical cycles without duplicate rotations
 cc=set()
 for a,b,c,d in cycles4:
  seq=(a,b,c,d);i=seq.index(min(seq));z=seq[i:]+seq[:i];cc.add(min(z,z[:1]+z[:0:-1]))
 owners=set()
 for a,b,c,d in cc:
  A=set(a)|set(c);B=set(b)|set(d);assert len(A)==len(B)==3 and not A&B
  x=next(iter(set(a)&set(c)));y=next(iter(set(b)&set(d)))
  assert deg[x]==deg[y]==5 and tuple(sorted((x,y)))in E
  k=tuple(sorted((x,y)));assert k not in owners;owners.add(k)
  ct['cycles4']+=1
  for e in C(sorted(A),2):
   for f in C(sorted(B),2):
    if x in e or y in f:assert tuple(sorted(e+f))in Q
 assert 2*sum(map(len,H.values()))%2==0
 if min(deg.values())>=5:
  assert 3*len(TQ)<=2*len(Q);ct['min5_capacity_checked']+=1
  z=2*len(Q)-3*len(TQ);bad=[t for t in T if all(e not in TQ for e in C(t,2))];assert len(bad)==z
  Gbad={q:set()for q in Q}
  for t in bad:
   a,b=I[t];Gbad[a].add(b);Gbad[b].add(a)
  assert all(len(b)%2==0 for b in Gbad.values())
  for a,U in Gbad.items():
   for b in U:assert not (Gbad[b]&U)
  rem=sum((2*d-4)%3 for d in deg.values());assert 2*z>=rem
  for v,d in deg.items():assert 3*sum(v in e for e in TQ)<=2*d-4
  ct['true_tight_deficit']=z;ct['mod3_remainders']=rem;ct['bad_dual_checked']=len(bad)
 if min(deg.values())>=5 and not any(deg[a]==deg[b]==5 for a,b in E):
  assert not cc;ct['min5_no_adj5_girth6']+=1
 return dict(bank=idx,vertices=len(Y),determinants=nd,facets=len(Q),edges=len(E),**dict(ct))
def sphere_stock(X):
 Y=[]
 for z,a in zip(X['Z'],X['radial']):
  w=[a*v for v in z];s=sum(v*v for v in w);Y.append((1+s,*[2*v for v in w],s-1))
 return Y+[(1,0,0,0,1),(1,0,0,0,-1)]



from pathlib import Path
import sys
p=Path(sys.argv[1] if len(sys.argv)>1 else 'manifest.json');M=json.loads(p.read_text());root=p.parent
def get(f,n,h):
 raw=gzip.decompress(base64.b64decode((root/f).read_text().strip()));assert len(raw)==n and hashlib.sha256(raw).hexdigest()==h;return raw
raw=get(M['physical_file'],M['physical_bytes'],M['physical_sha256']);real=json.loads(get(M['joins_file'],M['joins_bytes'],M['joins_sha256']));J=json.loads(get(M['join3_file'],M['join3_bytes'],M['join3_sha256']))
R=[test_overlap(sphere_stock(X),i)for i,X in enumerate(json.loads(raw))]+[test_overlap(X['Y'],52+i)for i,X in enumerate(real)]+[test_overlap(J,58)]
T=collections.Counter()
for z in R:
 for k,x in z.items():
  if isinstance(x,int)and k not in ('bank','vertices'):T[k]+=x
S=(json.dumps(R,sort_keys=True,separators=(',',':'))+'\n').encode();assert S==get(M['replay_file'],M['replay_bytes'],M['replay_sha256'])
print("VERIFIED",len(R),hashlib.sha256(S).hexdigest(),dict(sorted(T.items())),flush=True)
# Independent 5-cycle Johnson pattern/orientation check (also in earlier maximal-star packet).
def pc(x):return x.bit_count()
def bits0(x):return [i for i in range(10)if x>>i&1]
cnt=collections.Counter();bad=0
def ck(fs):
 global bad
 co=fs[0];u=0
 for f in fs:co&=f;u|=f
 k=(pc(co),pc(u));cnt[k]+=1
 if k==(2,7):return
 assert k==(1,6)
 ts=[bits0(f^co)for f in fs];E=collections.defaultdict(list)
 for i,t in enumerate(ts):
  for a,b in zip(t,t[1:]+t[:1]):E[tuple(sorted((a,b)))].append((i,1 if a<b else-1))
 assert len(E)==10 and all(len(z)in(1,2)for z in E.values())
 assert not any(all(len(z)==1 or z[0][1]*sg[z[0][0]]==-z[1][1]*sg[z[1][0]] for z in E.values())for sg in itertools.product((-1,1),repeat=5))
 bad+=1
def rec(fs,n):
 f=fs[-1]
 if len(fs)==5:
  if pc(f&15)==3:ck(fs)
  return
 for a in bits0(f):
  for b in range(n+1):
   if f>>b&1:continue
   z=f^(1<<a)^(1<<b)
   if z in fs:continue
   if any(pc(w&z)==3 and not(len(fs)==4 and i==0)for i,w in enumerate(fs[:-1])):continue
   rec(fs+[z],max(n,b+1))
rec([15],4)
assert cnt=={(1,6):24,(2,7):12}and bad==24
print("C5_PATTERNS_VERIFIED",dict(cnt),bad,flush=True)
