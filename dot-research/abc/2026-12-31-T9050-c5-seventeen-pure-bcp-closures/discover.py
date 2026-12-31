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
LITS=array('i');OFF=array('I',[0]);nc=0;h=hashlib.sha256();t0=time.time()
def add(c):
 global nc
 c=list(c);nc+=1;LITS.extend(c);OFF.append(len(LITS));h.update((' '.join(map(str,c))+' 0\n').encode())
def card(v,b,mode,guard=None):
 global top
 z={'atleast':CardEnc.atleast,'atmost':CardEnc.atmost,'equals':CardEnc.equals}[mode](lits=v,bound=b,top_id=top,encoding=EncType.seqcounter);top=max(top,z.nv)
 for c in z.clauses:add(c+([guard] if guard else []))
LO=(0,1,2,3,4)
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
 card(es,5 if v<5 else 8,'atleast')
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
print('HEADER',top,nc,flush=True)
print("BASE_BODY_SHA",h.hexdigest(),"LITS",len(LITS),flush=True)
import gzip,base64,json
R=json.loads("[{\"E\":[[0,1],[0,2]],\"freq\":30,\"isolated\":[3,4]},{\"E\":[[0,1],[0,2],[0,3]],\"freq\":20,\"isolated\":[4]},{\"E\":[[0,1],[0,3],[1,2]],\"freq\":60,\"isolated\":[4]},{\"E\":[[0,3],[0,4],[1,2]],\"freq\":30,\"isolated\":[]},{\"E\":[[0,1],[0,3],[0,4],[1,2]],\"freq\":60,\"isolated\":[]},{\"E\":[[0,2],[0,3],[1,2],[1,3]],\"freq\":15,\"isolated\":[4]},{\"E\":[[0,2],[0,4],[1,2],[1,3]],\"freq\":60,\"isolated\":[]},{\"E\":[[0,2],[0,3],[0,4],[1,2],[1,3]],\"freq\":60,\"isolated\":[]},{\"E\":[[0,2],[0,3],[0,4],[1,2],[1,3],[1,4]],\"freq\":10,\"isolated\":[]},{\"E\":[[0,3],[0,4],[1,2],[1,4],[2,3]],\"freq\":12,\"isolated\":[]}]")
DATA=json.loads(gzip.decompress(base64.b64decode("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")))
IDS=set([0,1,2,5,10,13,14,15,16,17,18,22,23,24,25,26,41,53,54,57,61,63,64,65,66,69,70,71,72,73,74,75,76,77,78,81,82,83,85,86,94,96,97,98,99,100,101,112,113,115,116,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,134,135,140,141,145,146,147,148,149,150,151,152,153,154,158,159,160,161,163,164,165,167,168,169,170,172,174,177,178,180,181,182,183])-{63}
G={}
for x in DATA:
 i=x['rep'];es={tuple(e)for e in R[i]['E']}
 au=[p for p in it.permutations(range(5))if {tuple(sorted((p[a],p[b])))for a,b in es}==es]
 for row in x['survivors']:
  key=(i,min(tuple(sorted(sum((row[a]>>h&1)<<j for j,a in enumerate(p))for h in range(5,16)))for p in au))
  G.setdefault(key,[]).append(row)
assert len(G)==185 and len(IDS)==98
N=len(LITS);NN=top+1
HEAD=array('i',[-1])*(2*NN);NEXT=array('i',[0])*N;OWNER=array('i',[0])*N
LEN=array('I',[0])*nc
def key(x):return abs(x)*2+(x<0)
units=[]
for c in range(nc):
 a,b=OFF[c],OFF[c+1];LEN[c]=b-a
 if b-a<=1:units.append(c)
 for j in range(a,b):
  k=key(LITS[j]);NEXT[j]=HEAD[k];HEAD[k]=j;OWNER[j]=c
print('INDEX_READY',round(time.time()-t0,2),"base units",len(units),flush=True)
def run(assumptions):
 REM=array('I',LEN);SAT=bytearray(nc);STATE=bytearray(NN)
 queue=[];WIT=array('i',[-1])*NN;conflict=None
 def push(x,c):
  v=abs(x);s=1 if x>0 else 2
  if STATE[v]:return STATE[v]==s
  STATE[v]=s;WIT[v]=c;queue.append(x);return True
 for ai,x in enumerate(assumptions):
  assert push(x,-1-ai)
 for c in units:
  if LEN[c]==0:conflict=c;break
  if not push(LITS[OFF[c]],c):conflict=c;break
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
 if conflict is None:return dict(propagated=len(queue),conflict=None)
 # Trim all unit dependencies from conflict, retaining original chronological order.
 seen=set();stack=[abs(y)for y in LITS[OFF[conflict]:OFF[conflict+1]]]
 while stack:
  v=stack.pop()
  if v in seen:continue
  seen.add(v);w=WIT[v]
  if w>=0:stack.extend(abs(y)for y in LITS[OFF[w]:OFF[w+1]] if abs(y)!=v)
 proof=[[x,WIT[abs(x)]]for x in queue if abs(x)in seen]
 # Verify with independent sparse assignment to actual indexed clauses.
 state={}
 for x,w in proof:
  if w<0:assert assumptions[-w-1]==x
  else:
   assert x in LITS[OFF[w]:OFF[w+1]]
   assert all(y==x or state.get(abs(y))==-y for y in LITS[OFF[w]:OFF[w+1]])
  assert abs(x)not in state;state[abs(x)]=x
 assert all(state.get(abs(y))==-y for y in LITS[OFF[conflict]:OFF[conflict+1]])
 return dict(propagated=len(queue),processed=p,conflict=conflict,proof=proof)
results=[]
for cid,(k,rows)in enumerate(G.items()):
 if cid not in IDS:continue
 el={tuple(x)for x in R[k[0]]['E']};row=rows[0]
 assumptions=[E((a,b)) if (a,b)in el else-E((a,b))for a,b in C(LO,2)]
 assumptions.extend(E((a,b))if row[a]>>b&1 else-E((a,b))for a in LO for b in range(5,16))
 start=time.time();r=run(assumptions);r.update(case=cid,rep=k[0],rows=row,orbit_size=len(rows),units=assumptions);results.append(r)
 print("CASE",cid,r['conflict'],r['propagated'],len(r.get('proof',[])),len(rows),round(time.time()-start,3),flush=True)
 if len(results)%10==0:
  raw=(json.dumps(results,sort_keys=True,separators=(',',':'))+'\n').encode()
  print("PARTIAL",len(results),hashlib.sha256(raw).hexdigest(),flush=True)
raw=(json.dumps(results,sort_keys=True,separators=(',',':'))+'\n').encode()
print("DONE",len(results),sum(r['conflict'] is not None for r in results),sum(r['orbit_size']for r in results if r['conflict']is not None),len(raw),hashlib.sha256(raw).hexdigest(),round(time.time()-t0,3),flush=True)
print("B64",base64.b64encode(gzip.compress(raw,mtime=0)).decode(),flush=True)
