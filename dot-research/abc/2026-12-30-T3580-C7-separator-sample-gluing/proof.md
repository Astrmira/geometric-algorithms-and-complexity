# C7: separator gluing with singly occurring shared labels

## Theorem

Let W be an adjacent-distinct order-3 Davenport–Schinzel word, and fix a letter A. Split W at every occurrence of A into its head, interior gaps, and tail (the first/last may be empty). Call a non-A label shared if it occurs in more than one of these regions, exclusive otherwise. Assume:

1. Every shared label occurs exactly twice in W, once in each of two different regions.
2. In every region, the subword on exclusive labels has a strict cubic sample realization at some increasing real times. Adjacent repetitions after deleting shared labels can be interpreted as multiple samples of the same strict run.

Then W has a strict sample realization by rational cubics at rational increasing times.

In particular, if all labels except A occur at most twice, the word is realizable. More generally the theorem is a recursive separator closure: exclusive-only subwords can have arbitrary repetition and may be solved by earlier realization theorems or by the same closure.

The conclusion is strict sampled realization, not literal whole-axis equality for a non-maximal word. A maximal DS3 target can subsequently be promoted by the already established maximality bridge. No arbitrary fixed-time claim is made.

## 1. Combinatorial restriction on shared pairs

If a label B occurs in two different interior A-gaps, then choosing a preceding A, B in the earlier gap, an intermediate A, B in the later gap, and a following A produces ABABA, impossible. Thus under assumption 1 any shared label joins the head to one interior gap, the tail to one interior gap, or the head to the tail. These are exactly the three physical types needed below.

A word with each label at most twice is strictly cubically realizable at ANY distinct increasing sample times t_j: for label B with its own times a,b (take b=a if just one occurrence), use the polynomial

    L_B(t)=(t-a)^2(t-b)^2-t^4.

Its degree is at most three because the monic quartic term cancels. At its own sample(s) the value is -t^4, and at every different-label sample it strictly exceeds -t^4. This proves the special case of assumption 2, independently of DS3 or any time placement.

## 2. Regions and rational local samples

Suppose A occurs k times. Put its exact sample times at 1,2,...,k. Use macro centers H=0, T=k+1 and g_j=j+1/2 between successive A times. Choose local sample coordinates s in (-2,-1) for the head, (1,2) for the tail, and (-1,1) for each interior gap, respecting the given order within each region.

For the exclusive-only subword of a region choose any strict cubic sample bank L_i(s), with rational coefficients and rational times. Strict inequalities are open, so such rational data follow from the assumed real realization by independent sufficiently small rational approximation of coefficients and sample times. Affine rescale their local times into a strictly interior subinterval of the prescribed coordinate range. Insert the shared-label singletons at rational times in the desired gaps (also before/after as required). This leaves all original exclusive sample comparisons strict. If no exclusive labels exist, just choose any rational times in order.

Actual local times will be t=g+delta s, with common positive rational delta sufficiently small. The macro centers and A samples are separated, so time order is preserved.

## 3. Shared label base cubic

Set the separator score p_A=0. For each shared label joining H to g, where g is interior, choose base

    P_i(t)=(t-H)(t-g)^2/(H-g)^2.

It has value zero and derivative +1 at H, value and derivative zero at g, positive quadratic coefficient about g, and strictly positive value at every other macro center and every A sample. Indeed all these evaluation times other than H satisfy t>H, and the only other zero is g.

For a shared label joining interior g to T, use

    P_i(t)=(T-t)(t-g)^2/(T-g)^2,

with derivative -1 at T and analogous signs. For a shared label joining H to T, use

    P_i(t)=(t-H)(T-t)/(T-H),

with derivative +1 and -1 at its two centers and positive everywhere strictly between, including all other macros and A samples.

Denote S_g=+1 at H, 0 at an interior macro, -1 at T, and K_{ig}=P_i''(g)/2 if i is shared and participates in g. The value at its participating macro is zero, slope S_g. At interior macros every such K_{ig} is strictly positive.

## 4. Exclusive base scores and shared singleton dips

For each region choose a rational Q_g strictly below all K_{ig} of its shared participants. In interior g choose Q_g>0, possible by the preceding signs (use 1 when no shared participant); at exterior macros any strictly smaller Q is fine (use 0 when none).

All exclusive labels of this region receive the same base P_g with value zero, slope S_g, and quadratic coefficient Q_g. In an interior take P_g(t)=Q_g(t-g)^2. At H let z=t-H and use

    P_H(t)=z+Q_H z²+(1+Q_H²)z³.

This is positive for all z>0 because 1+Q_H z+(1+Q_H²)z² is strictly positive for all real z. At T with z=t-T use

    P_T(t)=-z+Q_T z²-(1+Q_T²) z³,

positive for all z<0 by the analogous quadratic factor. Thus every exclusive base is strictly positive at all foreign macro centers and every A sample.

Choose M_g>4|Q_g|+1 rational, for example 4|Q_g|+2. The common desired order-delta² local profile is Q_g s²-M_g; in every interior this is strictly negative throughout |s|<=2.

For a shared participant i with its one local sample coordinate s_i, put gamma_{ig}=K_{ig}-Q_g>0. Choose 0<tau_{ig} smaller than gamma_{ig}(s-s_i)^2 for every other sample coordinate s of this same region (possible by distinct times; if there is no other sample, any positive tau suffices). The desired leading local profile of this shared label is

    S_g delta s + delta²[Q_g s²-M_g+gamma_{ig}(s-s_i)^2-tau_{ig}].

It is strictly below the common profile at its own sample and strictly above it at all other local samples.

Use a single cubic Hermite correction H_i(t) to realize this leading perturbation independently at its two participating macro centers. At each such center g prescribe

    H_i(g)=delta²[-M_g+gamma_{ig}s_i²-tau_{ig}],
    H_i'(g)=-2 delta gamma_{ig}s_i.

These four rational Hermite data at two different centers uniquely determine a rational cubic. All its coefficients are O(delta) as delta tends to zero (fixed finite centers), so evaluation at g+delta s gives the stated value and slope contributions, with second and higher curvature corrections only O(delta³) on bounded local coordinates. With p_i=P_i+H_i the asserted leading local singleton profile follows. At any foreign macro or A sample H_i tends to zero, preserving the positive base margin.

## 5. Exclusive subword order at finer scale

For each exclusive label i in region g use

    p_i(t)=P_g(t)-M_g delta² + kappa delta³ L_i((t-g)/delta),

where kappa>0 is a fixed sufficiently small rational number. In its own region the common base and constant terms are identical across all exclusive labels. Thus their local ordering at the chosen sample coordinates is exactly the strict ordering of the L_i, since the factor kappa delta³ is positive.

The leading local profile at order delta² is the common profile. The shared singleton profiles above differ from it by strict order-delta² margins at the finitely many local samples: a shared singleton wins at its own sample, every shared competitor is above the common profile there, and at every exclusive sample all shared competitors exceed the common profile. The order-delta³ corrections cannot overturn those strict margins for small delta.

At interior macros the winning local leading value is strictly negative by the choice of M_g (and the singleton's additional negative tau). At the head and tail the common leading slope term S_g delta s is strictly negative because the head coordinates are negative and tail coordinates positive. Thus p_A=0 does not interfere in any local sample.

Finally we must exclude foreign labels globally at the required samples. The only correction that does not vanish at a fixed foreign macro/A site t as delta tends to zero is the leading cubic term of kappa delta³ L_i((t-g)/delta), which tends to kappa (coefficient of s³ in L_i)*(t-g)^3. For each exclusive label its base P_g has a strict positive finite margin at every such site. Choose kappa rational sufficiently small so the absolute value of every such limiting correction is less than a quarter of the corresponding positive base value. This is a finite set of explicit linear bounds on kappa. Therefore all foreign-label values have positive limits at these sites, also at the approaching actual samples g+delta s by direct polynomial expansion. The same holds for shared labels' foreign sites since their Hermite corrections vanish. All non-A labels are strictly positive at every A sample.

Consequently one sufficiently small positive rational delta makes every intended sample of the full W a strict winner of its intended label. Coefficients are rational and degree at most three. The asymptotic expansions used only strict finite inequalities, so they imply existence of a finite stock, not merely a formal limit.

## 6. Exact independent replay

Run python check.py. For every bank it builds all bases and Hermite corrections by exact fraction arithmetic, obtains kappa from the explicit finite offsite margins, and halves a rational delta until all actual sample comparisons over the full bank are strict. The analytic proof above guarantees that this procedure terminates. The program independently checks every pair projection of the input word, every local score restriction, the shared region conditions, the global time ordering, and every original intended sample's strict winner.

There are 59 random legal stocks with a distinguished A repeated up to 30 times, all other labels at most twice, N up to 120. Three additional stocks use arbitrary-repeat local star words as exclusive-only regions, exhibiting the more general theorem. Exact total 62 stocks, 3,164 rational samples, 175,734 strict comparisons, 661 shared and 1,103 exclusive label usages across stocks. Largest halving count 23; largest coefficient bit length 107. SHA-256 840af6fa46addd3b1c1236c19a4f1af07a2bf24225d2b8f094d456d8f3650eb4.
