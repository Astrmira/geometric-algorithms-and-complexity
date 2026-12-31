"""Independent direct audit of all 30 states of the explicit abstract physical-only mutation path."""
import sys,itertools,json,collections,hashlib
from pathlib import Path
D=Path(sys.argv[1]);sys.path.insert(0,str(D))
from core import det,dot,mask
C=itertools.combinations
P=json.load(open(D/'banks.json'))[0]['P'];n=16;A=[[1,*p,dot(p,p)]for p in P]
J5=list(C(range(n),5));idx={J:i for i,J in enumerate(J5)}
b=[int(det([A[i]for i in J])<0)for J in J5];J6=list(C(range(n),6));IX6=[tuple(idx[J[:i]+J[i+1:]]for i in range(6))for J in J6]
rels=[]
for B in C(range(n),3):
 for a,c,d,e in C(sorted(set(range(n))-set(B)),4):
  V=[B+(a,c),B+(d,e),B+(a,d),B+(c,e),B+(a,e),B+(c,d)]
  ids=[idx[tuple(sorted(Y))]for Y in V]
  ps=[sum(Y[i]>Y[j]for i in range(5)for j in range(i+1,5))%2 for Y in V]
  rels.append((*ids,ps[0]^ps[1],ps[2]^ps[3]^1,ps[4]^ps[5]))
data=json.load(open(sys.argv[2]));W=data['flipped_ids'];order=data['order'];assert sorted(order)==list(range(29))and len(set(W))==29
T0={mask(J)for J in C(range(n),3)};F5=[(mask(F),tuple(mask(T)for T in C(F,3)))for F in C(range(n),5)]
stats=collections.Counter()
def state():
 for a,c,d,e,f,g,p,q,r in rels:assert not(b[a]^b[c]^p==b[d]^b[e]^q==b[f]^b[g]^r)
 stats['literal_gp_state_checks']+=len(rels);BAD=set()
 for J,ids in zip(J6,IX6):
  V=[b[j]^(i&1)for i,j in enumerate(ids)];assert min(sum(V),6-sum(V))>=2
  a=tuple(i for i,v in zip(J,V)if v);c=tuple(i for i,v in zip(J,V)if not v)
  for H in (a,c):
   if len(H)>3:continue
   for Q in C(sorted(set(range(n))-set(J)),3-len(H)):BAD.add(mask(H+Q))
 stats['literal_extreme_partition_state_checks']+=len(J6);T=T0-BAD;F={f for f,L in F5 if not any(t in T for t in L)};return T,F
T,F=state();assert len(T)==208 and len(F)==7;G0=F.copy();H=[];states=[]
for s,i in zip(data['steps'],order):
 j=W[i];assert tuple(s['flipped_labels'])==J5[j];b[j]^=1;N,G=state();gain=sorted(N-T);loss=sorted(T-N)
 assert gain==s['gains'] and loss==s['losses'] and len(gain)+len(loss)<=1
 assert (len(N),len(G),len(G&G0))==(s['true_cap_count'],s['safe_fives'],s['old_safe_fives'])
 H.append(len(G));stats['single_toggle_checks']+=1;stats['gain_events']+=bool(gain);stats['loss_events']+=bool(loss);stats['neutral_events']+=not(gain or loss);T,F=N,G
assert len(G&G0)==0 and len(T)==202 and len(G)==43
stats.update(dict(peak_safe_fives=max([7]+H),min_safe_fives=min([7]+H),final_safe_fives=len(F)))
r=json.dumps(dict(stats=dict(stats),safe_five_sequence=[7]+H),sort_keys=True,separators=(',',':'))+'\n';print('TOTAL',dict(stats));print('SIZE',len(r),'SHA',hashlib.sha256(r.encode()).hexdigest());print('EVIDENCE',r,end='')
