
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
 if min(deg.values())>=5 and not any(deg[a]==deg[b]==5 for a,b in E):
  assert not cc;ct['min5_no_adj5_girth6']+=1
 return dict(bank=idx,vertices=len(Y),determinants=nd,facets=len(Q),edges=len(E),**dict(ct))
def sphere_stock(X):
 Y=[]
 for z,a in zip(X['Z'],X['radial']):
  w=[a*v for v in z];s=sum(v*v for v in w);Y.append((1+s,*[2*v for v in w],s-1))
 return Y+[(1,0,0,0,1),(1,0,0,0,-1)]


def join3():
 rng=random.Random(41011);den=10**6
 y=[[math.cos(.197+2*math.pi*i/3),math.sin(.197+2*math.pi*i/3),0,0]for i in range(3)]+[[0,0,math.cos(.129+2*math.pi*i/3),math.sin(.129+2*math.pi*i/3)]for i in range(3)]
 for trial in range(100):
  X=[]
  for a,b,c,d in y:
   x=[round(den*w/(1-d))+rng.randrange(-5,6)for w in (a,b,c)];ss=sum(t*t for t in x);X.append((den*den+ss,*[2*den*t for t in x],ss-den*den))
  if any(det([X[i]for i in J])==0 for J in C(range(6),5)):continue
  E,T,Q,I,nd=actual(X);assert Q=={tuple(sorted((*a,*b)))for a in C(range(3),2)for b in C(range(3,6),2)}
  return X
 raise AssertionError
raw=gzip.decompress(base64.b64decode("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"));real=json.loads(gzip.decompress(base64.b64decode("H4sIAAAAAAACA31Xu44jRwzM/Rkbj4Dmm31/Yiw2cGjATgxnxv27q2f6NZL2FNyepGI3hywWS5//ffz+8ePzk0t7mVqpWQ+qTsJ6flYOqaTq/U32vx36dXxSxSvdi4Xa8SBBdEeXg6xwEvd3j3EKUFKVzRB/fcmB00QBUXLJiUvAcmQywju4BXM1DidnFTkeOuNGAoxvuYzPd3SL1hJFqphrwb0HAufNUqpr2DxHcoe2547AwUbGVcqxkntQWAjPZ0YG1TQ1cFcLK0UpKB1lqSvjmTA+pRxvHrVaooBCGfT1dXz8/fFDj49///nzj78+ftDPo7fv6kENL6q9fSXftW8rEEs1o9HAKnhAZhoNzFsD9an7D3fiiLpFW1LS1T7VW/tilWKFK9D13sCSqxzfN65ku5SiFDc8s6IDvuJGgkymtG4mPMaGxwmSEvifO9piB7/w5iHiCVqPA3b4mUCaaQUnWvgKW/HpZNs79MAKelv5DC9WQmuwR9xuHfkDjPMnCxRhGBFhKZ0F9oYF11O0gptGH2LeWLDIPG65oHMIQ8hNonMgb0M8TxopdvAM9iKR1ClgdwokP93cwYMAWYIwIrSGKG/zmxsNBrbFekFd1DnaY2/8uvUDjz3jdQ/ACRU1DU7BTFbbRng2xGqblPnMO3xqgDdM7M3nuxboTQswmrj20gKp1ZFdBbHXbC4NAmHLYgHSQxsrSucnBdFRkkw5x/Z5AjwcKjmPTEiQE3kb2otB/p2OQPdY2OliEO0M8leei+EiWUoQTQ+9dg6tCTx1xF8WAUMXXWjtAcZkVe5C8rQHyvOUX+DBIotGD/VdaDYaUe40GuCWuEAWUNgsmPLcuDe6jrKhQ1NLdnSTEhaHWpRS8XVbIqv7rXijZqhg2YEt6wodc5AIFd/EddElQK1Z8x3cskadrcip+k0wT9qmGM/WAK5oYWn8uzYPypA4EeO5ajRbgS0V600Ftdt5cpWIQCa0AztC7HgOxTdNkAfXuED6KuTXrXMtfrGzrO2CvrN8V6s309ieBZuGJ13gFaQmvbUd8kYOLvgMT0wnJrRrlv/adXTwYBtWAahfVjU6y6pvLBugJjWYcbWqqKLHYub4axmic9/EDp5OxRkrrC2B1T29+xW5+5UZgCOgFRSCf7mW+qoX+AByLtP07eihdEIFKZ0u7Tn6FLriu9Bhf2KJedcqPEwqBhbS8BIML1SWSCYqD1sVkacudMPEeIG2s5W6+aV48kuB10VbxqxI87UUfKwba8LKTXog9epVoZCcnbD57XoFY1u2fb3eCKtPqXXolEZrCzYmWf0mjc+i88DO9+S67de2+Mp7ZVy+qcOmtUqVdMzsm+V47dadrgONaOiyNOY0+tbjmW5QzFyriXdse9xEyRlsVrnbo9l58BJzPKdyhzeqnoay+avmMkM2IV9aoImJYuP5iwRBtAe1RMBBbwyR9uPmjdt+BFZxrVMfdMe3KhgMgON7WAA67gYRd5BNY7MDz+JjmNoUkKDjrz+AGPa7TF+xg1vaiokIheTC+B+vSRO8qU7+PAwoFAJieCojfAEmVR00OL3c89Z8wHnSMuXYoJ4mnOZyjhuSMKyVJibH7mVYdPekCYnCcgFpruVCzQg0iXQ7FlHYiNbPOewQWAtlZ7lctAaAUfCTp2436VTByKXKaU3NoEeXcWwmMCGwuH9v7Sb2Atdcl5PDUjrtW4U0XFNOMsdcfn799j+Pk8mCDQ8AAA==")));J=join3()
R=[test_overlap(sphere_stock(X),i)for i,X in enumerate(json.loads(raw))]+[test_overlap(X['Y'],52+i)for i,X in enumerate(real)]+[test_overlap(J,58)]
assert R[-1]['cycles4']==9 and R[-1]['complement_shared_radon']==9
T=collections.Counter()
for z in R:
 for k,x in z.items():
  if isinstance(x,int)and k not in ('bank','vertices'):T[k]+=x
S=(json.dumps(R,sort_keys=True,separators=(',',':'))+'\n').encode();JJ=(json.dumps(J,separators=(',',':'))+'\n').encode()
print("TOTAL",dict(sorted(T.items())),flush=True);print("JOIN",len(JJ),hashlib.sha256(JJ).hexdigest(),base64.b64encode(gzip.compress(JJ,mtime=0)).decode(),flush=True);print("REPLAY",len(S),hashlib.sha256(S).hexdigest(),base64.b64encode(gzip.compress(S,mtime=0)).decode(),flush=True)
