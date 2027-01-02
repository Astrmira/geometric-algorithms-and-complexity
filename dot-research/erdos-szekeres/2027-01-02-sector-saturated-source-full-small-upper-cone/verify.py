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
 for a in range(2,9):
  for b in range(3,9):
   for d in ideals(a-1,b-1):
    D=d+(0,);w=D[0];t=w+1
    if w>=a-1:continue
    c=next((k for k in range(1,b) if D[k-1]>D[k]),b-1)
    for p in range(1,c):
     H={S(D,a,p),S(D,a,p+1)}
     A=S(D,a,p+2)
     P=[S(D,a,k) for k in range(b,p+1,-1)]
     assert len(P)-1==b-p-2 and safe(P)
     for s in range(t,a):
      R=(s,)+(t,)*p+D[p+1:]
      clean=[(s,)+(t,)*p+D[p+1:]]
      for x in range(s,a-1):
       X=(x,)+(t,)*p+D[p+1:];Y=(x+1,)+(t,)*p+D[p+1:]
       assert valid(Y) and diff(Y,X)=={(x+1,1)} and inter(X,Y)==False
       assert inter(Y,X) and inter(T(Y,a),T(X,a))
       assert diff(A,Y)=={(u,1) for u in range(x+2,a+1)}|{(u,p+2) for u in range(D[p+1]+1,t+1)}
       for Z in [X,Y]:
        Q=rem(W(Z,a),A,b-1,0)
        assert len(Q)-1==b-1 and safe(Q) and not(set(Q)&H)
        assert interval(Q[-2],A)[1]<=x+2
        st["width_detour_steps"]+=len(Q)-1
       if p>1:
        B=S(D,a,p-1)
        assert diff(Y,B)=={(t,p),(t,p+1)}
       else:
        assert min(u for u,c in diff(Y,D))>=t
       assert len(P)-1+1+p+2==b+1
       st["width_covers"]+=1
      # Any upper small shape still supported by either hole is exactly an upper ordinary width.
      for Z in ideals(a-1,b-1):
       Z=Z+(0,)
       if not sub(R,Z):continue
       if any(sub(Z,M) for M in H):
        assert Z[1:]==R[1:] and Z[0]>=s
        st["possibly_hole_contained"]+=1
       else:st["source_clean_upper_shapes"]+=1
      st["cases"]+=1
   st["dimensions"]+=1
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
