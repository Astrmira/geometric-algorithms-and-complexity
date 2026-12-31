"""Exact case63 proof checker: necessary geometric CNF, pure deterministic BCP, and 17-clause/2-RUP certificate. No solver calls."""
import sys,itertools,json,hashlib,collections
from pathlib import Path
C=itertools.combinations
V=tuple(range(16));L=tuple(range(5));H=tuple(range(5,16));U=(1<<16)-1
def mask(S):return sum(1<<v for v in S)
def bits(S):return tuple(i for i in V if S>>i&1)
def choose(S,k):return [mask(x)for x in C(bits(S),k)]
P={k:[mask(x)for x in C(V,k)]for k in range(2,7)}
class Contradiction(Exception):pass
class Relations:
 def __init__(self):self.G={b:b for b in P[5]};self.S={b:0 for b in P[5]};self.count=0
 def root(self,b):
  p=self.G[b]
  if p==b:return b,0
  q,s=self.root(p);self.S[b]^=s;self.G[b]=q;return q,self.S[b]
 def relative(self,a,b):
  p,s=self.root(a);q,t=self.root(b)
  return s^t if p==q else None
 def put(self,a,b,k,why):
  p,s=self.root(a);q,t=self.root(b)
  if p==q:
   if s^t!=k:raise Contradiction(['parity',a,b,k,why])
   return False
  # Different representative convention from discovery: always attach larger.
  if p<q:p,q=q,p;s,t=t,s
  self.G[p]=q;self.S[p]=s^t^k;self.count+=1;return True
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
RPBASE=None
# Exact support count spectra for minimal noncaps of size two or three, n=16,d=4.
SPECTRUM=(29,36,41,43,44,45,48,50,51,52,53,55,56,57,58,59,60,61,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91)
S2=(20,27,32,35,36)
COST={(2,0):tuple(range(38,197)),(2,1):SPECTRUM,(2,2):S2,(2,3):(11,),
      (3,0):SPECTRUM,(3,1):S2,(3,2):(11,)}
def support_budget(F,RP,TR,tri_edges):
 E,A,T,Q=[F.val[k]for k in ('E','A','T','Q')]
 P0=collections.defaultdict(set);FF=collections.defaultdict(set);possible33=0;forced33=0
 # Each candidate contributes its two-side or both triple-sides. A unique
 # allowed partition is a forced actual circuit.
 def sides(J,g):
  if g[0]:return ((g[0][0],J^g[0][0]),)
  a,b=g[1];assert a|b==J;return ((a,b),(b,a))
 for J,(bb,parts)in RP.items():
  for g in parts:
   for a,b in sides(J,g):P0[a].add(b)
  if len(parts)==1:
   for a,b in sides(J,parts[0]):FF[a].add(b)
  possible33+=any(not g[0]for g in parts);forced33+=all(not g[0]for g in parts)
 # Complete reverse cap inference from all potential actual obstructions.
 for e in E:
  if not P0.get(e):F.put('E',e,1,'no possible actual pair-side circuit')
 for t in A:
  if all(E[e]==1 for e in tri_edges[t])and not P0.get(t):F.put('A',t,1,'true edges and no possible actual triple-side circuit')
 S0=[s for s in E if E[s]==-1]
 B=[s for s in A if A[s]==-1 and all(E[e]==1 for e in tri_edges[s])]
 all_min2=0;all_max2=0;all_minB=0;all_maxB=0;b2=0;M3=0;u2=0;block=collections.defaultdict(set);force={};stats=collections.Counter()
 def addforce(s,t,why):
  j=s|t;pair=tuple(sorted((s,t)))
  if j in force and force[j]!=pair:raise Contradiction(['incompatible forced support budgets',j,force[j],pair,why])
  force[j]=pair
 for s in S0+B:
  k=s.bit_count();outs=U^s;qmax=5-k;poss=P0.get(s,set());known=FF.get(s,set())
  if not poss:raise Contradiction(['missing minimal cap no possible support',s])
  assert known<=poss
  stats['minimal_noncap']+=1
  if k==2:
   pos=mask(x for x in bits(outs)if A[s|1<<x]==1);neg=mask(x for x in bits(outs)if A[s|1<<x]==-1)
  else:pos,neg=TR.get(s,(0,0))
  cnt=collections.Counter();bylabel=collections.defaultdict(set)
  capU=0;capI=outs
  for z in poss:
   capU|=z;capI&=z
   for x in bits(z):bylabel[x].add(z)
   for r in range(qmax+2):
    cnt.update(choose(z,r))
  if capU!=outs:raise Contradiction(['positive coefficient point missing any support for label',s,outs^capU])
  pos|=capI
  for z in known:neg|=outs^z
  if pos&neg:raise Contradiction(['repair pos neg contradiction',s,pos&neg])
  # Every residual label appears in some minimal positive support, and any
  # verified nonrepair is omitted by some actual support.
  for x in bits(outs):
   bucket=bylabel[x]
   if len(bucket)==1:known.add(next(iter(bucket)))
   if neg>>x&1 and len(poss)-len(bucket)==1:known.add(next(iter(poss-bucket)))
  for z in known:neg|=outs^z;addforce(s,z,'forced support via coordinate necessity')
  if pos&neg or pos.bit_count()>qmax:raise Contradiction(['known indispensable core impossible',s,pos,neg])
  # Alternate exact-core candidates; all support counts and label appearances
  # are necessary conditions, no sufficient realizability assumption.
  maxadd=qmax-pos.bit_count();pool=outs&~(pos|neg);valid=[];expandable=set();tight=[];unionR=0;interR=outs;mn=100000;mx=0;nf=len(known)
  for rr in range(maxadd+1):
   for z in choose(pool,rr):
    r=pos|z;a=cnt[r]
    if any(E[f]==-1 for f in choose(r,2)):stats['core_face_reject']+=1;continue
    if r.bit_count()==3 and T[r]==-1:stats['core_face_reject']+=1;continue
    feasible=[v for v in COST[k,r.bit_count()]if nf<=v<=a]
    if not feasible:continue
    # An exact core R means every OTHER label x occurs in some support
    # containing R, and is omitted by some support containing R.
    if any(cnt[r|1<<x]==0 or cnt[r|1<<x]==a for x in bits(outs^r)):continue
    valid.append(r);unionR|=r;interR&=r;mn=min(mn,feasible[0]);mx=max(mx,feasible[-1])
    if feasible[-1]>nf:expandable.add(r)
    if feasible[0]==a:tight.append(r)
  if not valid:raise Contradiction(['no feasible exact repair core/support spectrum',s,pos,neg,len(poss),nf])
  stats['feasible_core_options']+=len(valid);stats['single_core']+=len(valid)==1
  pos|=interR;neg|=outs^unionR
  if pos&neg:raise Contradiction(['repair spectrum contradiction',s,pos,neg])
  if k==2:
   for x in bits(pos):F.put('A',s|1<<x,1,['support family core intersection',s])
   for x in bits(neg):F.put('A',s|1<<x,-1,['support family core exclusion',s])
   all_min2+=mn;all_max2+=mx
   if pos.bit_count()==3:M3+=1
  else:
   old=TR.get(s,(0,0))
   if old!=(pos,neg):TR[s]=(pos,neg);F.log.append(['TR',s,pos,neg,'support family core candidates'])
   all_minB+=mn;all_maxB+=mx
   if pos.bit_count()==2:
    b2+=1;w=s|pos;a,b=bits(pos)
    F.put('E',pos,1,['max triangle core edge',s])
    for x in bits(s):F.put('Q',w^1<<x,1,['max triangle core star',s])
    # Its actual edge link is the triangular cycle S; count common-neighbor
    # upper bound to derive single-B circuit lower bound.
    com=sum(E[1<<a|1<<x]!=-1 and E[1<<b|1<<x]!=-1 for x in bits(U^pos))
    u2+=14-com
    for x in bits(U^w):addforce(s,pos|1<<x,'max triple core all exterior circuits')
  # A possible support must contain at least one still feasible exact R,
  # and if every such R has only forced supports permitted, reject extras.
  for z in poss:
   if z in known:continue
   if not any(r in expandable for r in choose(z,0)+sum((choose(z,i)for i in range(1,min(qmax,z.bit_count())+1)),[])):
    block[s|z].add(s);stats['support_pruned']+=1;continue
   if len(tight)==len(valid)and z&unionR==unionR:addforce(s,z,'all exact core options saturate their available support families')
 # Global actual 6-set incidence budget. Unknown missing pairs/triples can
 # only add to these necessary lower counts.
 maxe=sum(E[e]!=-1 for e in E)
 if 4*M3+3*b2>2*(maxe-16):raise Contradiction(['joint repair-star capacity',M3,b2,maxe])
 disjoint=sum(not(a&b)for a,b in C(B,2))
 min33=max(forced33,(all_minB+u2+1)//2,(19*b2+1)//2,all_minB-disjoint)
 if min33>possible33 or all_min2+min33>8008:raise Contradiction(['global actual Radon incidence budget',all_min2,min33,possible33])
 # Apply support-level exact necessary deletions/forcing to whole local partitions.
 # Each forced partition is uniquely determined by its unordered two sides.
 for j in sorted(set(block)|set(force)):
  basis,old=RP[j];good=[]
  for g in old:
   S=sides(j,g);a,b=S[0];pair=tuple(sorted((a,b)))
   if j in force and pair!=force[j]:continue
   if any(x in block.get(j,set())for x,y in S):continue
   good.append(g)
  if not good:raise Contradiction(['support family force/prune empties Radon set',j,sorted(block.get(j,[])),force.get(j)])
  if len(good)!=len(old):RP[j]=(basis,good);stats['partition_pruned']+=len(old)-len(good);F.log.append(['BUDGET_J',j,sorted(block.get(j,[])),force.get(j),len(old),len(good)])
 stats.update({'LB_C24':all_min2,'LB_C33':min33,'known_B':len(B),'known_B2':b2,'known_M3':M3})
 return dict(stats)
def solve(case,rep,ci):
 F=Facts();E,A,T,Q=[F.val[k]for k in ('E','A','T','Q')];stats=[];TR={}
 try:
  rs=initialize(F,case,rep)
  C2=[(e,*bits(e),[e|1<<x for x in bits(U^e)])for e in P[2]]
  C3=[(t,choose(t,2),[t|1<<x for x in bits(U^t)])for t in P[3]];tri_edges={t:es for t,es,qs in C3}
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
     # Every repair-core subset is an actual face, and true face tests
     # therefore propagate exclusion even before the core is complete.
     outs=U^e
     for f in P[2]:
      if f&outs==f and E[f]==-1:
       F.count('A',[e|1<<x for x in bits(f)],0,1,['repair core face missing edge',e,f])
     for f in P[3]:
      if f&outs==f and T[f]==-1:
       F.count('A',[e|1<<x for x in bits(f)],0,2,['repair core face missing triangle',e,f])
     F.count('A',ts,0,3,['max repair count',e]);r=mask(x for x in bits(U^e)if A[e|1<<x]==1)
     for f in choose(r,2):F.put('E',f,1,['repair middles clique',e])
     if r.bit_count()==3:
      F.put('T',r,1,['maximal repair core',e]);F.put('Q',r|1<<a,1,['maximal repair facet',e]);F.put('Q',r|1<<b,1,['maximal repair facet',e])
   if RP is None:
    global RPBASE
    if RPBASE is None:RPBASE={j:partitions(j)for j in P[6]}
    RP=RPBASE.copy()
   repairs={e:mask(x for x in bits(U^e)if A[e|1<<x]==1)for e in P[2]if E[e]==-1};repairs={e:r for e,r in repairs.items()if r}
   sizes=collections.Counter();new_prunes=0;new_unique=0
   for j,(basis,parts) in RP.items():
    partial=[(e,r&j,j^(e|(r&j)))for e,r in repairs.items()if e&j==e and (r&j)] + [(s,pos&j,j^(s|(pos&j)))for s,(pos,neg)in TR.items()if s&j==s and pos&j]
    prunes_j=0
    known={(a,b):F.rel.relative(basis[a],basis[b])for a,b in C(range(6),2)}
    good=[]
    for es,caps,forbidden,sign in parts:
     if any(E[e]==1 for e in es)or any(A[t]==1 for t in caps)or any(Q[q]==1 for q in forbidden):continue
     if any(v is not None and v!=sign[a]^sign[b]for (a,b),v in known.items()):continue
     # Any already-proven repair label is indispensable, even if additional
     # repairs remain unknown. Contract these labels: if all remaining
     # cofactor signs agree, the projected positive circuit must lift to
     # the pair-side circuit (all repair coefficients necessarily positive).
     if partial:
      uj=mask(x for h,x in enumerate(bits(j))if sign[h]^(h&1));vj=j^uj
      if any(((z&uj==z)or(z&vj==z))and uj!=e and vj!=e for e,r,z in partial):new_prunes+=1;prunes_j+=1;continue
     good.append((es,caps,forbidden,sign))
    if not good:raise Contradiction(['Radon set no allowable partition',j,'partial_prunes',prunes_j])
    if len(good)==1 and prunes_j:new_unique+=1
    RP[j]=(basis,good);sizes[len(good)]+=1
    es=set(good[0][0]);caps=set(good[0][1])
    for g in good[1:]:es.intersection_update(g[0]);caps.intersection_update(g[1])
    for e in sorted(es):F.put('E',e,-1,['every allowable partition forbids pair',j])
    for t in sorted(caps):F.put('A',t,-1,['every allowable partition forbids cap',j])
    for a,b in C(range(6),2):
     s=good[0][3][a]^good[0][3][b]
     if all(g[3][a]^g[3][b]==s for g in good):F.parity(basis[a],basis[b],s,['every allowable partition shares parity',j])
   budget=support_budget(F,RP,TR,tri_edges)
   n=len(F.log)-t0
   stats.append(dict(round=step,added=n,known={k:sum(v!=0 for v in a.values())for k,a in F.val.items()},relations=F.rel.count,parts_hist=dict(sorted(sizes.items())),partial_prunes=new_prunes,partial_unique=new_unique,budget=budget))
   if not n:break
  return dict(case=ci,closed=False,stats=stats,log=F.log,F=F,RP=RP,TR=TR)
 except Contradiction as err:
  return dict(case=ci,closed=True,reason=err.args[0],stats=stats,log=F.log)
def canon(rep,rows):
 e={tuple(x)for x in rep['E']};keys=[]
 for a in itertools.permutations(L):
  if {tuple(sorted((a[u],a[v])))for u,v in e}!=e:continue
  keys.append(tuple(sorted(sum((rows[i]>>h&1)<<j for j,i in enumerate(a))for h in H)))
 return min(keys)


REP={"E":[[0,1],[0,3],[1,2]],"freq":60,"isolated":[4]}
ROWS=[16864,3520,36448,61824,65024]

# Case63 only: exact oriented-matroid necessary constraints.
from array import array
from pysat.card import CardEnc,EncType
import time,os
def vsgn(a,b):return 1 if a==b else -1
def cegar(rep,rows,ci=63):
 t0=time.time();R=solve({'data':{'rows':rows}},rep,ci);assert not R['closed']
 F=R['F'];RP=R['RP'];lograw=(json.dumps(F.log,sort_keys=True,separators=(',',':'))+'\n').encode();assert len(F.log)==2501 and hashlib.sha256(lograw).hexdigest()=='5298bf8c93787a34fd8c09d2acbda843ee428ac2187f8092e01e430e9579d215';print('GEOM_DONE',len(F.log),flush=True)
 # Variable names by bitmask; true means actual pair face / trace cap /
 # actual triangle / tetra facet, respectively.
 top=0;VARS={}
 for k in ('E','A','T','Q'):
  for m in F.val[k]:top+=1;VARS[k,m]=top
 def E(m):return VARS['E',m]
 def A(m):return VARS['A',m]
 def T(m):return VARS['T',m]
 def Q(m):return VARS['Q',m]
 CARD_META=[];SEL_META={};chi={}
 for m in P[5]:top+=1;chi[m]=top
 LITS=array('i');OFF=array('I',[0]);nc=0;SH=hashlib.sha256(b'p cnf 676047 4033056\n')
 def add(c):
  nonlocal nc
  c=list(c);LITS.extend(c);OFF.append(len(LITS));nc+=1;SH.update((' '.join(map(str,c))+' 0\n').encode())
 def card(v,b,mode,guard=None):
  nonlocal top
  f={'atmost':CardEnc.atmost,'atleast':CardEnc.atleast,'equals':CardEnc.equals}[mode]
  old=top;z=f(lits=v,bound=b,top_id=top,encoding=EncType.seqcounter);top=max(top,z.nv);CARD_META.append([old+1,top,mode,b,guard,list(v),nc+1,nc+len(z.clauses)])
  for c in z.clauses:add(c+([guard] if guard else []))
 for k in ('E','A','T','Q'):
  for m,v in F.val[k].items():
   if v:add([v*VARS[k,m]])
 for m in P[5]:
  add(A(t)for t in choose(m,3));add(-T(t)for t in choose(m,3))
 for t in P[3]:
  es=[E(e)for e in choose(t,2)];a=A(t);u=T(t)
  for e in C(es,2):add([-a,*e])
  for x in [a,*es]:add([-u,x])
  add([u,-a,*[-e for e in es]])
  qc=[Q(t|1<<x)for x in bits(U^t)]
  card(qc,2,'atmost')
  for i in range(len(qc)):add([-u,*qc[:i],*qc[i+1:]])
 for q in P[4]:
  ts=[T(t)for t in choose(q,3)]
  for t in ts:add([-Q(q),t])
  add([Q(q),*[-x for x in ts]])
 for e in P[2]:
  aa=[A(e|1<<x)for x in bits(U^e)];tt=[T(e|1<<x)for x in bits(U^e)]
  card(aa,3,'atmost',E(e));card(tt,3,'atleast',-E(e))
  for r in choose(U^e,2):add([E(e),*[-A(e|1<<x)for x in bits(r)],E(r)])
  for r in choose(U^e,3):
   add([E(e),*[-A(e|1<<x)for x in bits(r)],T(r)])
   for x in bits(e):add([E(e),*[-A(e|1<<x)for x in bits(r)],Q(r|1<<x)])
  # Exact common-nonneighbor guard.
  u,v=bits(e);bb={}
  for w in bits(U^e):
   top+=1;z=top;bb[w]=z;ex=E(1<<u|1<<w);ey=E(1<<v|1<<w)
   add([-z,-ex]);add([-z,-ey]);add([z,ex,ey])
  card(list(bb.values()),5,'atmost')
  for t in choose(U^e,3):add([A(t),*[-bb[w]for w in bits(t)]])
 for v in V:
  es=[E(1<<v|1<<i)for i in V if i!=v]
  card(es,7 if v<5 else 8,'atleast')
  if v<5:card(es,7,'atmost')
  ts=[T(t)for t in P[3]if t>>v&1];qs=[Q(q)for q in P[4]if q>>v&1]
  rr=[]
  for e in es:
   for _ in range(3):
    top+=1;z=top;rr.append(z);add([-z,-e]);add([z,e])
  card(ts+rr,39,'equals')
  rr=[]
  for e in es:
   for _ in range(2):
    top+=1;z=top;rr.append(z);add([-z,-e]);add([z,e])
  card(qs+rr,26,'equals')
 print('BASE_CNF',top,nc,flush=True)
 # Exact signed six-circuit partition, tied to rank-five chirotope bits.
 # Reverse witnesses for every nonedge/noncap/nonfacet are also required.
 RE=collections.defaultdict(list);RA=collections.defaultdict(list);RQ=collections.defaultdict(list)
 for J,(BB,parts) in RP.items():
  sel=[];basis=[chi[m]for m in BB]
  for es,caps,forb,sign in parts:
   top+=1;v=top;sel.append(v);SEL_META[v]=[J,list(es),list(caps),list(forb),list(sign)]
   for e in es:add([-v,-E(e)]);RE[e].append(v)
   for a in caps:add([-v,-A(a)]);RA[a].append(v)
   for q in forb:add([-v,-Q(q)]);RQ[q].append(v)
   for i in range(1,6):
    a,b=basis[0],basis[i];z=sign[0]^sign[i]
    if z:add([-v,a,b]);add([-v,-a,-b])
    else:add([-v,-a,b]);add([-v,a,-b])
  add(sel)
 for e in P[2]:add([E(e),*RE[e]])
 for a in P[3]:add([A(a),*RA[a]])
 for q in P[4]:add([Q(q),*RQ[q]])
 # Propagated parity constraints are independently valid.
 for a in F.rel.G:
  p,v=F.rel.root(a)
  if a==p:continue
  x,y=chi[a],chi[p]
  if v:add([x,y]);add([-x,-y])
  else:add([-x,y]);add([x,-y])
 print('CIRCUITS_CNF',top,nc,round(time.time()-t0,2),flush=True)

 assert top==676047 and nc==4033056
 print('DIMACS_SHA',SH.hexdigest(),'literal_occurrences',len(LITS),flush=True)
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

 assert conflict is None
 import base64,gzip
 Z=set()
 for c in range(nc):
  if SAT[c]:continue
  cc=tuple(x for x in LITS[OFF[c]:OFF[c+1]] if not STATE[abs(x)])
  assert len(cc)>=2;Z.add(cc)
 Z=sorted(Z);vs=sorted({abs(x)for c in Z for x in c});mp={x:i+1 for i,x in enumerate(vs)}
 Z=[[mp[abs(x)]*(1 if x>0 else -1)for x in c]for c in Z]
 dim=('p cnf %d %d\n'%(len(vs),len(Z))+''.join(' '.join(map(str,c))+' 0\n'for c in Z)).encode()
 assert len(dim)==45263654 and hashlib.sha256(dim).hexdigest()=="6378f751babeb12a15a1285b54674160b4b930784a9a1e89b185cd711f23ec7c"
 core=gzip.decompress(base64.b64decode("H4sIAAAAAAACA02PSw4DIAhE956CC5jA4AfP06TLpvdfVYvTdAdPfDBvebye4qPFhNgs1XtgNam2REtFC0nkp7Wp/y3a8C6cHI5TJ0yCRQKSuAT8hU4SJPSAHqMH9Ni45Lfd6NlP31ONfVq65qUn0smxq4P2mJYb6WbX8gFe0T3eFgEAAA==")).decode()
 rup=gzip.decompress(base64.b64decode("H4sIAAAAAAACAzO0VDDgMuACAGOq47MHAAAA")).decode()
 CC=[list(map(int,l.split()))[:-1]for l in core.splitlines()if l and l[0] not in ('c','p')]
 target={tuple(sorted(vs[abs(x)-1]*(1 if x>0 else -1)for x in c)):i for i,c in enumerate(CC)}
 match={}
 for c in range(nc):
  if SAT[c]:continue
  cc=tuple(sorted(x for x in LITS[OFF[c]:OFF[c+1]] if not STATE[abs(x)]))
  if cc in target and target[cc] not in match:match[target[cc]]=(c+1,list(LITS[OFF[c]:OFF[c+1]]),list(cc))
  if len(match)==len(CC):break
 assert len(match)==17

 # The certificate is provided independently as exact original clause
 # indices plus a 17-clause reduced core and two RUP additions.
 path=Path(sys.argv[1] if len(sys.argv)>1 else "manifest.json");man=json.loads(path.read_text());rootpath=path.parent
 data=gzip.decompress(base64.b64decode((rootpath/man['original_cert_file']).read_text()));assert len(data)==man['original_cert_bytes'] and hashlib.sha256(data).hexdigest()==man['original_cert_sha256']
 cert=json.loads(data)
 core=(rootpath/man['core_file']).read_bytes();rp=(rootpath/man['rup_file']).read_bytes()
 assert hashlib.sha256(core).hexdigest()==man['core_sha256'] and hashlib.sha256(rp).hexdigest()==man['rup_sha256']
 CC=[list(map(int,l.split()))[:-1]for l in core.decode().splitlines()if l and l[0] not in ('c','p')]
 assert len(CC)==17 and len(cert['core'])==17 and len(cert['units'])==32
 vals={}
 for c,x in cert['units']:
  old=list(LITS[OFF[c-1]:OFF[c]])
  assert x in old and all(y==x or vals.get(abs(y))==-y for y in old)
  assert abs(x) not in vals or vals[abs(x)]==x
  vals[abs(x)]=x
 for i,z in enumerate(cert['core']):
  c=z['original_index'];old=list(LITS[OFF[c-1]:OFF[c]])
  assert old==z['original'] and z['reduced']==CC[i]
  retained=sorted(vs[abs(x)-1]*(1 if x>0 else -1)for x in CC[i])
  assert retained==sorted(z['retained'])
  assert all(x in old for x in retained)
  assert all(x in retained or vals.get(abs(x))==-x for x in old)
 assert cert['reduced_rup']==rp.decode()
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
    if len(u)==1:
     state[abs(u[0])]=u[0];added=True
   if not added:return False
 proof=[]
 for l in rp.decode().splitlines():
  c=list(map(int,l.split()));assert c[-1]==0;c=c[:-1]
  assert rup_conflict(CC+proof,[-x for x in c]);proof.append(c)
 assert len(proof)==2 and proof[-1]==[]
 print('VERIFIED',len(cert['units']),len(CC),len(proof),'empty',flush=True)
cegar(REP,ROWS)
