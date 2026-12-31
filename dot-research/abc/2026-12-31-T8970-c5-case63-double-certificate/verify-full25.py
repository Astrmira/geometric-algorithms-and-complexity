# Independent tuple-indexed full CNF, no prior propagation facts or partition pruning.
import itertools as it,collections,time,hashlib,json
from array import array
from pysat.card import CardEnc,EncType
V=tuple(range(16));C=it.combinations;P={k:list(C(V,k)) for k in range(2,7)}
top=0;ids={}
for name,k in [('E',2),('A',3),('T',3),('Q',4),('D',5)]:
 for x in P[k]:top+=1;ids[name,x]=top
def E(x):return ids['E',tuple(sorted(x))]
def A(x):return ids['A',tuple(sorted(x))]
def T(x):return ids['T',tuple(sorted(x))]
def Q(x):return ids['Q',tuple(sorted(x))]
def D(x):return ids['D',tuple(sorted(x))]
LITS=array('i');OFF=array('I',[0]);nc=0;h=hashlib.sha256(b'p cnf 757740 6138044\n');t0=time.time()
def add(c):
 global nc
 c=list(c);nc+=1;LITS.extend(c);OFF.append(len(LITS));h.update((' '.join(map(str,c))+' 0\n').encode())
def card(v,b,mode,guard=None):
 global top
 z={'atleast':CardEnc.atleast,'atmost':CardEnc.atmost,'equals':CardEnc.equals}[mode](lits=v,bound=b,top_id=top,encoding=EncType.seqcounter);top=max(top,z.nv)
 for c in z.clauses:add(c+([guard] if guard else []))
LO=(0,1,2,3,4);rows=[16864,3520,36448,61824,65024];el={(0,1),(0,3),(1,2)}
for a,b in C(LO,2):add([E((a,b)) if (a,b)in el else -E((a,b))])
for a in LO:
 for b in range(5,16):add([E((a,b)) if rows[a]>>b&1 else -E((a,b))])
for J in P[5]:
 add([A(t)for t in C(J,3)]);add([-T(t)for t in C(J,3)])
for J in P[3]:
 e=[E(x)for x in C(J,2)];a=A(J);t=T(J)
 for x in C(e,2):add([-a,*x])
 for x in (a,*e):add([-t,x])
 add([t,-a,*[-x for x in e]])
 q=[Q(J+(x,))for x in V if x not in J]
 card(q,2,'atmost')
 for i in range(len(q)):add([-t,*q[:i],*q[i+1:]])
for J in P[4]:
 q=Q(J);t=[T(x)for x in C(J,3)]
 for x in t:add([-q,x])
 add([q,*[-x for x in t]])
for e in P[2]:
 out=[x for x in V if x not in e];aa=[A(e+(x,))for x in out];tt=[T(e+(x,))for x in out]
 card(aa,3,'atmost',E(e));card(tt,3,'atleast',-E(e))
 for x,y in C(out,2):add([E(e),-A(e+(x,)),-A(e+(y,)),E((x,y))])
 for r in C(out,3):
  p=[E(e),*[-A(e+(x,))for x in r]]
  add(p+[T(r)])
  for x in e:add(p+[Q(r+(x,))])
 bb={}
 for x in out:
  top+=1;z=top;bb[x]=z;a,b=[E((v,x))for v in e];add([-z,-a]);add([-z,-b]);add([z,a,b])
 card(list(bb.values()),5,'atmost')
 for r in C(out,3):add([A(r),*[-bb[x]for x in r]])
for v in V:
 es=[E((v,u))for u in V if u!=v];ts=[T(t)for t in P[3]if v in t];qs=[Q(q)for q in P[4]if v in q]
 card(es,7 if v<5 else 8,'atleast')
 if v<5:card(es,7,'atmost')
 for k,t,target in ((3,ts,39),(2,qs,26)):
  rr=[]
  for e in es:
   for _ in range(k):
    top+=1;z=top;rr.append(z);add([-z,-e]);add([z,e])
  card(t+rr,target,'equals')
print('BASE',top,nc,round(time.time()-t0,2),flush=True)
RE=collections.defaultdict(list);RA=collections.defaultdict(list);RQ=collections.defaultdict(list)
for J in P[6]:
 sel=[];W=set(J);bb=[D(J[:i]+J[i+1:])for i in range(6)]
 for k in (2,3):
  for u in C(J,k):
   U=set(u);v=tuple(x for x in J if x not in U);K=set(v)
   if k==3 and u>v:continue
   top+=1;p=top;sel.append(p)
   # Write the parity equivalence against first determinant as
   # one of the two classical implication polarity pairs.
   sb=[(x in U)^bool(i%2)for i,x in enumerate(J)]
   for i in range(1,6):
    a,b=bb[0],bb[i]
    if sb[0]==sb[i]:add([-p,-a,b]);add([-p,a,-b])
    else:add([-p,a,b]);add([-p,-a,-b])
   if k==2:
    add([-p,-E(u)]);RE[u].append(p)
    for x in V:
     if x not in W:
      a=tuple(sorted(u+(x,)));add([-p,-A(a)]);RA[a].append(p)
   else:
    for a in (u,v):add([-p,-A(a)]);RA[a].append(p)
   for q in C(J,4):
    G=W-set(q)
    if G<=U or G<=K:add([-p,-Q(q)]);RQ[q].append(p)
 add(sel)
for e in P[2]:add([E(e),*RE[e]])
for t in P[3]:add([A(t),*RA[t]])
for q in P[4]:add([Q(q),*RQ[q]])
print('FULL',top,nc,h.hexdigest(),round(time.time()-t0,2),flush=True)
assert top==757740 and nc==6138044 and h.hexdigest()=='79737d7dc7485a31eb54cf48c5d797a8fc44a33d7e63dc960b8382efbd441e1f'
print('DIMACS_SHA',h.hexdigest(),'literal_occurrences',len(LITS),flush=True)
# Deterministic explicit indexed unit propagation, no external solver.
N=len(LITS);NN=top+1
HEAD=array('i',[-1])*(2*NN);NEXT=array('i',[0])*N;OWNER=array('i',[0])*N
REM=array('I',[0])*nc;SAT=bytearray(nc);STATE=bytearray(NN)
def key(x):return abs(x)*2+(x<0)
for c in range(nc):
 a,b=OFF[c],OFF[c+1];REM[c]=b-a
 for j in range(a,b):
  k=key(LITS[j]);NEXT[j]=HEAD[k];HEAD[k]=j;OWNER[j]=c
print('INDEX_READY',round(time.time()-t0,2),flush=True)
queue=[];WIT=array('i',[-1])*NN;conflict=None
def push(x,c):
 global dummy
 v=abs(x);s=1 if x>0 else 2
 if STATE[v]:return STATE[v]==s
 STATE[v]=s;WIT[v]=c;queue.append(x);return True
for c in range(nc):
 if REM[c]==0:conflict=c;break
 if REM[c]==1 and not push(LITS[OFF[c]],c):conflict=c;break
p=0
while conflict is None and p<len(queue):
 x=queue[p];p+=1
 j=HEAD[key(x)]
 while j>=0:SAT[OWNER[j]]=1;j=NEXT[j]
 j=HEAD[key(-x)]
 while j>=0:
  c=OWNER[j];j=NEXT[j]
  if SAT[c]:continue
  REM[c]-=1
  if REM[c]>1:continue
  alive=[];done=False
  for y in LITS[OFF[c]:OFF[c+1]]:
   z=STATE[abs(y)]
   if z==(1 if y>0 else 2):SAT[c]=1;done=True;break
   if not z:alive.append(y)
  if done:continue
  if not alive:conflict=c;break
  if len(alive)==1 and not push(alive[0],c):conflict=c;break
print('BCP_DONE',len(queue),p,'conflict',conflict,round(time.time()-t0,2),flush=True)

if conflict is not None:
 print('FULL25_BCP_CONFLICT',conflict,len(queue),flush=True); raise SystemExit(0)
# Deterministic equivalence-preserving unit simplification and remap.
Z=set()
for c in range(nc):
 if SAT[c]:continue
 cc=tuple(x for x in LITS[OFF[c]:OFF[c+1]] if not STATE[abs(x)])
 assert len(cc)>=2;Z.add(cc)
Z=sorted(Z);vs=sorted({abs(x)for c in Z for x in c});mp={x:i+1 for i,x in enumerate(vs)}
Z=[[mp[abs(x)]*(1 if x>0 else -1)for x in c]for c in Z]
import gc
del LITS,OFF,HEAD,NEXT,OWNER,REM,SAT
gc.collect()
import os,subprocess,tempfile,base64,gzip
dim= ('p cnf %d %d\n'%(len(vs),len(Z))+''.join(' '.join(map(str,c))+' 0\n'for c in Z)).encode()
print('REDUCED_DIMACS',len(vs),len(Z),len(dim),hashlib.sha256(dim).hexdigest(),flush=True)

import sys
from pathlib import Path
path=Path(sys.argv[1] if len(sys.argv)>1 else "manifest.json");man=json.loads(path.read_text());root=path.parent
assert len(dim)==man['full25_reduced_bytes'] and hashlib.sha256(dim).hexdigest()==man['full25_reduced_sha256']
core=(root/man['full25_core_file']).read_bytes();rp=(root/man['full25_rup_file']).read_bytes()
assert hashlib.sha256(core).hexdigest()==man['full25_core_sha256'] and hashlib.sha256(rp).hexdigest()==man['full25_rup_sha256']
CC=[list(map(int,l.split()))[:-1]for l in core.decode().splitlines()if l and l[0] not in ('c','p')]
actual={tuple(sorted(c))for c in Z};assert len(CC)==45 and all(tuple(sorted(c)) in actual for c in CC)
def rup_conflict(clauses,ass):
 state={}
 for x in ass:
  if state.get(abs(x))==-x:return True
  state[abs(x)]=x
 while True:
  added=False
  for c in clauses:
   if any(state.get(abs(x))==x for x in c):continue
   u=list(dict.fromkeys(x for x in c if abs(x) not in state))
   if not u:return True
   if len(u)==1:state[abs(u[0])]=u[0];added=True
  if not added:return False
proof=[]
for l in rp.decode().splitlines():
 c=list(map(int,l.split()));assert c[-1]==0;c=c[:-1]
 assert rup_conflict(CC+proof,[-x for x in c]);proof.append(c)
assert len(proof)==5 and proof[-1]==[]
print('FULL25_VERIFIED',len(CC),len(proof),'empty',flush=True)
