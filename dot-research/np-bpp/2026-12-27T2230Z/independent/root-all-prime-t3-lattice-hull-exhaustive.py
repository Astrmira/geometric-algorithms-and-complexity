import itertools,collections,math,json
import sympy as s
from sympy.matrices.normalforms import smith_normal_form
from sympy.polys.domains import ZZ
V=list(itertools.product((0,1),repeat=3));hist=collections.Counter();rank2_nonprimitive=[];index2=[];stable_full_pair=[]
for mask in range(1,256):
 P=[v for i,v in enumerate(V) if mask>>i&1];v0=P[0]
 M=s.Matrix([[v[j]-v0[j] for v in P[1:]] for j in range(3)]) if len(P)>1 else s.zeros(3,0)
 S=smith_normal_form(M,domain=ZZ);diag=[abs(int(S[i,i])) for i in range(min(S.shape)) if S[i,i]]
 r=len(diag);idx=math.prod(diag)
 hist[r,idx]+=1
 if r<3 and idx!=1:rank2_nonprimitive.append(mask)
 if r==3 and idx==2:
  # All primitive index-two hulls supported by parity relation of all 3 bits.
  assert all(sum(v)%2==sum(v0)%2 for v in P)
  assert len(P)==4
  index2.append(mask)
 assert idx in (1,2)
 if r==2 and all(len({(v[i],v[j]) for v in P})>=3 for i,j in itertools.combinations(range(3),2)):
  # pair projection in the affine lattice has rank2; verify normal +/-1.
  normals=M.T.nullspace();assert len(normals)==1
  a=normals[0];aa=[int(v*s.ilcm(*[w.q for w in a])) for v in a]
  assert len(set(map(abs,aa)))==1 and aa[0]!=0
  assert len(P)==3
  stable_full_pair.append(mask)
assert not rank2_nonprimitive
print(json.dumps({'all_nonempty_cube_subsets':255,'rank_index_hist':[[r,i,n] for (r,i),n in sorted(hist.items())],'all_rank_below3_primitive':True,'index2_parity_tetra_count':len(index2),'full_pair_rank2_signed_exact_one_count':len(stable_full_pair)},sort_keys=True))
