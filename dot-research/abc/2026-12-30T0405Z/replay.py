W="ABAZACADAEAFAGAHAIAIHGFEDCZBJBKBLBMBMLKZ[Z[KJCNCOCPCPONJDQDRDSDSRQJETEUEUTJFVFVJVTQNKGWGWKWNWQWTROLHXHXLXOXRXTXWVUSP[MIYIYMY[YPYSYUYVYWYXY"
from itertools import combinations
from collections import Counter
import json
C=Counter()
def make(w,seq):
 S=set(seq);out=[]
 for i,c in enumerate(w):
  if 2*i in S:out.append('@')
  out.append(c)
  if 2*i+1 in S:out.extend(('@',c))
 if 2*len(w) in S:out.append('@')
 return ''.join(out)
def ds_pair(w,a,b):
 q=[]
 for x in w:
  if x in (a,b) and (not q or q[-1]!=x):q.append(x)
 return len(q)<=4
def ds(w):return all(ds_pair(w,a,b) for a,b in combinations(set(w),2))
def mask_search(w,target=0):
 n=len(w);D={x:1<<i for i,x in enumerate(sorted(set(w)))}
 interval=[[0]*(n+1) for _ in range(n+1)]
 for i in range(n):
  for j in range(i,n):interval[i][j+1]=interval[i][j]|D[w[j]]
 pre=[interval[0][(j+1)//2] for j in range(2*n+1)]
 suf=[interval[j//2][n] for j in range(2*n+1)]
 out=[];visits=0
 def dfs(seq,union,total):
  nonlocal visits
  visits+=1;a=seq[-1]
  if total>=target and not union&pre[seq[0]]&suf[a]:out.append(tuple(seq))
  for b in range(a+1,2*n+1):
   z=interval[a//2][(b+1)//2]
   if not z&union:dfs(seq+[b],union|z,total+1+b%2)
 for j in range(2*n+1):dfs([j],0,1+j%2)
 return out,visits
def literal_prefix_search(w,target=0):
 # Independent oracle: keep each old letter's projected run length after the
 # latest @. Append the literal intervening old substring followed by @.
 n=len(w);labels=sorted(set(w));ix={c:i for i,c in enumerate(labels)}
 seg={(a,b):tuple(ix[c] for c in w[a//2:(b+1)//2]) for a in range(2*n+1) for b in range(a+1,2*n+1)}
 suff=[tuple(ix[c] for c in w[a//2:]) for a in range(2*n+1)]
 out=[];visits=0
 def dfs(seq,run,total):
  nonlocal visits
  visits+=1;a=seq[-1]
  if total>=target:
   z=run.copy();seen=set()
   for j in suff[a]:
    if j not in seen:z[j]+=1;seen.add(j)
   if max(z)<=4:out.append(tuple(seq))
  for b in range(a+1,2*n+1):
   z=run.copy();seen=set();ok=True
   for j in seg[a,b]:
    if j not in seen:
     z[j]+=2;seen.add(j)
     if z[j]>4:ok=False;break
   if ok:dfs(seq+[b],z,total+1+b%2)
 for a in range(2*n+1):
  run=[1]*len(labels)
  for c in set(w[:(a+1)//2]):run[ix[c]]=2
  dfs([a],run,1+a%2)
 return out,visits
def canonical_words(n,L):
 def f(w,maxv):
  if w:yield w
  if len(w)==L:return
  for i in range(min(maxv+2,n)):
   c=chr(65+i)
   if not w and c!='A' or w and w[-1]==c:continue
   v=w+c
   if ds(v):yield from f(v,max(maxv,i))
 return f('',-1)
for w in canonical_words(3,7):
 if len(w)>5:continue
 a,va=mask_search(w);b,vb=literal_prefix_search(w)
 brute=[]
 for m in range(1,1<<(2*len(w)+1)):
  s=tuple(i for i in range(2*len(w)+1) if m>>i&1)
  if ds(make(w,s)):brute.append(s)
  C['literal_small_slot_subsets']+=1
 assert set(a)==set(b)==set(brute)
 C['small_words']+=1
 C['small_mask_visits']+=va
 C['small_literal_visits']+=vb
a,va=mask_search(W,6);b,vb=literal_prefix_search(W,6)
assert a==b==[(79,86,196,209)]
for s in a:
 v=make(W,s);assert len(v)==144 and ds(v)
 assert ''.join(c for i,c in enumerate(v.replace('@','')) if i==0 or c!=v.replace('@','')[i-1])==W
 C['full_inserted_pair_checks']+=len(set(v))*(len(set(v))-1)//2
 C['full_solutions']+=1
 C['full_max_gain']=len(v)-len(W)
C['full_mask_visits']=va;C['full_literal_visits']=vb
print(json.dumps(C,indent=2,sort_keys=True))
print('unique_word',make(W,a[0]).replace('@','\\'))

