from itertools import combinations_with_replacement,product,combinations
from collections import defaultdict
import json
def ideals(a,b):return [tuple(reversed(t)) for t in combinations_with_replacement(range(a+1),b)]
def W(D,a):return (a,)+tuple(x+1 for x in D[:-1])
def T(D,a):return tuple(sum(v>=u for v in D) for u in range(1,a+1))
def E(D):return tuple(max(0,x-1) for x in D[1:])+(0,)
def sub(A,B):return all(x<=y for x,y in zip(A,B))
def dd(A,B):return sum(max(0,x-y) for x,y in zip(A,B))
def near(A,B):return sub(E(A),B) and sub(E(B),A)
def bad(A,B):
 k,m=A;l,n=B
 if not near(m,n):return False
 if k!=l:return True
 if k=='O':return False
 return min(dd(m,n),dd(n,m))<2
def capS(M,a,b):
 return sum((M[j-1]-M[j])*2**len(set(M[1:j])) for j in range(1,b))
def addcorn(w,a,b):
 return sum(w[k]<a-1 and (k==0 or w[k-1]>w[k]) for k in range(b-1))
def banks(a,b):
 small=[d+(0,) for d in ideals(a-1,b-1)]
 sup=defaultdict(set);paths={}
 for D in small:
  c=[k for k in range(b-1) if D[k]>D[k+1]];C=T(D,a)
  paths[D]=[]
  for bits in product([0,1],repeat=len(c)):
   d=list(D)
   for k,t in zip(c,bits):d[k]-=t
   w=W(d,a);wt=T(w,a)
   M={('O',w)}|{('S',w[:j]+D[j:]) for j in range(1,b)}|{('V',T(wt[:j]+C[j:],b)) for j in range(1,a)}
   for k,z in M:assert sub(E(z),D) and sub(D,z);sup[(k,z)].add(D)
   paths[D].append(M)
 return sup,paths
def main():
 st=defaultdict(int)
 for a in range(2,7):
  for b in range(2,7):
   sup,paths=banks(a,b)
   for (k,M),Ds in sup.items():
    if k=='S':assert len(Ds)<=capS(M,a,b)<=a*2**min(a,b-2)
    if k=='V':assert len(Ds)<=capS(T(M,a),b,a)<=b*2**min(b,a-2)
    if k=='O':assert len(Ds)==2**addcorn(E(M),a,b)
    st[k+"_capacity_checks"]+=1
    st[k+"_support_sizes"]+=len(Ds)
   H=list(sup)
   if len(H)>14:continue
   I={v:i for i,v in enumerate(H)}
   adj=[0]*len(H)
   for i,j in combinations(range(len(H)),2):
    if bad(H[i],H[j]):adj[i]|=1<<j;adj[j]|=1<<i
   maskpaths={D:[sum(1<<I[x] for x in p) for p in P] for D,P in paths.items()}
   outer={D:1<<I[('O',W(D,a))] for D in paths}
   OM=sum(1<<i for i,x in enumerate(H) if x[0]=='O')
   for mask in range(1<<len(H)):
    bads=sum(1<<i for i in range(len(H)) if mask>>i&1 and mask&adj[i]);good=mask^bads
    st["hole_configurations"]+=1
    for D,P in maskpaths.items():
     hits=[p&mask for p in P];e=min(x.bit_count() for x in hits)
     if not e:continue
     sup0=0
     for x in hits:sup0|=x
     for i,j in combinations([i for i in range(len(H)) if sup0>>i&1],2):assert near(H[i][1],H[j][1])
     if sup0&~OM==0:
      assert e==1 and mask&outer[D]
      st["outer_assignments"]+=1;continue
     common=hits[0]
     for x in hits[1:]:common&=x
     if common&good:
      assert e==1 and sup0.bit_count()==1
      st["good_mandatory_candidates"]+=1;continue
     assert any(x&good==0 for x in hits)
     st["all_good_avoidance"]+=1
 print(json.dumps(dict(st),sort_keys=True))
if __name__=="__main__":main()
