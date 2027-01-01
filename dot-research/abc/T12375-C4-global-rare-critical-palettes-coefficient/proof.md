# Entire actual all-SPD critical rare r-sharing coefficient, and exact first global integer slope

## Theorem and hypotheses

Use the same analytic nonconic near-circle oval germ at each fixed sufficiently small positive e, or normalized effective tangent model (not physical circle), comparable measurable angular iid density f. All actual unrestricted physical SPD shapes allowed at positive e. Work at fixed mark annulus Γ_a, 0<a<1. As earlier critical scale put H→0, μ=n⁶H⁵, D=n⁶H⁴, S₀=n³H²; for fixed r≥3 assume Λ_n=H⁻¹ μ^(r−1)→Λ∈(0,∞). Let ν_r^all denote max disjoint r-family of true demand pairs (each demand is actual unordered stock pair with four cyclic immediate guard gaps sum in [aH,H]) such that each r-subset in family has one COMMON actual physically allowed shape strictly serving each of its demands against FULL stock, separate affine terms per demand. No isolation or branch restrictions in this definition.

Then there exists explicit finite positive global geometric coefficient C_r^all such that
 lim_(Λ↓0) liminf_n E ν_r^all/(ΛD) = lim_(Λ↓0) limsup_n E ν_r^all/(ΛD) = C_r^all,
and same convergence in iterated probability. Further for EACH fixed Λ>0, limsup_n E ν_r^all/(ΛD)≤C_r^all, and probability upper above C_r^all+ε tends0. Exact finite-Λ matched density not claimed.

For r=3 (first critical H exponent 4/3), prior global hereditary pair reduction gives E_global,ann=(D_actual−ν_3^all)/2+o_L¹(D), and D_actual/D→d_a=(1−a⁴)(∫ f³)^2/48. Consequently this theorem proves the first genuine GLOBAL integer palette slope:
 as Λ↓0 AFTER n, (d_a/2−E_global,ann/D)/Λ → C_3^all/2
in iterated probability and mean (mean expressed with both inner limsup/liminf). Thus the strict upper improvement from earlier local triple bank is now the exact first-order decrease for unrestricted all-SPD real oval palette, not merely a positive lower bonus. Full finite-Λ interpolation remains open. For r≥4 this theorem is an exact rare maximal r-sharing law; no unsupported integer reduction at higher critical windows.

Dependencies: compact multibranch critical pressure including no-open four-cycle lemma; global power staircase positive-ray localization and triad rigidity; critical hereditary pair reduction. We use their physical max-gap/near-triad facts precisely below. New argument avoids trying to count every original edge touching a rare deleted demand (which could multiply its degree): max disjoint family changes by at most number of removed demands. Inside retained compact angular set after triad deletion, count all bad-shape edges directly by full factorial grid motifs, not by vertex times guessed multiplicity.

## 1. Intrinsic global coefficient and finiteness (no uniform short-chord ratio assumption)

Use effective affine B∈R² with normalized homogeneous v=(1,B)/||(1,B)||; physical open domain U_e determined by SPD (bounded |B|<1/e in standard trace blowup when e>0; all finite B in tangent), boundary in compact v hemisphere a=0 or physical determinant-zero curve. All calculations in affine B coordinates; unbounded tangent domain exhausted by compacts. Let regular angular pair set consist of separated canonical p<q away circular seam where compact regular strict-minimal-triple support and Δ≠0 hold as preceding global proofs; complement angular area zero. The full OPEN regular strong incidence set R_all consists of B inside domain and exact compatible p,q in this regular angular set with normalized supporting restriction nonnegative on whole oval, exactly p,q nondegenerate double zeros and positive elsewhere; equivalently positive interior ray parameter 0<t<∞ at these regular pairs. (At projective infinity t=∞ or minimal triple support t=0 exclude; controlled below.) For fixed B, let P_B={first endpoints p of such incidences}, q=φ_B(p) unique. By compact strong affine uniqueness (fact also valid pointwise for any strict two-contact support): if two different compatible strict pairs share endpoint p, their supporting restrictions differ by affine multiple of tangent l_p; evaluate each second endpoint forces scalar 0 and both contacts, contradiction. Thus φ_B globally injective on P_B, second endpoint image Q_B disjoint from P_B by canonical p<q and same uniqueness. Locally P_B open and φ_B analytic with derivative nonzero by strict contacts, regularity; countably many interval components suffice, including chart boundaries null.

At a regular incidence use raw pzero residual S(B;p,q) and A=∇_B S, s=S_q=2κ_q>0, R_ch=−l'(q)/l'(p)>0 for chord normal, W=κ_q(a_q+b_q)+R_ch κ_p(a_p+b_p). Exact derivative in p:
 ∂_p W_pzero (as restriction on oval holding B,q fixed) is affine, vanishes at p,q (differentiate values and W'(p)=0), derivative at p equals −W_pzero''(p)=−2κ_p. Hence equals −2κ_p l/l'(p), so S_p=2R_ch κ_p. Differentiate q similarly at exact double contact: affine variation vanishes with derivative at p and value at q (W'(q)=0), so zero; S_q=W_pzero''(q)=2κ_q. Thus
 |φ_B'(p)|=R_ch κ_p/κ_q,  ∇_B φ_B=−A/s,
 W/s = (1/2)[(a_q+b_q)+|φ_B'(p)|(a_p+b_p)].                 (1)

Mark volume L_a=(1−a⁴)/24; by simplex symmetry each two-coordinate mark sum integral (1−a⁵)/60. Therefore define
 R(B)=(1−a⁵)/120 ∫_{P_B} f³(p) f³(φ_B(p))(1+|φ_B'(p)|) dp,
 J(B)=L_a² ∫_{P_B²} f³(p)f³(q) f³(p')f³(q')
                     |det(∇_B φ_B(p),∇_B φ_B(p'))| dp dp',
where q=φ_B(p), q'=φ_B(p'). These are exactly the R_R,J_R of previous compact atlas integrated over full R_all (no chart multiplicity). Set
 C_r^all = [2(r−2)!]⁻¹ ∫_{U_e} J(B) R(B)^(r−2) dB.        (2)
All integral nonnegative. If switching local projective shape chart, root gradient rows transform by shape Jacobian, determinant times coordinate area transforms invariantly, R unchanged; thus (2) intrinsic and unaffected by parameterization.

**Uniform scalar pressure bound:** Since φ_B injective, local C¹ with derivative nonzero, on countably many interval components area identity ∫_{P_B}|φ_B'| dp = length Q_B, even if component derivatives arbitrarily large; use monotone exhaustion of components or change of variable. Disjoint P_B,Q_B gives length(P_B)+length(Q_B)≤2π (or total angular domain length convention). Thus R(B)≤((1−a⁵)/120) ||f||∞^6 2π, uniformly every B including near degeneracies. This crucial cancellation does NOT assume uniform κ ratios, partner derivative, or chord length globally.

**Integrated determinant pressure bound:** For fixed distinct p,p', on domain where both valid incidences exist, smooth map F(B)=(φ_B(p),φ_B(p')) has at most one preimage of any (q,q') among points with nonzero Jacobian: both exact compatible affine/projective lines L(p,q), L(p',q') must contain B, and nonzero determinant of root gradients means their normal lines transverse in effective plane, hence unique intersection. Use ordinary 2D area formula on open local smooth branches (global q single-valued at each B); compact exhaustion permits unbounded domain. Critical values with zero Jacobian integrand irrelevant. Hence
 ∫_{domain} |det DF(B)| dB ≤ (2π)^2.
Integrate over p,p' and bound f by sup: ∫ J(B)dB ≤ L_a² ||f||∞^12 (2π)^4. This controls near parallel/short chord/singular curvature without arbitrary cutoff. Consequently C_r^all finite and bounded by same expression times R_max^(r−2)/(2(r−2)!). Positive via one regular strong box with distinct root row directions. Measurability from analytic local charts and bounded measurable f, all positive integrations Tonelli. 

Every compact finite R of preceding multibranch theorem has coefficient C_r(R) given by restricted P_B. By positivity, C_r(R)≤C_r^all. Conversely exhaust R_all by increasing finite unions of compact root-coordinate boxes contained in open regular incidence (countable locally compact second-countable atlas, rational inner boxes); monotone convergence of R_R,J_R gives sup_R C_r(R)=C_r^all. This also verifies that formula (2) is not an overcounting sum of overlapping branches. R_all definition only regular angular set excludes null angular exceptions; those removed in matching upper below.

## 2. Compact angular regularization and actual near-triad deletion

Fix ε>0 and choose finite compact angular pair rectangle union K inside regular minimal-triple and Δ≠0 angular set, away seam/diagonal, complement area ≤ε (prior global staircase). Enlarge K slightly within same regular set when making root charts; fixed geometry constants finite. Remove all demands outside K, all nonisolated demands with guard label coincidences, and true isolated demands in K whose third minimal-support contact r_*(p,q) has ANY other isolated active center within C H, C from global triad lemma. Denote number removed M_del. Exact earlier abundance estimates:
 - outside K with six distinct labels E count≤C_f ε D;
 - coincident guard labels near adjacency E≤C(n⁴H³+n⁵H⁴)=o(D);
 - nonisolated demands with six labels and extra proximity point E≤C_K n⁷H⁵=o(D);
 - near-triad demand removal E≤C_K n⁹ H⁷=o(D) by nine distinct labels p,q,r, root r interval O(H), six guard H offsets; normalized factor n³H³→0.
Hence E M_del≤C_f ε D+o_K(D), constants first term independent K. All older bound on max cyclic gap g≤C_A log n/n holds with probability 1−O(n^-A) for any prescribed A using density lower and union grid. At critical α=6(r−1)/(5r−6)<3/2, g²=o(H). On this event actual normalized shape serving any retained demand lies within C_K H of its compact positive homogeneous compatibility ray, uniform t≥0 including projective infinity, by previous physical all-SPD localization. On H-net of compact normalized shape hemisphere (or finite projective chart grids with comparable constants), actual shape nearest mesh center v counted by necessary positive-ray gate (distance≤C'_K H). After near-triad deletion, such gate's retained demand graph is a matching across ALL branches: prior exact triad lemma says two gated demands sharing endpoint either other endpoints within CH (excluded by isolation) or one within CH of third minimal-support contact (removed). Thus any r-subset of gated retained demands uses 6r distinct labels. This property holds even when shape v is singular/nonphysical net center, and not merely for good shapes. Gate uniform root width: finite regular angular/positive-ray bank charts (including t=0,∞) give q interval O(H) around local root at v and inverse p interval, because derivatives of homogeneous normalized compatible support positive uniformly on compact K ray banks. All constants depend K. 
M_del need not control number of original hyperedges touching deleted vertices. Deterministic maximum disjoint r-edge family loses at most M_del on removing these demand vertices (each edge of family has disjoint demand vertices). This is why matching rather than entire original edge count is the robust observable for global first slope. On E_n max-gap bad event may simply use ν≤n² and A sufficiently large, contribution expectation/D negligible.

## 3. Exhaust physical shape and ray boundary by direct complete edge factorial bound

We show for fixed K, every retained actual r-edge except count with expectation o_δ(1)Λ_n D+o_n(D) belongs to some compact regular strict incidence atlas R_{K,δ} as in preceding theorem. No angular or shape exceptional ratio assumption.

Write compact normalized positive ray with regular minimal support S and kernel K0 as
 v(p,q,t)=(1,B_S(p,q)+t B_K(p,q))/norm, t≥0,
and parameter σ=t/(1+t)∈[0,1] (∞ at1). Smooth on finite compact angular regular charts K: numerator after multiplying by1−σ is (1−σ,(1−σ)B_S+σ B_K), nonzero at every σ including σ=1 since K0's squared-chord kernel has nonzero shape direction. Normalize smooth. At fixed (p,q), exact endpoints p,q double contact of (S+t K0)/norm, curvature uniformly positive on compact K and σ∈[0,1] as earlier. Thus homogeneous compatibility relation S(v;p,q)=0 near ray graph admits local q=φ_v(p) analytic with uniform derivative lower even at σ=0,1, in finite projective shape charts. Each local projective chart takes positive representative by dividing fixed nonzero coord with fixed sign; local S affine in shape coords, root analytic; shape coordinate area comparable to sphere on compact boxes. 

Define bad set E_K in (v,p) product of compact normalized shape sphere and circle:
 - shape on boundary of physical open domain (or α=0 at infinity), any p;
 - endpoint ray incidences σ=0 or σ=1 for (p,q)∈K (and finite small collar).
Each is compact measure zero in three-dimensional (v,p) product: physical domain boundary is finite smooth/algebraic 1D curve in sphere (trace-normalized SPD inequality boundary; tangent equator), multiplied by 1D p; ray endpoint set image of 2D compact angular domain via smooth map (p,q)↦(v(p,q,0 or1),p), Lipschitz on finite charts. All relevant sphere seams can be handled by overlapping chart boxes, or include their finite 1D curves ×p, still measure zero. Thus volume of δ-neighborhood of E_K tends0 as δ↓0.

Choose any retained actual edge and one actual serving shape v; for each demand choose exact ray point v0 within CH guaranteed by localization, parameter σ. If v at distance ≥δ from physical boundary and every σ∈[δ,1−δ], then at actual v the local compatible root q* near actual q exists by implicit root (v−v0=O(H), p fixed), and exact incidence (v,p,q*) lies on positive interior ray for (p,q*) with σ' still separated from 0,1 for sufficiently small H. Justification: nearby pair remains regular by enlarged collar; its compatibility line is projective line containing v, and positive-ray coordinate varies continuously on line near v0 (explicit inverse of normalized linear ray parameter; compact injectivity; can choose finite charts). Since σ interval interior positive, membership stable. Normalized support S+tK0 positive everywhere except p,q by t>0 and K0 positive away its two contact zeros; curvatures positive. Hence exact incidence strong; physical v away boundary implies B finite with compact interior margin (also α=0 excluded). All such incidences (for fixed K,δ and small H) lie in common compact subset of open regular strict incidence, hence covered by finite compact closed root-coordinate boxes R_{K,δ} whose interiors cover that compact set (positive margins). Actual shape serving each pair and q within O(H) root => precisely eligible for R_{K,δ}. Chart union includes possible cross-branch sharing, not choosing different shapes per pair.

Otherwise choose bad-edge serving v with physical boundary distance<δ, or at least one associated ray reference σ≤δ or ≥1−δ. For mesh center b within CH, at least one selected first-endpoint p then satisfies (b,p) in O_K(δ+H)-neighborhood of E_K: endpoint ray parameter changes v by O_K(δ) (uniform smooth), physical boundary case immediate. This even works if same edge also has another good serving shape; overcount harmless. Every bad edge captured by one mesh center and all r retained gate pairs matching (§2). For fixed b, factorial upper for ordered r engaged demands with bad first-coordinate one of slots:
 C_K μ^r × length{p: (b,p) lies in O_K(δ+H)-neighborhood E_K}.
Use finite possible root boxes and choice of bad slot; root q band O(H), four guard mark offsets O(H), 6 distinct labels per demand, full r matching, drop exclusion and triad-deletion constraints for upper only after ensuring distinctness. Other p slots integrate bounded simple arcs. No independence assumption, true full-stock dependency never used for upper. Summing b with H²-area comparison (quasiuniform chart grids, enlarge cells O(H), bounded multiplicity) yields
 E M_bad_edges ≤ C_K ε_K(δ+H) H⁻² μ^r 
               = C_K ε_K(δ+H) Λ_n D, 
where ε_K(s) product measure of O_K(s)-neighborhood E_K→0. Add max-gap failure only via matching n² bound. This counts actual r-edges directly even if some bad demand has enormous hypergraph degree; does not multiply deleted vertices by gate maximum incorrectly. No need first establish global edge count for original demands including triads.

## 4. Global upper at any fixed Λ; rare matching limit

For any true disjoint r-family, delete edges containing removed demands (lost at most M_del). Among remaining edges, those with any good serving shape belong to eligible hypergraph R_{K,δ}, count ≤ m_r(R_{K,δ}) (indeed ≤ν_R if family disjoint; edge count upper suffices). Others counted M_bad_edges. Thus on max-gap good,
 ν_r^all ≤ M_del + m_r(R_{K,δ}) + M_bad_edges.              (3)
By compact multibranch theorem m_r(R_{K,δ})/(ΛD)→C_r(R_{K,δ}) in L², ≤C_r^all. For fixed Λ>0, n→∞ then δ↓0 then ε↓0 (choose K after fixing ε), (3) gives
 limsup_n E ν_r^all/(ΛD) ≤ C_r^all+C_f ε/Λ+C_K ε_K(δ),
so ≤C_r^all. Here one may choose K depending on fixed Λ if desired; no joint uniform n or arbitrary shrinking K needed. In probability: for fixed Λ and threshold η>0, limsup P(ν/(ΛD)>C_r^all+η) bounded by arbitrarily small residual Markov using K,δ and compact m→C≤global; hence zero. 
Lower: every compact finite regular atlas R contains genuine edges in original actual unrestricted graph, so ν_r^all≥ν_r(R). At fixed R, previous compact theorem gives ν_r(R)/(ΛD)→C_r(R) in iterated probability and mean as Λ↓0 after n. Given η>0 select compact R with C_r(R)>C_r^all−η by monotone exhaustion §1; fix it before Λ↓0. Thus iterated lower limit ≥C_r^all in both mean and probability. Combine upper to exact global rare coefficient. This order of limits avoids requiring conflict constants remain uniform as angular regularization approaches singularities; no theorem of full Λ matching curve asserted.

## 5. Exact global first integer slope for first critical r=3

Let E denote actual global minimum INTEGER annulus palette. Previous hereditary pairing critical theorem holds for any fixed Λ>0 at r=3:
 (E−(D_actual−ν_3^all)/2)/D→0 in L¹,
and D_actual/D→d_a in L¹. Therefore for each fixed Λ,
 (d_a/2−E/D)/Λ − ν_3^all/(2ΛD)→0 in L¹.
Taking n→∞ then Λ↓0 gives exact first normalized slope C_3^all/2 in iterated mean/probability. In particular both
 lim_(Λ↓0) (d_a/2−limsup_n E[E/D])/Λ
 and with liminf equal C_3^all/2.
This is complete global rare-side leading coefficient for physical palette. It does not imply linear response for finite Λ or that all triple edges disjoint beyond rare limit, nor exact leading constants at higher-r critical windows. Formula (2) finite positive and can be evaluated by actual contact geometry/density numerically; no claim numerical closed form.
