# Eight-site strict upper threshold strengthened to 40

This exact witness replaces the numerical upper threshold from the earlier g=78 witness. It has a genuinely distinct eight-point orientation code 9081999628173343. Sites:
```
(-170304,1000000)
(-416316,258625)
(-187207,210288)
(866298,302844)
(-249894,-98570)
(-537296,77978)
(-153982,-1000000)
(-974954,275781)
```
Squared-axis parameters are ρ_L=1/40, ρ_H=40, hence physical axis-ratio quotient g=40. The minimum absolute oriented triangle determinant is 20418666778. There are 30 proper crossing pairs with consistent opposite x² and y² lifted ownership; minimum absolute crossing determinant 498386268586002513176. Exact switch extrema are
```
6318051246998133901905/251632746994828237252288,
536627678178309165784/13474295079143708409.
```
Both lie strictly between the chosen parameters. Independent exact bisector half-plane feasibility and direct positive radius margin constructions give 17 strict exact pairs under each metric, six common, union 28=K8. The explicit direct replay uses only integer sites and Fraction arithmetic, with no numerical optimizer. Therefore H_40(8,2)=7 and the algebraic critical g*_8 satisfies 237/100≤g*_8<40, strict from the open witness.

Run `python3 c4-eight-witness40-replay.py`; exact recorded output in `c4-eight-witness40-replay.txt`. The source crossing criterion is a separate first verification; the direct strict ellipse feasibility is independent. Numerical exploration of this orientation class approached ratio 39.8015, but that is neither a proven optimum nor a lower bound. Other plausible classes may contain better witnesses.
