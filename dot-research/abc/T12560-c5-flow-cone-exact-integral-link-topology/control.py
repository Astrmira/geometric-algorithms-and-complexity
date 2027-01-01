import itertools as it,collections as co,json,math
from functools import reduce
def rank_mod(cols,p):
 basis={}
 for Q in cols:
  Q=dict(Q)
  while Q:
   h=max(Q);a=Q[h]
   if h in basis:
    D=basis[h]
    for i,v in D.items():
     z=(Q.get(i,0)-a*v)%p
     if z:Q[i]=z
     elif i in Q:del Q[i]
   else:
    inv=pow(a,-1,p);basis[h]={i:v*inv%p for i,v in Q.items()};break
 return len(basis)
def hmod(F,p):
 Fs=co.defaultdict(list)
 for s in F:Fs[s.bit_count()-1].append(s)
 ranks={}
 for d in sorted(Fs):
  if d<0:ranks[d]=0;continue
  pre={s:i for i,s in enumerate(Fs[d-1])};cols=[]
  for s in Fs[d]:
   t=s;sign=1;col={}
   while t:
    b=t&-t;t^=b;col[pre[s^b]]=sign%p;sign=-sign
   cols.append(col)
  ranks[d]=rank_mod(cols,p)
 return {d:len(Fs[d])-ranks[d]-ranks.get(d+1,0) for d in Fs if len(Fs[d])-ranks[d]-ranks.get(d+1,0)}
def classify(k,J):
 A=[bool(J>>i&1) for i in range(k)]
 B=[bool(J>>(k+i)&1) for i in range(k)]
 E=[bool(J>>(2*k+i)&1) for i in range(k-1)]
 good=all(a or b for a,b in zip(A,B)) and all(E[i]==(B[i] and A[i+1]) for i in range(k-1))
 c=sum(a and b for a,b in zip(A,B))
 return ({c-1:1} if good else {}),c
# direct subgraph acyclicity from path walk; not forbidden-set generator
def acyclic(k,s):
 reach=False
 for i in range(k):
  reach=reach or bool(s>>i&1)
  if reach and s>>(k+i)&1:return False
  if i<k-1 and not s>>(2*k+i)&1:reach=False
 return True
out=[]
for k in range(1,7):
 n=3*k-1;M=(1<<n)-1;acy=[acyclic(k,s) for s in range(M+1)]
 cnt=co.Counter();num=co.Counter();totalfaces=0
 for J in range(1,M+1):
  fixed=M^J;expected,c=classify(k,J)
  if not acy[fixed]:
   assert not expected;num['void']+=1;continue
  # direct exact face list (all optional subsets), then determine cone vertices from face membership
  faces=[];S=J
  while 1:
   if acy[fixed|S]:faces.append(S)
   if not S:break
   S=(S-1)&J
  totalfaces+=len(faces);F=set(faces);cone=False
  for i in range(n):
   if J>>i&1 and all((z|1<<i) in F for z in F):
    cone=True;break
  if cone:
   assert not expected;num['explicit_cone']+=1;continue
  h2=hmod(F,2);h3=hmod(F,3);assert h2==h3==expected,(k,J,h2,h3,expected)
  num['rank_both']+=1
  if expected:
   num['sphere']+=1
   m=sum((7 if i in (0,2*k-1) else 6 if i<2*k else 1) for i in range(n) if J>>i&1)
   cnt[m-c-1]+=1
 # independent generation from words and degree formula
 word=co.Counter()
 for W in it.product('ABC',repeat=k):
  c=W.count('C');a=W[0]!='B';b=W[-1]!='A';t=sum(W[i]!='A' and W[i+1]!='B' for i in range(k-1))
  word[6*k+5*c+a+b+t-1]+=1
 assert word==cnt and num['sphere']==3**k
 o={'k':k,'all_J':M,'faces_in_nonvoid':totalfaces,'counts':dict(num),'link_betti':dict(sorted(cnt.items()))};out.append(o);print(json.dumps(o),flush=True)
print(json.dumps(out,sort_keys=True))
