from itertools import combinations, product
# Doubled E8 roots; every squared norm =8 and contact dot product =4.
R=[]
for i,j in combinations(range(8),2):
    for a,b in product((-2,2),repeat=2):
        v=[0]*8;v[i]=a;v[j]=b;R.append(tuple(v))
assert len(R)==112
for v in product((-1,1),repeat=8):
    if sum(x<0 for x in v)%2==0:R.append(v)
def dot(x,y):return sum(a*b for a,b in zip(x,y))
assert len(R)==len(set(R))==240 and all(dot(v,v)==8 for v in R)
edges=[];deg=[0]*240
for i,j in combinations(range(240),2):
    a=dot(R[i],R[j]);assert a%4==0 and -8<=a<=4
    if a==4:edges.append((i,j));deg[i]+=1;deg[j]+=1
assert len(edges)==6720 and set(deg)=={56}
I=[]
for j in range(4):
    for a,b in product((-2,2),repeat=2):
        v=[0]*8;v[2*j]=a;v[2*j+1]=b;I.append(R.index(tuple(v)))
assert len(set(I))==16
assert all(dot(R[i],R[j])<=0 for i,j in combinations(I,2))
# All generator roots map under pairwise T to doubled integer D8 vectors
def T(v):
    return tuple(c for j in range(4) for c in (v[2*j]+v[2*j+1],-v[2*j]+v[2*j+1]))
for v in R:
    t=T(v);assert all(x%2==0 for x in t)
    assert sum(x//2 for x in t)%2==0 and dot(t,t)==2*dot(v,v)
print("EXACT E8 ROOT STOCK PASS",len(R),len(edges),sorted(set(deg)),len(I))
