import json,sympy as sp
p=json.load(open('/tmp/graph_E8_native_patch_fixed_result_20261228.json'))
N=p['N'];A=sp.zeros(N,N)
for r,L in enumerate(p['rows']):
 for i in L:A[r,i]=1
G=sp.Matrix.hstack(*A.nullspace());d=G.cols;normal=G.T
assert d==8
I=list(normal.rref()[1]) # greedy earliest actual material basis
B=normal[:,I];assert B.det()!=0
V=[tuple(normal[:,i]) for i in range(N)]
U=set(V)|{tuple(-a for a in x) for x in V}
def pair(x,y):
 if x==y:return 2
 if x==tuple(-a for a in y):return -2
 plus=tuple(a+b for a,b in zip(x,y)) in U
 diff=tuple(a-b for a,b in zip(x,y)) in U
 if plus and diff:raise ValueError('ambiguous pair')
 return -1 if plus else 1 if diff else 0
H=sp.Matrix(d,d,lambda i,j:pair(V[I[i]],V[I[j]]))
assert all(H[:k,:k].det()>0 for k in range(1,d+1))
P=B.inv().T*H*B.inv()
R=normal.T*P*normal
assert all(R[i,i]==2 for i in range(N)) and all(x.is_Integer for x in R)
assert A*R==sp.zeros(N,N)
# Full dictionary default inferred Gram is not required; fixed diagnostic counts disagreements.
F=sp.Matrix(N,N,lambda i,j:pair(V[i],V[j]))
out={'anchor_ids':I,'anchor_gram':[[int(H[i,j]) for j in range(d)] for i in range(d)],'det':int(H.det()),'full_norm2_integral_verified':True,'full_default_pair_inference_disagreements':sum(x!=y for x,y in zip(F,R))}
print(json.dumps(out,sort_keys=True))
open('/tmp/graph_E8_native_patch_anchor_metric_fixed_result_20261228.json','w').write(json.dumps(out,sort_keys=True))
