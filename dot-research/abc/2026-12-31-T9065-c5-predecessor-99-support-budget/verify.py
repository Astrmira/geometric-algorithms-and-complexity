"""Solver-free necessary-condition propagation on five-low residual orbits.
Adds exact possible support/core budgets and the exposed-face repair theorem.
No global chirotope search, SAT/SMT library, or randomized arithmetic."""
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
 path=Path(sys.argv[1] if len(sys.argv)>1 else "manifest.json");M=json.loads(path.read_text());root=path.parent
 D=json.loads(gzip.decompress(base64.b64decode((root/M['high_file']).read_text())));R=json.loads((root/M['reps_file']).read_text());ids=set(json.loads((root/M['ids_file']).read_text()));G={}
 for x in D:
  i=x['rep'];es={tuple(e)for e in R[i]['E']}
  au=[p for p in itertools.permutations(range(5))if {tuple(sorted((p[a],p[b])))for a,b in es}==es]
  for row in x['survivors']:
   key=(i,min(tuple(sorted(sum((row[a]>>h&1)<<j for j,a in enumerate(p))for h in range(5,16)))for p in au))
   G.setdefault(key,[]).append(row)
 out=[]
 for ci,(k,rows)in enumerate(G.items()):
  if ci not in ids:continue
  x=dict(rep=k[0],data={'rows':rows[0]});r=solve(x,R[k[0]],ci);log=r.pop('log');raw=json.dumps(log,sort_keys=True,separators=(',',':'))+'\n';r['log_steps']=len(log);r['log_sha256']=hashlib.sha256(raw.encode()).hexdigest();r['orbit_size']=len(rows);r['rep']=k[0];r['rows']=rows[0];out.append(r);print('CASE',ci,'closed',r['closed'],flush=True)
 assert len(out)==99 and len(G)==185
 raw=(json.dumps(out,sort_keys=True,separators=(',',':'))+'\n').encode()
 assert len(raw)==M['replay_bytes'] and hashlib.sha256(raw).hexdigest()==M['replay_sha256']
 print('MATCH',len(out),sum(x['closed']for x in out),len(raw),hashlib.sha256(raw).hexdigest(),flush=True)
if __name__=='__main__':main()
