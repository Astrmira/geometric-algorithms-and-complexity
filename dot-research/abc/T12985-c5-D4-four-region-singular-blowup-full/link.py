import itertools as it,collections as co,json
c=co.Counter();parts=[]
for k in range(1,5):
 for w in it.product(range(k),repeat=4):
  if len(set(w))!=k:continue
  z=sum(w[i]==w[j] for i,j in it.combinations(range(4),2));r=4-k;J=6*(6+z);q=J-r-1
  c[q]+=1;parts.append((w,z,r,J,q))
assert c=={35:24,40:36,45:6,51:8,68:1}
print(json.dumps({"ordered_partition_count":len(parts),"reduced_link_betti":dict(c),"selected_physical_local_betti":{q+28:m for q,m in c.items()},"records":parts},sort_keys=True))