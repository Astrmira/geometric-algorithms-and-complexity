#!/usr/bin/env python3
import json,itertools,collections
D=json.load(open('central-full-middle-signotope20.json'));assert len(D)==20
I={t:i for i,t in enumerate(itertools.combinations(range(6),3))}
FULL=15
def rect(u,c):return sum(1<<(2*a+b) for a in range(u) for b in range(c))
def comp_rot(t):return FULL^sum(1<<(3-k) for k in range(4) if t>>k&1)
def ideal(S,m,back=False):
 S=list(S);O={i:0 for i in S};U={};H={}
 if back:S=S[::-1]
 for j in range(len(S)-1,-1,-1):
  for i in range(j):
   a,b=S[i],S[j];U[a,b]=1;H[a,b]=1
   for k in range(j+1,len(S)):
    c=S[k];sg=(m>>I[tuple(sorted((a,b,c)))]&1)
    # Incoming rank is still cup/cap in the original positive order. A reverse
    # sequence turns opposite orientation but we set original turn sign.
    if sg:U[a,b]=max(U[a,b],U[b,c]+1)
    else:H[a,b]=max(H[a,b],H[b,c]+1)
   assert U[a,b]<=2 and H[a,b]<=2;O[a]|=rect(U[a,b],H[a,b])
 return O
N=0;down=0;antichain=0;maxloss=collections.Counter();single=collections.Counter();changed_hist=collections.Counter()
for p in D:
 full=ideal(range(6),p['mask']);assert tuple(full.values())==tuple(p['order']);inc=ideal(range(6),p['mask'],True)
 assert all(comp_rot(inc[i])==full[i] for i in full)
 allT=set(full.values())
 for s in range(64):
  S=[i for i in range(6) if s>>i&1];delete=set(range(6))-set(S);Dset={full[i] for i in delete};k=len(delete);X=ideal(S,p['mask']);Y=ideal(S,p['mask'],True)
  assert len(set(X.values()))==len(S) and len(set(Y.values()))==len(S)
  lostx=sum((full[i]^X[i]).bit_count() for i in S);losty=sum((inc[i]^Y[i]).bit_count() for i in S)
  assert lostx+losty<=4*k
  H=allT-set(X.values());assert lostx==sum(t.bit_count() for t in H)-sum(t.bit_count() for t in Dset)
  for i in S:
   if X[i]!=full[i]:assert any(t&~full[i]==0 for t in Dset)
   if Y[i]!=inc[i]:assert any(full[i]&~t==0 for t in Dset)
  if all(not(t&~full[i]==0) for i in S for t in Dset):assert X=={i:full[i] for i in S};down+=1
  if all(a&~b and b&~a for a,b in itertools.combinations(Dset,2)):
   assert all(X[i]==full[i] or Y[i]==inc[i] for i in S);antichain+=1
  maxloss[k]=max(maxloss[k],lostx+losty);changed_hist[k,max(lostx,losty)]+=1
  if k==1:single[lostx+losty]+=1
  N+=1
print('PASS',N,'downsets',down,'antichains',antichain,'maxloss',dict(maxloss),'single loss',dict(single))
