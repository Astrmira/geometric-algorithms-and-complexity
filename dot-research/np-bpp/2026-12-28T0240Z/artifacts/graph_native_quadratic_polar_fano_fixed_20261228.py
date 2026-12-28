# Independent exact finite arithmetic check of analytic 3-copy cyclic Fano.
import itertools,json,sys
N=21;lines=sorted({tuple(sorted([a,b,a^b])) for a,b in itertools.combinations(range(1,8),2)})
def par(x):return x.bit_count()&1
def rank(vs):
 B={}
 for v in vs:
  while v:
   p=v.bit_length()-1
   if p in B:v^=B[p]
   else:B[p]=v;break
 return len(B)
rows=[tuple(7*c+a-1 for a in R) for c in range(3) for R in lines]
for c in range(3):
 t=list(rows[7*c]);t[0]=7*((c+1)%3)+lines[0][0]-1;rows[7*c]=tuple(t)
assert len(set(tuple(sorted(r)) for r in rows))==N
assert all(len(set(r))==3 for r in rows)
assert all(sum(a in r for r in rows)==3 for a in range(N))
B=[sum(1<<a for a in R) for R in rows]
C=[sum(1<<i for i,R in enumerate(rows) if a in R) for a in range(N)]
assert rank(B)==rank(C)==14
seen={0};todo=[0]
while todo:
 a=todo.pop()
 for j,R in enumerate(rows):
  if a in R:
   for t in R:
    if t not in seen:seen.add(t);todo.append(t)
assert len(seen)==N
params=[(a,b,c) for a,b,c in itertools.product(range(8),repeat=3) if par(a&lines[0][0])==par(b&lines[0][0])==par(c&lines[0][0])]
def xword(t):return sum((1^par(a&u))<<(7*i+a-1) for i,u in enumerate(t) for a in range(1,8))
words=[xword(t) for t in params]
assert len(set(words))==128 and all(all(par(x&r) for r in B) for x in words)
one=(1<<N)-1;K=[]
for x in words:
 y=x^one
 if rank(K+[y])>len(K):K.append(y)
assert len(K)==7
pairs=list(itertools.combinations(range(7),2));P=[sum(par(r&K[i]&K[j])<<k for k,(i,j) in enumerate(pairs)) for r in B]
assert len(set(P))==21 and all(P)
left=[v for v in range(1<<N) if all(not par(v&c) for c in C)]
assert len(left)==128 and all(v.bit_count()%4==0 for v in left)
affine=[];strong=[]
for x in words:
 q=sum(int((x&r)==r)<<j for j,r in enumerate(B))
 if all(not par(v&q) for v in left):affine.append(x)
 assert all(par(q&(((1<<7)-1)<<(7*c)))==1 for c in range(3))
 if not q:strong.append(x)
assert len(affine)==4 and not strong
data=dict(rows=rows,rank=rank(B),d=7,polars=P,polar_rank=rank(P),all_odd_states=128,left_dim=7,baseline_survivors=affine,strong_survivors=strong,actual_target_count=0,copy_supports=[sum(par(c&(((1<<7)-1)<<(7*i)))<<j for j,c in enumerate(C)) for i in range(3)])
with open(sys.argv[1] if len(sys.argv)>1 else 'graph_native_quadratic_polar_fano_fixed_20261228_result.json','w') as f:json.dump(data,f,sort_keys=True,separators=(',',':'))
print(json.dumps(data))
