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
def sink(D,E,a,b):
 Z=T(W(E,a),a);DD=T(D,a)
 return [T(Z[:i]+DD[i:],b) for i in range(a,-1,-1)]
def main():
 st=defaultdict(int)
 for a in range(3,7):
  for b in range(3,7):
   w=a-1;bank=[d+(0,) for d in ideals(w,b-1)]
   ev={D:source_events(D,a,b) for D in bank}
   sev={}
   for D in bank:
    n,F=source_events(T(D,a),b,a);sev[D]={T(X,b):{bits[::-1] for bits in V} for X,V in F.items()}
   for D in bank:
    if D[0]!=w or D[1]!=w:continue
    c=next((k for k in range(1,b) if D[k-1]>D[k]),b-1)
    H=max(k+1 for k,v in enumerate(D) if v)
    Ms=[S(D,a,j) for j in range(1,c+1)]
    Dt=T(D,a);g=next((k for k in range(1,a) if Dt[k-1]>Dt[k]),a-1)
    for i in range(1,g+1):
     Vt=S(Dt,b,i);V=T(Vt,b)
     for E,(n,ee) in ev.items():
      if E==D:continue
      vv=sev[E].get(V,set())
      sx={k+1:ee[M] for k,M in enumerate(Ms) if M in ee}
      union=set.union(set(),*sx.values())
      if len(union|vv)<n:continue
      if E[0]<w:
       assert E==(w-1,)*c+D[c:] and len(sx[1])==n and len(vv)<n
       G=E
       if V in sink(E,G,a,b):
        assert i==w and H==c
        Z=list(G);Z[c-1]-=1;G=tuple(Z)
        st["lower_modified"]+=1
       assert V not in sink(E,G,a,b)
       A=W(G,a)[:c+1]+E[c+1:]
       P=rem(W(G,a),A,b-1,c)
       Q=rem(W(D,a),A,b-1,0)
       assert len(P)-1==b-c-1 and safe(P) and not(set(P)&set(Ms))
       assert len(Q)-1==b-1 and safe(Q) and not(set(Q)&set(Ms))
       assert diff(A,D)=={(a,1)}|{(u,c+1) for u in range(D[c]+1,G[c-1]+2)}
       st["lower_returns"]+=1;continue
      Et=T(E,a)
      if len(vv)==n and Et[1:]==Vt[1:] and Et[0]>=Vt[1]:continue # ordinary
      Gs=[]
      if len(union)==n:
       p=next((k for k in range(1,b) if E[k-1]>E[k]),b-1)
       j=max(k+1 for k in range(b) if Ms[p-1][k]>E[k]);v=E[p]
       assert set(sx)=={p,p+1}
       for bits in product([0,1],repeat=c):
        I={k+1 for k,z in enumerate(bits) if z}
        if not {p,p+1}<=I or len(I)<2:continue
        Hs={Ms[k-1] for k in I}
        k=max([0]+[l for l in range(1,p) if l not in I])
        G=(w,)*(max(0,k-1))+(w-1,)*(p-max(0,k-1))+E[p:]
        assert inter(T(E,a),T(G,a))
        if len(vv)<n and V in sink(E,G,a,b):
         assert v>0 and H==j
         Z=list(G);Z[j-1]-=1;G=tuple(Z)
         assert valid(G) and inter(T(E,a),T(G,a)) and V not in sink(E,G,a,b)
         st["same_modified"]+=1
        A=W(G,a)[:j+1]+E[j+1:]
        Mk=S(D,a,k)
        if k:
         assert diff(A,Mk)=={(u,j+1) for u in range(D[j]+1,G[j-1]+2)}
        else:
         assert diff(A,D)=={(a,1)}|{(u,j+1) for u in range(D[j]+1,G[j-1]+2)}
         Q=rem(W(D,a),A,b-1,0)
         assert len(Q)-1==b-1 and safe(Q) and not(set(Q)&Hs)
        assert min(u for u,r in diff(A,Mk if k else D))>=1
        P=rem(W(G,a),A,b-1,j)
        assert len(P)-1==b-j-1 and safe(P) and not(set(P)&Hs)
        if len(P)>1:assert interval(P[-2],A)[1]<=v+1
        st["same_returns"]+=1
        if len(vv)==n:Gs.append(G)
        else:assert V not in sink(E,G,a,b)
      if len(vv)==n:
       # Exceptional sink comparison: if source-clean use ordinary own return;
       # if rectangular E*, source-free choices or constructed longcap G.
       t=Vt[1];j0=next((k for k in range(2,a) if Vt[k]!=t),a-1)
       assert Et==(t-1,)*j0+Vt[j0:] and i==1
       if j0<w:assert not sx;st["source_clean_exception"]+=1
       else:
        assert E==(w,)*(c-1)+(0,)*(b-c+1)
        for G in Gs+[E,E[:c-2]+(w-1,)+E[c-1:]]:
         assert valid(G) and inter(T(E,a),T(G,a))
         Z=T(W(G,a),a)
         assert Z==(b,)+(c,)*(w-1)+(Z[-1],) and 1<=Z[-1]<=c
         assert sub(Dt,Z) and diff(Z,Dt)=={(u,1) for u in range(H+1,b+1)}|{(u,a) for u in range(1,Z[-1]+1)}
         Q=rem(W(Dt,b),Z,a-1,0)
         assert len(Q)-1==a-1 and safe(Q) and Vt not in Q
         st["modified_sink_exception_returns"]+=1
   st["dimensions"]+=1
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
