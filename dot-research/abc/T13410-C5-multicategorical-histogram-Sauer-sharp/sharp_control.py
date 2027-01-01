import itertools as it,math,json,collections as co
def histograms(m,q):
 return [h for h in it.product(range(m+1),repeat=q) if sum(h)==m]
def complexity(h):
 m=sum(h);return sum(sum(h[:i])+i<=m for i in range(1,len(h)))
def word(h):
 j=complexity(h);tails=[s for s in range(j+1,len(h)) for _ in range(h[s])];assert len(tails)<=j;w=[]
 for k in range(j,-1,-1):
  w.extend([k]*h[k])
  if k>0 and tails:w.append(tails.pop())
 assert not tails;assert tuple(w.count(s) for s in range(len(h)))==h
 return tuple(w)
def sharp(q,sizes,r):
 groups=[];i=0
 for m in sizes:groups.append(list(range(i,i+m)));i+=m
 N=i;F=set();target=0
 for H in it.product(*[histograms(m,q) for m in sizes]):
  if sum(complexity(h) for h in H)<=r:F.add(tuple(x for h in H for x in word(h)))
 B=sum(math.prod(math.comb(m,j)*math.comb(q-1,j) for m,j in zip(sizes,J)) for J in it.product(*[range(min(m,q-1)+1) for m in sizes]) if sum(J)<=r)
 assert len(F)==B
 # Direct co-shatter tests for all label subsets.
 AF=[[sum(1<<i for i,x in enumerate(sorted(F)) if x[j]!=s) for s in range(q)] for j in range(N)]
 mask=(1<<len(F))-1;yes=0;no=0;checks=0
 for size in range(N+1):
  for S in it.combinations(range(N),size):
   want=(size<=r and all(sum(j in g for j in S)<=q-1 for g in groups));found=True
   for f in it.product(range(q),repeat=size):
    M=mask
    for j,s in zip(S,f):M&=AF[j][s]
    checks+=1
    if not M:found=False;break
   assert found==want
   yes+=found;no+=not found
 return {"q":q,"sizes":sizes,"r":r,"histograms":len(F),"co_shattered":yes,"not_co_shattered":no,"forbidden_tuple_checks":checks}
out=[]
for q,sizes in [(2,[3,2]),(3,[3,2]),(4,[3,2]),(5,[2,2]),(3,[4]),(4,[4])]:
 for r in range(sum(min(m,q-1) for m in sizes)+1):out.append(sharp(q,sizes,r))
print(json.dumps({"abstract_sharp":out},sort_keys=True))