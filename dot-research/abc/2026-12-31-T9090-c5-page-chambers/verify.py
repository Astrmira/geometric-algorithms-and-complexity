
import itertools,math,json,gzip,base64,hashlib,collections,random,time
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
def test(Y,idx,expected=None):
 V=set(range(len(Y)));E,T,Q,I,nd=actual(Y)
 if expected is not None:assert Q==expected
 ct=collections.Counter();H=collections.Counter();ch=collections.Counter()
 for S in sorted(C(sorted(V),3)):
  if S in T or any(e not in E for e in C(S,2)):continue
  L={v for v in V-set(S)if all(tuple(sorted((v,*ab)))in T for ab in C(S,2))}
  H[len(L)]+=1;ct['missing_triangles']+=1
  if len(L)<2:continue
  m=len(L);ct['paged_triangles']+=1
  O0=canon_cycle([v for v in order_cycle(S[:2],T,Q)if v in L])
  for e in C(S,2):
   assert canon_cycle([v for v in order_cycle(e,T,Q)if v in L])==O0;ct['edge_link_orders']+=1
  X={tuple(sorted((v,*e)))for v in L for e in C(S,2)}
  # Complement components through tetra dual adjacency excluding exactly page triangles.
  adj={q:set()for q in Q}
  for t,(q,w)in I.items():
   if t not in X:adj[q].add(w);adj[w].add(q)
  parts=[];where={};left=set(Q)
  while left:
   a=min(left);st=[a];p={a};left.remove(a)
   while st:
    a=st.pop()
    for b in adj[a]:
     if b in left:left.remove(b);p.add(b);st.append(b)
   i=len(parts);parts.append(p)
   for q in p:where[q]=i
  assert len(parts)==m;ct['chambers']+=m
  bd=[set()for p in parts]
  for t in X:
   q,w=I[t];a,b=where[q],where[w];assert a!=b
   v=next(x for x in t if x not in S);bd[a].add(v);bd[b].add(v)
  assert all(len(z)==2 for z in bd)
  if m>=3:
   assert {tuple(sorted(z))for z in bd}=={tuple(sorted((O0[i],O0[(i+1)%m])))for i in range(m)}
  else:assert all(z==L for z in bd)
  own={};OUT=V-set(S)-L;z=[set()for p in parts]
  for x in OUT:
   a={where[q]for q in Q if x in q};assert len(a)==1;i=next(iter(a));own[x]=i;z[i].add(x)
  for x,y in C(sorted(L),2):
   if not any({x,y}==s for s in bd):assert (x,y)not in E
   ct['page_pair_checks']+=1
  for x,y in C(sorted(OUT),2):
   if own[x]!=own[y]:assert (x,y)not in E;ct['cross_chamber_nonedges']+=1
  for x in OUT:
   for v in L:
    if v not in bd[own[x]]:assert tuple(sorted((x,v)))not in E;ct['outsider_page_nonedges']+=1
  for i,p in enumerate(parts):
   ch[len(z[i])]+=1
   if not z[i]:
    assert p=={tuple(sorted((*e,*bd[i])))for e in C(S,2)};ct['empty_exact_chambers']+=1
 return dict(bank=idx,vertices=len(Y),determinants=nd,edges=len(E),facets=len(Q),pages=dict(sorted(H.items())),chamber_sizes=dict(sorted(ch.items())),**dict(ct))
def sphere_stock(X):
 Y=[]
 for z,a in zip(X['Z'],X['radial']):
  w=[a*v for v in z];s=sum(v*v for v in w);Y.append((1+s,*[2*v for v in w],s-1))
 return Y+[(1,0,0,0,1),(1,0,0,0,-1)]

from pathlib import Path
from fractions import Fraction as F
import sys
def introw(r):
 d=math.lcm(*(F(x).denominator for x in r))
 return tuple(int(d*x)for x in r)
def check_chart(Y):
 for i in range(10000):
  p=(11+i,17+i*i,23+i*i*i);ss=sum(t*t for t in p);pole=(1+ss,*[2*t for t in p],ss-1)
  if all(det([Y[j]for j in J]+[pole])for J in C(range(len(Y)),4)):break
 else:raise AssertionError('pole')
 P=[F(x,pole[0])for x in pole[1:]];v=[x-int(j==3)for j,x in enumerate(P)];ss=sum(t*t for t in v);assert ss
 L=[];A=[]
 for row in Y:
  y=list(map(F,row[1:]));k=2*sum(x*t for x,t in zip(y,v))/ss;z=[x-k*t for x,t in zip(y,v)]
  w=F(row[0]);d=w-z[3];assert d>0
  x=[q/d for q in z[:3]];q=sum(t*t for t in x);assert q==(w+z[3])/d
  A.append(introw([1,*x]));L.append(introw([1,*x,q]))
 for J in C(range(len(Y)),4):assert det([A[j]for j in J])
 signratio=set()
 for J in C(range(len(Y)),5):
  a=det([Y[j]for j in J]);b=det([L[j]for j in J]);assert a and b;signratio.add((a>0)==(b>0))
 assert len(signratio)==1
 return p,i+1,math.comb(len(Y),4),math.comb(len(Y),5),next(iter(signratio))

M=json.loads(Path(sys.argv[1] if len(sys.argv)>1 else 'manifest.json').read_text());root=Path(sys.argv[1] if len(sys.argv)>1 else 'manifest.json').parent
def get(f,n,h):
 raw=gzip.decompress(base64.b64decode((root/f).read_text().strip()))
 assert len(raw)==n and hashlib.sha256(raw).hexdigest()==h
 return raw
raw=get(M['physical_file'],M['physical_bytes'],M['physical_sha256']);J=get(M['join_file'],M['join_bytes'],M['join_sha256'])
real=json.loads(J);R=[test(sphere_stock(X),i)for i,X in enumerate(json.loads(raw))];chart=[]
for i,X in enumerate(real):
 m=X['m'];expected={tuple(sorted((*a,*b)))for a in C(range(3),2)for b in [tuple(sorted((j+3,(j+1)%m+3)))for j in range(m)]}
 r=test(X['Y'],52+i,expected);assert r['pages'][m]>=1;R.append(r)
 chart.append([m,*check_chart(X['Y'])]);print("JOIN",m,r['pages'],r.get('empty_exact_chambers'),flush=True)
S=(json.dumps(R,separators=(',',':'),sort_keys=True)+'\n').encode();assert S==get(M['replay_file'],M['replay_bytes'],M['replay_sha256'])
Z=(json.dumps(chart,separators=(',',':'))+'\n').encode();assert len(Z)==187 and hashlib.sha256(Z).hexdigest()=='ecc8823bcf01c38c88a31f353c19f536a68d0396f965041d6cbd4070af1813b4'
T=collections.Counter();H=collections.Counter();CH=collections.Counter()
for r in R:
 for k,x in r.items():
  if isinstance(x,int)and k not in ('bank','vertices'):T[k]+=x
 H.update(r['pages']);CH.update(r['chamber_sizes'])
print("TOTAL",dict(sorted(T.items())),dict(sorted(H.items())),dict(sorted(CH.items())),flush=True)
print("VERIFIED",len(R),len(S),hashlib.sha256(S).hexdigest(),"exact charts",len(chart),flush=True)
