from itertools import combinations
for n in (4,6,8,10,12,14):
    def sign(a):
        return n+sum(a)-1,2-n*n-n+n*a[0]-sum(a[1:])
    balanced=0
    for ids in combinations(range(n),n//2):
        S=set(ids)
        a=[1 if i in S else -1 for i in range(n)]
        sx,sy=sign(a)
        assert sx>0>sy
        j=next(i for i in range(1,n) if i not in S)
        a[j]=-(n*n+2*n+1)
        sx,sy=sign(a)
        assert sy>0>sx
        balanced+=1
    for mask in range(1,(1<<n)-1):
        a=[1 if mask&(1<<i) else -1 for i in range(n)]
        j=a.index(-1)
        a[j]=-2*n
        sx,sy=sign(a)
        assert sx<0 and sy<0
    print(f'd={n-1}: 2 x {balanced} external traces, {(1<<n)-2} core traces')
