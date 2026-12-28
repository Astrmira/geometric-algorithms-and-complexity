# Actual row ternary onehot mode, exact paired affine score/C identity and legal majority repair.
# Finite local search seeded by prior legal witness; no global optimum or generic claim.
import json,sys,random,hashlib,collections
import numpy as np
D=json.load(open(sys.argv[1]));raw=open(sys.argv[1],'rb').read();R=D['rows'];n=len(R);assert n%3==0 and all(len(set(r))==3 for r in R)
X=json.load(open(sys.argv[2]));assert X['raw_sha256']==hashlib.sha256(raw).hexdigest();x=X['word'];assert len(x)==n and sum(x)<=n//3
adj=[[] for _ in range(n)]
for j,r in enumerate(R):
 for i,v in enumerate(r):adj[v].append((j,i))
assert all(len(a)==3 for a in adj)
# Seed selected owner positions; deterministic tie by random order fixed per restart.
def c(k):return int(k in (1,2))
def get(choice):
 cnt=[0]*n
 for j,t in enumerate(choice):cnt[R[j][t]]+=1
 return cnt
# Exact row graph paired plus/minus Max2Lin identity
pairs=[(a,b) for g in adj for i,a in enumerate(g) for b in g[i+1:]];assert len(pairs)==3*n
def stats(choice,cnt):
 C=2*sum(c(k) for k in cnt);S=0
 for (r,i),(s,j) in pairs:
  a=(choice[r]-i)%3;b=(choice[s]-j)%3;S+=int(a==b)+int(a==(-b)%3)
 assert 3*C==8*n-2*S and S<=4*n
 word=[int(k>=2) for k in cnt];W=sum(word);e=max(0,W-n//3)
 assert e==max(0,(cnt.count(2)-cnt.count(1))//3)
 # Trim only k2 owners; optimize physical parity locally among them, exact bound unchanged.
 parity=[sum(word[i] for i in r)%2 for r in R]
 for t in range(e):
  v=min((i for i,k in enumerate(cnt) if k==2 and word[i]),key=lambda i:(sum(2*parity[j]-1 for j,l in adj[i]),i))
  word[v]=0
  for j,l in adj[v]:parity[j]^=1
 D=sum(1-p for p in parity);assert D==sum(sum(word[i] for i in r)%2==0 for r in R) and sum(word)<=n//3
 assert D<=sum(c(k) for k in cnt)+e and D*3<=2*C or (C==0 and D==0)
 return {'C':C,'S':S,'W':sum(word),'D':D,'owner_count_hist':dict(collections.Counter(cnt)),'word_sha256':hashlib.sha256(bytes(word)).hexdigest(),'word':word}
best=None;records=[]
for restart in range(int(sys.argv[4])):
 rng=random.Random(203017+restart);choice=[]
 for j,r in enumerate(R):
  possible=[i for i,v in enumerate(r) if x[v]];choice.append(rng.choice(possible or list(range(3))))
 cnt=get(choice);start=stats(choice,cnt);start.pop('word');steps=[]
 for sweep in range(10):
  order=list(range(n));rng.shuffle(order);strict=equal=0
  for j in order:
   a=choice[j];u=R[j][a];score=[0]*3
   for b,v in enumerate(R[j]):
    if b!=a:score[b]=c(cnt[u]-1)-c(cnt[u])+c(cnt[v]+1)-c(cnt[v])
   delta=min(score);options=[b for b in range(3) if b!=a and score[b]==delta]
   if options and (delta<0 or (delta==0 and sweep<5 and rng.random()<.2)):
    b=rng.choice(options);cnt[u]-=1;cnt[R[j][b]]+=1;choice[j]=b;strict+=delta<0;equal+=delta==0
  assert cnt==get(choice);steps.append({'sweep':sweep,'strict':strict,'equal':equal,'C':2*sum(c(k) for k in cnt)})
  if not strict and not equal:break
 s=stats(choice,cnt)
 if best is None or (s['D'],s['C'])<(best['D'],best['C']):best=s.copy()
 del s['word'];records.append({'restart':restart,'start':start,'steps':steps,'end':s});print(restart,s['C'],s['D'],flush=True)
out={'raw_sha256':hashlib.sha256(raw).hexdigest(),'N':n,'initial_legal_D':X['D'],'scope':'finite local repair of exact universal paired Max2Lin3 minority-consensus identity, no global bound/solution','records':records,'best':best};open(sys.argv[3],'w').write(json.dumps(out,indent=2)+'\n')
