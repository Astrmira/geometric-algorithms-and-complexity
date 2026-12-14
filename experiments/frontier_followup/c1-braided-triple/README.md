# Three prescribed powers with adjacent crossing and a common heavy core

Fix 0<γ₃<γ₂<γ₁<1. Every sufficiently large N admits a common set of N rational sites in three dimensions on which three banks of actual open balls require Ω((N/k_i) log(N/k_i)) strong nets at k_i=ceil(N^{γ_i}), respectively. The constants may depend on the exponents. Every final site participates in heavy rows in all three banks. Between **each successive pair**, every heavy child row visits Ω(log N) parent labels and each occupied parent label meets exponentially many child tables in the grid depth. This is **not** pairwise crossing of all three: a third-bank row lies in one second-bank column, hence one first-bank label. The new geometric step beyond [two banks](../c1-braided-fans/README.md) is to keep literal, separated circular columns after the first braiding. No polynomial band is claimed. Merely getting three fixed thresholds without the structural conditions is possible by disjoint allocation.

## 1. Sizes and labelled fibres

Take M₀=1. In order i=1,2,3 put

    p_i=floor(log₂(N/(M_{i−1} k_i)))−7,
    a₁=floor(p₁/2),  a_i=min(floor(p_i/2),floor((p_{i−1}−2)/4)) for i>1,
    m_i=a_i 2^{p_i−2},   M_i=M_{i−1}m_i.

Then p_i∼(γ_{i−1}−γ_i)log₂ N with γ₀=1, so every a_i is Θ(log N). Also N/256<M_{i−1}2^{p_i} k_i≤N/128. Use depth p_i exchange tables as in [note 45 §2](../../../notes/45_joint_sample_threshold_bounds.md) with levels j=p_i−a_i,…,p_i−1, retaining both block indices even. There are m_i labels per table; every label belongs to 2^{p_i} indexed rows among 4^{p_i}, and 2^{p_i−1} rows avoiding any given label selection partition the remaining labels. A column fixes the level and horizontal index; its vertical word has j−1 free bits followed by a zero.

Start with a single table. For either transition, let a parent column have P free vertical bits. It supports one child table per P-bit mask c. For a child horizontal index A of length h=p_i−j, define the P-bit word

    L(A)=(A₁,0,A₂,0,…,A_h,1, 0,…,0)

with the one in position 2h. Indeed P≥ceil(p_{i−1}/2)−1≥2a_i. All child labels of this column in mask c descend from the parent vertical label y=c XOR L(A), regardless of their child vertical index. For each parent y and child label address, there is exactly one such mask. Thus there are M_{i−1} tables in bank i and every bank-i label has M₃/M_i terminal descendants. Any one row visits distinct parent labels across its occupied levels by the position of the last flipped guard. Tests in bank i take the entire descendants of precisely the labels hit in their own table.

## 2. An angular code to be used twice

Choose integer bases

    E₃=16,    E_{i−1}=4096·2^{2p_{i−1}+24} E_i^{2p_i},       i=3,2.

Write x_E(w)=Σ w_l E^{−l} for a binary fraction, and v(x)=(1−x²,2x)/(1+x²). Each column of bank i is to be a circle with rational center, radius and orthonormal frame, with sites at v(λ₀ x_{E_i}(w)) (λ₀ defined in §3) in that frame, where w is the vertical word (trailing zeros immaterial). Use the term *circle* for this full reference circle, not the discrete sample. If the first j bits match, 1−v(x)·v(x')≤2 E^{-2j}/(E−1)². If not, the first differing bit gives chord length ≥2E^{-j}(1−1/(E−1))/(1+(E−1)^{-2})>1.8 E^{-j}; thus the loss exceeds 1.6 E^{-2j}.

Initialize bank one as in [the two-bank construction §2](../c1-braided-fans/README.md), using d=p₁, B=E₁, H=B^d, W=4096H² and R=H W^{2d}. Explicitly a level-j horizontal block beginning at u has axial coordinate [u]_W+θ(1−B^{−2j}/4), circle radius θ²/(2R), θ=W^j/16. Here [u]_W reads the binary digits in base W. Test (s,t) has center ([s]_W,Rv(x_B(t))) and radius R. The strict signs follow by the same power calculation: on horizontal match the normalized squared axial term differs from (1−B^{−2j}/4)² by <B^{−2j}/32 and the squared radial error is <B^{−2j}/32, whereas angular loss is ≤.01B^{−2j} for vertical match and >1.6B^{−2j} otherwise. Horizontal mismatch gives axial distance >14θ. Circle radii are <1/100 while distinct column axes along the first coordinate are separated by >1 by their base-W digits. Thus the balls about distinct circle centers of five times their respective radii are disjoint.

## 3. A circle-preserving phase-separated lift

Work inside one parent circle in its own orthonormal frame at unit scale, putting its normal first. Let p=p_i, E=E_i and B=E_{i−1}≥4096E^{2p}. For each mask c choose a rational direction e_c=v(integer(c) Δ), where Δ=2^{−P−6}, with rotation matrix R_c taking (1,0) to e_c with determinant 1. Put H=1024 Δ^{−2} and σ=Δ/64. The phase of mask c consists of directions

    u_c(t)=R_c v(σ x_E(t)).

For this paragraph and at the next transition, the child circle must use the **same angular code that the next lift reads**. We therefore allow a parent fraction x to carry an additional known scalar λ₀: its actual parent direction is v(λ₀ x), λ₀=1 at initialization and λ₀=σ of its generating mask bank thereafter. The child circle frame absorbs R_c, leaving v(σ x_E(w)) exactly. All meridians in one column use the same λ₀. These scalars may vary between columns.

For a child test with horizontal word s, define X_s=x_B(c XOR (s₁,0,…,s_{a_i},0,0,…)) using its own mask c. A label in that mask is at parent fraction x=x_B(c XOR L(A)). At level j put h=p−j, U=B^{-2h}, η_j=σ² E^{−2j}. If s has prefix A then |x−X_s|/U differs from one by ≤1/(B−1); otherwise it is ≥B(1−1/(B−1)).

Give this label, with vertical word w, the two-vector

    (r,z)=H e_c + ℓ_j u_c(w),        ℓ_j=U²/(1−η_j).

A test for mask c' and vertical t asks for

    u_{c'}(t)·[(r,z)−H e_{c'}] − (x−X_s)² > 0.

Here X_s uses c'. For c'=c the angular bounds of §2 hold with both losses multiplied by σ² (the chord denominator only improves). Thus a matched horizontal address has score divided by ℓ_j equal to η_j minus the angular loss, up to error 3/(B−1); a horizontal mismatch is excluded. Require 3/(B−1)<η_j/4. This is ensured by the extra factor in §2 since P≤p_{i−1} and σ²=2^{−2P−24}. For c≠c', the separation of e_c and e_{c'} is ≥Δ, whereas ||u_{c'}(t)−e_{c'}||≤2σ/15<Δ/100. Hence u_{c'}(t)·(e_c−e_{c'})≤−.49Δ² by the chord identity and Cauchy–Schwarz. This excludes every other mask since ℓ_j<1.

All u=u_{c'}(t) have first coordinate >.9 and |u₂/u₁|<1. Divide the test by u₁ to obtain r+b z+Q(ξ)>0 with b=u₂/u₁, ξ=λ₀x and Q(ξ)=−(H u·e_{c'}+(ξ/λ₀−X_s)²)/u₁. For Q(ξ)=A+Fξ+Cξ², set D=(A+C)/2, a=(A−C)/2, f=F/2. Use the actual local site and ball

    Y=(εz/(1+ξ²), (1−εr/(1+ξ²)) v(ξ)),
    center=(b,εa,εf),   ρ²=1+||center||²+2εD.

The power multiplied by (1+ξ²)/(2ε) equals r+bz+Q(ξ) minus ε[(r²+z²)/(2(1+ξ²))+r(a,f)·v(ξ)]. All signs hold for sufficiently small positive ε. These balls stay within the parent center's four-radius neighborhood. For each fixed ξ the map (r,z)↦Y is an **exact similarity** of ratio ε/(1+ξ²) with rational orthonormal directions (0,−v(ξ)) and (1,0,0). Thus the entire column with fixed c,A maps to a new circle of radius εℓ_j/(1+ξ²), not an ellipse. Its frame is the similarity frame composed with R_c. This is why the phase shift was implemented by rotations, not a shear of the kinetic scores.

For different ξ the centers converge as ε→0 to different parent sites. At fixed ξ different child columns necessarily have different masks, since L is injective on the horizontal block words. Their centers in (r,z) coordinates are separated by ≥HΔ>10 and radii are <1. Consequently all new five-radius neighborhoods are pairwise disjoint for sufficiently small ε and lie inside the old two-radius neighborhood. In particular a later localized test cannot hit an unintended column.

## 4. Successive perturbations and bit control

Carry out §3 first from bank one to two and then from two to three. At each step all earlier strict tests must keep their signs on every descendant. This holds since all new sites converge to the designated sites. More explicitly, writing old signed power as P and displacing a site y by a vector of length s changes that power by at most 2||y−center||s+s². It suffices to choose ε so the displacement bound (in physical units, at most the parent radius times ε(H+1)) makes this less than half the minimum old absolute power. Also require ε times the maximum new normalized error coefficient less than half the minimum new absolute leading score, and ε(H+5) less than one quarter of the least positive parent-direction separation within each parent circle. These are finitely many strict inequalities; no comparability of the two ε values is required. The second perturbation uses the actual new margins after the first one, not the unperturbed coarse margins.

Let L=log₂ N. Final bases have bit heights O(1), O(L), O(L²), from last to first. H=B^d in §2 has O(L³) bits and R has O(L⁴). All digit fractions use at most O(L³) bits, and all local scores are rational expressions of height O(L⁴) by fixed-depth arithmetic. Minimum nonzero powers therefore exceed 2^{-O(L⁴)} and all norm factors are at most 2^{O(L⁴)}. The same bit bounds apply to squared separations. A dyadic ε with O(L⁴) bits suffices at the first step and then again at the second step, with larger constant if needed. Orthonormal frames require no irrational normalizations: choose cross products of the rational unit axes. The terminal sites are distinguished by tests, and cloning by tiny dyadic displacements preserving strict signs and distinctness takes O(L⁴+log N) bits. Squared radii, not necessarily radii, are rational.

## 5. Shared heavy core

Start with q=floor(N/M₃) copies per terminal group; q→∞ and q M₃≥N/2. Delete any whole group with less than half its incidences heavy in any bank, charging its nonheavy incidences to that bank. Also empty any first- or second-bank fibre once it contains at most 1/16 of its original group count. The total groups removed by incidence charging are at most

    (2/q) Σ_i M_{i−1} 2^{p_i} k_i ≤ 6N/(128q) ≤ 3M₃/32,

since an indexed row can be charged only after it falls below k_i points and then at most k_i/q times. The two partitions cost at most M₃/8 additionally. Therefore >3M₃/4 survive. Balance N final sites among the surviving groups, never decreasing q and never exceeding 2(q+1) copies per group. Every site is in ≥2^{p_i−1} indexed heavy rows of each bank.

Selecting fewer than M_i/4 sites touches fewer than M_i/4 labels in bank i. At most M₃/4 groups descend from these, so >M₃/2 surviving groups remain outside the selection. Partition these by the M_{i−1}2^{p_i−1} avoiding paths. At least one row has ≥k_i surviving points by the displayed budget, proving the strong-net lower bound.

For i=2,3 an occupied parent label meets exponentially many masks: the child levels h<a_i/32 account for ≤1/32 of the original fibre. The rest must contribute ≥1/32. At fixed mask and parent label, h and A are determined, leaving at most 2^{p_i−a_i/32−1} child labels from these levels instead of m_i/32 required overall, even after accounting for their descendant capacity. Each child row visits each parent label at most once in child-label units, and a child label carries at most 2(q+1)M₃/M_i sites. A heavy row therefore visits at least k_i M_i/[2(q+1)M₃]=Ω(a_i) different parent labels. Nothing here makes nonadjacent banks cross.

Run python3 -B check.py for rational rotation, phase exclusion, two successive physical lifts with inherited strict powers, and three-threshold budget checks. The deliberately small geometry tests exercise the local transfer with several choices of levels; they do not simulate the asymptotic path partition.
