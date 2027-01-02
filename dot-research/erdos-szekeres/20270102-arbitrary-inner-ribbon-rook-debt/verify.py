from itertools import combinations_with_replacement, product, combinations
from collections import defaultdict
import json
def ideals(a,b):return [tuple(reversed(t)) for t in combinations_with_replacement(range(a+1),b)]
def T(D,a):return tuple(sum(v>=u for v in D) for u in range(1,a+1))
def W(D,a):return (a,)+tuple(x+1 for x in D[:-1])
def S(D,a,j):return W(D,a)[:j]+D[j:]
def valid(D):return all(x>=y for x,y in zip(D,D[1:]))
def sub(D,E):return all(x<=y for x,y in zip(D,E))
def inter(D,E):return all(D[k]>=E[k]>=(D[k+1] if k+1<len(D) else 0) for k in range(len(D)))
def diff(A,B):return {(u,k+1) for k,(x,y) in enumerate(zip(A,B)) for u in range(y+1,x+1)}
def interval(A,B):
 assert sub(B,A) and A!=B
 d=diff(A,B);return min(u for u,c in d),max(u for u,c in d)
def safe(P):
 R=[interval(x,y) for x,y in zip(P,P[1:])]
 return all(x[1]<=y[0] for x,y in zip(R,R[1:]))
def rem(W0,D,start,stop):
 R=list(W0);P=[tuple(R)]
 for i in range(start,stop,-1):R[i]=D[i];P.append(tuple(R))
 return P
def source_events(D,a,b):
 c=[k for k in range(b-1) if D[k]>D[k+1]];E=defaultdict(set)
 for bits in product([0,1],repeat=len(c)):
  d=list(D)
  for k,v in zip(c,bits):d[k]-=v
  w=W(d,a)
  for j in range(1,b):E[w[:j]+D[j:]].add(bits)
 return 2**len(c),E
from collections import Counter
def spine(D,Z):
 P=[Z];X=list(Z)
 for k in range(len(D)-1,-1,-1):
  X[k]=D[k]
  if tuple(X)!=P[-1]:P.append(tuple(X))
 return P
def local(D,E,a,b):
 Z=W(E,a)
 if not sub(D,Z):return None
 P=spine(D,Z);Q=[T(X,b) for X in spine(T(D,a),T(Z,a))]
 assert safe(P) and safe([T(X,a) for X in Q])
 cost=(b-len(P)+1)+(a-len(Q)+1)
 return cost,set(P[:-1])|set(Q[:-1])
def group(P,H):
 if len(P)==2:return P,0,0
 I=[interval(x,y) for x,y in zip(P,P[1:])]
 Q=[P[0]];bad=miss=0
 for k in range(1,len(P)-1):
  ok=I[k-1][1]<=I[k][0]
  if not ok:bad+=1
  if P[k] in H:miss+=1
  if ok and P[k] not in H:Q.append(P[k])
 Q.append(P[-1])
 assert safe(Q) and not(set(Q[1:-1])&H)
 return Q,bad,miss
def main():
 from random import Random
 rr=Random(198873);st=Counter();ex=None
 for a in range(2,7):
  for b in range(2,7):
   S=[d+(0,) for d in ideals(a-1,b-1)]
   for D in S:
    er=tuple(max(0,v-1) for v in D[1:])+(0,)
    for E in S:
     if not sub(er,E):continue
     Z=W(E,a);DD=T(D,a);ZZ=T(Z,a)
     P=spine(D,Z);Q=spine(DD,ZZ)
     assert len(P)>=2 and len(Q)>=2
     P1,sb,sm=group(P,set());Q1,tb,tm=group(Q,set())
     if sub(E,D):assert sb==tb==0
     if sub(D,E):
      assert len(P)-1==b and len(Q)-1==a
      assert sb==sum(x>y for x,y in zip(E,D)) and tb==sum(x>y for x,y in zip(T(E,a),DD))
      st["superset_cases"]+=1
     st["general_cases"]+=1
     # Random actual missing slots and exact subset optimum on normalized row-grouped spines.
     if rr.randrange(7)==0:
      for R in [P,Q]:
       slots=R[1:-1]
       H={x for x in slots if rr.randrange(3)==0}
       G,_,_=group(R,H)
       best=0
       for bits in product([0,1],repeat=len(slots)):
        Z0=[R[0]]+[x for x,v in zip(slots,bits) if v]+[R[-1]]
        if not(set(Z0[1:-1])&H) and safe(Z0):best=max(best,len(Z0)-1)
       assert len(G)-1==best
       st["group_optimality"]+=1
   # strict added-cell strengthening over all deleted inner options:
   for w in range(1,a-1):
    for c in range(3,b):
     D=(w,)*c+(0,)*(b-c)
     for hidx in combinations(range(1,c+1),3):
      H={W(D,a)[:j]+D[j:] for j in hidx}
      old=min(cost+len(H&slots) for E in S if sub(E,D) and sub(tuple(max(0,v-1) for v in D[1:])+(0,),E) for cost,slots in [local(D,E,a,b)])
      assert old==3
      E=(w+1,)+D[1:];Z=W(E,a)
      P=spine(D,Z);Q=spine(T(D,a),T(Z,a))
      G,_,_=group(P,H);K,_,_=group(Q,{T(x,a) for x in H})
      new=a+b-(len(G)-1)-(len(K)-1)
      assert new==2
      st["strict_added_profiles"]+=1
      if ex is None:ex={"a":a,"b":b,"D":D,"E":E,"holes":sorted(H),"ribbon_min":old,"grouped_bound":new}
   st["dimensions"]+=1
 print(json.dumps({"counts":dict(st),"example":ex},sort_keys=True))
if __name__=="__main__":main()

