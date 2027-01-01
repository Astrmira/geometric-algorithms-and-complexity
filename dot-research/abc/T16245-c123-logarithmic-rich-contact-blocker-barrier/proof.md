# All-richness shallow contact extension and logarithmic blocker barrier

## Statement

Let P⊂R³ be N distinct actual points and let a finite bank of actual ordinary sphere witnesses have full boundary sets E of size m>=h and at most b strictly interior P labels each, as347. Deduplicate identical boundary sets. Assume only

     h >=128(b+1),                                               (1)

not h²≫N(b+1). For every fixed epsilon>0, all actual ordinary-ball queries with >=k>=h contact labels on some parent have a strong net of size

  O_epsilon( (N/k) [1+(b+1)N/h² +(b+1)^4 N^(2+7epsilon)/h^6] ).   (2)

This quantitative architecture result is useful even when h below √(N(b+1)), though not universal or always sublog. It uses two prior empty incidence results (old proper Delaunay theorem and carrier-free cyclic-contact partition bound), combined with sampling and residue compression from347.

In particular fix beta∈(1/2,1) and take h=k≈N^beta (any fixed polynomial window upper exponent <1 with k² ln(N/k)/N→∞ works similarly). If a bank of this type exhibits a full-log lower c(N/k)ln(N/k) for some fixed c>0, it NECESSARILY has

     b+1 = Omega_c,beta( (k²/N) ln(N/k) ).                          (3)

At k≈N^(2/3), b=Omega(N^(1/3)ln N), stronger than347's square-root threshold. This conclusion also covers b not satisfying (1), because if b+1>h/128 it already exceeds RHS asymptotically at k=o(N/ln N). It is conditional on rich-boundary overlap architecture, not general free balls.

## 1. Exact prior inputs, with attribution

For distinct noncyclic FULL empty-sphere parent contact sets on n distinct actual 3D labels of minimum size t>=4, sum of parent sizes
     I_s=O(n+n²/t²).
This follows from **Edelsbrunner–Sharir (1991), Theorem4.4**, printed p262/PDF p10 of https://pub.ista.ac.at/~edels/Papers/1991-01-HyperplaneIncidence.pdf , total incidence O(n^(2/3) m_cells^(2/3)+n) for selected proper Delaunay cells, substitute m_cells<=I_s/t. See exact provenance332, including lower-dimensional hull case at most one full noncyclic parent. No new claim for this old incidence theorem.

For distinct cyclic FULL empty-sphere contact sets on n actual 3D labels, circles themselves uniquely determined by triples, minimum size t>=3, prior packet330 proves
     I_c=O_epsilon(n+n^(3+7epsilon)/t^6),
using the Sharir–Sheffer–Zahl 2014 circle-incidence partition method and exact empty carrier geometry to remove carrier-heavy terms. See330 and primary SSZ arXiv:1208.0053v3 Lemma3.2. We must apply it ONLY after actual sampled spheres have no interior blockers and no extra boundary contacts off their designated circles. Neither formula presumed for original shallow spheres directly.

We may restrict epsilon to 0<epsilon<=1/7 (larger follows by relaxing exponents). Both bounds proven/quoted for actual ordinary Euclidean spheres, no genericity.

## 2. Weighted spread sampling at all allowed h

Set p=1/[2(b+1)], so pm>=ph>=64 by (1). For each E let c(E)=max circle contacts and d=m−c(E). Use EXACTLY event and conditional ordering proof of347 §2:
- sample contacts count X∈[pm/2,2pm] with probability≥1/2;
- probability sampled set noncyclic given t≥pm/2 uniform contacts >=c_0 min(1,pd), from first3 determine circle and others escape with ≥1−exp(−d(t−3)/m);
- no strict interior blocker sampled with probability >=1/2, independently;
- count outside E and blockers <=2pN with probability>=1/2 independently; total sample n<=4pN.
Thus expected selected genuinely empty noncyclic sample incidence per witness >=c pm min(1,pd). Selected original parents yield distinct sampled noncyclic contact sets (four noncoplanar sampled points determine unique sphere), each with minimum t=ceil(ph/2)>=4. On n<=4pN actual sampled stock, invoke prior proper Delaunay formula:

    total selected incidence <= C (pN + (pN)^2/(ph)^2)
                             = C (pN+N²/h²).
Outside size event no selected incidence. Take expectation and divide p:
    sum_E m min(1,p d(E)) = O(N + N²/(p h²))
                         = O(N +(b+1) N²/h²).                      (4)

Unlike347 we did not require large sample h'/√n'; its elementary linear incidence is replaced by older full-range Delaunay bound.

## 3. Separate whole sets and small-residue circles

If p d(E)>=1, charge all m in (4), keep whole E dictionary entry. If p d(E)<1, then d(E)<1/p<=m/64, so maximizing circle C contains >=63m/64 and >=h/2 labels. Charge its off-circle residue d(E) in (4), since m p d>=d. Keep residue dictionary entry and choose that actual circle. Total mass of whole entries plus residues bounded by (4).

Deduplicate chosen actual circle label sets. For each distinct circle select ONE original witness E for that circle satisfying pd<1. Its core C has m_C>=h/2 actual labels, all P intersect C are exactly those core labels (since circle on witness sphere). Extras off circle at most d<1/p, strict interior blockers <=b. This witness selection is fixed BEFORE sampling. We now separately bound the total size of these distinct original circles by sampling.

On Bernoulli p sample:
- X_C core sample count in [p m_C/2,2p m_C] with probability>=1/2 (p m_C>=32).
- No blocker and no off-circle E contact sampled. Their disjoint union size <=b+d, p(b+d)<=1/2+1=1.5. Since p<=1/2, (1−p)^(b+d)>=exp(−2p(b+d))>=exp(−3), absolute constant.
- Outside those labels and C, sample count <=2pN with prob>=1/2 independent.
Simultaneous event contributes X_C>=p m_C/2 to sample incidence, true FULL cyclic empty contact on its chosen actual witness sphere, total n<=4pN. Distinct selected original circles retain distinct sampled circle sets (>=p h/4>=16 contacts and three determine unique actual circle). Importantly this argument explicitly removes ALL off-circle boundary points; no fake equality of full contact sets.

Apply330 on this sampled cyclic subfamily with min t>=ph/4 and n<=4pN:
    total selected cyclic incidence <= C_epsilon
       (pN + (pN)^(3+7epsilon)/(p h)^6).
Taking expectation of selected mass, lower >=c p m_C per original circle, divide p:
    sum_C m_C = O_epsilon(N+p^(-4+7epsilon) N^(3+7epsilon)/h^6)
             <=O_epsilon(N+(b+1)^4 N^(3+7epsilon)/h^6),            (5)
using 0<p<=1/2 and constants 2^4. This handles even carrier-rich original circles through actual emptiness AFTER sampling, rather than applying general circle incidence with unverified carrier bounds.

## 4. Dictionary and strong net

Dictionary = whole E with pd>=1; residues E\C otherwise; all deduplicated chosen cores C. By (4),(5) total mass
     O_epsilon(N+(b+1)N²/h²+(b+1)^4 N^(3+7epsilon)/h^6).
Each dictionary entry lies on an actual sphere, so actual ordinary ball restrictions are affine-halfspace traces, exactly as347. Purchase known linear strong halfspace nets at threshold ceil(k/2) per entry with enough labels. If a real query contains >=k contact labels of a parent, either whole parent kept or splits over core/residue with one >=k/2. Hence hits selected original labels, and dividing dictionary mass by k proves (2). No assumption actual query spherical boundary agrees with parent; overlap sufficient.

## 5. Logarithmic blocker barrier

Set h=k and R=N/k. Suppose k grows polynomially, k<=N^beta_max with fixed beta_max<1, and k² ln R/N→infinity. For any b not satisfying (1), b+1>k/128≫(k²/N)ln R, so (3) already. Also if b+1>(k²/N)ln R then (3) immediate. Thus assume (1) and b+1<=(k²/N)ln R. Choose epsilon>0 with 7epsilon<2(1−beta_max) so
   (b+1)^4 N^(2+7epsilon)/k^6
    <= k² N^(−2+7epsilon) (ln R)^4
    <= N^(2 beta_max−2+7epsilon) (ln N)^4 = o(1).
Upper (2) becomes O_epsilon(R [1+(b+1)N/k²+o(1)]). If full-log lower >=c R ln R, divide R and solve (b+1)N/k²>=c' ln R for all large N (ln R→infty). This gives (3), with constants depending on c and beta_max via chosen epsilon. At k≈N^(2/3) it forces b=Omega(N^(1/3)ln N). No conclusion for critical k≈ln N, where the scale premise fails.

This is a sharper architecture necessity, not proof that many blockers suffice or free C1 is impossible. It says no merely sublinear number of blockers of the lower scale k²/N can explain high-threshold full-log hardness via rich contacts; logarithmic overload required. The old incidence theorems retained with attribution; novelty is sampling off-circle spread and chosen-circle compression under genuine original blockers, applied to real query/contact-overlap dictionary.
