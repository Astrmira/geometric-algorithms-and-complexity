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
  for b in range(2,9):
   for d in ideals(a-1,b-1):
    D=d+(0,);w=D[0];t=w+1
    # Mandatory indices are before or at the first removable-corner row.
    c=next((k for k in range(1,b) if D[k-1]>D[k]),b-1)
    if w==a-1:continue
    for bits in product([0,1],repeat=c):
     H={i+1 for i,v in enumerate(bits) if v};h=len(H)
     if not H:continue
     M={S(D,a,i) for i in H}
     for j in H:
      if j+1 in H:continue
      k=max([0]+[i for i in range(1,j) if i not in H])
      high=sum(i>j for i in H)
      A=S(D,a,j+1)
      pref=[S(D,a,l) for l in range(b,j,-1) if l not in H]
      assert pref[-1]==A and len(pref)-1==b-j-1-high and safe(pref)
      if len(pref)>1:assert interval(pref[-2],A)[1]<=t
      for s in range(t,a):
       Ds=(s,)+(t,)*(j-1)+D[j:]
       assert valid(Ds) and sub(D,Ds) and D!=Ds
       assert S(Ds,a,1)==S(D,a,j)
       if k:
        B=S(D,a,k);E=list(Ds)
        for r in range(k,j):E[r]-=1
        if s>t:E[0]-=1
        E=tuple(E);Pre=rem(W(E,a),B,b-1,0)
        assert valid(E) and inter(T(Ds,a),T(E,a))
        assert len(Pre)-1==b-1 and Pre[-1]==B and safe(Pre)
        assert not (set(Pre)&M) and all(P[1]>t for P in Pre[:-1])
        assert interval(Pre[-2],B)[1]<=s+1
        assert diff(Ds,B)=={(t,i) for i in range(k+1,j+1)}
        assert diff(B,Ds)=={(u,1) for u in range(s+1,a+1)}
        Suf=[S(D,a,l) for l in range(k,-1,-1) if l not in H]
        # S(D,a,0) equals D.
        assert len(Suf)-1==k-sum(i<k for i in H) and safe(Suf)
        assert interval(Suf[0],Suf[1])[0]>=t
        assert 1+len(Suf)-1+h==j+1+high
        st["connector_prefix_steps"]+=len(Pre)-1
        st["connector_suffix_steps"]+=len(Suf)-1
        st["positive_k"]+=1
       else:
        E=list(Ds)
        for r in range(1,j):E[r]-=1
        E=tuple(E);Pre=rem(W(E,a),D,b-1,1)+[D]
        assert valid(E) and inter(T(Ds,a),T(E,a))
        assert len(Pre)-1==b-1 and safe(Pre) and not(set(Pre)&M)
        assert all(P[1]>t for P in Pre[:-1])
        assert min(u for u,c in diff(Ds,D))>=t
        assert 1+h==j+1+high
        st["zero_k"]+=1
       assert all(sub(D,P) for P in Pre)
       Det=rem(W(Ds,a),A,b-1,0)
       assert len(Det)-1==b-1 and Det[-1]==A and safe(Det)
       assert not (set(Det)&M) and all(P[1]>t for P in Det[:-1])
       assert interval(Det[-2],A)[1]<=s+1
       assert diff(A,Ds)=={(u,1) for u in range(s+1,a+1)}|{(u,j+1) for u in range(D[j]+1,t+1)}
       assert all(valid(P) and sub(D,P) for P in pref+Det)
       st["cases"]+=1;st["detour_steps"]+=len(Det)-1
       st["high_holes_skipped"]+=high
       st["lower_run_nontrivial"]+=(j-k>1)
    st["small_type_candidates"]+=1
 st["dimensions"]=49
 # Independent all-corner check of separated two-hole complementarity impossibility.
 for a in range(2,7):
  for b in range(2,7):
   bank=[d+(0,) for d in ideals(a-1,b-1)]
   events={D:source_events(D,a,b) for D in bank}
   for D in bank:
    c=next((k for k in range(1,b) if D[k-1]>D[k]),b-1)
    for j1,j2 in combinations(range(1,c+1),2):
     if j2<j1+2:continue
     M1,M2=S(D,a,j1),S(D,a,j2)
     for E in bank:
      n,ev=events[E];z=ev.get(M1,set());y=ev.get(M2,set())
      if len(z)<n and len(y)<n:assert len(z|y)<n
      st["separated_pair_cylinder_checks"]+=1
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
