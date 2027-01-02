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
def main():
 st=defaultdict(int)
 a=2;w=1
 for b in range(3,30):
  for c in range(2,b):
   D=(1,)*c+(0,)*(b-c);H=max(k+1 for k,v in enumerate(D) if v);Ms={i:S(D,a,i) for i in range(1,c+1)}
   V=(1,)*b
   for r in range(1,b):
    if r==c:continue
    E=(1,)*r+(0,)*(b-r);n,ev=source_events(E,a,b)
    sp={i:ev[M] for i,M in Ms.items() if M in ev}
    if r>c:assert not sp;st['large_clean']+=1;continue
    assert set(sp)=={r,r+1} and all(len(x)*2==n for x in sp.values()) and len(set.union(*sp.values()))==n
    # Every possible modified outer anchor for complementary source return.
    for k in range(r):
     G=(1,)*max(0,k-1)+(0,)*(b-max(0,k-1))
     Z=T(W(G,a),a)
     assert Z[0]==b and 1<=Z[1]<=r
     Dt=T(D,a);Et=T(E,a)
     assert diff(Z,Dt)=={(u,1) for u in range(c+1,b+1)}|{(u,2) for u in range(1,Z[1]+1)}
     assert diff(Dt,Et)=={(u,1) for u in range(r+1,c+1)}
     R=T(W(D,a),a)
     assert sub(Z,R) and interval(R,Z)[1]<=c+1
     st["small_anchors"]+=1
   E=(0,)*b;n,ev=source_events(E,a,b)
   assert {i for i,M in Ms.items() if M in ev}=={1}
   Z=T(W(E,a),a)
   assert Z==(b,1)
   B=S(E,a,c-1);F=(1,)*(c-1)+(0,)*(b-c+1)
   P=rem(W(F,a),B,b-1,0)
   assert len(P)-1==b-1 and safe(P) and set(P)&set(Ms.values())=={Ms[c]}
   A=S(E,a,c+1);Q=rem(W(D,a),A,b-1,0)
   assert len(Q)-1==b-1 and safe(Q) and not(set(Q)&set(Ms.values()))
   R=[S(E,a,k) for k in range(c-1,-1,-1)]
   assert safe(R) and not(set(R)&set(Ms.values()))
   assert diff(D,B)=={(1,c)}
   assert len([S(E,a,k) for k in range(b,c,-1)])-1+1+1+len(R)-1+1==b+1
   st["empty_return"]+=1
  st["dimensions"]+=1
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
