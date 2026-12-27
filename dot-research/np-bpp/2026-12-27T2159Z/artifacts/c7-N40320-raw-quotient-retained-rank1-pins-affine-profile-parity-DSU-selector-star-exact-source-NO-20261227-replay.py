#!/usr/bin/env python3
"""Blind actual real-kernel rank1 pins, affine profile closure, parity contraction, selector-star NO.
Usage: python script.py FINAL_QUOTIENT_MAP_JSON MAP_MANIFEST_JSON [RAW_JSON]
The raw real-nullity/repeated quotient certificate is separately verified; optional RAW checks cover.
No source labels, no SAT/DPLL branch or spectral retuning.
"""
import json,hashlib,collections,math,sys,time
from fractions import Fraction as F
t0=time.time()
mb=open(sys.argv[1],'rb').read();man=json.load(open(sys.argv[2]))
assert hashlib.sha256(mb).hexdigest()==man['sha256']
mp=json.loads(mb);R=mp['quotient_rows'];n=len(R);assert n==1680
raw_verified=False
if len(sys.argv)>3:
 rb=open(sys.argv[3],'rb').read()
 assert hashlib.sha256(rb).hexdigest()=="245b0039dbb8920035325a2b6df1301152bd3a9b4e2c93c485093847a29d8b4e"
 raw=json.loads(rb)['rows'];V=mp['material_types'];T=mp['row_types']
 assert len(raw)==len(V)==len(T)==40320
 assert set(collections.Counter(V).values())=={24} and set(collections.Counter(T).values())=={24}
 assert all(sorted(V[v] for v in row)==sorted(R[T[r]]) for r,row in enumerate(raw))
 raw_verified=True
adj=[[] for _ in R]
for r,row in enumerate(R):
 assert len(set(row))==3
 for v in row:adj[v].append(r)
assert all(len(x)==3 for x in adj)
groups=collections.defaultdict(list)
for i,x in enumerate(adj):groups[tuple(x)].append(i)
pairs=sorted([tuple(v) for v in groups.values() if len(v)==2]);assert all(len(v)<=2 for v in groups.values())
paired={v for p in pairs for v in p};single=set(range(n))-paired
parent={v:v for v in single}
def find(x):
 while parent[x]!=x:
  parent[x]=parent[parent[x]];x=parent[x]
 return x
def union(x,y):
 x,y=find(x),find(y)
 if x!=y:parent[max(x,y)]=min(x,y)
removed=set();pair_owners=[]
for p,q in pairs:
 owners=[]
 for r in adj[p]:
  assert p in R[r] and q in R[r] and r not in removed;removed.add(r)
  o=[v for v in R[r] if v not in (p,q)];assert len(o)==1 and o[0] in single;owners+=o
 assert len(set(owners))==3
 for o in owners[1:]:union(owners[0],o)
 pair_owners.append(owners)
ret=[r for r in range(n) if r not in removed];anch=sorted({find(v) for r in ret for v in R[r]});ids={a:i for i,a in enumerate(anch)};C=[[ids[find(v)] for v in R[r]] for r in ret];m=len(C);nv=len(anch)
assert (m,nv)==(672,480)
assert set(ids)=={find(v) for v in single}
eq=[({v:F(w) for v,w in collections.Counter(row).items()},F(1)) for row in C]
def affine(eqs):
 piv={}
 for d0,b0 in eqs:
  d=dict(d0);b=b0
  while d:
   k=min(d);a=d[k]
   if k not in piv:piv[k]=({j:z/a for j,z in d.items()},b/a);break
   q,c=piv[k]
   for j,z in q.items():
    y=d.get(j,F(0))-a*z
    if y:d[j]=y
    else:d.pop(j,None)
   b-=a*c
  if not d:assert b==0
 free=[v for v in range(nv) if v not in piv];B={v:{k:F(1)} for k,v in enumerate(free)};x={v:F(0) for v in free}
 for v in sorted(piv,reverse=True):
  q,c=piv[v];d={};s=c
  for j,a in q.items():
   if j==v:continue
   s-=a*x[j]
   for k,z in B[j].items():
    y=d.get(k,F(0))-a*z
    if y:d[k]=y
    else:d.pop(k,None)
  B[v]=d;x[v]=s
 for q,c in eqs:
  assert sum(a*x[v] for v,a in q.items())==c
  d={}
  for v,a in q.items():
   for k,z in B[v].items():
    y=d.get(k,F(0))+a*z
    if y:d[k]=y
    else:d.pop(k,None)
  assert not d
 return x,B,free
x0,B,free=affine(eq);assert len(free)==112
assert all(sum(F(1,3)*z for z in q.values())==1 for q,c in eq)
pins={};rank1=[]
for i,row in enumerate(C):
 assert any(B[v] for v in row)
 j=min(k for v in row for k in B[v]);z=[B[v].get(j,F(0)) for v in row];ref=next(k for k in range(3) if z[k])
 if not all(B[row[k]].get(l,F(0))*z[ref]==B[row[ref]].get(l,F(0))*z[k] for k in range(3) for l in set(B[row[k]])|set(B[row[ref]])):continue
 allow=[]
 for a in range(3):
  pat=[2 if k==a else -1 for k in range(3)]
  if all(pat[k]*z[ref]==pat[ref]*z[k] for k in range(3)):allow.append(a)
 assert len(allow)==1
 den=math.lcm(*(x.denominator for x in z));v=[int(x*den) for x in z];g=math.gcd(*v);v=[x//g for x in v]
 rank1.append([i,ret[i],row,j,v,allow[0]])
 for k,v in enumerate(row):
  bit=int(k==allow[0]);assert pins.setdefault(v,bit)==bit
assert len(rank1)==144 and len(pins)==240 and sum(pins.values())==48
# Exact fixed affine row-profile closure: no new pins.
xp,Bp,freep=affine(eq+[({v:F(1)},F(pins[v])) for v in sorted(pins)]);assert len(freep)==67
def feasible_profile(row,bits):
 piv={}
 for v,bit in zip(row,bits):
  d=dict(Bp[v]);rhs=F(bit)-xp[v]
  while d:
   k=min(d);a=d[k]
   if k not in piv:piv[k]=({j:z/a for j,z in d.items()},rhs/a);break
   q,b=piv[k]
   for j,z in q.items():
    y=d.get(j,F(0))-a*z
    if y:d[j]=y
    else:d.pop(j,None)
   rhs-=a*b
  if not d and rhs:return False
 return True
profile_hist=collections.Counter();profiles=[]
for i,row in enumerate(C):
 allow=[a for a in range(3) if feasible_profile(row,[int(k==a) for k in range(3)])]
 assert allow;profile_hist[len(allow)]+=1;profiles.append(allow)
 for k,v in enumerate(row):
  bset={int(a==k) for a in allow}
  if len(bset)==1:assert v in pins and pins[v] in bset
assert profile_hist=={1:144,2:432,3:96}
pair_rows=[];trip_rows=[];satisfied=[]
for i,row in enumerate(C):
 ones=sum(pins[v] for v in row if v in pins);freev=[v for v in row if v not in pins]
 if ones==1 and not freev:satisfied.append(i)
 elif ones==0 and len(freev)==2:pair_rows.append((i,freev))
 elif ones==0 and len(freev)==3:trip_rows.append((i,freev))
 else:raise AssertionError('unexpected row after mandatory pins')
assert (len(satisfied),len(pair_rows),len(trip_rows))==(144,432,96)
# Parity DSU min alias root; relation x_v=x_root XOR s.
par={v:v for v in range(nv) if v not in pins};rel={v:0 for v in par}
def pf(v):
 if par[v]==v:return v,0
 r,s=pf(par[v]);rel[v]^=s;par[v]=r;return r,rel[v]
for i,(u,v) in pair_rows:
 ru,su=pf(u);rv,sv=pf(v)
 if ru==rv:assert su^sv==1
 else:
  small,big=min(ru,rv),max(ru,rv);par[big]=small;rel[big]=1^su^sv
components=collections.defaultdict(list)
for v in sorted(par):r,s=pf(v);components[r].append((v,s))
signed=[]
for i,row in trip_rows:
 terms=[pf(v) for v in row];assert len({r for r,s in terms})==3
 signed.append(dict(retained_row=i,quotient_row=ret[i],alias_row=row,terms=terms))
distinct=collections.defaultdict(list)
for row in signed:distinct[tuple(sorted(row['terms']))].append(row['quotient_row'])
assert len(distinct)==32 and set(map(len,distinct.values()))=={3}
occ=collections.Counter(t for row in distinct for t in row)
active={r for r,s in occ};X=sorted(r for r in active if occ[r,0] and occ[r,1]);H={r for r in active if occ[r,0]==2 and occ[r,1]==0};L={r for r in active if occ[r,0]==1 and occ[r,1]==0}
assert len(X)==3 and len(H)==len(L)==24 and active==set(X)|H|L
assert all(occ[r,0]==occ[r,1]==4 for r in X)
pure=[];mixed={}
for row,old_ids in distinct.items():
 if all(r in H and not s for r,s in row):pure.append((row,old_ids));continue
 hh=[r for r,s in row if r in H and s==0];ll=[r for r,s in row if r in L and s==0];xx=[(r,s) for r,s in row if r in X]
 assert len(hh)==len(ll)==len(xx)==1 and hh[0] not in mixed
 mixed[hh[0]]=dict(q=xx[0],slack=ll[0],physical=old_ids)
assert len(pure)==8 and set(mixed)==H and len({z['slack'] for z in mixed.values()})==24
assert {r for row,ids0 in pure for r,s in row}==H
source=[]
for row,old_ids in pure:
 hs=[r for r,s in row]
 clause=sorted((mixed[r]['q'][0],1-mixed[r]['q'][1]) for r in hs)
 assert [r for r,s in clause]==X
 source.append(dict(heads=hs,head_physical=old_ids,source_literals=clause,mixed=[mixed[r] for r in hs]))
patterns={tuple(s for r,s in z['source_literals']) for z in source}
assert patterns=={(a,b,c) for a in (0,1) for b in (0,1) for c in (0,1)}
out=dict(status="EXACT_NO_ALL_EIGHT_SOURCE_PATTERNS",retained_rank=nv-len(free),retained_dim=len(free),affine_dim_after_pins=len(freep),profile_hist=dict(profile_hist),rank1_proofs=rank1,pins=sorted(pins.items()),phase_components=dict(components),signed_rows=signed,source_roots=X,source_chart=source,source_patterns=sorted(patterns),pair_classes_and_owners=[dict(pair=p,owners=own,owner_alias=ids[find(own[0])],owned_rows=adj[p[0]]) for p,own in zip(pairs,pair_owners)],alias_members={i:[v for v in sorted(single) if ids[find(v)]==i] for i in range(nv)},physical_raw_cover_verified=raw_verified,map_sha256=hashlib.sha256(mb).hexdigest(),runtime_seconds=time.time()-t0)
print(json.dumps(out,sort_keys=True))
