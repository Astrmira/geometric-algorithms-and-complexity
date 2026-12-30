# A1. Separated planar oracle: two exact calls up to relative error 7-4sqrt(3)

## Statement

In the planar hidden-query noise model of chapter 15, let the data be h-separated and h-cover a bounded convex query region. With arbitrary adaptive relative error epsilon, no additive error, the zero-error nearest-site retrieval hard cap is exactly two whenever
```
0<epsilon<=7-4 sqrt(3) = 0.0717967...
```
The upper proof below only needs q to have a site within h and the site separation; convex coverage is more than sufficient. Unlimited relative calls are allowed; read each site once before selecting exact probes. This improves the explicit chapter threshold epsilon<=1/100. The hard lower bound two throughout epsilon>0 is already given by the equilateral construction in the chapter. Our independent three-call lower above epsilon>1/3 does not settle the remaining interval.

## Reduction to a normalized survivor geometry

Let rho=(1+epsilon)/(1-epsilon), kappa=rho^2. The threshold in the statement is exactly kappa<=4/3. For each site use the relative report S to compute a lower bound S/(1+epsilon) and upper bound S/(1-epsilon); retain the sites whose lower bound is at most the minimum upper bound. All actual nearest sites survive, and every survivor has true distance in [r_*,kappa r_*], where r_* is the nearest distance (as in the chapter). If r_*=0 the zero report identifies the nearest uniquely. If at most two sites survive, at most two exact calls settle the required label. Otherwise normalize all lengths by positive r_*; the true query q has all surviving distances in [1,4/3] and all pair separations at least h/r_*>=1.

Choose a closest pair of survivors a,b, of distance D>=1. Put them at (-D/2,0),(D/2,0) and q=(x,y). Their squared distances both lie in [1,16/9]. Subtracting gives
```
|x| <= 7/(18D) < D/2.
```
Writing A=D/2-|x|>=0, their smaller squared distance gives
```
y^2 >= 1-A^2 >= 1-D^2/4.
```
Let c=(w,z) be any third survivor. Both its distances to a,b are at least D (closest-pair choice), and its distance to q is at most 4/3. In particular |c|>=sqrt(3) D/2 by adding the squared endpoint distances.

We now prove lower bounds on |y| and |z| ensuring a reflection across line ab has too different a distance to c to remain compatible with its relative reading.

## Three elementary ranges

In every range below, if |z| is below its indicated bound Z, it is less than sqrt(3)D/2. The two separation inequalities then imply |w|>=D/2+sqrt(D^2-z^2): c cannot project between the two endpoints, since one of the two horizontal endpoint separations would be <=D/2. Hence
```
|w-x| >= A + sqrt(D^2-Z^2).
```

**Range 1: 1<=D<=6/5.** We have |y|>=4/5. If |z|<=1/5, then A>=1/9 and A<=3/5. Combining the preceding horizontal bound and |y-z|>=sqrt(1-A^2)-1/5 (positive) gives
```
||q-c||^2 >= (A+sqrt(D^2-1/25))^2+(sqrt(1-A^2)-1/5)^2
 = 1+D^2+2A sqrt(D^2-1/25)-(2/5)sqrt(1-A^2)
 > 2+(2/9)(9/10)-2/5 = 9/5 > 16/9.
```
Contradiction. Thus |z|>1/5 and 4|yz|>16/25.

**Range 2: 6/5<=D<=3/2.** We have |y|>=sqrt(7)/4. If |z|<=1/2, then
```
|w-x| >= D/2 + sqrt(D^2-1/4)-7/(18D)
 >= 3/5 + sqrt(119/100)-35/108
 > 3/5+109/100-35/108 >4/3.
```
Here each term in the middle expression is increasing in D (including -7/(18D)). Contradiction. Thus |z|>1/2 and 4|yz|>sqrt(7)/2.

**Range 3: D>=3/2.** First |y|>=1/4: for D<=sqrt(15)/2 use y^2>=1-D^2/4. For D>=sqrt(15)/2, triangle inequality with c gives |q|>=sqrt(3)D/2-4/3>=3sqrt(5)/4-4/3>407/1200, and x^2<=49/1215. Thus y^2>(407/1200)^2-49/1215>1/16. Next, if |z|<=1, using the same horizontal bound,
```
|w-x| >= D/2+sqrt(D^2-1)-7/(18D)
 >= 3/4+sqrt(5)/2-7/27
 >3/4+11/10-7/27 >4/3.
```
Contradiction. So |z|>1 and 4|yz|>1.

## The reflection cannot be compatible

The two exact distances at a,b determine q up to its reflection q'=(x,-y) (in all these ranges y is nonzero). Their distances squared to the third survivor c differ by 4|yz|. If q' were also compatible with the same noisy report at c, the two positive distances would have ratio at most rho (or both zero). It follows, in either ordering of the distances, that their squared difference is at most
```
(rho^2-1)||q-c||^2 <= (4/3-1)*(4/3)^2 =16/27.
```
Every one of the three geometric ranges gave a strictly larger difference. Thus the correct reflection is uniquely determined by the already-known relative reading at c; compute its distances to all survivors and retrieve the preferred nearest label. This handles the closed kappa=4/3 endpoint. No knowledge of r_* is used by the algorithm; it only enters the normalized proof. The actual closest pair is computed on the known survivor coordinates.

## Exact independent controls

The replay uses 500 planar rational survivor stocks at q=0, all points at normalized distance in [1,4/3] and pair separation at least one relative to their nearest radius. It chooses the actual closest pair by exact squared distance, then calculates the true reflected query by exact rational orthogonal projection. The three D ranges contain 338,132,30 cases respectively. All 1,033 third-site checks confirm the stated normalized y and z squared bounds, and the true reflected versus original squared-distance ratio exceeds 4/3, using no square roots or numerical geometry. Seven rational inequalities in the proof are independently checked. The random banks are only testing the survivor geometry hypothesis, not asserting that arbitrary convex query regions are covered in those finite controls. Every such survivor annulus is consistent with the original filtering bound; the theorem proves the continuous geometry universally.

Replay file A1-plane-relative-oracle-two-call-upper-replay.js. Its JSON output is archived as a metadata file and five consecutive 100-case chunks under the same prefix `-data-meta.json`, `-data-1.json` through `-data-5.json`. Concatenate the five arrays under the meta object as its "cases" property to compare parsed output.
