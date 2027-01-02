# Orthogonal mixed-rank augmentation exclusivity across an ordinary0 low chain

Let strict pair-consistent score triples have no unanimous pair. Split them at any d gap into nonempty low L and high R. Suppose BOTH supplying ordinary heights of L are one:
 g1(L)=g2(L)=1.
Then L is a single ordinary0 chain: as d increases both c and a strictly decrease. Its common least-a and least-c root x is at maximum low d.

For a high root y, define type1 iff c_y>c_x (then a_y<a_x by unanimous exclusion), and type2 iff a_y>a_x (then c_y<c_x). They are disjoint. A low-to-high ordinary1 edge exists into y iff y is type1: any edge needs c_y>c_some_low>=c_x; conversely x supplies the edge. Dually any low-to-high ordinary2 edge exists into y iff y is type2. Further a role1 chain within the high portion starting at type1 stays type1 because c increases; a role2 chain starting at type2 stays type2 because a increases.

Let G_R(t) denote role1 height on high prefix d<=t, and G_T1(t) the same on type1 high prefix (zero for empty). Let q=g2(R), H_T2 the role2 height on all high type2 roots. Then for each high prefix t,
     G_A(t)=max(1,G_R(t),1+G_T1(t)),
with the 1+term used only for a nonempty chain (the bare low root gives 1 anyway). This follows by partitioning a whole chain into at most one low vertex plus a high chain, with the preceding edge classification. At every low suffix threshold t,
     H_A(t)=max(q,1+H_T2),
because any nonempty low suffix contains x, and can contribute at most one low vertex. This precisely factors the two mixed rank profiles, not only their global maxima.

**Exclusive gain.** If at any high prefix t the mixed rank is strictly larger than its unaugmented high rank,
     G_A(t)>G_R(t),
then necessarily G_A(t)=G_R(t)+1 and there is a type1 G-chain of length G_R(t) in that prefix. Let h be its first vertex. No type2 vertex z can have d_z<d_h: if so z is in the prefix, c_z<c_x<c_h and would extend that high-only G-chain, contradicting maximal G_R(t). Therefore h precedes all type2 vertices in d. As a_h<a_x<a_z for every type2 z, h prepends to every type2 role2 chain. Hence q>=1+H_T2 whenever the latter set is nonempty (and trivially q>=1 otherwise). In particular the second mixed profile has no gain:
     H_A(t_low)=q at every low threshold; g2(A)=g2(R).
Equivalently if global g2(A)=g2(R)+1, then G_A(t)=G_R(t) at every high prefix. This is a uniform incompatibility of *localized* mixed augmentation in one supply with global augmentation in the other, stronger than merely excluding simultaneous global maxima.

The dual statement holds with a high ordinary0 chain instead: apply (a,c,d)->(-c,-a,-d), swap G/H, reverse the gap and prefix/suffix orientation. These statements use only pair consistency, not no-coherent or physical additivity. Ordinary0 microchain cloning preserves the supplying ranks, strict macro order and the side-unit hypothesis, so the profile restriction also applies to the whole weighted-clone Q reduction.

## Why useful

The low and high gap profile dimensions in the small-Q boundary proof are p=g1(L),r=g2(L),q=g2(R),s=g1(R). For any ordinary0 low side p=r=1, if a prospective Q profile has final g2=q+1, every high mixed G rank must equal the pure G_R curve, not just lie between max(1,G_R) and 1+G_R. Thus profiles violating this condition can be eliminated without enumerating stock sizes or assuming a particular shift decomposition. Its dual is analogous. This does not close all Q=5/6 profiles.
