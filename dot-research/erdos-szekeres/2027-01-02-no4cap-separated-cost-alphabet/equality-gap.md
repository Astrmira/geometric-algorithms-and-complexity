# Equality rigidity and uniform gaps for the separated alphabets

Use the preceding separated-cost alphabet theorem and run compensation proof.

For S=[6,infinity), a run containing high-cost points with its unique successor nondouble row has total mass at most its row count minus 3/64, since R_S+B_S=61/64. Any standalone nondouble regular row has mass<=39/64, also leaving at least 3/64. Thus if any high-cost point occurs in a regular row, total W<=D+1−3/64 (either it is in a double-head run, or it lies in a nondouble row which either pays one run or stands alone). The same argument for S={5} yields gap 1/32 since R+B=31/32 and B=21/32.

For S={5} union [11,infinity), R+B=1 exactly, but every finite high-containing run has strictly smaller excess than the infinite geometric envelope R: arbitrarily large offset terms have positive weight and are omitted in finite stock. Thus any such run leaves a strictly positive gap after payment. Standalone nondouble rows have B<1. No uniform positive gap is asserted for this alphabet by this reasoning.

It remains to handle high-cost points exclusively in the tail, which we bound uniformly for any allowed high costs >=T with T>=5.

For a nonfinal tail row y=D+a, all group members have v>=1 and every nonlast group member has v>=2. With offsets d=e−y sorted distinct and nonnegative, a nonlast point's cost is at least a+d+2, and last's cost at least a+d+1. If the entire row consists of high points, t>=T as well. For a=0 or1, the total high group mass is at most (T−a)2^(−T): put offsets at their smallest consecutive values. Up to T−a−1 nonlast slots have weight<=2^(−T); beyond those, the geometric nonlast tail plus last term together total<=2^(−T). If fewer slots occur, the same bound follows directly. If this row is the actual final singleton, its high mass<=2^(−T), also within bound.

A cost-one point in tail row y=D is necessarily the entire singleton group: any nonlast point there requires t>=d+2>=2; if the last is cost one, t>=d+1 gives d=0, leaving no earlier member. No cost-one point is possible in a nonfinal tail row y>=D+1 since t>=a+d+1>=2.

If row D has no cost-one point, its mass<=T2^(−T) and the remaining tail rows D+1 onward contribute <=1/2 by the same established geometric tail comb. If row D is a singleton cost-one and the tail includes some high point, consider row D+1. If it is actual final, it must be high (otherwise no high tail points), contributing<=2^(−T). If it is not actual final, it contains no cost-one point, so contributes <=(T−1)2^(−T) as above. All higher rows D+2 onward contribute <=1/4 by the tail comb. Empty rows meet these bounds. Therefore a tail containing any high point has total mass at most

    max(1/2 + T2^(−T), 3/4 + (T−1)2^(−T))
    = 3/4 + (T−1)2^(−T)      (T>=5).

For T=6 this is 53/64, giving tail deficit 11/64; for T=5 it is 7/8, giving tail deficit 1/8. Hence any actual legal stock from S=[6,infinity) with at least one high point anywhere has W<=D+1−3/64, and from S={5} with at least one high point has W<=D+1−1/32. These bounds hold also D=0, since the regular part is empty and tail argument applies.

For S={5} union [11,infinity), any high point anywhere implies W<D+1 (strict from regular run argument or tail gap). In all three alphabets equality W=D+1 is therefore possible only when every cost is one, necessarily with exactly 2D+2 points. Conversely any legal stock consisting of exactly that many cost-one points has equality by the mass formula. This does not purport to classify geometric realizations of uniform-one extremizers or guarantee a uniform positive gap for the borderline infinite alphabet.
