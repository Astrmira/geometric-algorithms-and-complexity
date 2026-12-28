# Pure explicit C7 analytic n12 degree5 separation: original signed cone zero, split kernel aligned.
import collections,json,sys
A=lambda i:i+1;B=lambda i:i+5;C=lambda i:i+9
I=[[A(0),-A(1),-C(0)],[A(2),-A(3),-C(1)],[A(0),-A(2),-A(3)],[A(1),-C(2),-C(3)],[A(1),-A(0),-C(0)],[A(1),-A(2),-C(1)],[A(2),-A(0),-C(2)],[A(3),-A(0),-C(3)],[A(3),-A(1),-C(2)],[A(3),-A(2),-C(3)]]
def swap(l):v=abs(l);return -(1 if l>0 else -1)*(B(v-1) if v<=4 else C((v-9+2)%4))
R=I+[[swap(l) for l in c] for c in I];w=[2,2]+[1]*8;w=w*2;n=12
assert len({tuple(sorted(c)) for c in R})==20 and all(len(set(map(abs,c)))==3 for c in R);cnt=collections.Counter(l for c in R for l in c);assert all(cnt[v]+cnt[-v]==5 for v in range(1,13))
assert all(sum(w[j]*sum((1 if l>0 else -1) for l in c if abs(l)==v) for j,c in enumerate(R))==0 for v in range(1,13))
M=[]
for c in R:
 M.append([sum((1 if l>0 else -1) for l in c if abs(l)==v)%1000003 for v in range(1,13)])
k=0
for j in range(12):
 i=next((i for i in range(k,20) if M[i][j]),None)
 if i is None:continue
 M[k],M[i]=M[i],M[k];u=pow(M[k][j],-1,1000003);M[k]=[a*u%1000003 for a in M[k]]
 for i in range(k+1,20):
  c=M[i][j];M[i]=[(a-c*b)%1000003 for a,b in zip(M[i],M[k])]
 k+=1
assert k==12
plus=[2]*4+[1]*8;minus=[1]*4+[2]*4+[1]*4;assert all(sum(plus[l-1] if l>0 else -minus[-l-1] for l in c)==0 for c in R)
assert all(any(l>0 for l in c) and any(l<0 for l in c) for c in R)
adj=collections.defaultdict(set)
for j,r in enumerate(R):
 for l in r:adj[abs(l)].add(-j-1);adj[-j-1].add(abs(l))
seen={1};stack=[1]
for v in stack:
 for q in adj[v]:
  if q not in seen:seen.add(q);stack.append(q)
assert len(seen)==32
res={'variables':12,'clauses':20,'proper_connected_degree5':True,'exact_mod_prime_signed_rank':12,'strict_positive_stress':w,'split_amplitudes_positive':plus,'split_amplitudes_negative':minus,'all_rows_split_sum_zero':True,'allpositive_NAE':True,'source_rows':R,'scope':'pure logical sign-matched split-kernel separation no raw, no generic covariance acquisition'}
open(sys.argv[1],'w').write(json.dumps(res,indent=2)+'\n');print({k:v for k,v in res.items() if k!='source_rows'})
