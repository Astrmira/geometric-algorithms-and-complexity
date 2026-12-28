import itertools,json,sys
R=[(7,1,2),(0,3,4),(0,5,6),(1,3,5),(1,4,6),(2,3,6),(2,4,5)]
A=[sum(1<<i for i in r) for r in R]
par=lambda x:x.bit_count()&1
def q(y):return sum(((y&r).bit_count()*((y&r).bit_count()-1)//2) for r in A)%2
def B(x,y):return q(x^y)^q(x)^q(y)
def rank(vs):
 T={}
 for v in vs:
  while v:
   i=v.bit_length()-1
   if i in T:v^=T[i]
   else:T[i]=v;break
 return len(T)
P=[sum(B(1<<i,1<<j)<<j for j in range(8)) for i in range(8)]
rad=[y for y in range(256) if all(not par(y&p) for p in P)]
assert rank(P)==6 and [(y,q(y)) for y in rad]==[(0,0),(121,0),(134,1),(255,1)]
def span(K):
 V={0}
 for k in K:V|={v^k for v in V}
 return V
K=[30,102,173];L=span(K+[121]);assert len(L)==16 and all(not q(y) for y in L)
assert span(K)=={y for y in range(256) if all(not par(y&a) for a in A)}
valid=[];checked=0
for s in range(128):
 S=[i for i in range(7) if s>>i&1]
 Y={y for y in range(256) if all(not par(y&A[i]) for i in S)}
 checked+=256
 if all(not q(y) for y in Y):
  valid.append(S)
  if len(S)==4:assert Y==L and rank([A[i] for i in S])==4
assert min(map(len,valid))==4
m=[s for s in valid if len(s)==4]
assert m==[[0,3,4,5],[0,3,4,6],[0,3,5,6],[0,4,5,6]]
result=dict(rows=R,rowmasks=A,polar=P,polar_rank=rank(P),radical=[(y,q(y)) for y in rad],full_row_rank=rank(A),K=K,extended_L_basis=K+[121],min_actual_subset=4,min_sets=m,valid_hist={i:sum(len(s)==i for s in valid) for i in range(8)},all_subsets=128,word_checks=checked)
with open(sys.argv[1] if len(sys.argv)>1 else 'graph_native_qstar_witt_fano_fixed_20261228_result.json','w') as f:json.dump(result,f,separators=(',',':'),sort_keys=True)
print(result)
