#!/usr/bin/env python3
"""Exact conditional-prefix Caratheodory on a fixed 12-block actual signal run bank."""
import itertools,json,hashlib
from fractions import Fraction as Q
from collections import defaultdict
from sympy import Matrix
L=12
# phase-bit features determine all labeled run-arc marginals; retain adjacent-pod miss moments
def mean(pre):
 def prob(j,b):return Q(int(pre[j]==b)) if j<len(pre) else Q(1,2)
 return [Q(1)]+[prob(j,1) for j in range(L)]+[prob(j,0)*prob((j+1)%L,1) for j in range(L)]
target=mean(())
bank=[((),Q(1))];trace=[];deletions=0
for k in range(L):
 bank=[(p+(b,),w/2) for p,w in bank for b in (0,1)]
 before=len(bank)
 while len(bank)>len(target):
  vs=[mean(p) for p,w in bank]
  M=Matrix([[v[j] for v in vs] for j in range(len(target))])
  ns=M.nullspace();assert ns
  z=[Q(a) for a in ns[0]];assert sum(z)==0 and any(a>0 for a in z)
  h=min(w/a for (p,w),a in zip(bank,z) if a>0)
  bank=[(p,w-h*a) for (p,w),a in zip(bank,z) if w-h*a]
  assert min(w for p,w in bank)>0
  deletions+=1
 assert [sum(w*mean(p)[j] for p,w in bank) for j in range(len(target))]==target
 trace.append((k+1,before,len(bank)))
assert sum(w for p,w in bank)==1
# actual full path words: each block starts 1, ends 0; tail fixed zeros
def actual(p):return tuple(x for b in p for x in (1,1-b,1,b,1-b,0))+(0,)*(4*L)
def arcs(w):
 out=[];l=0
 for r in range(1,len(w)+1):
  if r==len(w) or w[r]!=w[l]:
   out.append((l,r,w[l]));l=r
 return out
def hits(w):
 # principal pod j uses block j bit p, next block 1-p, and four tail zeros
 return tuple(int(not (w[6*j+3] or w[6*((j+1)%L)+4] or any(w[6*L+4*j:6*L+4*j+4]))) for j in range(L))
full=defaultdict(Q);fullmiss=[Q(0)]*L;switch=0;N=1<<L
for p in itertools.product((0,1),repeat=L):
 w=actual(p);a=arcs(w);switch+=len(a)-1
 for e in a:full[e]+=Q(1,N)
 for j,h in enumerate(hits(w)):fullmiss[j]+=Q(h,N)
# Verify the complete union run DAG has exactly 2^L walks and its arc-Markov law
# assigns every known phase word probability 1/2^L (hence no omitted walks).
out=defaultdict(list);end=6*L+4*L
for e,f in full.items():
 l,r,b=e;out[(l,1-b) if l else None].append((e,f))
for p in itertools.product((0,1),repeat=L):
 cur=None;probability=Q(1)
 for e in arcs(actual(p)):
  choices=out[cur];probability*=full[e]/sum(f for a,f in choices);cur=(e[1],e[2])
 assert probability==Q(1,N) and cur[0]==end
count=defaultdict(int)
for b in (0,1):count[end,b]=1
for k in range(end-1,0,-1):
 for b in (0,1):count[k,b]=sum(count[e[1],e[2]] for e,f in out[k,b])
assert sum(count[e[1],e[2]] for e,f in out[None])==N
small=defaultdict(Q);smallmiss=[Q(0)]*L;ss=Q(0)
for p,m in bank:
 w=actual(p);a=arcs(w);ss+=m*(len(a)-1)
 for e in a:small[e]+=m
 for j,h in enumerate(hits(w)):smallmiss[j]+=m*h
assert full==small and fullmiss==smallmiss==[Q(1,4)]*L and ss==Q(switch,N)
# confirm every actual pod's fixed-row private witness including all dummy factors,
# using actual local guard bits and exhaustively checking each odd-cycle private word.
def defpod(bits):
 v=min(sum(not (b or x[k//2]==1-k%2 or x[(k//2+1)%3]==1-k%2) for k,b in enumerate(bits)) for x in itertools.product((0,1),repeat=3))
 assert v==int(not any(bits));return v
checked=0
for p,m in bank:
 w=actual(p)
 for j in range(L):
  guard=[w[6*j+3],w[6*((j+1)%L)+4]]+list(w[6*L+4*j:6*L+4*j+4])
  assert defpod(guard)==hits(w)[j];checked+=1
  dummy=[w[6*j+t] for t in (0,1,2,5)]+[1,1]
  assert defpod(dummy)==0;checked+=1
r=dict(L=L,original_words=N,compressed_support=len(bank),retained_feature_dimension=len(target)-1,actual_run_arc_count=len(full),actual_arc_marginals_exact=True,full_run_DAG_walk_count=N,all_original_Markov_masses_exact=True,all_factor_miss_exact=True,principal_each_miss=str(fullmiss[0]),switch_expectation=str(ss),deletions=deletions,trace=trace,actual_local_pod_checks=checked,bank=[dict(p=''.join(map(str,p)),mass=str(w)) for p,w in bank],source_rows=12*L,main_ports=10*L,second_ports=2*L)
print(json.dumps(r,sort_keys=True,indent=2))
