# Uniform finite selectivity walls and a dimension-preserving Euclidean rank obstruction

This strengthens the two sibling results `rank-cutoff-log-selectivity-wall` and `shared-topK-landmark-dimension-wall`. Their fixed-fraction asymptotic scope can be removed. Moreover the high-dimensional graph lower needs no extra ambient coordinate.

**Theorem (uniform landmark).** For every n≥1, 1≤K≤n, and fixed affine query dimension k≥3, the worst-case minimum size of a shared set meeting the actual first K labels at every query is

    Θ_k(min{n, (n/K) log(2+n/K)}).

The lower is realized by distinct rational Euclidean sites in ambient k+1, already ambient4/query3. The previous exact Θ(n/K) for k=1,2 is unchanged.

**Theorem (uniform cutoff graph).** For every n≥2, integer 1≤s≤floor(n/2), and fixed query dimension k≥5, the worst-case number of directed arcs needed to ensure that every source of total rank R>s has a neighbor of rank≤floor(R/2), at every query, is

    Θ_k(min{n², (n²/s) log(2+n/s)}).

The lower is realized by actual distinct rational sites in ordinary R⁵ queried in that same R⁵, then embeds in all larger dimensions. Thus the full-query Euclidean phase at dimensions 1,2 / 3,4 / ≥5 matches the previously proved affine-flat phase. The k=3,4 lower in ordinary ambient3 is the skew-line microcluster construction of the preceding theorem; the k=1,2 lower is a line. The upper uses arbitrary affine scores, hence includes all Euclidean cases, and never requires random aspects of stock or query.

Logs differ only by universal constants; we use binary logs in the finite proof.

## 1. A finite halfspace hitting-bank lemma

For every n≥1 and 1≤K≤n, there are n distinct rational points in R⁴ and a finite family of strict halfspace traces H, each |H|≥K, such that any hitting set confined to the stock has size at least

    c min(n,(n/K) log₂(2+n/K)).

We additionally arrange every witness as u_H·p<b_H with all four coordinates of u_H strictly positive, and b_H>0. This latter property is useful for the Euclidean dimension-preserving construction.

The primary geometric input is Pach–Tardos, *Tight lower bounds for the size of epsilon-nets*, their Lemma 2.1 and the Theorem 2 / Lemma 2.3 transfers, https://arxiv.org/abs/1012.1240, https://cs.nyu.edu/~pach/publications/EpsilonNetAMS041311.pdf. Lemma 2.1 uses a finite family of canonical dyadic rectangles of even position indices, for every integer d≥1. Their number is exactly

    m_d = (d+3) 2^{d−2}.

For any collection S of these rectangles hitting every location covered by at least L rectangles, their lemma states |S|>m_d−2^{d−1}L when 0<L/m_d<1. Let L_d=floor((d+3)/4), an integer≥1. Since 2^{d−1}L_d≤m_d/2, the finite hard family of all traces with at least L_d rectangles has minimum hitting number >m_d/2. All traces can be witnessed away from integer rectangle boundaries by using cell-center locations of the dyadic grid (a trace at a lower-inclusive / upper-exclusive boundary agrees with the cell to its right/up; empty outside irrelevant). Theorem 2 transfers these canonical rectangle incidences to positive-axis orthant traces on an m_d-point R⁴ stock. One may concretely encode [x0,x1)×[y0,y1) by its four ordered constraints (x0,−x1,y0,−y1) and replace each coordinate by strictly increasing positive powers of 5, preserving all four one-sided finite trace comparisons. For a nonempty trace, take in each coordinate the maximum B_j of the transformed stock points in that trace. Its original one-sided box can be tightened to these maxima without changing membership. Hence this trace is exactly

    Σ_j p_j/B_j < 9/2.

Indeed for inside points every ratio≤1, so sum≤4; for any outside point some coordinate exceeds B_j and by geometric scaling its ratio is ≥5, so sum≥5. This is the positive-normal, positive-threshold strict halfspace transfer (equivalent to the paper's Lemma 2.3, with explicit strict slack). All transformed sites are distinct since the four ordered coordinates encode the original rectangle. This step uses actual rational halfspaces, not just an abstract incidence matrix.

For K≤n/2 choose the largest integer d≥1 such that

    m_d t_d ≤ n,     t_d=ceil(K/L_d).

Existence: d=1 gives m₁=2,L₁=1,t₁=K, so 2K≤n; finite since m_d→∞. The quantity t_d is nonincreasing with d, and m_{d+1}/m_d=2(d+4)/(d+3)≤5/2. By maximality,

    n < m_{d+1}t_{d+1} ≤ (5/2) m_dt_d,
    m_d > (2n/5)/t_d.

Replace each of the m_d transformed points by t_d distinct nearby rational points. The original witness traces are finite and all comparisons strict; a common sufficiently tiny rational perturbation preserves every membership. Each new trace is exactly the union of the specified complete clone groups; in particular its cardinality is ≥L_dt_d≥K. For the remainder n−m_dt_d, add distinct points sufficiently far in the positive direction along (1,1,1,1). Every witness coefficient is positive, so each padded point is strictly outside every retained trace, simultaneously. No padded point is useful to a hitting set. Project every selected clone to its original rectangle label: a hitting set for the new traces projects to an original hitting set of no larger cardinality. Thus the cost is >m_d/2.

We show m_d is the claimed uniform order, with constants independent of n,K. For d≥1, L_d≥(d+3)/8, and t_d≤1+K/L_d≤2 max(1,K/L_d). Hence

    m_d > (n/5) min(1,L_d/K).

Using n/K<(5/2)m_dt_d/K≤5m_d and d+3≤2^{d+1}, obtain

    2+n/K < 2+5(d+3)2^{d−2} ≤ 2^{2d+2}.

Therefore L_d≥(d+3)/8≥(1/16)log₂(2+n/K), and

    τ > (1/160) min(n,(n/K)log₂(2+n/K)).

The corner K>n/2 (including n=1) is trivial: choose any n distinct rational positive points and one strict positive-normal halfspace containing them all. Its hitting number 1 is at least one fourth of the stated expression because n/K<2. This establishes the finite hitting-bank lemma in all cases, with integer rounding and padding controlled.

## 2. Uniform landmark theorem

Normalize the fourth coefficient of each positive-normal witness to 1, giving affine scores h_p(q)=p₁q₁+p₂q₂+p₃q₃+p₄ and a suitable threshold at each witness q. The first K labels of this order are all in the trace H, because the trace has ≥K labels and separation to the complement is strict. Every shared top-K landmark set must hit the hard family. Its cardinality is at least the lemma's uniform bound.

Realize the same orders in actual ambient4 Euclidean stock via the previously established squared-distance lift p↦(-a/2,sqrt(C+b−||a||²/4)), h_p=a·q+b, query (q,0), common C sufficiently large. Approximate the square roots by positive rationals within the finite strict trace-complement margins; the injective map on the finite coefficient stock stays injective. No padding labels can enter the first K at any retained witness, and even if ties remain inside H they do not affect the forced intersection. Embed into higher flat dimensions. The sibling landmark upper was uniform O_k(min(n,n/K·log(2+n/K))) already, by strong halfspace VC nets and trivial full-stock scan.

## 3. Uniform cutoff graph lower WITHOUT an extra Euclidean ambient coordinate

Let N=floor(n/2), M=n−N; take the finite hitting-bank lemma with n replaced by N and K=s. It gives N target labels with rational coordinates p∈R⁴ and positive-normal strict witnesses u_H·p<b_H. Shift the entire target stock by subtracting a sufficiently large rational multiple of (1,1,1,1) and change each witness threshold accordingly. Since every u_H has positive coordinates, choose the shift so every new threshold b_H is strictly negative. Every original trace is preserved, and all points/witnesses remain rational. Below p,b denote these translated values.

There are M source labels, with distinct rational heights t_i in [2,3]. Map target points to ordinary R⁵ by the rational stereographic unit-sphere map, using a common rational δ>0:

    P(p)=( 2δp/(1+δ²||p||²), (1−δ²||p||²)/(1+δ²||p||²) ).

This is injective, all coordinates rational, and ||P(p)||=1 exactly. Source points are Y_i=(0,0,0,0,t_i), all distinct and outside the unit sphere. For each witness H and desired source i, query in the same ordinary R⁵ at

    Q(H,i)=(-((t_i−1)²/(4δ|b_H|))u_H, t_i).

At this query i is the uniquely nearest source: any other source's actual squared distance exceeds that of i by (t_j−t_i)²>0. Compare the target p with i. Write a=δ²||p||². By expanding the true squared distances,

    (1+a) [ ||Q−P(p)||² − ||Q−Y_i||² ]
      = (t_i−1)² (u_H·p−b_H)/|b_H|
        + (t_i+1)² δ²||p||².

All inequalities here are ordinary Euclidean distances, no affine surrogate.

The first term has strict sign determined by H. Choose δ positive rational sufficiently small, uniformly across the finitely many (H,i,p), to make the nonnegative second term smaller in absolute value than half the smallest nonzero first-term magnitude. For example t_i∈[2,3] implies (t_i−1)²≥1 and (t_i+1)²≤16, so choose 16 δ² max_p||p||² < (1/2) min_{H,p}|u_H·p−b_H|/|b_H|. Then target p precedes source i strictly precisely when p∈H. The source block need not be adjacent in the entire order: it is enough that all other sources are strictly after i. Consequently the total rank of source i is exactly R=|H|+1>s, and its top floor(R/2) belongs entirely to H. This includes all clone and padding details already encoded in H. All required comparisons are strict; fixed label tie-breaking between remaining points does not change the implication.

It follows that for every i, its outgoing target-neighbor set must hit every H in the hard family. Summing the uniform lower over the M sources gives Ω(M min(N,(N/s)log₂(2+N/s))). Since M≥n/2, n≥2, N≥n/3, and log₂(2+N/s)≥(1/2)log₂(2+n/s) (because n≤3N and (2+x)²≥2+3x), this is Ω(min(n²,(n²/s)log₂(2+n/s))). The construction preserves dimension 5: the target halfspace coordinates consume four directions and the source-isolation axis fifth, while unit-sphere stereographic lifting simultaneously fixes target radii and encodes the negative halfspace threshold. All n sites and finite query witnesses themselves are rational.

The earlier upper is uniform by a single global strong VC net of coefficient-space halfspaces, epsilon=s/(3n), giving O_k((n²/s)log(2+n/s)); alternatively use all n(n−1) arcs. This proves the exact order for every n,s.

## 4. Unified laws and interpretation

Writing E_k(n,s) for worst-case minimum arc count and L_k(n,K) for worst-case minimum shared landmark cardinality, in the unrestricted ambient-stock affine query model:

    E_1,E_2 = Θ(n log(2+n/s));
    E_3,E_4 = Θ(n²/s);
    E_k (k≥5) = Θ(min(n², (n²/s) log(2+n/s))).
    L_1,L_2 = Θ(n/K);
    L_k (k≥3) = Θ(min(n, (n/K) log(2+n/K))).

The E laws also hold for the same-dimensional full-query Euclidean model, by the preceding line / skew-line witnesses and this stereographic construction. The high-dimensional landmark lower at k=3 still uses an arbitrary ambient4 stock; we make no claim of the corresponding log law for ordinary ambient3 ball ranges. In all cases constants may depend on the fixed dimension.

The finite-scale strengthening follows from the explicit small canonical hard bank, rather than relying only on the asymptotic epsilon-net existence theorem. In graph storage terms these are directed arc incidence counts; a globally shared neighbor list can be represented without storing duplicate edges separately. Query scanning/time is a distinct issue, as are metric approximation and average workloads. For every query/source the guaranteed rank-reducing path takes O(log(2+n/s)) steps, but hop count alone never bounds distance evaluations or latency.
