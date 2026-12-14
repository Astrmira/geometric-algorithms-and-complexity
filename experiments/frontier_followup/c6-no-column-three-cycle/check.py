from itertools import permutations
count=0
for p in range(5,202):
    if any(p%i==0 for i in range(2,p)):continue
    for a in range(1,p):
        if a**3%p!=1:continue
        for i,j in permutations([0,1,p-1],2):
            k=(-a*(i+a*j))%p
            assert (i+a*j+a*a*k)%p==0 and k not in {i,j}
            count+=1
for N in [3,6,12,24,48]:
    for u,v in permutations(range(N),2):
        def dist(x):
            return min(x%N,-x%N)
        assert (dist(u-v-N//3)<N//3 and dist(v-u-N//3)<N//3)==(dist(u-v)>N//3)
print(count,'ordered orbit checks; angular controls pass')
