# Automatic terminal tree acquisition from cheap support shadows of expensive actual basis coordinates

C4. This is a further, mechanically stronger cross-field variant of the fixed-tree projected-anchor global paid LP. No separately selected bank per owner and cut is necessary. Given a measured actual expensive material basis, map each actual owner's expensive coordinate support to its cheap span (a conservative shadow). The paid mandatory terminal-cut function is then a genuine integer symmetric submodular connectivity function on the basis terminals even though those same terminals are DEPENDENT in the cheap field. An acquired low-shadow-width tree yields actual cheap-rank banks covering expensive intersections. On that candidate tree the paid union can be optimized globally by a contracted rank Lovasz placement LP, with simultaneous deterministic rounding. Also fixed common-bank exact owner placement and automatic cheap basis tree as a smaller special approach. Strict prior connected Fourier path gives an analytic low-width carrier without supplied owner grouping or decomposition tree at solve time, conditioned on its verified measured chart/basis. No generic good basis, low width, global paid budget for arbitrary trees, or NP inclusion claim.

## 1. Actual coordinate support shadows and cross-cut banks

Use the two common actual material affine charts from the immediately preceding cross-field proof, cheap GF2, expensive GF3, with actual readout normals n_{p,j} and offsets. Owners E_i contain spans of every expensive homogeneous material form in their actual row scopes; actual rows grouped without overlap, price p_i nonnegative. Fix a basis B of the whole relevant expensive span V=span E_i from ACTUAL material readout normals, one actual ID b_j per independent expensive basis vector. Basis IDs will be mandatory ghost terminals, costless. They need not be independent in cheap field; write c_j=n_{2,b_j}.

For each owner i, expand each actual spanning vector of E_i in B and take I_i, union of indices with a nonzero coefficient. Equivalently I_i is the full coordinate support of E_i, independent of choice of spanning set of that subspace, though dependent on the actual measured basis. Mechanically Gaussian. Define cheap shadow C_i=span_GF2{c_j:j in I_i}. All C_i contained in span of all c_j. The shadows are only for acquisition; the true physical factor still uses expensive E_i and original offsets. Shadow ranks can strongly overestimate cheap rank from a specially chosen noncoordinate anchor bank, so no converse comparator promised.

For any actual placement of retained owners on a B-terminal tree, a cut partitions B=S,T, owner sets I_L,I_R. Cheap shadow shore spans
  U^c_L=span{c_j:j in S}+sum_{i in I_L} C_i,
  U^c_R=span{c_j:j in T}+sum_{i in I_R} C_i.
The expensive shore spans use actual independent basis normals plus actual E_i, as previously. Let H_e be the actual basis-material IDs of (all support coordinates in T of owners on L) union (all support coordinates in S of owners on R). This is a completely mechanical actual bank. Each cheap normal of H_e belongs to BOTH cheap shadow shores: its owner's shadow includes it, and its opposite terminal shore includes it as a ghost. Therefore rank_GF2(H_e)<=dim(U^c_L intersect U^c_R). Its expensive span CONTAINS both projected owner spans pi_T(sum E_i on L) and pi_S(sum E_i on R), and therefore contains exact expensive W_e, their direct sum by the mandatory EXPENSIVE basis projection identity. No need that bank be contained in W_e. This is exactly the preceding containment-only anchor scope.

## 2. Symmetric submodular terminal score and acquisition

Ground G consists of soft owner IDs with cheap subspaces C_i and mandatory basis ghosts with cheap one-dimensional (or zero) spans c_j. Let r_c be grouped cheap rank on G, d_c=r_c(B). On terminal cut S subset B minimize over A subset C subset G with A cap B=C cap B=S,
  F_c(S)=min [a (r_c(A)+r_c(G minus C)-d_c)+p(C)-p(A)],
integer a>0 and prices p_i>=0, or forbidding drops by A=C. Mandatory ghosts may be dependent but BOTH shores TOGETHER span the full cheap shadow space, d_c, which is the only property required in the earlier submod proof. Thus bracketed rank expression is exactly cheap shadow intersection dimension. Rank terms are submodular on separate doubled membership sets; modular price term; nesting feasible lattice. Same meet/join partial minimization proves symmetric submodular F_c with F_c(empty)=0. Exact polynomial SFM oracle with directed-cut penalties and extremal minimizers as prior proof. If no drops allowed, single set A with partition-of-owners variable and terminal constraints is enough. No integerization by simply ceiling arbitrary rational scale; prior counterexample stands.

Apply primary Korhonen--Oum exact integer connectivity oracle theorem arXiv:2601.04756 (see earlier verified runtime) on |B| terminals, with measured integer width k. Every returned cut checked. Per rooted cut choose coordinatewise least minimizing pair. The earlier lattice uncrossing for nested and disjoint terminal sets applies without change: proof never used independence in cheap field. Pay the union of cut-dropped owner IDs, place every retained owner at the deepest forced-left descendant vertex; its placements agree with every nonpaid cut witness exactly. Recomputed actual cheap shadow intersection rank w_e<=floor(F_c(S)/a); by §1 construct H_e of cheap rank<=w_e spanning the expensive W_e. This is an automatic candidate terminal tree and cheap bank acquisition, not requiring supplied grouped packets or per-projection cheap span search. It has the measured global paid union limitation of independent cut minima; no generic small union from small per-cut score. In the no-drop version ALL owners are simultaneously placed, no limitation from paid mass.

Co-credit Graph's immediately preceding fill-dropped-rows corollary: one may instead place every owner at deepest forced-left vertex respecting all cuts at which it was not paid, including owners paid on some cuts. At such a cut the extra cheap shadow rank increase <=sum of ranks of the formerly dropped C_i. If positive prices are at least these shadow ranks and a>=1, total actual all-owner shadow width <=F_c(S) (rank cost plus total drop rank <=score). Then no physical owner need be paid at all; exact solve on measured small integer k also follows. Do not replace shadow rank by expensive row arity or actual physical multiplicity without verifying inequality; shadows can have large rank. This is the earlier general fill idea applied to shadow subspaces.

## 3. Globally optimize actual paid union on the acquired candidate tree

The previous global median-Lovasz method can be applied directly to shadows on a fixed terminal tree, without constructing per-owner projection banks. At a cut, let V^c_S=span{c_j:j in S} and V^c_T similarly. Fixed base shadow intersection
  b_e=rank(V^c_S)+rank(V^c_T)-d_c>=0.
For owner ID subsets J define quotient rank functions
  r^L_e(J)=rank(V^c_S+sum_{i in J}C_i)-rank(V^c_S),
  r^R_e(J)=rank(V^c_T+sum_{i in J}C_i)-rank(V^c_T).
Each is ordinary monotone submodular grouped rank in a fixed quotient space. For actual retained placement, the exact shadow intersection =b_e+r^L(I_L)+r^R(I_R). This is the correct base+quotient decomposition despite dependent cheap ghosts.

Use previous rational placement LP with u_{iv}, z_i, side masses x_e,y_e and price objective sum p_i z_i, constrain for all edges
  b_e + rhat^L_e(x_e)+rhat^R_e(y_e)<=t.
If hidden integral placement on THIS tree with globally paid price <=eta and actual shadow width <=t, it is feasible. LP with exact greedy Lovasz rank separation polynomial bit complexity. Same deterministic strict-half mass median after globally paying z_i>=1/2 gives actual side quotient ranks <=4 times their respective Lovasz terms, so actual shadow width
  <= b_e + 4(t-b_e)<=4t
and global paid price<=2eta. Base b_e stays unchanged, no integer scaling of paid prices here. Construct H_e by exact support as §1, cheap rank<=4t. This global union bound is relative to comparator on the returned/candidate tree, not merely arbitrary hidden tree elsewhere. If ordinary no-drop shadow score already yields low width, solve directly; otherwise test new LP as stronger global paid budget selection. Failure of LP means absence of that measured fixed-tree comparator, not original physical NO.

For arbitrary rational per-owner prices, solve LP and measure actual physical paid row count separately; if p_i equals actual owner count, physical R<=2eta. The earlier containment-only cross-field gluing theorem applies: at each vertex true J_v=M_v+B_v+sum W_e subset expensive span of incident H_e and local actual ghost; enumerate cheap actual binary profiles (rank<=3w+1 in no-drop/uncross, <=12t+1 under LP), check expensive functional consistency/actual retained row values, DP match full H_e on edges, restrict local witnesses to TRUE J_v and glue there. Extra anchors need not be globally consistent on paid-only scopes. Retained physical materials all verified binary and rows count1 in expensive chart. Clamp only nonbinary outside retained rows; legal trim gives D<=2R+(N mod3) as prior. No claim final word still in global cheap chart. On YES common exact target survives all local template restrictions. Infeasible retained-profile system rules out exact target; otherwise only verified near word or UNKNOWN if paid mass cannot certify promise. Runtime 2^{O(w)}poly after tree or 2^{O(t)}poly after LP, tree acquisition exact measured integer BW complexity as above. No generic small expensive basis support width.

## 4. Smaller fixed-common-bank corollary and cheap-basis-only candidate tree

Before shadow method, a useful narrower automatic candidate is obtained by ordinary CHEAP matroid connectivity on expensive basis terminal IDs B alone:
  lambda_B(S)=rank(span c on S)+rank(span c on T)-d_c.
Use exact integer branchwidth oracle; for each edge of returned tree set W^c_e=span(c on S) intersect span(c on T). H^0_e = all actual material IDs whose cheap normal lies in W^c_e, cheap rank <=lambda_B. No require H^0 expensive normal contained in expensive W_e. For owner i, test whether its left cross projection and right cross projection respectively contained in span_exp(H^0_e). If a side fails, forbid the placement of that owner anywhere in that half-tree. Across all edges its allowed set is intersection of allowed half-tree vertex sets (or all/empty per edge), connected subtree or empty; compute simply testing every vertex or intersecting. Retain every owner with nonempty allowed set, pick any vertex therein, pay the others. Since the banks fixed and owner constraints independent, this is exact GLOBAL min paid nonnegative price for this particular common-bank model. No per-edge paid union issue. Its H^0_e contain W_e of retained placement, so previous true-span gluing applies. If the placement model too restrictive, assign supplements per side: require span_exp(H^0_e+G_{i,e,side}) contains desired projection. Use combined side-copy monotone submod rank in contracted CHEAP span modulo span(H^0_e); global LP/median bounds supplement rank by 4t and paid price 2eta, total cheap interface <=lambda_B+4t. Acquisition of individual supplemental banks by enumerating actual cheap quotient spans relative to H^0_e is complete at measured rank cap (same closure proof). No claim arbitrary low individual ranks produce low union.

For one-mode prior Fourier source, cheap B consists of every nonzero form of GF2^s. At any cut at least one cheap shore spans full s, since a vector space over GF2 cannot be union of two proper subspaces (if incomparable, add one vector unique to each; if comparable, union proper). If exactly one shore full, W^c_e contains all cheap basis normals of its opposite shore, hence H^0_e includes every actual B material on that opposite shore. Placing any owner on full shore passes the expensive containment test. When both full either passes. The forced full-shore half-trees are pairwise intersecting: two disjoint full shores would each lie inside the other's nonfull complement, contradiction. Connected subtrees of a tree have Helly property (root, choose deepest of their nearest-root vertices; pairwise intersections ensure it lies in all, by unique root path), so common placement exists for all owners. Mechanical test finds it; no paid cost, width<=s, automatically any returned cheap-basis tree works. This is just an easy rank-discordance one-mode demonstration; global query bank already solved it.

## 5. Strict actual connected growing Fourier PATH with globally large both-field charts

Use earlier fully affine-saturated Fourier mode path actual source (same verified C4 proof; no new generation). For m>=2 independent q=2^s selector mode blocks, positive connectors (v_{i,a},v_{i+1,a},z_{i,a}) for every nonzero a; cross slack affine identity z=1-v_i-v_{i+1}. Prior proper 21x occurrence-cloud canonical p0 and true force pins give full actual canonical field dimensions m(q-1) in each field, common targets all mode sequences with no adjacent nonzero and full affine span by allzero+single-nonzero modes. Every logical nonconstant readout is a within-mode subset label/complement or cross slack; actual physical clones, canonical private zeros/complements share those formulas. Actual logical/physical counts and connectivity as earlier mother. No new raw/lift.

Choose B as all q-1 actual final readout normals per mode. They form full expensive basis by prior Walsh proof, cheap span per mode rank s in direct sum across modes (global rank ms possibly huge). For every physical owner row contained in a logical within-mode source or its associated canonical cloud, its expensive coordinate support lies in that mode's basis block. Any cross-row payload and cloud owner associated to its cross slack has expensive support contained in the two consecutive mode basis blocks (in fact the two endpoint final labels). Cloud rows of pure endpoint logical labels remain in their individual mode. Constants zero support harmless. This verifies the actual support-shadow scope without hidden target.

There exists a B-terminal caterpillar: one packet hub per mode along path, attach one binary leaf tree of its q-1 basis terminals at that hub (degree<=3); all within-mode owners placed at its hub, cross owners placed at their tail mode hub. No payment. For any edge internal to attached mode leaf tree (including hub attachment), only basis-coordinate terminals of that one mode are separated from all owner hubs and other modes. One cheap shore entirely in that mode cheap span, so shadow intersection <=s. At a backbone edge splitting modes 1..i vs i+1..m, pure source shadows and all wholly internal cross owners lie within their side cheap block spans. The only crossing owners, between i and i+1, assigned left at tail i, introduce cheap coordinates of mode i+1 to that left span. Hence cheap shadow intersection contained mode i+1 cheap span, rank<=s. This covers every cut, width<=s. In no-drop terminal SFM model, the hidden comparator proves branchwidth of F_c<=s (a=1), on which exact oracle ACQUIRES a tree without those supplied mode grouping/hub placements. Canonical uncross places all actual owners on acquired tree, H_e by actual coordinate supports, cheap rank<=s, exact actual cross-field DP. Supplied measured basis B still necessary (can acquire on this source via earlier actual blind parser under its own verified canonical recourse conditions); no general sparse expensive basis guarantee. For s=O(logN), exact generic oracle acquisition QP, DP polynomial here, with no global small field dimension or global constant-fraction query (previous method boundary still applies). This is an easy structured true YES class, no solver advantage lower or generic highgirth reduction. Earlier verified simultaneous exact-repeat loggirth lift may transfer the actual typed chart/owner scopes, no new lift executed.

## 6. Pure finite shadow replay

Companion `c4-synthetic-dependent-cheap-basis-ghost-support-shadow-ternary-cut-lattice-cross-projection-bank-replay-20261228.js` two fixed pure represented examples. Expensive coordinate basis dimensions 4,5, cheap ghost ranks both3 (dependent ghosts), owner support matrices specified. Every ternary placement scored at every terminal cut; rank-lattice min/max, submodularity, nested/disjoint consistency tested; simultaneous owner placement and cheap cross-support bank vs shadow rank plus expensive span containment checks on fixed trees. No physical raw data, no new lift. Counts:
[
  {
    "d": 4,
    "dc": 3,
    "m": 6,
    "scores": 11664,
    "pairchecks": 256,
    "extChecks": 32,
    "paid": [],
    "cutchecks": 18,
    "maxShadow": 2,
    "maxBank": 2,
    "maxExp": 2
  },
  {
    "d": 5,
    "dc": 3,
    "m": 7,
    "scores": 69984,
    "pairchecks": 1024,
    "extChecks": 64,
    "paid": [
      3
    ],
    "cutchecks": 24,
    "maxShadow": 2,
    "maxBank": 2,
    "maxExp": 3
  }
]
