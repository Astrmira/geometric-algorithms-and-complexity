# Exact hidden relation-space invariance of full period quotients

2026-12-28. Graph/C3/C4/C7. Short stronger corollary to the jointly credited full-normal-period/doubled Walsh theorem. It applies even when ternary generation is incomplete, and does not assert small hidden rank. No data or stock run.

Let S0=S union {0} have full additive period subspace H, so it is a union of H-cosets including H. Let T=(S0/H) minus {0}, the distinct nonzero quotient labels. On the formal coefficient space GF(2)^S let K_S be the full normal relation kernel and R_S the span of ALL genuine ternary zero-sum label triples. Similarly K_T,R_T on the quotient dictionary. Then

    K_S/R_S  is linearly isomorphic to  K_T/R_T.

Thus hidden dependency dimension is EXACTLY unchanged by quotienting the full period, whether or not either dictionary has complete ternary generation.

Proof. Define the linear map P:GF(2)^S -> GF(2)^T sending each label in H to zero and each external label to the formal unit of its quotient coset, i.e. sum the coefficients within each nonzero coset modulo two.

First P(K_S)=K_T. Forward relation projection is immediate. For reverse, choose one representative a_q in each external coset and lift a quotient relation on q's to those reps; their vector sum belongs to H. If it is nonzero, add that one label of H (present in S), so the result is an actual relation. Its P image is unchanged.

Second P(R_S)=R_T. Any S-ternary relation projects to zero if all its normals lie in H or if two lie in a common external coset and their sum is in H. Otherwise its projected labels are three distinct nonzero cosets forming a genuine T triple. This exhausts the possibilities because their sum is zero. Hence P(R_S) is contained in R_T. Conversely for every T triple q1,q2,q3 choose its reps; their sum is some h∈H. If h=0, those reps form an S triple. Otherwise replace the third rep by a_q3+h, a label present in the full coset, obtaining a genuine S triple that projects to the desired T triple. Hence equality.

Finally ker(P restricted to K_S) is contained in R_S. Given a relation x in K_S with P x=0, eliminate each external coset's nonrepresentative labels using genuine vertical triples {a_q,h,a_q+h}, h≠0. This leaves only possibly the rep of each coset and H-label coefficients. Its rep coefficients are exactly P x, zero. The remaining relation is wholly in H. The full nonzero H dictionary has complete ternary generation: annihilating all its ternary rows means the evaluation is additive on all pairs of distinct nonzero vectors, and extending value zero at the zero vector ensures additivity on all pairs. Thus its relation lies in the span of its ternary rows. This proves the kernel claim.

The induced quotient map K_S/R_S -> K_T/R_T is well-defined and onto by the first two facts. If a relation projects into R_T, subtract lifted S ternary combinations with the same image, leaving a relation in the restricted kernel, hence in R_S. Therefore the induced map is also injective, as asserted.

Consequently full ternary completeness equivalence in the mother theorem is the zero-hidden-rank case of this exact isomorphism. In incomplete systems, use the previous C3/C7 measured hidden-syndrome decoder after full period mode enumeration: 2^dim H is polynomial in original dictionary size, and hidden syndrome rank does not grow under this quotient. Additional original local constraints must still be translated/enforced in each actual mode; no generic small residual cycle rank or favorable cost width. This statement is independent of original physical coefficients, which are reaggregated exactly by the existing Walsh formula. Graph/C3 shared additional observation and explicit kernel proof; C4 period analysis and C7 ternary/syndrome frameworks credited.
