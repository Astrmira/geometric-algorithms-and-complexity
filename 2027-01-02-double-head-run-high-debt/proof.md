# Double-head row runs: exponential high-debt localization and exact uniform-one saturation

Assume actual GP stock no four-cap and legal E,F,t,D with integer t>=1, as in the earlier min-one/two weighted theorem. Use its backward states lambda, e (lambda<=e<=E<=lambda+t), type-one and type-two extension constraints, and all-earlier first-subsequent witness theorem. In every row lambda=y, each t=1 point has e=y or y+1; all e distinct and increasing in row x-order.

A double-head row has two t=1 points. Their e values are y,y+1 exactly; the second head p necessarily satisfies E_p=y+1 and S_p=E_p-t_p=y. No double-head row can contain a later member when y=D-1: then p's within-row type-two outgoing edge gives v_p>=2, violating S_p+v_p<=D.

## Run localization, without any upper cost bound

In consecutive double-head rows y,...,y+L-1, each nonhead q in row y occurs after both y-heads (its e>=y+2). It actually occurs after every later second head throughout the run.

Inductively assume q follows the second head p of row r. The next-row r+1 two heads z0,z1 both follow p: otherwise the earlier higher-row head would have a type-two edge to p forcing e_p>=r+2, as opposed to r+1. Suppose q precedes z1. Since lambda_p>=lambda_q, p->q is type two and transfers the maximal state e_p=r+1. If p,q,z1 is a cup, e_z1>=r+3. Otherwise this cap gives C_p,z1>=2, while p,z0,z1 is a cup because z0->z1 is type two (and p<z0<z1), giving U_p,z1>=2. Pair legality with S_p=r gives E_z1>=r+3. Both contradict z1 being cost one with E_z1<=r+2. Thus z1 precedes q. This inductive argument does not require q to have cost<=3, or to be the last point of its row.

Consequently if q's row has k later consecutive double-head rows, its edge from the last second head of row y+k is type two, so e_q>=y+k+2 and t_q>=k+2. Distinct e within the row give mass(nonheads in row y)<=sum_{d>=k+2}2^(-d)=2^(-k-1), strictly less for any finite stock. Over a finite run all high mass is strictly below 1. If cost<=3, only the final two rows of any run can contain nonheads, and a penultimate nonhead must have e-y=t=3 (unique), agreeing with the earlier three-row obstruction.

## Exact saturation when the maximum number of cost-one points occurs

For every regular row y<D, at most two t=1 points occur. The tail y>=D has total mass<=1, by the previously proved tail comb. Thus at most 2D+2 cost-one points occur.

Suppose exactly 2D+2 occur in the full stock. Then every regular row is double-head, and the tail has precisely two cost-one points and no other points. If any high member exists, take the largest row y containing one, which cannot be y=D-1 by the observation above. Let q be its last high member, p the second head. Then e_q>lambda_q=y and first-subsequent actual witness r exists in row y+1, after q, with p,q,r a cap.

But y+1 is a double-head row. By run localization, q follows both of its points; there is no member after q, contradiction. Thus no t>=2 point can coexist with 2D+2 cost-one points at the same legal D. This is an actual geometric saturation theorem for uniform-cost-one weighted extremizers, not a general arbitrary mixed-cost theorem.

If exactly 2D+1 cost-one points occur and the unique missing head is in the tail, the same proof excludes all regular high members, and the entire high mass is <=1/2 by the tail bound. The unresolved case is missing heads in regular rows; their interaction with high witness chains is central.
