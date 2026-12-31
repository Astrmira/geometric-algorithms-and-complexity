
from itertools import combinations as C
import collections,time,hashlib,json,base64,gzip,sys
from pysat.card import CardEnc,EncType
from pathlib import Path
p=Path(sys.argv[1]if len(sys.argv)>1 else 'manifest.json');MAN=json.loads(p.read_text());root=p.parent
b=''.join((root/c['file']).read_text().strip()for c in MAN['chunks'])
for c in MAN['chunks']:
 q=(root/c['file']).read_text().strip();assert len(q)==c['length'] and hashlib.sha256(q.encode()).hexdigest()==c['sha256']
assert len(b)==MAN['base64_length'];raw=gzip.decompress(base64.b64decode(b,validate=True));assert len(raw)==MAN['raw_bytes'] and hashlib.sha256(raw).hexdigest()==MAN['raw_sha256']
REC=json.loads(raw);assert REC['cases']==MAN['cases'];want={i for i,c in REC['mapped_core']};SAVE={}
hh=hashlib.sha256();hf=hashlib.sha256(('p cnf %d %d\n'%(REC['base_vars'],REC['base_clauses'])).encode())

from itertools import combinations as C
from collections import Counter,defaultdict
from copy import deepcopy
import gzip,hashlib,json,base64,sys
BANK=json.loads(gzip.decompress(base64.b64decode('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')))
W8=json.loads(gzip.decompress(base64.b64decode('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')))
BOUNDS={z['case']:z['bound']for z in W8}
ACTIVE=REC['cases'];k=10
def bits(f):return tuple(i for i in range(16)if f>>i&1)
rows=[];STATES={}

def clique5(S):
 adj=[0]*16
 for a,b in S:adj[a]|=1<<b;adj[b]|=1<<a
 def sub(mask,p):
  if len(p)==5:yield tuple(p);return
  while mask.bit_count()>=5-len(p):
   lo=mask&-mask;mask^=lo;i=lo.bit_length()-1
   yield from sub(mask&adj[i],p+[i])
 yield from sub((1<<16)-1,[])

EP={e:i for i,e in enumerate(C(range(16),2))}
def evec(es):
 z=0
 for e in es:z^=1<<EP[tuple(sorted(e))]
 return z
def poly_edges(X):return [tuple(sorted((X[i-1],X[i])))for i in range(len(X))]
def addrow(B,x,y):
 while x:
  j=x.bit_length()-1
  if j not in B:B[j]=(x,y);return 0
  a,b=B[j];x^=a;y^=b
 return y
def link_obstruction(Q,S,L):
 # Every known true triangle comes from a known true tetrahedron.
 T=sorted({t for q in Q for t in C(q,3)})
 H={e for e,z in S.items()if z};X=[]
 adj=[set()for _ in range(16)]
 for a,b in H:adj[a].add(b);adj[b].add(a)
 for a in range(16):
  for b in sorted(v for v in adj[a]if v>a):
   for c in sorted(v for v in adj[a]&adj[b]if v>b):X.append((a,b,c))
 Q4=[]
 for a in range(16):
  for b,d in C(sorted(v for v in adj[a]if v>a),2):
   for c in sorted(v for v in adj[b]&adj[d]if v>a):
    Q4.append((a,b,c,d))
 X+=sorted(Q4,key=lambda z:(tuple(sorted(z)),z))
 # Add marked long permutation-group polygon loops, if present, including transpositions only as zero.
 if nu==k:
  arr=[next(iter(set(F[i])-set(F[i-1])))for i in range(k)]
  dep=[next(iter(set(F[i])-set(F[(i+1)%k])))for i in range(k)]
  succ=dict(zip(dep,arr));todo=set(arr);group=[]
  while todo:
   x=min(todo);Z=[]
   while x in todo:todo.remove(x);Z.append(x);x=succ[x]
   group.append(tuple(Z))
  if len(group)==3:
   for Z in group:
    if len(Z)<3:continue
    a=min(Z);i=Z.index(a);Z=Z[i:]+Z[:i];Z=min(Z,(Z[0],)+Z[:0:-1])
    if Z not in X:X.append(Z)
 # Global unknown symmetric linking variables of disjoint real loops.
 Ysets=list(map(set,X));P={(i,j):a for a,(i,j) in enumerate(((i,j)for i in range(len(X))for j in range(i+1,len(X))if not(Ysets[i]&Ysets[j])),1)}
 B0={};eqs=0
 # constant term bit0; each variable bit>=1.
 def constr(y):
  nonlocal eqs
  if not y:return False
  eqs+=1
  return addrow(B0,y>>1,y&1)==1
 for i,Z in enumerate(X):
  zs=Ysets[i];B={}
  for t in T:
   if not zs&set(t):assert addrow(B,evec(C(t,2)),0)==0
  for e in poly_edges(Z):
   if e in H and len(L[e])==3 and not zs&L[e]:
    if constr(addrow(B,evec(C(sorted(L[e]),2)),1)):return 'meridian_self_or_shared'
  for j,W in enumerate(X):
   if i==j or zs&Ysets[j]:continue
   y=1<<P[tuple(sorted((i,j)))]
   if constr(addrow(B,evec(poly_edges(W)),y)):return 'link_symmetry'
 return None

def clique5(S):
 adj=[0]*16
 for a,b in S:adj[a]|=1<<b;adj[b]|=1<<a
 def sub(mask,p):
  if len(p)==5:yield tuple(p);return
  while mask.bit_count()>=5-len(p):
   lo=mask&-mask;mask^=lo;i=lo.bit_length()-1
   yield from sub(mask&adj[i],p+[i])
 yield from sub((1<<16)-1,[])


# Exact 25 unoriented Radon bipartitions on six labels; all vertices exposed.
SIX=list(C(range(16),6));SI={J:i for i,J in enumerate(SIX)}
ALL=0;PART=[]
for A in C(range(6),2):PART.append(set(A))
for A in C(range(1,6),2):PART.append({0,*A})
ALL=(1<<len(PART))-1;assert len(PART)==25
PMA={}
for a,b in C(range(6),2):PMA[a,b]=sum(1<<i for i,A in enumerate(PART)if (a in A)!=(b in A))
FACE={}
for s in (2,3,4):
 for J in C(range(6),s):
  FACE[J]=ALL^sum(1<<i for i,A in enumerate(PART)if set(J)==A or set(J)==set(range(6))-A)
# Precompute a six-set id and opposite-pair mask for every 4-face and remaining pair.
QINC={}
for q in C(range(16),4):
 data=[]
 for p in C([v for v in range(16)if v not in q],2):
  J=tuple(sorted(q+p));a,b=map(J.index,p);data.append((SI[J],PMA[a,b]))
 QINC[q]=data
SIDES=[[ (tuple(J[j]for j in sorted(A)),tuple(J[j]for j in range(6)if j not in A)) for A in PART]for J in SIX]
def physical_radon(Q,S):
 T={t for q in Q for t in C(q,3)};R={}
 for q in Q:
  for i,m in QINC[q]:
   z=R.get(i,ALL)&m
   if not z:return ('opposite_cycle',SIX[i])
   R[i]=z
 # At least one remaining split must have neither side a known exposed actual face.
 for i,m in R.items():
  J=SIX[i];ok=False
  while m:
   lo=m&-m;m^=lo;p=lo.bit_length()-1;A,B=SIDES[i][p]
   if A in S or B in Q or A in T or B in T:continue
   ok=True;break
  if not ok:return ('no_radon_side',J)
 return None



CHI={J:i for i,J in enumerate(C(range(16),5))}
RVAR=[tuple(CHI[J[:j]+J[j+1:]]for j in range(6))for J in SIX]
PAIRS=list(C(range(6),2))
def radon_closure(Q,S):
 T={t for q in Q for t in C(q,3)};R={}
 for q in Q:
  for i,m in QINC[q]:
   z=R.get(i,ALL)&m
   if not z:return ('opposite_cycle',SIX[i])
   R[i]=z
 for i,m in list(R.items()):
  mm=0
  while m:
   lo=m&-m;m^=lo;p=lo.bit_length()-1;A,B=SIDES[i][p]
   if A in S or B in Q or A in T or B in T:continue
   mm|=lo
  if not mm:return ('no_radon_side',SIX[i])
  R[i]=mm
 n=len(CHI);par=list(range(n));val=[0]*n;size=[1]*n
 def find(x):
  z=0
  while par[x]!=x:z^=val[x];x=par[x]
  return x,z
 def merge(a,b,d):
  a,x=find(a);b,y=find(b);d^=x^y
  if a==b:return -1 if d else 0
  if size[a]>size[b]:a,b=b,a
  par[a]=b;val[a]=d;size[b]+=size[a]
  return 1
 unions=0;sweeps=0
 while True:
  sweeps+=1;n0=unions
  for i,m in R.items():
   vs=RVAR[i]
   roots=[find(v)for v in vs]
   for a,b in PAIRS:
    ra,xa=roots[a];rb,xb=roots[b]
    if ra==rb:
     d=xa^xb^((a^b)&1);A=PMA[a,b]
     m&=A if d else ALL^A
   if not m:return ('shared_radon_closure',SIX[i])
   R[i]=m
   for a,b in PAIRS:
    A=m&PMA[a,b]
    if A and A!=m:continue
    d=int(bool(A))^((a^b)&1)
    z=merge(vs[a],vs[b],d)
    if z<0:return ('shared_radon_parity',SIX[i])
    unions+=z
  if unions==n0:break
 # An actual forced Radon side gives noncap triples. Any forced 2-side is a true missing pair.
 return ('ok',R)


def forced_safe5(Q,S,L,R,badT):
 noncap=set();missing=set();T={t for q in Q for t in C(q,3)}
 for i,m in R.items():
  if m.bit_count()!=1:continue
  p=m.bit_length()-1;J=SIX[i];A,B=SIDES[i][p]
  if len(A)==3:noncap.add(A);noncap.add(B)
  else:
   missing.add(A)
   for v in range(16):
    if v not in J:noncap.add(tuple(sorted((*A,v))))
 for t in C(range(16),3):
  es=list(C(t,2))
  if sum(e in missing for e in es)>=2:noncap.add(t)
  if all(e in S for e in es):
   he=[e for e in es if S[e]]
   if len(he)>1 or (not he and t not in badT):
    noncap.add(t)
   elif he and len(he)==1:
    e=he[0];v=next(v for v in t if v not in e)
    if len(L[e])==3 and v not in L[e]:noncap.add(t)
 if T&noncap:return ('radon_known_cap_conflict',min(T&noncap))
 # all ten triples of five labels forced noncap => actual safe five conflict.
 for a,b,c in sorted(noncap):
  for d in range(c+1,16):
   if not ((a,b,d) in noncap and (a,c,d)in noncap and (b,c,d)in noncap):continue
   for e in range(d+1,16):
    J=(a,b,c,d,e)
    if all(t in noncap for t in C(J,3)):return ('radon_forced_safe5',J)
 return None


class Stop(Exception):pass
import sys
for ci in ACTIVE:
 F=[bits(q)for q in BANK[ci][0]];nu=len(set().union(*map(set,F)));assert nu in (9,10);ti=[tuple(x for x in q if not(x in F[(i-1)%k]and x in F[(i+1)%k]))for i,q in enumerate(F)];FA=dict(zip(F,ti))
 def closure(Q,S,L,ext,new):
  todo=[]
  def put(e,s):
   e=tuple(sorted(e))
   if e in S and S[e]!=s:raise Stop("edge_status")
   S[e]=s
  def addQ(q,e):
   q=tuple(sorted(q))
   if q in FA:
    if tuple(e)!=FA[q]:raise Stop("bad_wrong_tight")
    hh={tuple(e)}
   else:hh={tuple(e),tuple(x for x in q if x not in e)}
   Q.add(q)
   for p in C(q,2):put(p,1 if p in hh else 0)
   for t in hh:
    before=len(L[t]);L[t].update(x for x in q if x not in t)
    if len(L[t])>3:raise Stop("tight_link_overflow")
    if t in ext and len(L[t])>2 and all(x<nu for x in L[t]):raise Stop("external_forced_internal")
    if len(L[t])==3 and before<3:todo.append(t)
  for q,e in new:addQ(q,e)
  while True:
   while todo:
    t=todo.pop()
    for p in C(sorted(L[t]),2):addQ(t+p,t)
   rind=Counter(x for q in Q for x in C(q,3))
   if max(rind.values())>2:raise Stop("ridge_overfull")
   if set(rind.values())=={2}:raise Stop("closed_boundary_component")
   # Prime missing tetrahedron closure. All pair statuses known as ridges true.
   T=set(rind);added=False
   # enumerate all q with four known T by extending lex-smallest triple.
   for t in sorted(T):
    for u in range(t[-1]+1,16):
     q=(*t,u)
     if q in Q or not all(f in T for f in C(q,3)):continue
     hs=[e for e in C(q,2)if S[e]]
     if len(hs)!=2 or len(set(hs[0])|set(hs[1]))!=4:raise Stop("prime_invalid_tet")
     addQ(q,hs[0]);added=True
   if not added:break
  # Any known cycle component in an actual edge link must exhaust full true link.
  links=defaultdict(set)
  for q in Q:
   for e in C(q,2):links[e].add(tuple(v for v in q if v not in e))
  for e,lq in links.items():
   adj=defaultdict(set)
   for a,b in lq:adj[a].add(b);adj[b].add(a)
   assert max(map(len,adj.values()))<=2
   rem=set(adj)
   while rem:
    x=min(rem);rem.remove(x);todo2=[x];comp=[x]
    while todo2:
     y=todo2.pop()
     for z in adj[y]&rem:rem.remove(z);todo2.append(z);comp.append(z)
    if all(len(adj[y])==2 for y in comp):
     if len(comp)!=len(adj):raise Stop("nonmanifold_closed_edge_link")
     if len(comp)==3 and not S[e]:raise Stop("ordinary_edge_has_tight_link")
     if len(comp)!=3 and S[e]:raise Stop("tight_edge_not_three")
  # Same closed-star condition in true vertex links; closed component may not leave any other triangles.
  for v in range(16):
   faces=[tuple(u for u in q if u!=v)for q in Q if v in q]
   if not faces:continue
   le=Counter(e for t in faces for e in C(t,2))
   assert max(le.values())<=2
   if set(le.values())=={2}:
    d=len(set().union(*map(set,faces)))
    h=sum(v in e and z for e,z in S.items())
    delta=sum(v in q and v not in FA[q]for q in F)
    if d<5 or 2*d-4-3*h!=delta:raise Stop("closed_vertex_link_wrong_degree")


  # Known partial true degree and all-good contracted B constraints.
  NB=[set()for _ in range(16)];HH=[set()for _ in range(16)]
  for (a,b),z in S.items():
   A=HH if z else NB;A[a].add(b);A[b].add(a)
  forced8=0
  for v in range(16):
   d=len(HH[v])+len(NB[v]);h=len(HH[v]);n=len(NB[v])
   if v<nu:
    delta=sum(v in q and v not in FA[q]for q in F)
    good=[(D,(2*D-4-delta)//3)for D in range(max(5,d),16)if (2*D-4-delta)%3==0 and (2*D-4-delta)//3>=h and D-(2*D-4-delta)//3>=n]
   else:
    good=[]
    B=sorted(NB[v]);nn=sum(S.get(e)==0 for e in C(B,2));inc=sum(v in l for e,l in L.items())
    for D,H in [(11,6),(14,8)]+([(8,4)]if BOUNDS[ci] else []):
     b=D-H
     if D<d or H<h or b<n:continue
     if nn>(1 if D==14 else 0)or inc>{8:6,11:9,14:12}[D]:continue
     if n==b and D in (11,14):
      missing=[e for e in C(B,2)if e not in S]
      if D==11 and not missing:continue
      if D==14 and not any(not(set(e)&set(f))for e,f in C(missing,2)):continue
     good.append((D,H))
    if good==[(8,4)]:forced8+=1
   if not good:raise Stop("partial_degree_contracted_B")
  if forced8>BOUNDS[ci]:raise Stop("partial_exterior_8_capacity")
 # enumerate complete internal statuses as before then all canonical external partitions.
 intstates=[]
 def sub(Q,S,L,ext):
  i=next((e for e in ti if len(L[e])<3 and e not in ext),None)
  if i is None:intstates.append((Q,S,L,ext));return
  sub(set(Q),dict(S),deepcopy(L),ext|{i})
  for w in range(nu):
   if w in L[i]or w in i:continue
   q=set(Q);s=dict(S);l=deepcopy(L)
   try:closure(q,s,l,ext,[(i+(a,w),i)for a in L[i]])
   except Stop:continue
   sub(q,s,l,ext)
 Q=set();S={};L=defaultdict(set)
 try:closure(Q,S,L,set(),list(zip(F,ti)))
 except Stop as e:
  print('INITIAL_REJECT',ci,nu,e.args[0],flush=True);rows.append(dict(case=ci,nu=nu,partitions=0,initial_reject=e.args[0]));continue
 sub(Q,S,L,set())
 cnt=Counter();reject=Counter();nodes=0;result=[]
 def assign(Q,S,L,ext,ls,pmax):
  global nodes
  nodes+=1
  i=next((e for e in ti if e in ext and len(L[e])<3),None)
  if i is None:
   # derive group actual assigned labels; each t-ext link third must outside, check
   lab=[(e,next(v for v in L[e]if v>=nu))for e in sorted(ls)]
   # All currently-known W d/r/status can be extended to allowed degree pair?
   for v in range(nu,16):
    d=sum(v in e for e in S);h=sum(v in e and x for e,x in S.items());n=d-h
    choices=[(11,6),(14,8)]+([(8,4)]if BOUNDS[ci]>0 else[])
    if not any(D>=d and H>=h and D-H>=n for D,H in choices):
     reject["exterior_degree_capacity"]+=1;return
   # exact delta-based degrees for U
   for v in range(nu):
    delta=sum(v in q and v not in FA[q]for q in F)
    d=sum(v in e for e in S);h=sum(v in e and x for e,x in S.items());n=d-h
    if not any((2*D-4-delta)%3==0 and (2*D-4-delta)//3>=h and D-(2*D-4-delta)//3>=n for D in range(max(5,d),16)):
     reject["internal_degree_capacity"]+=1;return
   # If an entirely known true-edge five-clique contains no possible true
   # triangle given H-status and saturated links, it is a safe five.
   badT={tuple(sorted(set(F[i])&set(F[(i+1)%k])))for i in range(k)}
   for J in clique5(S):
    possible=False
    for t in C(J,3):
     he=[e for e in C(t,2)if S[e]]
     if len(he)>1:continue
     if not he:
      if t in badT:possible=True;break
     else:
      e=he[0];v=next(x for x in t if x not in e)
      if len(L[e])<3 or v in L[e]:possible=True;break
    if not possible:reject["known_safe5"]+=1;return
   rad=radon_closure(Q,S)
   if rad[0]!='ok':reject['radon_'+rad[0]]+=1;return
   badT={tuple(sorted(set(F[i])&set(F[(i+1)%k])))for i in range(k)}
   obs=forced_safe5(Q,S,L,rad[1],badT)
   if obs:reject[obs[0]]+=1;return
   obs=link_obstruction(Q,S,L)
   if obs:reject[obs]+=1;return
   z=dict(assign=lab,Q=sorted(Q),H=sorted(e for e,x in S.items()if x),N=sorted(e for e,x in S.items()if not x))
   result.append(z);cnt[(len(ls),pmax-nu+1)]+=1;return
  for w in range(nu,min(pmax+2,16)):
   q=set(Q);s=dict(S);l=deepcopy(L)
   try:closure(q,s,l,ext-{i},[(i+(a,w),i)for a in L[i]])
   except Stop as e:reject[e.args[0]]+=1;continue
   assign(q,s,l,ext-{i},ls,max(pmax,w))
 for Q,S,L,ext in intstates:assign(set(Q),dict(S),deepcopy(L),set(ext),set(ext),nu-1)
 result.sort(key=lambda z:(len(z["assign"]),z["assign"],z["Q"]))
 raw=(json.dumps(result,separators=(',',':'),sort_keys=True)+'\n').encode()
 print("PARTITIONS",ci,nu,"intstates",len(intstates),"nodes",nodes,"count",len(result),"dist",sorted(cnt.items()),"rejections",reject,"SHA",len(raw),hashlib.sha256(raw).hexdigest(),flush=True)

 rows.append(dict(case=ci,nu=nu,partitions=len(result),intstates=len(intstates),nodes=nodes,sha256=hashlib.sha256(raw).hexdigest(),dist=[(list(k),v)for k,v in sorted(cnt.items())],reject=dict(reject)));STATES[ci]=dict(nu=nu,F=F,ti=ti,result=result)

from pysat.card import CardEnc,EncType
from pysat.solvers import Solver
import collections,os,subprocess,gc,tempfile,time
from array import array
V=tuple(range(16));P={k:list(C(V,k))for k in (2,3,4,5)}
assert STATES and len({z['nu']for z in STATES.values()})==1
nu=next(iter(STATES.values()))['nu'];W=tuple(range(nu,16))
import os,subprocess,gc,tempfile
tempfile.TemporaryFile=lambda *a,**k:os.fdopen(os.memfd_create('pysatproof'),'w+b')
top=0;nc=0;occ=0
def new():
 global top
 top+=1;return top
def add(c):
 global nc,occ
 c=list(dict.fromkeys(c));
 if nc in want:SAVE[nc]=tuple(c)
 nc+=1;occ+=len(c);bb=(' '.join(map(str,c))+' 0\n').encode();hh.update(bb);hf.update(bb)
def card(v,b,mode,guard=None):
 global top
 z={'atleast':CardEnc.atleast,'atmost':CardEnc.atmost,'equals':CardEnc.equals}[mode](lits=list(v),bound=b,top_id=top,encoding=EncType.seqcounter);top=max(top,z.nv)
 for c in z.clauses:add(c+([guard]if guard else []))
def AND(xs):
 z=new()
 for x in xs:add([-z,x])
 add([z,*[-x for x in xs]])
 return z
E={e:new()for e in P[2]};H={e:new()for e in P[2]};N={e:new()for e in P[2]};T={t:new()for t in P[3]};Q={q:new()for q in P[4]};A={t:new()for t in P[3]}
def e(a,b):return E[tuple(sorted((a,b)))]
def h(a,b):return H[tuple(sorted((a,b)))]
def n(a,b):return N[tuple(sorted((a,b)))]
for e0 in P[2]:
 z=E[e0];a=H[e0];b=N[e0];add([-a,z]);add([-b,z]);add([-a,-b]);add([-z,a,b])


BT={t:new()for t in P[3]}
CX={ci:new()for ci in STATES};card(list(CX.values()),1,'equals')
DV={};HV={}
for v in V:
 ds=[];hs=[]
 for d in range(5,16):
  z=new();DV[v,d]=z;ds.append(z);card([e(v,u)for u in V if u!=v],d,'equals',-z)
 card(ds,1,'equals')
 for r in range(9):
  z=new();HV[v,r]=z;hs.append(z);card([h(v,u)for u in V if u!=v],r,'equals',-z)
 card(hs,1,'equals')
for ci,st in STATES.items():
 F=st['F'];ti=st['ti'];FA=dict(zip(F,ti));zc=CX[ci]
 badT={tuple(sorted(set(F[i])&set(F[(i+1)%10])))for i in range(10)};assert len(badT)==10
 for t in sorted(badT):add([-zc,BT[t]])
 for v in V:
  delta=sum(v in q and v not in FA[q]for q in F)
  for d in range(5,16):
   q=2*d-4-delta
   if q%3 or q//3 not in range(9)or (v in W and d not in (8,11,14)):add([-zc,-DV[v,d]])
   else:add([-zc,-DV[v,d],HV[v,q//3]])
 card([DV[w,8]for w in W],BOUNDS[ci],'atmost',-zc)
 sels=[]
 for a0 in st['result']:
  z=new();sels.append(z);add([-z,zc])
  for x in [H[tuple(e)]for e in a0['H']]+[N[tuple(e)]for e in a0['N']]+[Q[tuple(q)]for q in a0['Q']]:add([-z,x])
 add([-zc,*sels])
card(list(BT.values()),10,'equals')
# Exact true H links.
L={}
for u in V:
 for f in C([v for v in V if v!=u],2):
  z=new();L[u,f]=z;add([-z,H[f]]);add([-z,n(u,f[0])]);add([-z,n(u,f[1])])
for f in P[2]:card([L[u,f]for u in V if u not in f],3,'equals',-H[f])
for t in P[3]:
 z=T[t];b=BT[t];he=[H[f]for f in C(t,2)]
 for f in C(t,2):add([-z,E[f]])
 for a,a1 in C(he,2):add([-z,-a,-a1])
 add([-b,z]);[add([-b,-a])for a in he];add([-z,*he,b])
 for f in C(t,2):
  v=next(v for v in t if v not in f);add([-z,-H[f],L[v,f]]);add([-L[v,f],z])
 q=[Q[tuple(sorted((*t,v)))]for v in V if v not in t];card(q,2,'equals',-z)
 for a in q:add([-a,z])
for q in P[4]:
 z=Q[q]
 # If incident true tetra is good, every v belongs to one H; bad T count handles other cases.
 for v in q:add([-z,*[BT[t]for t in C(q,3)],*[h(v,u)for u in q if u!=v]])
 for v in q:
  for a,b in C([h(v,u)for u in q if u!=v],2):add([-z,-a,-b])
 for f in C(q,2):
  a,b=[v for v in q if v not in f];add([-z,-H[f],L[a,f]]);add([-z,-H[f],L[b,f]]);add([-L[a,f],-L[b,f],z])
 for t in C(q,3):add([-z,T[t]])
 add([z,*[-T[t]for t in C(q,3)]])
for f in P[2]:add([-E[f],*[T[tuple(sorted((*f,v)))]for v in V if v not in f]])

# All-good W contracted B5/B6 necessities; don't impose on possible W8.
for w in W:
 zz=[];mm=[]
 for a,b in C([v for v in V if v!=w],2):
  zz.append(AND([n(w,a),n(w,b),-h(a,b)]));mm.append(AND([n(w,a),n(w,b),-e(a,b)]))
 card(zz,1,'equals',-DV[w,11]);card(mm,1,'equals',-DV[w,11])
 card(zz,3,'atmost',-DV[w,14]);card(mm,2,'atleast',-DV[w,14])
 # Tight B links exact count9/12 (degree8 has tetra B4 all six true tight).
 ls=[L[w,f]for f in P[2]if w not in f]
 card(ls,9,'equals',-DV[w,11]);card(ls,12,'equals',-DV[w,14])
 card(ls,6,'equals',-DV[w,8])
 # at least two genuine disjoint missing pairs among B6; redundant cardinal 
 pairs=list(C([v for v in V if v!=w],2))
 for i,f in enumerate(pairs):
  for j in range(i):
   g0=pairs[j]
   if not(set(f)&set(g0)):continue
   other=[mm[k]for k,q in enumerate(pairs)if k not in (i,j)and(not(set(q)&set(f))or not(set(q)&set(g0)))]
   add([-DV[w,14],-mm[i],-mm[j],*other])
# cap and actual no-safe necessary constraints
for t in P[3]:
 a=A[t];z=T[t];es=[E[f]for f in C(t,2)]
 for p,q in C(es,2):add([-a,p,q])
 add([-z,a]);add([z,-a,*[-x for x in es]])
for J in P[5]:
 add([A[t]for t in C(J,3)]);add([-T[t]for t in C(J,3)])
for f in P[2]:
 out=[v for v in V if v not in f];rep=[A[tuple(sorted((*f,v)))]for v in out]
 card(rep,3,'atmost',E[f])
 for a,b in C(out,2):add([E[f],-A[tuple(sorted((*f,a)))],-A[tuple(sorted((*f,b)))],e(a,b)])
 for r in C(out,3):
  pre=[E[f],*[-A[tuple(sorted((*f,v)))]for v in r]]
  add(pre+[T[r]])
  for v in f:add(pre+[Q[tuple(sorted((*r,v)))]])
 bb={v:AND([-e(v,f[0]),-e(v,f[1])])for v in out}
 card(list(bb.values()),5,'atmost')
 for r in C(out,3):add([A[r],*[-bb[v]for v in r]])

# Every actual exterior-degree-eight realization uses a screened local state,
# modulo permutation of its fresh exterior labels.
from itertools import permutations as PERM
# Exact genuine-tight Radon support

for f in P[2]:
 out=[v for v in V if v not in f]
 for z in out:
  a0=A[tuple(sorted((*f,z)))]
  for x in f:
   e0=tuple(sorted((x,z)))
   for w in out:
    if w==z:continue
    add([E[f],-a0,-H[e0],-A[tuple(sorted((*f,w)))],L[w,e0]])





assert list(STATES)==REC['cases'] and json.loads(json.dumps(rows))==REC['partition_rows']
assert (top,nc,occ)==(REC['base_vars'],REC['base_clauses'],REC['literal_occurrences'])
assert hh.hexdigest()==REC['body_sha256'] and hf.hexdigest()==REC['full_sha256']
assert set(SAVE)==want
print('GROUP_ORIGINAL_CNF',list(STATES),top,nc,occ,hh.hexdigest(),hf.hexdigest(),len(want),flush=True)
C0=[]
for i,c in REC['mapped_core']:
 assert sorted(c)==sorted(SAVE[i]),(i,c,SAVE[i]);C0.append(c)

from pysat.solvers import Minisat22
assert len(C0)==MAN['core_clauses'] and len(REC['rup'])==MAN['rup_steps'] and REC['rup'][-1]==[]
with Minisat22(bootstrap_with=C0) as U:
 for j,c in enumerate(REC['rup']):
  ok,_=U.propagate(assumptions=[-x for x in c]);assert not ok,('RUP failed',j,c);U.add_clause(c)
print('INDEPENDENT_GROUP_NATIVE_UP_VERIFIED',list(STATES),len(C0),len(REC['rup']),flush=True)
