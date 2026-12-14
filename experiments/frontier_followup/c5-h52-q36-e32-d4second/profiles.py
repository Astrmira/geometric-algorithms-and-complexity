from itertools import combinations as cm, combinations_with_replacement as cr, permutations as perm
r=range(5);e=list(cm(r,2));P=list(perm(r));seen=set()
for h in cr(range(2,5),5):
 d=24-sum(h)
 if not 4<=d<=8:continue
 for z in cm(e,d):
  n=[{b if a==i else a for a,b in z if a==i or b==i} for i in r]
  dd=[len(n[i])+h[i] for i in r]
  if min(dd)<5 or any(dd[i]+dd[j]-(i in n[j])<11 for i,j in e):continue
  if any(h[i]+h[j]+(i in n[j])>8 for i,j in e):continue
  if any(h[i]+h[j]+h[k]+sum(v in n[u] for u,v in cm([i,j,k],2))>13 for i,j,k in cm(r,3)):continue
  if any(any(len(n[k]&n[i]&n[j])>=2 for k in n[i]&n[j])for i,j in e):continue
  key=max(tuple(h[i] for i in p)+tuple(sum(1<<b for b,j in enumerate(p) if j in n[i])for i in p)for p in P)
  if key in seen:continue
  seen.add(key);print('{'+','.join(map(str,key))+'},')
