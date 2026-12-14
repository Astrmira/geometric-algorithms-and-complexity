# Shared C1 prefixes: one near-full common core, one accumulation point, controlled precision

Fix ε>0 and 0<η<1. There is **one injective rational sequence** in three dimensions converging to (0,1,0), and one countable family of open unit balls with rational centers all containing B(0,1−η), with the following property. For every fixed b<1, b>0, all sufficiently large prefixes P_N simultaneously satisfy

    τ_r(P_N) ≥ c_{b,ε} min{N, (N/r) ln ln N}       (1 ≤ r ≤ N^b).

Here τ uses just this family and the net must be a subset of the prefix. In addition there exists δ>0 depending only on ε such that the same prefixes have the **single** logarithm ln N in place of ln ln N for 1≤r≤(ln N)^(1+δ). Coordinates and the needed witness centers use at most exp(O_{ε,η}((ln N)^(1+ε))) bits per rational. In particular the middle range N^(1/3) through N^(2/3) uses one compact sample with global common-core witnesses. This strengthens the scope, not the middle-range order of [the previous assembly](../ball-thresholds-and-precision/C1.md). It does **not** match ln(N/r) there, or give polynomial bits, an atomless law, or the entire upper tail of thresholds.

## Small-radix variant of the local exchange

Use [117 §§1–3](../../../notes/117_shared_polylog_thresholds.md), with the following changes. For a local budget m let L=ln m, choose fixed 0<α<min(1/4,ε/3), H=ceil(L^α), J=ceil(L³), d=floor(L/ln(JH⁵)), n=(JH⁵)^d. In each round take a random permutation digit of radix **J** followed by three identity digits of radices H,H³,H. Retain each label with probability 1/H. Write κ=1/4 and use the constants of §2 there (the small matching constant there is unrelated to δ here).

For clarity the probabilistic bookkeeping is as follows. The normality bounds for a mixing line now concern J independent slots before conditioning; for the actual initial thinning, conditional on all permutations, the expected retained count per such line is J/H. Thus the probability of nonnormality anywhere is at most 2dn exp(−Ω(J/H))=o(1). Given an initially thinned set and putative net, expose rounds sequentially. At a normal entry use independent three-valued slot colors with the actual category proportions; conditioning on each mixing line's counts recovers the permutation model. Cost in the log is at most 3(n/J)ln(J+1). The light-box matching proof of §2 is unchanged: it uses only the bounds [1/(2H),2/H] on retention probabilities, the total bad mass and the three identity radices. For ceil(ln H)≤k≤H each box has width 32Hk on its middle axis and H on both others; there are Θ(n/(kH³)) boxes. At least half are light, each failing with probability exp(−Ω(H^(2−κ))) independently before conditioning. The resulting exponent Ω(n/(kH^(1+κ))) dominates the conditioning cost uniformly since J≫H^(2+κ) ln J. For any fixed net of size ≤γ n ln H/(Hk), the probability of at least d/2 normal failures is therefore exp(−Ω(d n/(kH^(1+κ)))). As in §3 restrict to initial sets of size ≤2n/H. The log net count is O(n(ln H)²/(Hk)); d≫H^κ(ln H)². Taking the union over k and nets, then intersecting with normality, yields a single table with retained size m₀ between n/(2H) and 2n/H, in which every such net misses a path with at least c₀ d k hits. The κ choice, not the value of α in the original local construction, governs this last comparison.

Consequently for 1≤h≤(ln m)^(1+α/2) one table forces Ω_α(m₀ min(1,L/h)) samples: take k=max(ceil ln H,ceil(h/(c₀d))). Indeed d ln H=Θ_α(L) and dH≫L^(1+α/2). Using floor(m/m₀) independent geometrically isolated copies gives the same bound with m₀ replaced by m since m₀≤m. The number of copies is O(HJH⁵) by the floor in d. Unused slots can be filled outside all witnesses.

## Exact geometry and simultaneous isolation

Number all retained table copies, across every stage, by j=1,2,… in order. For each copy number its digits i from low to high. Write D_i(z)=3^z at identity digits and **D_i(z)=z+1 at permutation digits**, B₁=1, B_{i+1}=16 B_i max_z D_i(z). Put

    G(h)=1+∑ D_i(h_i) B_i,     Gmax=max_h G(h).
    T(v)=2^(−j)+∑_{identity i} C^(−3D_i(v_i)B_i)
                    +∑_{mixing i} v_i C^(−B_i).

Here C is a power of two at least 2^(8j+16) J² and less than twice that. Let V(y)=((1−y²)/(1+y²),2y/(1+y²)). For each retained input h and output v(h), and each clone multiplier 1≤f<2, use the rational point

    (x,V(y)),     x=f λ_j C^(−4G(h)),    y=T(v(h)).

For a path with input a, chosen output t following the current permutation at every mixing digit, take a unit ball with center

    (A,ρ V(s)),   u=λ_j C^(−4G(a))/16,    s=T(t),
    A=2u/(1+u²),   ρ=2u²/(1+u²).

Set λ₁ a positive dyadic <η/2 and recursively λ_{j+1}=λ_j C^(−4Gmax) 2^(−10j−30) using copy j's parameters. The center norm is 2u/√(1+u²)<η. All copies have 2^(−j)≤T<2^(−j)+2^(−j−4), by the rapid increase of B_i. Signed membership is exactly

    U=(1+u²)(1−V(y)·V(s)) < 2z−z²,     z=x/A,

where (y−s)²/2≤U≤4(y−s)². For an earlier point versus a later test z>2. For a later point versus a test from copy j, z≤32·2^(−10j−30), while |y−s|≥2^(−j−2); both comparisons are strict misses.

Within a copy put Δ=G(h)−G(a). Then 8 C^(−4Δ)≤z≤32 C^(−4Δ). If h≤a in most-significant-first order the point misses. Otherwise let i be the highest differing input digit; Δ is at least (14/15)B_i and at most (16/15)B_i max D_i. At an identity digit with w=h_i>a_i the tighter bounds 0.6 D_i(w)B_i<Δ<1.1 D_i(w)B_i hold by the geometric tail. The first differing output digit l from the low end controls |y−s|. At an identity difference this is between C^(−3D_l(min(v_l,t_l))B_l)/2 and twice the same power. At a mixing difference it lies between C^(−B_l)/2 and 2J C^(−B_l). These estimates follow by summing later powers with B_{l+1}≥16B_l max D_l. Hence l<i misses, l>i or equal complete output hits. If i=l is a mixing digit it misses, and a later first difference is impossible at a highest differing mixing digit since the path follows the same line permutation. For i=l identity the comparison is precisely t_i≥w (the opposite case has D_i(t_i)≤D_i(w)/3). This is exactly the exchange table: one hit on the first differing input line iff its digit lies in (a_i,t_i] at an identity position. The inequalities tolerate all the indicated clone multipliers. Distinct copies use disjoint angular intervals and distinct input words yield separated x; use f=1+l/s for clone index 0≤l<s. Fill unused slots with (0,V(−1/i)) at absolute sequence index i. These miss every ball. This proves injectivity, strict isolation and convergence.

## Simultaneous budgets

Use stages of sizes M=2^p, p=1,2,…, filling any small or unused stages as above. Assign floor(M/4) slots to an unreplicated local budget. This gives the small-threshold assertion with δ=α/4. For each integer j between 1 and floor(log₂ p) reserve floor(M/2^(j+2)) further slots and put b_j=1−2^(−j). Here j is a budget index, not a geometric copy number. Let D=floor((ln M)^(α/4)), L₀=ceil ln M; assume D≥2. For s=1,D,D²,… up to the first s with s L₀D≥M^{b_j}, assign equal portions B of this reserve, rounded down. The windows [sL₀,sL₀D] touch. Use local budget m=floor(B/s), replacing each retained point in each table copy by s clones. Omit allocations for which m is too small or L₀D+1>(ln m)^(1+α/2). For every fixed j no such omission occurs eventually, since s≤M^{b_j}, the number of windows is O_α(ln M/ln ln M) and ln m=Ω_j(ln M). For r in the window use h=ceil(r/s). Project any net to its represented labels, separately within each copy. It must therefore pay at least

    Ω_{j,α}(m ln M / h) = Ω_{j,α}(B ln M / r)
                       = Ω_{j,α}((M/r) ln ln M).

For any sufficiently large prefix there is a completed stage M≥N/4; for fixed b choose j with b_j>b so N^b≤M^{b_j} eventually. Global isolation protects all of that stage's tests. The small-threshold allocation bridges the gap below L₀. The resulting sequence is independent of b.

For precision, up to a stage of size M only poly(ln M) many copies occur, by the copy bound above and the stage and window counts. Within a copy ln Gmax=O(d(ln J+H³))=O((ln M)^(1+ε)). Thus log₂ C is poly(ln M), and log₂(1/λ_j) is a sum of only poly(ln M) earlier terms of the same allowed bit size. All powers in T are dyadic on a shared denominator. The rational circle map, multipliers and center formulas add only constant-factor or logarithmic overhead. This proves the stated bound; it does not assume small precision for all possible abstract queries.

Replay python -B check.py | diff -u CHECK.txt -. The finite audit checks the exact mixed/identity geometry, global isolation and clones with deliberate small radices. The asymptotic net statement relies on the indicated exchange proof, not this finite audit.
