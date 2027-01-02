import itertools,json,collections
D=json.load(open('central-full-middle-physical-controls.json'))
def det(P,i,j,k):a,b,c=P[i],P[j],P[k];return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def rect(u,c,b):return sum(1<<(i*b+j) for i in range(u) for j in range(c))
def ideal(P,S,A,B,rev=False,restrict=False):
 S=list(S);O={i:0 for i in S};S=S[::-1] if rev else S;U={};C={}
 for j in range(len(S)-1,-1,-1):
  for i in range(j):
   p,q=S[i],S[j]
   if restrict and P[p][1]>P[q][1]:continue
   u=c=1
   for k in range(j+1,len(S)):
    r=S[k]
    if (q,r) not in U:continue
    s=det(P,p,q,r);assert s
    if (s>0)!=rev:u=max(u,1+U[q,r])
    else:c=max(c,1+C[q,r])
   assert u<=A and c<=B;U[p,q]=u;C[p,q]=c;O[p]|=rect(u,c,B)
 return O
def lattice(a,b):return [t for t in range(1<<(a*b)) if all(not t>>i&1 or t&rect(i//b+1,i%b+1,b)==rect(i//b+1,i%b+1,b) for i in range(a*b))]
N=low=high=both=0
for q in D:
 P=sorted(map(tuple,q['P']));n=len(P);V=range(n);C={(i,j) for i,j in itertools.combinations(V,2) if P[i][1]>P[j][1]}
 O=ideal(P,V,3,3,restrict=True)
 groups=[[],[],[],[]]
 for i in V:
  r=any(x==i for x,y in C);l=any(y==i for x,y in C);groups[2 if r and l else 0 if r else 1 if l else 3].append(i)
 for S,(a,b) in zip(groups,[(3,2),(2,3),(2,2),(3,3)]):
  T={i:sum(1<<(u*b+c) for u in range(a) for c in range(b) if O[i]>>(3*u+c)&1) for i in S};assert all(sum(1<<(3*u+c) for u in range(a) for c in range(b) if T[i]>>(u*b+c)&1)==O[i] for i in S)
  L=lattice(a,b);F=(1<<(a*b))-1
  for k in range(1<<len(S)):
   R=[i for j,i in enumerate(S) if k>>j&1];X=ideal(P,R,a,b);I=ideal(P,R,a,b,True);G={i:F^sum(1<<(a*b-1-z) for z in range(a*b) if I[i]>>z&1) for i in R};Q={T[i] for i in R};assert len(Q)==len(R)==len(set(X.values()))==len(set(G.values()))
   for i in R:
    t=T[i];assert not X[i]&~t and not t&~G[i]
    if all(z&~t or z in Q for z in L):assert X[i]==t;low+=1
    if all(t&~z or z in Q for z in L):assert G[i]==t;high+=1
   N+=1
print('PARTIAL POOLS PASS subsets',N,'closed lower tests',low,'closed upper tests',high)
