# Actual globally LP-certified improving maps: local stochastic kernel squaring gives integral maximum anchored persistency

NAV, 2026-12-28. Positive global retraction acquisition beyond ownerwise-safe products and their XOR-bridge acquisition obstacle. Costs may increase at one actual owner and decrease at another via shared-state unary potentials, summing to globally safe change. For fixed chosen target anchor at each category, a polynomial-size LP on actual local stochastic replacement kernels and transport potentials produces an INTEGRAL deterministic improving map maximizing eliminated labels among all maps certified by the true unary-consistent local marginal relaxation. Proof: square the kernels with absorbing anchors, retention probabilities square and potentials compose; any fractional optimum strictly improves, impossible. This is an actual implementation/derivation of the known higher-order maximum-persistency idea on our exact metric-amplified finite source costs, NOT new general persistency theorem or proof arbitrary safe maps acquired. Strict connected degree3 source has constant true cost but every ownerwise-safe map must be identity; LP-certified global collapse removes all states but one via cross-owner cancellation. No arbitrary exact B2/NP algorithm, no raw run.

Primary prior art explicitly credited: Alexander Shekhovtsov, "Higher Order Maximum Persistency and Comparison Theorems", arXiv:1505.00571 (https://arxiv.org/abs/1505.00571), in particular dual representation of relaxation-improving mappings and integral optimum by repeated squaring of higher-order lift (Theorems 2.8,2.18,3.3 there); also "Maximum Persistency in Energy Minimization", arXiv:1404.3653. The following self-contained formulation uses full actual factor kernels, only unary local marginal agreement, and direct transport potentials. The novelty claimed here is exact integration of this known persistency approach with actual recovered finite metric source/canonical physical energy, explicit simple composition proof and strict contrast to prior ownerwise map acquisition, not rediscovery of those general persistency theorems.
NAV mothers: actual exact amplified Hamming menu and canonical legal energy, global ownerwise-safe map/semigroup and XOR bridge boundary, affine/abelian retractions, C3 map families. Their ownerwise-safe notion is intentionally stronger and different from this global LP-certified one.

## 1. Actual local marginals and exact dual certificate for fixed global map

Actual finite category domains S_v, each nonempty size≤q, actual proper owner scopes e with distinct variable labels and full finite rational tables f_e (nonnegative in physical metric application), arity≤r. True objective
                       F(x)=sum_e f_e(x_e).
Every actual owner counted separately, even repeated scope. Fixed q,r for polynomial explicit table work; no generic compressed arbitrary function table. Choose arbitrary actual GLOBAL coordinatewise maps p_v:S_v→S_v (not necessarily individually cost-nonincreasing per owner). For fixed product p define exact local difference
               Δ_e(x_e)=f_e(p_e(x_e))−f_e(x_e).
Want verify F(p(x))≤F(x) on every complete assignment. This may hold despite positive local Δ because other owner gains compensate. We use explicit stronger local-LP criterion.

Basic actual local marginal polytope L: for each owner e a probability μ_e on all full local tuple states, μ_e≥0, sum_x μ_e(x)=1. For each v choose one reference actual incident owner e0(v), require every other incident owner's induced unary marginal on v equal reference for every s∈S_v. Isolated v not in any owner irrelevant to objective. Original complete assignments' indicator marginals feasible (L contains actual laws, may also fractional pseudo). Maximize
                   Σ_e Σ_x μ_e(x) Δ_e(x)   over L.           (1)
If optimal value≤0, actual global map safe since genuine assignments yield feasible μ. This is precisely weak L-improving map criterion for full local costs; no assertion global safety on actual assignments implies this LP stronger condition.

Exact finite rational LP dual: use free coefficient α_e for each normalization equality, and free potential λ_{e,v}(s) for unary consistency, chosen with exact zero balance
                 Σ_{e incident v} λ_{e,v}(s)=0 for all actual v,s.
Specifically a multiplier on marginal equality between nonreference e and e0(v) contributes with plus sign at e and minus at reference; any balanced list occurs this way (ignore isolated vars). Then dual is minimize Σ_e α_e subject to
        Δ_e(x) <= α_e + Σ_{v∈e} λ_{e,v}(x_v) for EVERY e,x.       (2)
The sign follows direct standard max LP nonnegative μ with equality dual free variables. L nonempty (e.g. product of arbitrary singleton labels), bounded finite simplex product, objective finite. Strong rational LP duality gives attained optimum, so (1)≤0 iff (2) feasible with
                         Σ_e α_e <=0.                          (3)
These are exact unary loss-transport potentials and scalar owner offsets, NOT forcing Δ_e≤0 owner by owner. Keeping α constants is important for general dual; no unsupported claim pure zero-balanced λ alone always suffices. For any actual x, summing (2) uses actual common state x_v across incident owners and exact balance, yielding F(p(x))−F(x)≤Σα≤0. Thus a true global safe map. Also necessary and sufficient specifically for criterion (1). All dual coefficients rational/poly bit by ordinary finite exact LP; verifies map over implicit full assignment space using actual explicit owner tables.

Composition of valid globally LP-certified maps p,q: Δ_{p∘q,e}(x)=Δ_{q,e}(x)+Δ_{p,e}(q_e(x)). Add certificates, giving α'_e=α^q_e+α^p_e and λ'_{e,v}(s)=λ^q_{e,v}(s)+λ^p_{e,v}(q_v(s)). Since SAME coordinate q_v used in every incident owner, sums of transformed λ still0 per actual state. Thus class closed under actual global composition; no independent differing per-occurrence state maps. This is a wider true safe class than ownerwise (latter simply certificates α=λ=0). Exact original objective preserved by restricting to image product as prior retraction theorem: global min explicit source assignment whenever available.

## 2. Automatic LP synthesis for fixed anchors and exact local kernel consistency

Fix once an anchor a_v∈S_v at EACH actual variable (need not identical label among variables, no satisfying target assumed). Consider desired deterministic anchored maps: fix a_v, for every other s either keep s or replace s by a_v. These are idempotent, and composition for same anchors collapses the union of removed labels. We seek maximum weighted number of removed labels among such maps satisfying TRUE relaxation-improvement criterion (1), not all globally safe maps beyond local polytope and not arbitrary anchor choices. We can choose actual anchors by a prior label-selection strategy, or try a fixed finite bank of them, but this theorem fixed anchors; no generic optimal anchor assignment acquisition claimed.

Use exact rational LP variables:
- retention ζ_{v,s}∈[0,1] for every nonanchor state s∈S_v\{a_v}. Anchor state always fixed.
- For each actual owner e and EACH input tuple x∈S_e, nonnegative row stochastic probabilities K_e(y|x) over output tuples y∈S_e restricted to support y_v∈{x_v,a_v} for ALL v∈e. Other entries zero, sum allowed output probabilities=1. There are at most2^r allowed outputs per input; finite kernels on true owner tuple alphabet, not on arbitrary local constraints.
- Shared unary retention condition: for every v∈e and every such input x with x_v=s≠a_v,
                     Σ_{y:y_v=s} K_e(y|x)=ζ_{v,s}.            (4)
For input anchor s=a_v, support already forces output anchor. Thus actual output coordinate's distribution depends ONLY on its input state s, not on other owner coordinates or which actual incident owner. Define common unary stochastic kernel k_v(t|s): if s=a fixed, otherwise t=s with prob ζ_{v,s}, t=a with prob1−ζ. All other t zero. Equation (4) plus support makes actual marginals of every K_e exactly this k_v. The multi-output correlations inside K_e are allowed arbitrary; no assumption independent global random map law exists.
- Free potentials α_e, λ_{e,v}(s), with exact balance/total (3) as §1.
- For each actual e,input x, linear expected cost inequality
   Σ_y K_e(y|x) f_e(y)−f_e(x)
                        <= α_e+Σ_{v∈e} λ_{e,v}(x_v).          (5)

All constraints are ordinary LINEAR rational. No unknown product of probabilities or fixed global distribution guessed. Number of variables/constraints polynomial in explicit owner table and domains at fixed arity q (K_e at most |S_e|·2^r), and incidence λ/ζ. Even arbitrary finite rational weight costs okay; exact bit complexity ordinary LP. Feasible identity: ζ=1 for all nonanchors, K_e delta at input, α=λ=0. Objective minimize
                   Σ_{v,s≠a_v} w_{v,s} ζ_{v,s},               (6)
where each weight strictly positive rational (default1). Bounded below0 and feasible finite linear optimum attained exactly (unbounded potential coordinates irrelevant to bounded objective; standard rational LP). Maximizes weighted eliminated labels once integral. If zero weights desired, first use positive lex tie secondary or reason separate, not need here. Isolated variables can set ζ0 all nonanchor trivially and choose arbitrary anchor preserving objective.

Note why stochastic local kernels useful: for integral ζ each output coordinate deterministic, while fractional ζ admits correlated local channels. By (4), applying each K_e to any locally consistent input marginals preserves their unary consistency (output unary law depends only on shared input unary marginal through common k_v). Thus candidate channels are sensible operators on true local relaxation. We do not claim fractional kernels themselves correspond to an actual global stochastic operation, and do not output them as physical maps. Integrality follows next.

## 3. Kernel squaring closes feasible LP and forces integral anchored maps

Take ANY feasible ζ,K,α,λ solution. Square each owner's stochastic kernel:
                  K'_e(y|x)=Σ_z K_e(z|x) K_e(y|z).
Finite row-stochastic nonnegative. Support still anchored replacement: a state is either kept or changed to its anchor, and once anchor reached it remains anchor by support; after two steps every coordinate in {original,anchor}. For nonanchor s=x_v, output s after two steps iff retained at first and retained at second. First retention probability ζ_{v,s} by (4). Conditional on any intermediate entire tuple z with z_v=s, second retention probability still exactly ζ_{v,s}, independent of other coordinates (again (4) for that z). Thus shared unary retention
                       ζ'_{v,s} = (ζ_{v,s})².
This is true despite correlations between actual output coordinates and despite no global joint law of different owners. For anchor fixed obvious. Hence K' meets all support/marginal constraints with squared ζ.

For expected cost inequality, write
 E_{K'_e(.|x)} f_e − f_e(x)
    = E_{K_e(z|x)}[ E_{K_e(.|z)}f_e − f_e(z)]
          + (E_{K_e(z|x)} f_e(z)−f_e(x)).
Apply actual inequalities (5) at EACH intermediate tuple z plus original x. Obtain upper
       2α_e + Σ_{v∈e}
             [ λ_{e,v}(x_v) + Σ_t k_v(t|x_v) λ_{e,v}(t) ].
So define α'_e=2α_e, λ'_{e,v}(s)=λ_{e,v}(s)+Σ_t k_v(t|s)λ_{e,v}(t). Since SAME k_v used across every actual incident owner, for each v,s its summed λ' exactly 0 + Σ_t k_v(t|s)·0=0. Sum α'=2Σα≤0. Thus ζ',K',α',λ' again a fully feasible LP solution. All sums finite exact rational; proof needs no boundedness of potentials.

If an optimum had some 0<ζ_{v,s}<1, squaring would weakly reduce ALL ζ and strictly reduce that one. With strictly positive weight in (6), feasible square strictly improves objective, contradiction. Therefore EVERY optimum ζ is binary. At binary ζ, for each actual owner/input each coordinate's output deterministic: nonanchor s kept iff ζ=1, otherwise anchor, and anchor fixed. A finite joint row distribution with each coordinate fixed at its deterministic value has all mass1 on their one common tuple (support and union of zero-probability alternatives). Thus each K_e is exactly the delta kernel of the SAME deterministic product map p:
          p_v(a)=a,
          p_v(s)=s if ζ_{v,s}=1, otherwise a.
Inequality (5) becomes fixed-map dual certificate (2). Hence p is a genuine globally safe map and exactly L-improving by §1. It maximizes weighted eliminated labels among ALL anchored deterministic maps satisfying criterion (1), because every such map with exact dual certificate yields feasible deterministic K and same objective; conversely LP optimum actual map. This is a self-contained specialization of higher-order maximum-persistency squaring, not a generic integrality claim for arbitrary map LP.

In fact returned set of labels removed is the UNIQUE greatest such elimination set within these fixed anchors/cert criterion: compose any two such deterministic maps (safe dual class closed by §1), anchors identical so composition removes union of their removed-label sets. If an optimal p omitted eliminating any label that another certified map eliminates, composition would remove strictly more positive total weight, contradict optimum. Thus every certified fixed-anchor elimination contained in returned deletion set. This follows even for nonuniform positive weights. No such maximality over maps with different anchors or globally safe but LP-unverified maps. p idempotent (kept states fixed, anchor fixed), image precisely retained labels. Restrict actual cost problem to product of these domains: every original complete assignment maps there with no greater true F; subset reverse inequality, so exact original finite-cost optimum preserved. NO/YES exact as far as objective zero, subsequent residual backend still may be hard. Actual physical metric canonical backfill applies to optimum of restricted states, not global arbitrary raw legal optimum. No need reduced domain median-closed because original state-domain optimum equivalence already held before safe contraction.

Optional immediately same proof for fixed per-variable target retraction a_v(s), not necessarily singleton anchor, PROVIDED a_v is idempotent and each option either retains s or maps to its predetermined fixed-point target a_v(s) (no choice among multiple targets; once changed never returns). Then support anchored to fixed point, unary retention squares similarly, deterministic options compose by union, optimum same. Treat as fixed given target retraction, not synthesis of target partition itself. Main theorem single anchor.

## 4. Strict actual cross-owner cancellation where ownerwise maps cannot collapse at all

Take Boolean category alphabet {0,1}, ordinary star code single bit, exact actual proper connected degree3 source on n≥3 variables x_i cyclic. Each i has:
- actual unary owner U_i allowed x_i=0;
- actual binary owner B_i on distinct labels (x_i,x_{i+1}) allowed ALL tuples with x_i=1 (second coordinate irrelevant, both values allowed).
These are nonempty fixed finite relation tables, distinct actual owners, connected by binary incidence. Each variable occurs in U_i, B_i, and B_(i−1) as dummy second coordinate, exactly3 distinct owners. n unary+n binary, incidences n+2n=3n. True actual metric Hamming-to-menu costs f_U(s)=s and f_B(s,t)=1−s. Exactly one of these two owners per i fails on EVERY assignment; objective
                        F(x)=n
constant, true exact NO with genuine fixed source fraction 1/2 failed owners. Not a claim arbitrary physical legal min=n; canonical metric optimum n, true physical fixedgap transfers separately from allword source bound if using prior compiler (positive constant). This strict example is easy to optimize, not hardness.

Previous OWNERWISE pointwise-safe unary map cannot collapse any label: preserving unary zero at state0 requires p_i(0)=0; preserving zero on actual B_i input x_i=1 (both dummy states) requires p_i(1)=1. Thus p_i identity, no nontrivial ownerwise safe maps, affine/monoid/automata methods restricted to ownerwise cannot change it. This is NOT just a repeated scope coalescence: U_i unary and B_i distinct binary owner scope, actual dummy shared neighboring label; preserves actual ownership and cost tables. Although a solver could simplify additive separability, we test genuine explicit original factor LP.

Choose all anchors0. Global collapse p_i(s)=0 for ALL variables yields true objective unchanged n, so globally safe. Explicit actual dual transport certificate:
       Δ_Ui(s)=−s,          λ_(U_i,i)(s)=−s;
       Δ_Bi(s,t)=s,        λ_(B_i,i)(s)=s,
                             λ_(B_i,i+1)(t)=0;
       every α_e=0.
At each actual variable s, potentials sum −s+s+0=0 (own unary, constrained binary, previous dummy). Inequalities (2) exactly equalities for EVERY local tuple. Thus collapse is truly L-certified despite binary owner's local cost increasing (for s=1 changes true to false), compensated by unary owner gain. LP synthesis picks ζ=0 for every nonanchor (objective min0 attained), genuine global retraction to singleton all0, ownerwise impossible. Under previous metric template, code median and exact inverse, private nearest witnesses and whole low-cloud trim give actual canonical legal D_phys=2cL n, equals canonical full source min (not arbitrary global physical min). Source fixedgap relation control transfers via actual independent allword gap construction; no new raw lift executed, and do not infer exact NO from generic cost approximation absent that proof.

This isolates a meaningful separation: fixed-anchor GLOBAL transfer potentials + LP synthesis strictly stronger than ownerwise map acquisition even on connected proper degree-three actual metric charts. It allows choosing simultaneous collapse without guessing all feasible local maps. On earlier easy-YES expander equality/local barrier, same global LP can also find const0 directly (even ownerwise method works there); here actual losses between distinct owners are essential. No general claim maximum removal nontrivial on hard source tables.

## 5. Scope and known algorithmic context

Maximum-persistency LP idea and higher-order squaring known in cited Shekhovtsov work; no false new general theorem. We give self-contained full-factor-kernel proof specialized to true actual owner costs/unary local consistency and explicit cross-owner potentials, automatically acquiring greatest fixed-anchor L-certified map. It is different from exact ownerwise sublevel retraction or supplied noncommuting bank, and can transfer losses across actual scopes without guessing a target. It does NOT solve acquisition of arbitrary globally improving maps, optimal anchors, all optimal source labels, or arbitrary residual CSP. If objective weakly improves, guarantees at least one optimum in image, not that all optima fixed. Exact canonical physical source energy and legal backfill remain restricted to independently verified actual compiler/inverse. No general B2/NP inclusion, no raw experiment.