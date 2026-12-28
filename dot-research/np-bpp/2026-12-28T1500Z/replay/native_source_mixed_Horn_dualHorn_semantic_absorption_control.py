# Exact semantic Hall-style closure of the two Horn banks, source-only finite controls.
import sys,json,collections,itertools
out=[]
for f in json.load(open(sys.argv[1]))['formulas']:
 C=f['clauses'];n=max(abs(l)for c in C for l in c);cnt=collections.Counter(l for c in C for l in c);minor={i:1 if cnt[i]<cnt[-i] else -1 for i in range(1,n+1)}
 T=[(sum(1<<(abs(l)-1)for l in c if l*minor[abs(l)]<0),sum(1<<(abs(l)-1)for l in c if l*minor[abs(l)]>0)) for c in C]
 H={i:(a,b)for i,(a,b)in enumerate(T)if b.bit_count()<=1};D={i:(b,a)for i,(a,b)in enumerate(T)if a.bit_count()<=1} # complementary Horn bank
 def feasible(B,P,F):
  if P&F:return False
  L=P
  while True:
   o=L
   for a,b in B.values():
    if a&L==a:
     if not b:return False
     L|=b
   if L&F:return False
   if L==o:return True
 def bits(z):
  while z:
   b=z&-z;yield b;z^=b
 init=(len(H),len(D));rounds=[]
 for step in range(len(T)+1):
  toH=0;toD=0
  for i,(a,b)in enumerate(T):
   if i not in H:
    # Equivalent to a=>one selected b if, conditional on a, every alternative implies chosen b in H.
    z=next((c for c in bits(b)if all(not feasible(H,a|e,c)for e in bits(b))),0)
    if z:H[i]=(a,z);toH+=1
   if i not in D:
    z=next((c for c in bits(a)if all(not feasible(D,b|e,c)for e in bits(a))),0)
    if z:D[i]=(b,z);toD+=1
  rounds.append({'round':step,'transfer_to_H':toH,'transfer_to_D':toD,'H_owners':len(H),'D_owners':len(D)})
  if not(toH or toD):break
 # independent exact truth-table comparison only on small strict fixture.
 if n<=16:
  H0=[(a,b)for a,b in T if b.bit_count()<=1 or T.index((a,b))in H]
  # verify each absorbed bank logically exactly matches all represented ORIGINAL rows.
  for x in range(1<<n):
   originalH=all(not(a&x==a)or bool(b&x)for i,(a,b)in enumerate(T)if i in H)
   newH=all(not(a&x==a)or bool(b&x)for a,b in H.values())
   xx=((1<<n)-1)^x
   originalD=all(not(a&x==a)or bool(b&x)for i,(a,b)in enumerate(T)if i in D)
   newD=all(not(a&xx==a)or bool(b&xx)for a,b in D.values())
   assert originalH==newH and originalD==newD
 # Both semantic closure banks are exact relaxations; complete one solves original.
 status='UNKNOWN'
 if len(H)==len(T):status='SAT'if feasible(H,0,0)else'NO'
 if len(D)==len(T):
  s='SAT'if feasible(D,0,0)else'NO'
  assert status in ('UNKNOWN',s);status=s
 r={'seed':f['seed'],'N':n,'initial_H_D':init,'rounds':rounds,'final_status':status};out.append(r);print(r,flush=True)
open(sys.argv[2],'w').write(json.dumps({'scope':'exact semantic bilateral Horn/dual-Horn single owner transfer, complete bank iff exact decision; no general full transfer','records':out},indent=2)+'\n')
