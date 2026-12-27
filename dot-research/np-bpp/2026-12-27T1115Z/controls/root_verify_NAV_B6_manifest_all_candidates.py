"""Independently verify every actual candidate and the selected strict trajectory.
Does not re-solve the designated-extra or head matching optimization."""
import json,sys
recipe=json.load(open(sys.argv[1]));start=json.load(open(sys.argv[2]));manifest=json.load(open(sys.argv[3]));final=json.load(open(sys.argv[4]));Q=recipe['Q'];n=recipe['n'];m=recipe['m'];rows=[[] for _ in range(m)]
for v in range(n):
 i,x=divmod(v,Q);z=(((v+1)^0x9e3779b9)*0x85ebca6b)&0xffffffff;z^=z>>16;z=(z*0xc2b2ae35)&0xffffffff;z^=z>>13;p=z%5;q=(z>>16)%4
 if q>=p:q+=1
 for j in range(5):rows[j*Q+((x+recipe['shifts'][5*i+j])%Q)].append((v,int(j==p or j==q)))
def check(w):
 c=[sum(w[v]==b for v,b in row) for row in rows];return {i for i,s in enumerate(c) if not s},[c.count(k) for k in range(4)]
w=start['word'];checks=0;hist=[]
for r in manifest['rounds']:
 bad,h=check(w);assert h==r['hist']
 outcomes=[]
 for t in r['moves']:
  S=set(t['vars']);assert len(S)==t['size'];y=[b^int(v in S) for v,b in enumerate(w)]
  B,H=check(y);checks+=m
  assert sorted(B)==t['fails'] and len(B)==t['U'] and H==t['hist'] and sorted(B-bad)==t['loss'] and sorted(bad-B)==t['gain']
  if len(B)<len(bad):outcomes.append((len(B),t['root'],y,t))
 if not outcomes:assert r['best'] is None;hist.append((len(bad),len(bad)));break
 u,root,y,t=min(outcomes,key=lambda q:(q[0],q[1]));assert r['best']==t;hist.append((len(bad),u));w=y
bad,h=check(w);assert w==final['word'] and sorted(bad)==final['badRows'] and h==final['hist']
assert checks==manifest['actualRowChecks']
print(json.dumps(dict(n=n,m=m,all_candidate_row_checks=checks,history=hist,final_bad=sorted(bad),hist=h,final_word_matches=True)))
