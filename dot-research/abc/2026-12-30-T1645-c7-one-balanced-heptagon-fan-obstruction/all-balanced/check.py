#!/usr/bin/env python3
import itertools,json
S=set(range(7))
def sumset(A,B):return {(x+y)%7 for x in A for y in B}
def ok(A,B,C):return not any((a+b+c)%7==0 for a,b,c in itertools.product(A,B,C))
def apdiff(A):return {d for d in [1,2,3]if any({x,(x+d)%7,(x+2*d)%7}==A for x in S)}
T=[set(t)for t in itertools.combinations(range(7),3)]
pairs=0;goodpairs=0;tested=0;states=0;gains=0;validgains=0;normalized=[];pairs_min=[]
for A,B in itertools.product(T,repeat=2):
 pairs+=1;U=sumset(A,B);assert len(U)>=5
 if len(U)!=5:continue
 goodpairs+=1;assert apdiff(A)&apdiff(B)
 C=S-{-u%7 for u in U};assert len(C)==2 and ok(A,B,C)
 paircount=0
 for P,Q,R in itertools.product(itertools.combinations(sorted(S-A),2),itertools.combinations(sorted(S-B),2),itertools.combinations(sorted(S-C),3)):
  tested+=1;P,Q,R=map(set,[P,Q,R])
  if not ok(P,Q,R):continue
  states+=1;paircount+=1
  left=[x for x in S-A-P if ok(P|{x},Q,R)]
  right=[x for x in S-B-Q if ok(P,Q|{x},R)]
  gains+=len(S-A-P)+len(S-B-Q);validgains+=len(left)+len(right)
  assert not left and not right
  if A==B=={0,1,2}:normalized.append(dict(P=sorted(P),Q=sorted(Q),R=sorted(R),gain1=sorted(S-A-P),gain2=sorted(S-B-Q)))
 pairs_min.append(paircount)
assert pairs==1225 and goodpairs==147 and tested==52920 and states==1176
assert all(n==8 for n in pairs_min) and gains==4704 and validgains==0
print(json.dumps(dict(three_set_pairs=pairs,minimal_sumsets=goodpairs,opposite_partitions_tested=tested,admissible_double_partitions=states,all_allowed_additions_tested=gains,valid_additions=validgains,normalized=normalized),indent=2,sort_keys=True))
