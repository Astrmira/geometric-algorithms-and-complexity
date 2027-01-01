# 270. Weighted sparse-intersection hardness transfer and a contact-facet/fatness bridge

This gives a sufficient condition for near-full hitting hardness of geometric range families, followed by a true ordinary 3D ball specialization through inscribed 4-polytopes. It generalizes the probabilistic line-table idea used in main note 75 §1 (Hoshen–Samotij) to uneven-sized trace/contact families, using tilted incidence degrees and dependency coloring instead of within-star independence. It also isolates a connection with the classical fatness question for convex 4-polytopes. The required rich geometric contact family is not constructed here. Thus the contact specialization is conditional; it neither closes unrestricted C2 nor resolves the simultaneous C1 window.

## 1. Weighted incidence criterion

Let H=(V,E) be a simple finite hypergraph on N vertices, with distinct edges of cardinalities between k>=1 and K. Define empty-edge probabilities and corresponding tilted degrees

    p_E=2^(-|E|), d_v=sum_{E containing v} p_E,
    d_max=max_v d_v, d_bar=(sum_v d_v)/N.

Assume d_bar>0 and d_max<=C d_bar for a constant C. Let r bound every intersection size of distinct edges. For every v, form a graph on edges through v, adjacent when sharing another vertex besides v. Suppose each such star graph has an ordinary proper coloring using at most chi colors, chi>=1. If each pair of distinct vertices lies in at most lambda edges, lambda>=1, the conflict degree is <=(K-1)(lambda-1), so chi=1+(K-1)(lambda-1) suffices.

Consider a sequence N→infinity with fixed C and

    K/(N d_bar) -> 0,
    2^r K²/N -> 0,
    d_max/chi >= 10 ln N.                                  (1)

Pick X by independent Bernoulli(1/2) choices on V. There is delta=delta(C)>0 such that, with probability 1-o(1), |X|=(1/2+o(1))N and

    tau_{ceil(k/4)}(H restricted to X) > floor(delta N).      (2)

Here the hitting set must consist of labels in X and meet every edge whose intersection with X contains at least ceil(k/4) labels. Overlap control is on original edges, not on a postulated independent sampling of geometric ranges.

In the k-uniform case with unweighted maximum/average degrees D,Dbar, d_max=2^-k D and d_bar=2^-k Dbar. The assumptions reduce to D<=C Dbar, 2^r k²/N→0 and D2^-k/chi>=10 ln N; the first smallness condition then follows. In particular the linear intersection condition |E∩F|<=1 implies chi=1, but is not essential. The tilted version allows substantially different edge sizes under the weighted degree conditions.

## 2. Empty incidence mass and dependency-colored maximum degree

Let E_0(X) be edges disjoint from X. Put

    Z=sum_{E in E_0(X)} |E|, T=E[Z]=sum_E |E| p_E=N d_bar.

Empty indicators of disjoint edges are independent; those of overlapping E,F have joint empty probability p_E p_F 2^|E∩F|<=2^r p_E p_F. The diagonal variance contribution is <=sum_E |E|²p_E<=KT. Bounding ordered overlapping pairs by a sum over shared vertices (possibly overcounting) gives

    Var Z <= KT + 2^r sum_v (sum_{E containing v} |E|p_E)^2
          <= KT + 2^r K² N d_max².

Hence Var Z/T²<=K/(N d_bar)+C²2^r K²/N→0, so Z>=T/2 with probability 1-o(1).

Fix v. If v∈X its empty-edge incidence count is zero. Conditional on v absent, an edge E through v is empty with probability 2p_E. Within a color class in the star graph, these events are mutually independent because the sets E without v are disjoint. Different classes need not be independent.

Write Y_j for the number of empty edges in class j, padding to chi classes. Hölder and the independent Bernoulli moment bound give, for a>0,

    E exp(a sum_j Y_j)
      <= product_j [E exp(a chi Y_j)]^(1/chi)
      <= exp[(2d_v/chi)(exp(a chi)-1)].

Taking a=(ln2)/chi and exponential Markov gives

    Pr[sum_j Y_j >= 4d_max | v absent]
      <= exp[-(4ln2-2)d_max/chi].

The coefficient is >0.77. By (1) and a union bound, with probability 1-o(1) every vertex is incident to at most 4d_max empty edges. Present vertices have zero such edges. Thus with high probability E_0(X) itself has total incidence >=T/2 and maximum unweighted degree <=4d_max.

## 3. Goodness and uniform hardness

Say S⊂V is good if it has a witnessing family W(S) of edges disjoint from S, with total incidence >=T/2 and maximum unweighted degree <=4d_max. Goodness is downward closed (the same witness works for smaller sets). Section 2 proves X is good with probability 1-o(1).

For each fixed good S, choose once and for all one witness W(S) independently of random X. Let a_v count edges of W(S) through v, A=sum_v a_v and Amax=max_v a_v. Then A/Amax>=(T/2)/(4d_max)>=N/(8C).

If all edges in W(S) have fewer than ceil(k/4) sampled vertices, each contains at most one quarter of its own vertices in X (because |E|>=k). The incidence sum I=sum_v a_v 1_{v∈X}, of expectation A/2, is at most A/4. Hoeffding gives

    Pr[I<=A/4] <= exp[-2(A/4)^2/sum_v a_v²]
                <= exp[-A/(8Amax)] <= exp[-N/(64C)].

This probability is unconditional for each fixed S, not conditional under S⊂X. Choose delta∈(0,1/2) with binary entropy H(delta) in nats <1/(128C). There are at most exp(N H(delta)) sets of size <=delta N. Union bound over such good S gives, with probability at least 1-exp[-N/(128C)], that each has a witnessing edge containing >=ceil(k/4) sampled vertices.

On this event and the good-X event, every S⊂X of size <=delta N is good by downward closure, and one heavy witnessing edge avoids it. This proves (2). The sample size statement follows by concentration. We make no fixed-size exact-half sampling claim under these weak o(1) assumptions.

This is a sufficient criterion for any hypergraph. If its edges are genuine geometric ranges, the sampled stock inherits exactly their incidence sets; no abstract incidence family is thereby made geometric.

## 4. Inscribed 4-polytope contact specialization: genuine balls and precision

Let P be a full-dimensional convex 4-polytope with all N distinct vertices on the unit three-sphere S³ in R⁴. Select some true facets as edges of H. Each facet is exposed by a support hyperplane, and finite strict support gaps permit translating it slightly inward to a strict cap on S³ selecting exactly the facet vertices. All others stay strictly outside. No simpliciality assumption is required.

If these facets satisfy section 1 with k>=c ln N, there exists a sampled stock X of size N/2+o(N) with (2). Choose any one sample vertex p0 as a stereographic pole, remove it, discard caps containing p0. All retained caps have p0 strictly outside, so become actual ordinary R³ balls, not complements/halfspaces. A net for the retained heavy caps, augmented by p0, hits all original sampled heavy caps. Required size decreases by at most one, while ceil(k/4) stays unchanged. Thus a true 3D ball stock of Theta(N) labels at threshold Omega(ln N) has linear-size hitting lower. More ordinary ball ranges can only increase the minimum net.

If inscribed vertices have individual rational coordinates of O(ln N) bits uniformly, the actual three-dimensional points and witness powers have O(ln N)-bit rational representations with strict margins and separations >=2^(-O(ln N)). For a facet solve the fixed-dimensional homogeneous support system at four affinely independent facet vertices. Its oriented coefficients have O(ln N) bits; each nonzero support gap is >=2^(-O(ln N)); shift threshold inward by a sufficient dyadic amount. Move rational pole to e4 with rational Householder reflection (identity if already e4). Stereographic coordinates are (q1,q2,q3)/(1-q4); denominator is nonzero after pole removal, >=2^(-O(ln N)). For cap u·q>b with north pole strictly outside, eta=b-u4>0, the image is a ball with center u_{1:3}/eta and squared radius

    ||u_{1:3}||²/eta² - (b+u4)/eta,

by substituting q=(2x,||x||²-1)/(1+||x||²). We retain only nonempty heavy caps, so squared radius is positive. Fixed-dimensional rational operations preserve all stated bit and margin bounds.

Individual rational bits do not imply a common-denominator bound. Round projected data coordinates to one sufficiently fine dyadic mesh 2^(-O(ln N)), using the uniform magnitude, pair separation and power-margin bounds; all designated witness balls and distinct labels are preserved. Uniform scaling yields integer coordinates of O(ln N) bits. This is the physical integerization principle in packet 265, not a claim about the least common multiple of N denominators.

A sequence only at sparse sizes gives critical C2 lower at those sizes, not arbitrary n,s. If seed sizes have bounded consecutive multiplicative ratios and k>=c ln N uniformly, the integer-margin result supplies the full usual finite joint lower by dilation: for target size n and threshold s put R=n/s. At large R choose critical seed M between fixed positive multiples of a min(n,R ln R), with sufficiently small constant a, using the size-gap assumption. Its threshold is >=c'ln M and hitting lower >=c''M. Replace each seed point by floor(n/M) or ceil(n/M) close distinct clones preserving designated traces, with coordinate bit bound O(ln n). As M<=aR ln R and ln M>=(1/2)ln R for large R, floor(n/M)c'ln M>=s for sufficiently small a. Any net projected onto seed labels must hit every critical seed range; its size is Omega(min(n,R ln R)). Bounded R uses the trivial one-ball bound. The seed can depend on (n,s), so no same-stock C1 result follows.

## 5. Precise connection with convex 4-polytope fatness

Let f_i count i-faces, f_0=N,f_3=F, and I=f_{03} count vertex-facet incidences. The fatness normalization of Eppstein–Kuperberg–Ziegler is phi(P)=(f_1+f_2)/(N+F).

For each vertex figure (convex 3-polytope), its number of facets is at most twice its number of vertices minus four, and at least half its number of vertices plus two. These follow from Euler and minimum graph/dual-graph degree three. Summing gives

    f_1+2N <= I <= 4f_1-4N.

Apply the dual inequalities within each actual facet, summing and using exactly two facets per ridge:

    f_2+2F <= I <= 4f_2-4F.

Consequently

    1+phi(P)/2 <= I/(N+F) <= 2phi(P)-2.                     (3)

Thus unbounded total vertex-facet incidence density is equivalent to unbounded global fatness, with no simplicity/simpliciality assumption.

If a selected family of k-rich facets comprises a fixed positive fraction of all facets and its hitting number is >=cN, its facet count is >=cN (one vertex per nonempty trace gives an upper bound). Then I>=k times that count and F=O(selected count). By (3) phi(P)=Omega(k). An all/positive-fraction rich-contact family satisfying section 4 would in particular resolve the unbounded-fatness question for genuine convex 4-polytopes, even inscribed ones here. This is a serious structural barrier for that architecture. If selected facets form a vanishing fraction of all facets, this implication need not hold; selected incidence and global incidence are distinct.

For any stock U of vertices of P and any selected subfamily A of its facets define the hereditary density

    I_her(P)=max_{U,A; |U|+|A|>0}
                  (#incidences between U,A)/(|U|+|A|).

Every family of true facet traces on U of size >=k has at most I_her(P)|U|/(k-I_her(P)) distinct original facets providing such traces, when k>I_her(P), by the defining incidence bound. Taking one U vertex per facet proves the same strong hitting upper. Conversely if contact traces of size >=k on U require >=c|U| hits, there are >=c|U| distinct facets providing them, hence I_her(P)>=ck/(1+c).

Thus bounded hereditary density suffices for linear contact nets, and critical-size linear hitting hardness on actual exposed facets forces unbounded hereditary density. This diagnostic concerns contact traces, not arbitrary spherical caps or ordinary balls. We have not proved that unbounded hereditary density of convex (or inscribed) 4-polytopes forces existence of some other convex polytope with unbounded global fatness. In particular local modifications can add unrelated facets/vertices and dilute global ratios; one should not equate the two densities for a given polytope.

## 6. Literature and novelty boundaries

- Main note 75, notes/75_strips_and_four_dimensional_scales.md, blob a8f1de578996331dc5895916cc91254bf369260da435a09eb98860c8061d4be4, §1, uses the good-set proof for a specific uniform planar integer line bank. The present transfer credits this and its cited Hoshen–Samotij §3 (https://arxiv.org/pdf/2608.11457#page=3). The additions are tilted degrees for uneven edge sizes, dependency-colored star moments, and the inscribed contact/fatness specialization. The good-set method itself is prior.
- David Eppstein, Greg Kuperberg, Günter M. Ziegler, Fat 4-polytopes and fatter 3-spheres, https://arxiv.org/abs/math/0204007, introduces the fatness question and gives nonpolytopal unbounded-fatness CW-sphere constructions as well as concrete convex examples. This is not a construction of the needed inscribed rich contact family.
- Joshua Hinman, Fat Shellable Spheres, arXiv:2509.20771, https://arxiv.org/abs/2509.20771, gives unbounded fatness for shellable/dual-shellable strongly regular CW 3-spheres with inverse-Ackermann middle-face growth. This is topological, not a convex/inscribed realization. Its shifted fatness normalization is asymptotically equivalent when unbounded.

The native controls replay exact weighted empty-family expectation/variance and conditional star degrees by complete enumeration on small overlapping unequal-size hypergraphs, verify star conflict coloring, and test actual rational S³ polygon-product facets, strict caps, pole projection and flag counts. The polygon-product physical family is a deliberate negative control: each vertex has only four incident facets notwithstanding their large sizes. No finite toy is presented as a witness satisfying the asymptotic assumptions.
