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
 for a in range(3,7):
  for b in range(3,7):
   w=a-1;bank=[d+(0,) for d in ideals(w,b-1)]
   ev={D:source_events(D,a,b) for D in bank}
   sev={}
   for D in bank:
    n,F=source_events(T(D,a),b,a)
    sev[D]={T(X,b):{bits[::-1] for bits in V} for X,V in F.items()}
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
      st["possible_fullH"]+=1
      if len(vv)==n:
       assert E[0]==w
       Et=T(E,a)
       if Et[1:]==Vt[1:] and Et[0]>=Vt[1]:
        st["ordinary_sink"]+=1
       else:
        h0=Vt[1];j=next((k for k in range(2,a) if Vt[k]!=h0),a-1)
        assert Et==(h0-1,)*j+Vt[j:]
        st["exceptional_sink"]+=1
        if len(union)==n:
         assert i==1 and j==w and E==(w,)*(c-1)+(0,)*(b-c+1)
         assert set(sx)=={c-1,c}
         st["exception_source_complete"]+=1
      elif E[0]<w:
       assert E==(w-1,)*c+D[c:] and 1 in sx and len(sx[1])==n,(a,b,D,E,c,i,V,sx,vv)
       st["lower_exception"]+=1
      else:
       assert len(union)==n,(a,b,D,E,c,i,V,sx,vv)
       p=next((k for k in range(1,b) if E[k-1]>E[k]),b-1)
       assert set(sx)=={p,p+1} and all(len(x)*2==n for x in sx.values())
       j=max(k+1 for k in range(b) if Ms[p-1][k]>E[k]);v=E[p]
       assert E==(w,)*p+(v,)*(j-p)+D[j:]
       st["same_source_complete"]+=1
       canon=any(all(bit==0 for bit in z) for z in vv)
       if canon:
        assert v>0
        if p<c-1:
         assert j==c and v==w-1 and i==w and H==c
        elif j==c:
         assert H==c and i==v+1
        else:
         assert H==j and i==v+1 and D[c:j]==(v+1,)*(j-c)
        st["canonical_sink_nonmandatory"]+=1
   st["dimensions"]+=1
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
