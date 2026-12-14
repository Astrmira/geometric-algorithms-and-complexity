from pathlib import Path
P={(u,z) for u in (2,3,4) for z in range(u+1) if u+z<=7}
q=set();s=[0,0]
for f in Path('RESULTS.txt').read_text().splitlines():
 u,z,X,T,v,C,w,N,h,k=f.split()
 u,z,C,N,k=map(int,(u,z,C,N,k))
 assert X=='exterior' and C>=0 and N>=0 and k==0 and h=='surviving'
 assert int(T)==29+u+z and (u,z) not in q
 q.add((u,z));s[0]+=C;s[1]+=N
assert q==P
print('PASS',len(q),'profiles',s)
