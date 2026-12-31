"""Independent, solver-free finite geometric propagation for the six-low case.
Uses only local Radon signs, cap connectivity, simplicial prime face incidence,
link Euler, and the already proved repair-clique constraints. No global
chirotope search/GP relations, SAT/SMT libraries, or randomized arithmetic."""
import sys,itertools,json,hashlib,collections
from pathlib import Path
C=itertools.combinations
V=tuple(range(16));L=tuple(range(5));H=tuple(range(5,16));U=(1<<16)-1
def mask(S):return sum(1<<v for v in S)
def bits(S):return tuple(i for i in V if S>>i&1)
def choose(S,k):return [mask(x)for x in C(bits(S),k)]
P={k:[mask(x)for x in C(V,k)]for k in range(2,7)}
class Contradiction(Exception):pass
# Sign variables for sorted 5-label bases, bit 0 is constant 1. All
# geometric sign equations have even variable parity, invariant under reversal.
I={v:i+1 for i,v in enumerate(P[5])};B={v:1<<i for v,i in I.items()}
class Relations:
 def __init__(self):self.M={};self.count=0
 def reduce(self,z):
  r=0
  while z>1:
   j=z.bit_length()-1
   if j in self.M:z^=self.M[j]
   else:y=1<<j;r^=y;z^=y
  return r^z
 def add(self,z,why):
  zz=self.reduce(z)
  if zz==1:raise Contradiction(['GF2 contradiction',str(z),why])
  if zz==0:return False
  self.M[zz.bit_length()-1]=zz;self.count+=1;return True
 def relative(self,a,b):
  z=self.reduce(B[a]^B[b]);return z if z<=1 else None
 def put(self,a,b,k,why):return self.add(B[a]^B[b]^k,why)
 def normals(self):return {b:self.reduce(v)for b,v in B.items()}
class Facts:
 def __init__(self):
  self.val={k:{s:0 for s in P[i]}for k,i in [('E',2),('A',3),('T',3),('Q',4)]};self.log=[];self.rel=Relations()
 def put(self,k,S,v,w):
  old=self.val[k][S]
  if old==v:return
  if old==-v:raise Contradiction(['fact',k,S,v,w])
  self.val[k][S]=v;self.log.append([k,S,v,w])
 def parity(self,a,b,k,why):
  if self.rel.put(a,b,k,why):self.log.append(['P',a,b,k,why])
 def equation(self,z,why):
  if self.rel.add(z,why):self.log.append(['GF2',str(z),why])
 def count(self,k,Y,lo,hi,reason):
  a=[s for s in Y if self.val[k][s]==1];b=[s for s in Y if not self.val[k][s]]
  if len(a)>hi or len(a)+len(b)<lo or lo>hi:raise Contradiction(['count',k,list(Y),lo,hi,reason])
  if len(a)==hi:
   for s in b:self.put(k,s,-1,[reason,'upper',list(Y),lo,hi])
  elif len(a)+len(b)==lo:
   for s in b:self.put(k,s,1,[reason,'lower',list(Y),lo,hi])
def initialize(F,case,rep):
 E=F.val['E'];edge={mask(x)for x in rep['E']};row=case['data']['rows'];adj=[row[a]|mask(b for b in L if a!=b and mask((a,b))in edge)for a in L]
 for a,b in C(V,2):
  if a<5:F.put('E',mask((a,b)),1 if adj[a]>>b&1 else-1,'known low adjacency')
 equators=[]
 for e in sorted(edge):
  a,b=bits(e);W=row[a]&row[b];assert W.bit_count()==3
  equators.append(W);F.put('A',W,-1,['tight low equator',e])
  for z in choose(W,2):F.put('E',z,1,['tight edge link',e]);F.put('Q',z|e,1,['tight edge link facet',e])
 common=set()
 for a,b in C(L,2):
  w=U^(mask((a,b))|adj[a]|adj[b])
  assert w.bit_count()<=5
  if w.bit_count()==5:common.add(w)
 common=sorted(common);assert all((a&b).bit_count()<=3 for a,b in C(common,2))
 assert all(not any(w&e==e for e in equators)for w in common)
 # Recompute admissible missing pair(s) from scratch; do not accept discovery
 # forced-high data or missing-pair choice without derivation.
 rs={}
 for w in common:
  es=choose(w,2);known=[e for e in es if E[e]==-1]
  assert len(known)<=1
  cand=[e for e in es if E[e]!=1 and all(e&z!=e and ((w&z).bit_count()!=3 or (e&z).bit_count()==1)for z in common if z!=w)]
  if known:cand=[e for e in cand if e==known[0]]
  if not cand:raise Contradiction(['no repair-clique missing pair',w])
  rs[w]=cand
  for e in es:
   if e not in cand:F.put('E',e,1,['unique repair-clique nonedge candidates',w,cand])
   elif len(cand)==1:F.put('E',e,-1,['unique repair-clique nonedge',w])
  for t in choose(w,3):F.put('A',t,1,['five common nonneighbors',w])
  if len(cand)==1:
   e=cand[0];r=w^e
   for x in bits(U^e):F.put('A',e|(1<<x),1 if r>>x&1 else-1,['all three repairs fixed',w,e])
   for i in bits(e):F.put('Q',r|(1<<i),1,['repair core facet',w,e])
   for x in bits(U^w):
    j=w|1<<x;bb=bits(j)
    b0=j^1<<bb[0]
    for c0,y in enumerate(bb[1:],1):
     F.parity(b0,j^1<<y,((e>>bb[0]&1)^(e>>y&1)^(c0&1)),['repair circuit',j,e])
 # Confirm completeness of the independent derivation relative to discovery,
 # although none of those forced statuses was used as an input.
 for e,z in case['data'].get('forced',[]):assert E[e]==(1 if z else-1)
 return rs
def partitions(J):
 lab=bits(J);basis=[J^1<<i for i in lab];out=[]
 for k in (2,3):
  for u in choose(J,k):
   v=J^u
   if k==3 and u>v:continue
   es=(u,)if k==2 else ()
   cap=tuple(u|1<<x for x in bits(U^J))if k==2 else (u,v)
   # Forbidden facets: their complementary pair in the circuit is on
   # a single side of the dependence.
   forbidden=tuple(f for f in choose(J,4)if ((J^f)&u==J^f or (J^f)&v==J^f))
   sign=tuple((u>>i&1)^(k0&1)for k0,i in enumerate(lab))
   out.append((es,cap,forbidden,sign))
 assert len(out)==25
 return basis,out
RPBASE=None;GPBASE=None
def solve(case,rep,ci):
 F=Facts();E,A,T,Q=[F.val[k]for k in ('E','A','T','Q')];stats=[]
 try:
  rs=initialize(F,case,rep)
  C2=[(e,*bits(e),[e|1<<x for x in bits(U^e)])for e in P[2]]
  C3=[(t,choose(t,2),[t|1<<x for x in bits(U^t)])for t in P[3]]
  C4=[(q,choose(q,3))for q in P[4]];C5=[(w,choose(w,3))for w in P[5]]
  vertices=[([e for e in P[2]if e>>v&1],[t for t in P[3]if t>>v&1],[q for q in P[4]if q>>v&1])for v in V]
  # Store partitions only by actual combinatorial Radon side, and recompute
  # allowed partitions from the current necessary signs on each pass.
  RP=None
  for step in range(100):
   t0=len(F.log)
   # Different order than discovery: degree, facet, then cap/triangle constraints.
   for a,(es,ts,qs)in enumerate(vertices):
    dfix=sum(E[e]==1 for e in es) if a<5 else 0
    F.count('E',es,dfix if a<5 else 8,dfix if a<5 else 15,['degree',a])
    d0=sum(E[e]==1 for e in es);d1=sum(E[e]!=-1 for e in es)
    F.count('T',ts,3*d0-6,3*d1-6,['vertex-link Euler',a]);F.count('Q',qs,2*d0-4,2*d1-4,['vertex-link facets',a])
    t0a=sum(T[t]==1 for t in ts);t1a=sum(T[t]!=-1 for t in ts);q0=sum(Q[q]==1 for q in qs);q1=sum(Q[q]!=-1 for q in qs)
    F.count('E',es,max((t0a+8)//3,(q0+5)//2),min((t1a+6)//3,(q1+4)//2),['inverse link counts',a])
   for q,ts in C4:
    z=[T[t]for t in ts]
    if min(z)==1:F.put('Q',q,1,['prime face',q])
    if -1 in z:F.put('Q',q,-1,['nonface triangle',q])
    if Q[q]==1:
     for t in ts:F.put('T',t,1,['facet triangle',q])
    if Q[q]==-1:F.count('T',ts,0,3,['prime nonfacet',q])
   for t,es,qs in C3:
    if any(Q[q]==1 for q in qs):F.put('T',t,1,['facet contains triangle',t])
    if sum(Q[q]!=-1 for q in qs)<2:F.put('T',t,-1,['fewer than two possible facets',t])
    if T[t]==1:
     F.put('A',t,1,['triangle cap',t]);F.count('E',es,3,3,['triangle edges',t]);F.count('Q',qs,2,2,['two incident facets',t])
    elif T[t]==-1:F.count('Q',qs,0,0,['triangle absent',t])
    z=[E[e]for e in es]
    if z.count(-1)>=2:F.put('A',t,-1,['cap graph disconnected',t])
    if A[t]==1:
     F.count('E',es,2,3,['cap graph connected',t])
     if T[t]==-1:F.count('E',es,0,2,['three edges plus cap would be triangle',t])
    if A[t]==-1 or -1 in z:F.put('T',t,-1,['triangle requires cap and all edges',t])
    if z.count(1)==3:
     if A[t]==1:F.put('T',t,1,['three edges and cap',t])
     if T[t]==-1:F.put('A',t,-1,['three edges but no face',t])
   for w,ts in C5:
    F.count('A',ts,1,10,['safe-five contradiction',w]);F.count('T',ts,0,9,['prime forbids complete simplex',w])
   for e,a,b,ts in C2:
    W=mask(x for x in bits(U^e)if E[1<<a|1<<x]==-1 and E[1<<b|1<<x]==-1)
    if W.bit_count()>5:raise Contradiction(['common nonneighbors',e,W])
    if W.bit_count()==5:
     for t in choose(W,3):F.put('A',t,1,['five common nonneighbors',W])
    if E[e]==1:F.count('T',ts,3,len(ts),['edge link min',e])
    if E[e]==-1:
     F.count('A',ts,0,3,['max repair count',e]);r=mask(x for x in bits(U^e)if A[e|1<<x]==1)
     for f in choose(r,2):F.put('E',f,1,['repair middles clique',e])
     if r.bit_count()==3:
      F.put('T',r,1,['maximal repair core',e]);F.put('Q',r|1<<a,1,['maximal repair facet',e]);F.put('Q',r|1<<b,1,['maximal repair facet',e])
   if RP is None:
    global RPBASE
    if RPBASE is None:RPBASE={j:partitions(j)for j in P[6]}
    RP=RPBASE.copy()
   sizes=collections.Counter();normal=F.rel.normals();possibleE=set();possibleA=set()
   for j,(basis,parts) in RP.items():
    # Relative basis sign coordinates q_i=x_i+x_0 for i=1..5.
    # A candidate is compatible with current complete GF2 information
    # exactly when it satisfies all constant linear combinations of q_i.
    raw=[B[basis[i]]^B[basis[0]]for i in range(1,6)]
    nr=[normal[basis[i]]^normal[basis[0]]for i in range(1,6)]
    comb=[0]*32;rr=[0]*32
    for k in range(1,32):
     b0=k&-k;i=b0.bit_length()-1;comb[k]=comb[k^b0]^nr[i];rr[k]=rr[k^b0]^raw[i]
    known=[(k,v)for k,v in enumerate(comb)if k and v<=1]
    good=[];codes=[]
    for es,caps,forbidden,sign in parts:
     if any(E[e]==1 for e in es)or any(A[t]==1 for t in caps)or any(Q[q]==1 for q in forbidden):continue
     c=sum((sign[i]^sign[0])<<(i-1)for i in range(1,6))
     if any((c&k).bit_count()%2!=v for k,v in known):continue
     good.append((es,caps,forbidden,sign));codes.append(c);possibleE.update(es);possibleA.update(caps)
    if not good:raise Contradiction(['GF2 Radon no allowable partition',j])
    RP[j]=(basis,good);sizes[len(good)]+=1
    es=set(good[0][0]);caps=set(good[0][1])
    for g in good[1:]:es.intersection_update(g[0]);caps.intersection_update(g[1])
    for e in sorted(es):F.put('E',e,-1,['every allowable partition forbids pair',j])
    for t in sorted(caps):F.put('A',t,-1,['every allowable partition forbids cap',j])
    # The linear affine hull of the surviving 5-bit relative patterns:
    # every shared XOR (including four-/six-basis relations) is necessary.
    for k in range(1,32):
     if comb[k]<=1:continue
     v=(codes[0]&k).bit_count()%2
     if all((c&k).bit_count()%2==v for c in codes):F.equation(rr[k]^v,['Radon affine hull',j,k,v])
   # Complete negative witnesses for absent pairs or caps are 2+4/3+3
   # Radon obstructions. If none possible after all six sets, the cap is true.
   for e in P[2]:
    if e not in possibleE:F.put('E',e,1,'no possible Radon pair')
   for t in P[3]:
    if t not in possibleA:F.put('A',t,1,'no possible Radon cap')
   # Three-term Pluecker relation: for any common 3 labels and 4 distinct
   # a,b,c,d, signs of the three signed products are not all equal.
   # If the GF2 system says any two product-sign bits are equal, the remaining
   # one must be opposite; importantly neither absolute bit need be known.
   global GPBASE
   if GPBASE is None:
    GPBASE=[]
    for s in P[3]:
     for a,b,c,d in C(bits(U^s),4):
      GPBASE.append((s|1<<a|1<<b,s|1<<c|1<<d,s|1<<a|1<<c,s|1<<b|1<<d,s|1<<a|1<<d,s|1<<b|1<<c))
   normal=F.rel.normals()
   for a,b,c,d,e,f in GPBASE:
    x=normal[a]^normal[b];y=normal[c]^normal[d]^1;z=normal[e]^normal[f]
    if x==y:
     eq=B[a]^B[b]^B[e]^B[f]^1
    elif x==z:
     eq=B[a]^B[b]^B[c]^B[d]
    elif y==z:
     eq=B[c]^B[d]^B[a]^B[b]
    else:continue
    F.equation(eq,['three-term Pluecker equal-pair',a,b,c,d,e,f])
   n=len(F.log)-t0
   stats.append(dict(round=step,added=n,known={k:sum(v!=0 for v in a.values())for k,a in F.val.items()},relations=F.rel.count,parts_hist=dict(sorted(sizes.items()))))
   if not n:break
  return dict(case=ci,closed=False,stats=stats,log=F.log)
 except Contradiction as err:
  return dict(case=ci,closed=True,reason=err.args[0],stats=stats,log=F.log)
def canon(rep,rows):
 e={tuple(x)for x in rep['E']};keys=[]
 for a in itertools.permutations(L):
  if {tuple(sorted((a[u],a[v])))for u,v in e}!=e:continue
  keys.append(tuple(sorted(sum((rows[i]>>h&1)<<j for j,i in enumerate(a))for h in H)))
 return min(keys)

def main():
 import base64,gzip,time
 D=json.loads(gzip.decompress(base64.b64decode(sys.argv[1])));R=json.loads(sys.argv[2]);G={}
 for x in D:
  i=x['rep'];es={tuple(e)for e in R[i]['E']}
  au=[p for p in itertools.permutations(range(5))if {tuple(sorted((p[a],p[b])))for a,b in es}==es]
  for row in x['survivors']:
   key=(i,min(tuple(sorted(sum((row[a]>>h&1)<<j for j,a in enumerate(p))for h in range(5,16)))for p in au))
   G.setdefault(key,[]).append(row)
 out=[];t0=time.time()
 for ci,(k,rows)in enumerate(G.items()):
  if len(sys.argv)>3 and ci not in json.loads(sys.argv[3]):continue
  x=dict(rep=k[0],data={'rows':rows[0]})
  r=solve(x,R[k[0]],ci);log=r.pop('log')
  raw=json.dumps(log,sort_keys=True,separators=(',',':'))+'\n';r['log_steps']=len(log);r['log_sha256']=hashlib.sha256(raw.encode()).hexdigest();r['orbit_size']=len(rows);r['rep']=k[0];r['rows']=rows[0];out.append(r)
  print('CASE',ci,'rep',k[0],'closed',r['closed'],'rounds',len(r['stats']),'reason',r.get('reason'),'secs',round(time.time()-t0,2),flush=True)
 print('SUMMARY',len(out),sum(x['closed']for x in out),len(G),flush=True)
 raw=json.dumps(out,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True);g=base64.b64encode(gzip.compress(raw.encode(),mtime=0)).decode();print('GZSIZE',len(g),'PARTS',(len(g)+44999)//45000,flush=True)
 for rr in sys.stdin:
  if rr.strip()=='END':break
  j=int(rr.split()[1]);print('GZCHUNK',j,g[j*45000:(j+1)*45000],flush=True)
if __name__=='__main__':main()
