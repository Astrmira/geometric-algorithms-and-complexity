"""Independent actual full-row verification of NAV's fixed adaptive B6 continuation.
The published flip lists are the only candidate moves supplied; no hidden target.
"""
import json,sys
a=json.load(open(sys.argv[1]));p=json.load(open(sys.argv[2]));Q=a['Q'];n=a['n'];rows=[[] for _ in range(a['m'])]
for v in range(n):
 i,x=divmod(v,Q);z=(((v+1)^0x9e3779b9)*0x85ebca6b)&0xffffffff;z^=z>>16;z=(z*0xc2b2ae35)&0xffffffff;z^=z>>13;p0=z%5;q=(z>>16)%4
 if q>=p0:q+=1
 for j in range(5):rows[j*Q+((x+a['shifts'][5*i+j])%Q)].append((v,int(j==p0 or j==q)))
moves=[[858,878,903,2881,2899,2905,4746,4764,4817,4844,4864],[1691,1738,3713,3741,5578,5697,5725],[1194,1195,1196,3126,3197,3198,5052],[38,99,2029,4058,5958],[1544,1710,1757,1813,1845,1850,1851,1854,1856,3544,3663,3685,3710,3779,3784,3817,3836,3847,3850,3851,3853,5528,5550,5644,5669,5716,5718,5735,5743,5763,5839]]
w=p['word'].copy()
def values():
 c=[sum(w[v]==b for v,b in row) for row in rows]
 return [i for i,x in enumerate(c) if x==0],[c.count(i) for i in range(4)]
prev,h=values();assert len(prev)==6
history=[]
for flips in moves:
 assert len(set(flips))==len(flips)
 for v in flips:w[v]^=1
 now,h=values();assert len(now)==len(prev)-1 and not set(now)-set(prev)
 history.append(dict(flips=flips,gain=sorted(set(prev)-set(now)),bad=now,hist=h));prev=now
assert prev==[6930] and h==[1,5333,3904,777]
print(json.dumps(dict(n=n,m=len(rows),before=6,after=1,actual_full_row_checks=(len(moves)+1)*len(rows),history=history,finalWord=w)))
