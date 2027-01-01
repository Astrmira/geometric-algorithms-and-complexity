import itertools as it,math,json
def all_words(X,q):
 n=len(X);assert sorted(X)==X and len(set(X))==n
 sums=sorted(X[i]+X[j] for i in range(n) for j in range(i+1,n));assert len(set(sums))==len(sums)
 # choose 4c integral between consecutive integer sums of 2c
 center4=[2*sums[0]-1]+[sums[i]+sums[i+1] for i in range(len(sums)-1)]+[2*sums[-1]+1] if sums else [0]
 cuts=list(it.combinations_with_replacement(range(n+1),q-1));W=set()
 for c in center4:
  order=sorted(range(n),key=lambda j:(4*X[j]-c)**2)
  assert len({(4*X[j]-c)**2 for j in range(n)})==n
  for A in cuts:
   w=[0]*n
   for k,j in enumerate(order):w[j]=sum(k>=a for a in A)
   W.add(tuple(w))
 assert len(W)==math.comb(n+q-1,q-1)+math.comb(n,2)*math.comb(n+q-2,q-2)
 return W
def hist(x,G,q):return tuple(tuple(sum(x[j]==s for j in g) for s in range(q)) for g in G)
def counts(W,G,q):
 N=sum(map(len,G));m=list(map(len,G));bound=math.comb(N+q-1,q-1)+sum(a*b for a,b in it.combinations(m,2))*math.comb(N+q-2,q-2)
 h=len({hist(x,G,q) for x in W});assert h<=bound
 return h,bound
def co_dim(W,n,q):
 W=sorted(W);A=[[sum(1<<i for i,x in enumerate(W) if x[j]!=s) for s in range(q)] for j in range(n)];mask=(1<<len(W))-1;t=0;yes=0
 for k in range(n+1):
  for S in it.combinations(range(n),k):
   allavoid=True
   for f in it.product(range(q),repeat=k):
    v=mask
    for j,s in zip(S,f):v&=A[j][s]
    t+=1
    if not v:allavoid=False;break
   assert allavoid==(k<=2*(q-1));yes+=allavoid
 return t,yes
out=[]
for q,n,m in [(2,6,[2,2,2]),(3,5,[2,1,2]),(3,8,[2,3,3]),(4,7,[2,2,3]),(5,8,[3,2,3])]:
 X=[2**i for i in range(n)];W=all_words(X,q);starts=[0]
 for a in m:starts.append(starts[-1]+a)
 G=[list(range(a,b)) for a,b in zip(starts,starts[1:])];actual,bound=counts(W,G,q);assert actual==bound
 perm=list(range(0,n,2))+list(range(1,n,2));G2=[[perm[i] for i in g] for g in G];intcnt,intbud=counts(W,G2,q)
 c=None
 if n<=7:c=co_dim(W,n,q)
 out.append({"q":q,"N":n,"X":X,"groups":G,"labels":len(W),"histogram_max":bound,"contiguous":actual,"interlaced_groups":G2,"interlaced_hist":intcnt,"co_shatter_checks":c})
print(json.dumps({"physical_banks":out},sort_keys=True))