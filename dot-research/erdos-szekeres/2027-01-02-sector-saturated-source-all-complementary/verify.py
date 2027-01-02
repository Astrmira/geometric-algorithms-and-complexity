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
 for a in range(2,8):
  for b in range(2,8):
   bank=[d+(0,) for d in ideals(a-1,b-1)]
   events={D:source_events(D,a,b) for D in bank}
   for D in bank:
    w=D[0];c=next((k for k in range(1,b) if D[k-1]>D[k]),b-1)
    if w<1 or c<2:continue
    Ms=[S(D,a,i) for i in range(1,c+1)]
    for E in bank:
     if E==D or E[0]!=w:continue
     n,ev=events[E];sp=[(k+1,ev[M]) for k,M in enumerate(Ms) if M in ev]
     if len(set.union(set(),*(z for k,z in sp)))!=n:continue
     p=next((k for k in range(1,b) if E[k-1]>E[k]),b-1)
     assert [k for k,z in sp]==[p,p+1] and all(len(z)*2==n for k,z in sp)
     j=max(k+1 for k in range(b) if Ms[p-1][k]>E[k])
     v=E[p]
     assert p<c and j>=c
     assert E==(w,)*p+(v,)*(j-p)+D[j:]
     if p<c-1:assert j==c and v==w-1
     if j==c:assert D[c]<=v<=w-1
     else:
      assert p==c-1 and v+1==D[c] and all(x==v+1 for x in D[c:j]) and D[j]<=v
     # Connector via canonical lower suffix.
     C=S(E,a,j-1);F=list(D);F[j-1]-=1;F=tuple(F)
     assert valid(F) and inter(T(D,a),T(F,a))
     P=rem(W(F,a),C,b-1,0)
     P=[x for k,x in enumerate(P) if k==0 or x!=P[k-1]]
     loss=p-1 if j==c and p==c-1 else p
     assert len(P)-1==b-1-loss
     if j==c and v<w-1:assert safe([x for x in P if x!=Ms[-1]])
     else:assert safe(P)
     assert (set(P)&set(Ms))==({Ms[-1]} if j==c else set())
     assert all(u>=w+1 for u,k in diff(C,D))
     assert diff(D,C)=={(u,j) for u in range(v+1,D[j-1]+1)}
     Q=[S(E,a,k) for k in range(j-1,-1,-1)]
     assert safe(Q) and not(set(Q)&set(Ms))
     assert interval(Q[0],Q[1])[0]>=D[j-1]
     # Alternate inner outer for reverse prefix.
     G=(w-1,)*p+E[p:]
     assert valid(G) and inter(T(E,a),T(G,a))
     A=W(G,a)[:j+1]+E[j+1:]
     # A's own row j+1=v+1, > D's tail.
     assert diff(A,D)=={(u,1) for u in range(w+1,a+1)}|{(u,j+1) for u in range(D[j]+1,v+2)}
     assert sub(D,A)
     R=rem(W(G,a),A,b-1,j)
     assert len(R)-1==b-j-1 and safe(R)
     if len(R)>1:assert interval(R[-2],A)[1]<=v+1
     Z=rem(W(D,a),A,b-1,0)
     assert len(Z)-1==b-1 and safe(Z)
     assert not((set(R)|set(Z))&set(Ms))
     assert min(u for u,k in diff(D,C))==v+1
     assert len(R)-1+1+1+len(Q)-1+1==b+1
     st["cases"]+=1;st["connector_steps"]+=len(P)-1+len(Q)-1;st["return_steps"]+=len(R)-1+len(Z)-1
     st["long_tail"]+=j>c;st["short_plateau"]+=p<c-1
     for bits in product([0,1],repeat=c):
      H={i+1 for i,t in enumerate(bits) if t}
      if not {p,p+1}<=H:continue
      mask={Ms[i-1] for i in H}
      skip=int(j==c and (c in H or v<w-1))
      P2=[x for x in P if x not in mask and not(skip and x==Ms[-1])]
      assert len(P2)-1==b-1-loss-skip and safe(P2)
      k=max([0]+[i for i in range(1,p) if i not in H])
      hlow=sum(i<k for i in H)
      assert len(P2)-1+1+k-hlow+len(H)>=b+1
      if k:
       st['positive_connector']+=1
       Mk=S(D,a,k)
       if len(P2)>1:assert interval(P2[-2],C)[1]<=w+1
       assert set(u for u,c in diff(C,tuple(min(x,y) for x,y in zip(C,Mk))))=={w+1}
       assert diff(Mk,tuple(min(x,y) for x,y in zip(C,Mk)))=={(u,j) for u in range(v+1,D[j-1]+1)}
       Clow=[S(D,a,i) for i in range(k,-1,-1) if i not in H]
       assert len(Clow)-1==k-hlow and safe(Clow) and interval(Clow[0],Clow[1])[0]>=w+1
       Gk=(w,)*(k-1)+(w-1,)*(p-k+1)+E[p:]
       assert valid(Gk) and inter(T(E,a),T(Gk,a))
       Ak=W(Gk,a)[:j+1]+E[j+1:]
       assert diff(Ak,Mk)=={(u,j+1) for u in range(D[j]+1,v+2)}
       Rk=rem(W(Gk,a),Ak,b-1,j)
       assert len(Rk)-1==b-j-1 and safe(Rk) and not(set(Rk)&mask)
       if len(Rk)>1:assert interval(Rk[-2],Ak)[1]<=v+1
       assert len(Rk)-1+1+1+len(Q)-1+1==b+1
      else:
       st['zero_connector']+=1
       assert len(P2)-1+1+len(H)>=b+1
      if H==set(range(1,len(H)+1)):assert len(P2)-1+1+len(H)>=b+1
      st["initial_run"]+=H==set(range(1,len(H)+1))
      st["patterns"]+=1
   st["dimensions"]+=1
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
