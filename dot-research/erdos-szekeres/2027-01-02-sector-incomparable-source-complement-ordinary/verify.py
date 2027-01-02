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
    D=d+(0,);w=D[0];r=next((k for k in range(1,b) if D[k-1]>D[k]),b-1)
    if not w or r+2>b-1:continue
    v=D[r]
    En=list(D);En[r-1]-=1;En=tuple(En)
    Wm,Wn=W(D,a),W(En,a)
    for j in range(r+2,b):
     if any(x!=v for x in D[r:j]):break
     for i in range(r+1,j):
      M=Wm[:i]+D[i:];N=Wn[:j]+D[j:]
      assert diff(M,tuple(min(x,y) for x,y in zip(M,N)))=={(w+1,r+1)}
      assert diff(N,tuple(min(x,y) for x,y in zip(M,N)))=={(v+1,k) for k in range(i+1,j+1)}
      for typ,L,k,Z in [(0,M,i,Wm),(1,N,j,Wn)]:
       if typ==0 and i==r+1:continue
       for s in range(L[1],a):
        R=(s,)+L[1:];assert valid(R)
        # Source slot lower neighbor.
        B=Z[:k-1]+D[k-1:];A=Z[:k+1]+D[k+1:]
        F=list(R);F[k-1]-=1;F=tuple(F)
        assert valid(F) and inter(T(R,a),T(F,a))
        P=rem(W(F,a),B,b-1,0)
        assert len(P)-1==b-1 and safe(P) and P[-1]==B,(a,b,D,r,i,j,typ,s,R,B,F,P)
        bad=set(P)&{M,N}
        if typ==1 and r==1 and s==w and j==i+1:assert bad=={M}
        else:assert not bad,(a,b,D,r,i,j,typ,s, bad)
        if bad:continue
        assert diff(R,B)=={(v+1,k)}
        assert diff(B,R)=={(u,1) for u in range(s+1,a+1)}
        assert interval(P[-2],B)[1]<=s+1
        Q=[Z[:m]+D[m:] for m in range(k-1,-1,-1)]
        assert safe(Q) and not(set(Q)&{M,N})
        assert interval(Q[0],Q[1])[0]>=v+1
        R0=[Z[:m]+D[m:] for m in range(b,k,-1)]
        assert safe(R0) and not(set(R0)&{M,N}) and R0[-1]==A
        if len(R0)>1:assert interval(R0[-2],A)[1]<=v+1
        assert diff(A,R)=={(u,1) for u in range(s+1,a+1)}|{(u,k+1) for u in range(D[k]+1,v+2)}
        U=rem(W(R,a),A,b-1,0)
        assert len(U)-1==b-1 and safe(U) and U[-1]==A,(a,b,D,i,j,typ,s,R,A,U)
        assert not(set(U)&{M,N})
        assert len(R0)-1+1+1+len(Q)-1+1==b+1
        st["ordinary_"+str(typ)]+=1;st["turns"]+=len(P)-1+len(Q)-1+len(R0)-1+len(U)-1
      st["pairs"]+=1
   st["dimensions"]+=1
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
