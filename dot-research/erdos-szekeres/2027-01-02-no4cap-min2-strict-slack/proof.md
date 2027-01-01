# Strict finite min-cost-two bound, quantitative slack, and impossibility of full weight-preserving clone normalization

Assume actual finite x-ordered GP stock with no four-cap and any legal integer table E,F,t,D. Let lambda and e be the established actual backward row scores, lambda<=e<=E<=lambda+t. Same-lambda rows are cups, with mutually distinct integer e increasing in x. The established actual tail comb gives total mass of rows lambda>=D at most one, for arbitrary costs.

## 1. All costs at least two: strict bound for every D>=1

For each regular row y=lambda<D, write d=e-y. Its offsets d are distinct nonnegative integers and t>=max(2,d) when all t>=2. Hence the finite row mass is strictly less than

    Σ_{d=0}^∞ 2^(-max(2,d)) = 3/4+1/4 = 1.

Strictness also holds for an empty row. Summing the D finite regular rows and the tail gives W<D+1 for every D>=1. Thus no finite actual no4cap stock of minimum cost two can attain the sharp generic weighted bound at a positive budget.

Quantitatively, if n_y is the number of points in regular row y, the maximal mass is bounded by the sum of the first n_y terms of the decreasing sequence (1/4,1/4,1/4,1/8,...). The missing mass f(n_y) is

    f(n)=1−n/4 for 0<=n<=3,
    f(n)=2^(1−n) for n>=3.

Therefore W<=D+1−Σ_{y=0}^{D−1}f(n_y). Since f(n)>=2^(-n), Jensen's inequality, and N the complete stock size, yield W<=D+1−D·2^(-N/D) for D>0. If in addition t<=T (integer T>=2), all offsets lie in [0,T], so the regular row misses at least 2^(-T) and W<=D+1−D·2^(-T).

## 2. Consequence for any mass-preserving all-min-two transformation

Take any actual no4cap positive-budget equality stock W=D+1, including a uniform-one extremizer. No finite transformation whatsoever can simultaneously preserve actual no4cap, conserve mass, avoid increasing D, and end with all costs>=2. If new budget D'>=1 then W'<D'+1<=D+1; if D'=0 then W'<=1<D+1. Thus this is not merely an obstruction to a particular clone direction, label shift, sequence, or local algorithm. It excludes a universal finite mass-preserving clone normalization even with arbitrary high-cost splits and unrestricted label reoptimization.

For a near-equality stock W=D+1−epsilon with epsilon>0, any all-min-two output at the same positive D must have size N>=D log2(D/epsilon) and maximum cost T>=log2(D/epsilon), by the quantitative bounds. These are necessary blowup bounds (trivial when the logarithm is negative), not sufficient constructions. If budget may decrease, near-equality with epsilon<1 already forces D' = D, because W>D but any legal stock in D'<=D−1 has W<=D'+1<=D by the min-two bound.

A concrete equality stock blocked against all such finite transformations is four actual GP points x=0,1,2,3, y=(60448,89133,25509,18333), t all one, canonical legal D=1 (exact replay), W=2. A prior finite strict clone DFS also found no low-only sequence, but this theorem explains the obstruction without searching any high-split depth.

## 3. Mixed low-cost sparse subclass, all D

For arbitrary t in {1,...,T}, T>=2, temporarily count every t=1 point in each regular row as weight 1/4 rather than its true 1/2. Since offsets distinct and every temporarily counted weight<=2^(-max(2,d)), the regular row's temporary mass is <=1−2^(-T). Restore 1/4 for each cost-one regular point; let N_1,reg be their total count. Tail still has mass<=1, irrespective of low costs there. Thus

    W <= D+1−D·2^(-T)+N_1,reg/4.

In particular W<=D+1 whenever N_1,reg<=4D·2^(-T), a genuine arbitrary-D heterogeneous sparse-low subclass. For max cost three this is N_1,reg<=D/2. No new assumption about row interleaving or canonical labels is used. A corresponding finite-size version follows by replacing D·2^(-T) with Σ f(n_y) in the same argument.

## 4. D=0 equality really occurs at min cost two

The strict theorem deliberately excludes D=0. Actual integer points ((0,0),(1,2),(2,−1),(3,0)), all costs two, E=(0,1,1,2), F=(2,1,1,0), D=0. Exact u=(0,1,1,2), v=(2,1,1,0), lambda=(0,0,1,2), e=E; all pair inequalities hold. Thus W=1=D+1 with min cost two.

The finite slack and normalization obstruction are rigorous consequences of the already established row/tail theorem, not a new proof of arbitrary mixed min-one. The sparse-low inequality is an additional explicit new subfamily bound.
