"""Monotone physical 29-basis sign-switch path, exact finite necessary mutation system."""
import sys,itertools,collections,json,hashlib
from pathlib import Path
D=Path(sys.argv[1]);sys.path.insert(0,str(D))
from core import det,dot,mask
from codim import truth_witnesses
C=itertools.combinations
P=json.load(open(D/'banks.json'))[0]['P'];n=16;A=[[1,*p,dot(p,p)]for p in P]
J5=list(C(range(n),5));idx={J:i for i,J in enumerate(J5)};base=[int(det([A[i]for i in J])<0)for J in J5];assert all(det([A[i]for i in J])for J in J5)
oldW=json.load(open(sys.argv[2]));J17=list(C(range(17),5));W=sorted(idx[J17[i]]for i in oldW['D']);assert len(W)==29;ind={j:i for i,j in enumerate(W)};full=(1<<len(W))-1
bad={};stats=collections.Counter()
def check_constraint(ids,signs,typ,tag):
 s=tuple(sorted({ind[i]for i in ids if i in ind}));R=mask(s)
 def defect(bits):
  v=[b^(int(bool(bits&(1<<ind[i])))if i in ind else 0)for i,b in zip(ids,signs)]
  if typ=='g':return v[0]^v[1]==v[2]^v[3]^1==v[4]^v[5]
  return min(sum(v),6-sum(v))<2
 assert not defect(0) and not defect(R)
 if len(s)<2:return
 stats['multi_flip_local_constraints']+=1
 z=R
 while True:
  stats['local_intermediate_subset_checks']+=1
  if defect(z):bad.setdefault((R,z),[typ,tag]);stats['forbidden_occurrences']+=1
  if not z:break
  z=(z-1)&R
def sig(J):return base[idx[tuple(sorted(J))]]^ (sum(J[i]>J[j]for i in range(len(J))for j in range(i+1,len(J)))%2)
for B in C(range(n),3):
 for a,b,c,d in C(sorted(set(range(n))-set(B)),4):
  rows=[B+(a,b),B+(c,d),B+(a,c),B+(b,d),B+(a,d),B+(b,c)];ids=[idx[tuple(sorted(I))]for I in rows]
  check_constraint(ids,[sig(J)for J in rows],'g',[*B,a,b,c,d]);stats['gp_relations']+=1
J6=list(C(range(n),6));E6=[]
for j,J in enumerate(J6):
 ids=[idx[J[:i]+J[i+1:]]for i in range(6)];E6.append(ids);check_constraint(ids,[base[z]^(i&1)for i,z in enumerate(ids)],'x',list(J));stats['six_circuits']+=1
stats['distinct_forbidden_local_patterns']=len(bad)
RUL=[[(m,z)for m,z in bad if z>>i&1]for i in range(len(W))]
def choices(q):
 L=[]
 for i in range(len(W)):
  if q>>i&1:continue
  v=q|1<<i
  if not any((v&m)==z for m,z in RUL[i]):L.append(i)
 return L
print('prepared',dict(stats),'max rules per flip',max(map(len,RUL)),flush=True)
dead=set();path=[]
def dfs(q):
 if q==full:return True
 if q in dead:return False
 for i in choices(q):
  path.append(i)
  if dfs(q|1<<i):return True
  path.pop()
 dead.add(q);return False
ok=dfs(0);stats['dead_path_states']=len(dead);print('PATH',ok,'dead',len(dead),'order',path,flush=True)
if not ok:
 print('DEAD',sorted(dead),flush=True);raise SystemExit()
T0={mask(T)for T in C(range(n),3)};five=[tuple(T)for T in C(range(n),5)];F5=[mask(J)for J in five]
def cap(bits):
 v=[s^(int(bool(bits&(1<<ind[j])))if j in ind else 0)for j,s in enumerate(base)];B=set()
 for J,ids in zip(J6,E6):
  s=[v[k]^(i&1)for i,k in enumerate(ids)];a=tuple(x for x,w in zip(J,s)if not w);b=tuple(x for x,w in zip(J,s)if w);assert min(len(a),len(b))>=2
  for H,L in ((a,b),(b,a)):
   if len(H)>3:continue
   for x in C(sorted(set(range(n))-set(J)),3-len(H)):B.add(mask(H+x))
 T=T0-B;F={f for f,J in zip(F5,five)if not any(mask(S)in T for S in C(J,3))};return T,F
T,F=cap(0);oldF=set(F);O=[];q=0
for i in path:
 q|=1<<i;N,G=cap(q);gain=N-T;loss=T-N
 assert len(gain)+len(loss)<=1 # independently tested consequence of single mutation
 O.append(dict(flipped_labels=J5[W[i]],true_cap_count=len(N),safe_fives=len(G),old_safe_fives=len(G&oldF),gains=sorted(gain),losses=sorted(loss)))
 T,F=N,G
print('STEPS',O)
data=dict(stats=dict(stats),order=path,flipped_ids=W,steps=O);s=json.dumps(data,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(s),'SHA',hashlib.sha256(s.encode()).hexdigest());print('EVIDENCE',s,end='')
