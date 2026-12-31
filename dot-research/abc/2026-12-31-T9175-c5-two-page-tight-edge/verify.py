
import itertools,math,json,gzip,base64,hashlib,collections,random,time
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
def pos_support(Z):
 out=set()
 for a,b,c in C(sorted(Z),3):
  p,q,r=cross(Z[b],Z[c]),-cross(Z[a],Z[c]),cross(Z[a],Z[b]);assert p and q and r
  if min(p,q,r)>0 or max(p,q,r)<0:out.add((a,b,c))
 return out
def radon6(Y,J):
 J=tuple(sorted(J));z=[(-1)**i*det([Y[x]for x in J if x!=v])for i,v in enumerate(J)]
 assert all(z);return {v for v,w in zip(J,z)if w>0}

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
  Z=project(Y,S);ang=angular(Z);ct['projected_pair_dets']+=len(Z)*(len(Z)-1)//2
  assert canon_cycle([x for x in ang if x in L])==O0;ct['direction_page_order']+=1
  for y,i in own.items():
   j=ang.index(y);a=next(ang[(j-k)%len(ang)]for k in range(1,len(ang))if ang[(j-k)%len(ang)]in L);b=next(ang[(j+k)%len(ang)]for k in range(1,len(ang))if ang[(j+k)%len(ang)]in L)
   assert {a,b}==bd[i];ct['direction_chamber_labels']+=1
  for v in L:
   if sum(v in e for e in E)!=5:continue
   assert m>=3;nb={x for e in E if v in e for x in e if x!=v};p,q=sorted(nb-set(S));assert p in L and q in L
   assert all(not z[i]for i in range(len(parts))if v in bd[i])
   local=radon6(Y,set(S)|{v,p,q});other=(set(S)|{v,p,q})-local
   POS=pos_support(Z);assert POS;R=set.intersection(*map(set,POS))
   if local==set(S) or other==set(S):
    ct['degree5_local33']+=1;assert v in R
    # All non-v vectors occupy the arc not containing v and are within an
    # open semicircle. Supports with v cross the antipodal divider exactly.
    plus=[x for x in Z if x!=v and cross(Z[v],Z[x])>0];minus=[x for x in Z if x!=v and cross(Z[v],Z[x])<0]
    assert plus and minus and POS=={tuple(sorted((v,x,y)))for x in plus for y in minus}
    rr={v}|({plus[0]}if len(plus)==1 else set())|({minus[0]}if len(minus)==1 else set());assert rr==R
   else:
    assert local=={p,q}or other=={p,q}
    ct['degree5_local24']+=1;assert v not in R
   ct['degree5_page_tests']+=1;ct['degree5_positive_supports']+=len(POS)
  if m==2:
   ct['two_page_cases']+=1;pv,qv=sorted(L);LR=tuple(sorted(L))
   for i,Pc in enumerate(parts):
    if not z[i]:
     ct['two_page_empty']+=1;assert LR in E
     assert {tuple(x for x in f if x not in L)for f in T if L<=set(f)}=={(a,)for a in S}
     assert {f for f in Q if L<=set(f)}=={tuple(sorted((*e,*L)))for e in C(S,2)}
    if len(z[i])==1:
     x=next(iter(z[i]));nb={y for e in E if x in e for y in e if y!=x}
     assert nb<=set(S)|L;ct['two_page_singleton']+=1
     if len(nb)==5:
      a,b=next(e for e in C(S,2)if tuple(sorted((x,*e)))not in T)
      c=next(y for y in S if y not in (a,b));assert nb==set(S)|L
      assert {f for f in Pc}=={tuple(sorted((x,t,*e)))for t in (a,b)for e in C(sorted((c,pv,qv)),2)}|{tuple(sorted((a,b,pv,qv)))}
      assert LR in E
      assert {tuple(y for y in f if y not in L)for f in T if L<=set(f)}=={(a,),(b,),(x,)}
      ct['two_page_singleton_degree5']+=1
  for i,p in enumerate(parts):
   ch[len(z[i])]+=1
   if not z[i]:
    assert p=={tuple(sorted((*e,*bd[i])))for e in C(S,2)};ct['empty_exact_chambers']+=1
 for e in E:
  O=order_cycle(e,T,Q)
  if len(O)!=3:continue
  ct['tight_edges_total']+=1;S=tuple(sorted(O))
  if S not in T:
   assert all(tuple(sorted((v,*ab)))in T for v in e for ab in C(S,2));ct['tight_edge_missing_link']+=1
 return dict(bank=idx,vertices=len(Y),determinants=nd,edges=len(E),facets=len(Q),pages=dict(sorted(H.items())),chamber_sizes=dict(sorted(ch.items())),**dict(ct))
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
raw=get(M['physical_file'],M['physical_bytes'],M['physical_sha256'])
real=json.loads(get(M['join_file'],M['join_bytes'],M['join_sha256']));t0=time.time()
R=[test(sphere_stock(X),i)for i,X in enumerate(json.loads(raw))]
for i,X in enumerate(real):
 m=X['m'];expected={tuple(sorted((*a,*b)))for a in C(range(3),2)for b in [tuple(sorted((j+3,(j+1)%m+3)))for j in range(m)]}
 R.append(test(X['Y'],52+i,expected))
T=collections.Counter()
for r in R:
 for k,x in r.items():
  if isinstance(x,int)and k not in ('bank','vertices'):T[k]+=x
S=(json.dumps(R,sort_keys=True,separators=(',',':'))+'\n').encode()
assert S==get(M['replay_file'],M['replay_bytes'],M['replay_sha256'])
print("TOTAL",dict(sorted(T.items())),len(S),hashlib.sha256(S).hexdigest(),round(time.time()-t0,3),flush=True)
print("B64",base64.b64encode(gzip.compress(S,mtime=0)).decode(),flush=True)
