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
 for a in range(2,10):
  for b in range(3,10):
   for d in ideals(a-1,b-1):
    D=d+(0,);w=D[0];t=w+1
    if w>=a-1:continue
    c=next((k for k in range(1,b) if D[k-1]>D[k]),b-1)
    for p in range(1,c):
     H={p,p+1};holes={S(D,a,i) for i in H}
     s=a-1
     Ds=(s,)+(t,)*(p-1)+D[p:]
     R=(s,)+(t,)*p+D[p+1:]
     A=S(D,a,p+2)
     assert valid(Ds) and valid(R) and valid(A)
     assert diff(R,Ds)=={(t,p+1)}
     assert inter(T(R,a),T(Ds,a)) # both adjacent interlaced
     assert S(Ds,a,1)==S(D,a,p) and S(R,a,1)==S(D,a,p+1)
     assert diff(A,Ds)=={(u,1) for u in range(s+1,a+1)}|{(u,p+1) for u in range(D[p]+1,t+1)}|{(u,p+2) for u in range(D[p+1]+1,t+1)}
     assert diff(A,R)=={(u,1) for u in range(s+1,a+1)}|{(u,p+2) for u in range(D[p+1]+1,t+1)}
     W0=W(D,a);WR=W(R,a)
     P=[S(D,a,k) for k in range(b,p+1,-1)]
     assert P[-1]==A and len(P)-1==b-p-2 and safe(P) and not(set(P)&holes)
     if len(P)>1:assert interval(P[-2],A)[1]<=t
     Det=rem(WR,A,b-1,0)
     assert len(Det)-1==b-1 and safe(Det) and not(set(Det)&holes)
     assert interval(Det[-2],A)[1]<=s+1
     st["high_return_steps"]+=len(Det)-1
     # Original Ds connector and raised R connector, both same lower slot p-1.
     for j,X in [(p,Ds),(p+1,R)]:
      k=p-1
      if k:
       B=S(D,a,k);F=list(X)
       for r in range(k,j):F[r]-=1
       if s>t:F[0]-=1
       F=tuple(F)
       assert valid(F) and inter(T(X,a),T(F,a))
       Q=rem(W(F,a),B,b-1,0)
       assert len(Q)-1==b-1 and safe(Q) and not(set(Q)&holes)
       assert diff(X,B)=={(t,l) for l in range(k+1,j+1)}
       assert diff(B,X)=={(u,1) for u in range(s+1,a+1)}
       L=[S(D,a,l) for l in range(k,-1,-1)]
       assert safe(L) and not(set(L)&holes)
       assert interval(L[0],L[1])[0]>=t
       assert 1+len(L)-1+2==p+2
      else:
       F=list(X)
       for r in range(1,j):F[r]-=1
       F=tuple(F)
       assert valid(F) and inter(T(X,a),T(F,a))
       Q=rem(W(F,a),D,b-1,1)+[D]
       assert len(Q)-1==b-1 and safe(Q) and not(set(Q)&holes)
       assert min(u for u,c in diff(X,D))>=t
       assert 1+2==p+2
      st["forced_lower_steps"]+=len(Q)-1
     # Complete-small chain: all single-cell refinements and row jumps.
     Rcur=R;chain=[R]
     for r in range(p+2,b):
      old=Rcur;z=list(old)
      for x in range(D[r-1]+1,D[r-2]+2):
       z[r-1]=x;Y=tuple(z)
       assert valid(Y) and sub(R,Y)
       assert not any(sub(Y,M) for M in holes) # all new shapes source-free
       assert diff(Y,Rcur)=={(x,r)} and inter(T(Y,a),T(Rcur,a))
       # Source interlacing as well.
       assert inter(Y,Rcur)
       Rcur=Y;st["single_cell_covers"]+=1
      assert diff(Rcur,old)=={(x,r) for x in range(D[r-1]+1,D[r-2]+2)}
      chain.append(Rcur)
     T0=Rcur
     assert T0==(s,)+tuple(x+1 for x in D[:b-2])+(0,)
     assert safe(chain[::-1])
     if len(chain)>1:assert interval(chain[1],R)[1]<=t
     assert len(chain)-1+1+(p+2)==b+1
     # S is truncated own outer, sink column chain to D0.
     S0=(s,)+W0[1:]
     assert diff(S0,T0)=={(u,b) for u in range(1,D[b-2]+2)}
     assert T0[-2]>=S0[-1]
     first=D[b-2]+1
     if len(chain)>1:assert interval(chain[-1],chain[-2])[0]==first
     else:assert t==first
     Z=T(S0,a);Dt=T(D,a)
     cup=rem(Z,Dt,a-2,-1) # remove columns original s=a−1,...,1; transpose last col a0
     assert len(cup)-1==a-1 and safe(cup) and cup[-1]==Dt
     assert all(x[0]==b for x in cup[:-1])
     assert not({T(x,b) for x in cup}&holes)
     st["sink_steps"]+=len(cup)-1
     st["cases"]+=1;st["row_jumps"]+=len(chain)-1
   st["dimensions"]+=1
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
