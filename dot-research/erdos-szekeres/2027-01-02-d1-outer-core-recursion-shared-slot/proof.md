# Actual outer-core recursion and shared-vacancy cup/cap rigidity

All a,b≥1, genuine GP d1 stock, full outgoing positive B rank ideals. Outer isolated labels W_o have ideals touching both width a and height b, hence entire first row and first column present. Removing that common row/column and shifting both coordinates down one gives distinct inner ideals D_w in [a−1]×[b−1]. Earlier word/vacancy note defines exact canonical source and sink ladder slot incidence.

## 1. Outer group is smaller ordinary cup-cap stock

All outer W are isolated and mutually B. For every true B edge p→q between them exact global rank pair lies in O_p\O_q, hence both coordinates u,c≥2: first row and first column common. More precisely subtracting (1,1) identifies its domain exactly with D_p\D_q.

Take any longest local W-only B cup starting with edge p→q, length u'. Its last edge is again between outer labels, hence full-stock corresponding outgoing B-cup rank≥2. Replace that last edge by a longest full-stock B cup beginning with it; earlier strict positive turns and later strict positive turns remain, all labels distinct by x order. This extends local path by at least one edge, giving global rank u≥u'+1. Analogous for local B cap c' and global c≥c'+1. These two witnesses independent and may use different tails, as rank-pair definition allows. Therefore local outer B-only stock has cup/cap bounds a−1,b−1; if a=1 or b=1 there cannot be two outer W because edge domain empty. Its own outgoing local rank ideal I_w satisfies I_w⊆D_w pointwise. By actual B separation local ideals pairwise distinct. In particular |W_o|≤G=binom(a+b−2,a−1); if all G outer labels present then local I_w=D_w for every w (full finite census and pointwise area inclusion). More generally, if all subideals of D_w have actual outer occupants with those specified inner types, exact local I_w=D_w: if smaller, follow local ideal to its global-inner-type occupant, local injectivity forces it strictly down, descend finitely to contradiction. This gives necessary local W-only rank support whenever the inner downset is full, distinct from ordinary augmented S/V pool capacity.

## 2. Shared source vacancy incidence chain is an actual B cup

Fix a source ladder slot word s of grade(a,b−1), as in prior note. If s ends H, unique outer meets this slot; trivial. Otherwise each compatible outer O_k is obtained by prepending H and flipping one H at position k of s to V; s ends V and resulting word H w_k V. For k<l chosen H positions, O_l strictly contains O_k, so true B order goes from later flips to earlier.

Let v_k denote number of V letters strictly before position k in s. Compare boundary paths of O_l and O_k: they agree before k and after l (positions counted within s after prepended H). Between the two flips, O_k has exactly one extra V and one fewer H among the prefix. The only potentially changed vertical-step indices are v_k+1 through v_l+1, and the row coordinate of t-th vertical step (top first) is b+1−t. Hence every cell of difference O_l\O_k satisfies

    b−v_l ≤ c ≤ b−v_k.

This range can be verified directly by matching the unchanged earlier/later V steps, so no unproved region diagram. For three successive actual outer types O_l→O_k→O_h with h<k<l, first B rank cap coordinate c1≤b−v_k, second c2≥b−v_k. Therefore c1≤c2. A negative turn would extend preceding B-cap rank past following rank, impossible. So the actual turn positive. The complete actual subset of outer labels sharing this slot, in their forced order, is a strict B cup. The same holds whether slot actually occupied or missing; the incidence condition alone is sufficient.

## 3. Shared sink vacancy incidence chain is an actual B cap

Transpose the axes and rank coordinates (equivalently use word v of grade(a−1,b), flip V to H and append V). For two chosen V positions k<l, O_k strictly contains O_l; affected horizontal step indices lie between h_k+1 and h_l+1 (h_k count of H before k). Thus successive difference cup-coordinate ranges ordered weakly increasing in true B order, forcing negative turns. All actual compatible outer labels form strict B cap. This follows by the same exact boundary-step argument or axis symmetry.

These are stronger geometric consequences than merely saying the incidence neighbors form a comparable Ferrers chain. They do not alone imply Hall matching for arbitrary missing slots. In particular arbitrary comparable outer labels not sharing one slot need not be one curved chain.

## Controls

Independent all a,b≤7 exact word census verifier for every slot incidence family checks the ordered difference-cell coordinate interval bounds and all outer-pair shift identities. Actual geometry then converts inequalities to forced turns, and the smaller-stock rank extension argument is analytic.
