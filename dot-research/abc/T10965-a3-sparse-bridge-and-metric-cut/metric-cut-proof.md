# A feasible metric bridge cut need not be cost-optimal

Six distinct GP integer stations:
0=(10,12),1=(8,20),2=(28,5),3=(17,3),4=(25,30),5=(6,30).
Partition A={0,2,3}, B={1,4,5}, with gate a=0,b=1. Direct squared distances prove: every t∈A is strictly closer to a than b and b is uniquely closest B station to t; every t∈B is strictly closer to b than a and a is uniquely closest A station to t. These are precisely the metric form of a possible strict bridge cut: complete graphs on A,B plus ab navigate. The earlier bridge-preservation theorem gives a plane graph preserving this cut as well, verified below.

Nevertheless neither unrestricted nor plane optimum need preserve this feasible cut. All navigating graphs include four forced edges F={01,15,23,45}. Remaining rows:
- 0→2,0→3: 03 or 02.
- 2→4: 02,12,24,25.
- 3→0: 03 or 13.
- 3→1: 03,13,35.
- 3→5: 03,13,34,35.
- 4→2 and 4→3: 14,04,24,34.
Squared lengths: 03=130, 02=373, 13=370, 14=389, 24=634, 12=625, 25=1109, 04=549,34=793,35=850.

If purchase03, all 3-source and 0-source residuals paid. 2-source and 4-source can be covered by 24 together or by separate purchases of total length at least sqrt(373)+sqrt(389)>sqrt(634), so unique cheapest 03+24. If omit03, then 02 and13 forced by first and third row groups, and the last group still requires at least sqrt(389), which already exceeds the cost sqrt(130)+sqrt(634). Thus U uniquely equals W_F+sqrt(130)+sqrt(634). The corresponding graph is plane, hence C=U≈85.20570104.

If 01 must be the only intercomponent edge, 3→0 forces03, 2→4 forces02, 4→2 forces14. All together with F form a plane navigating graph. Hence restricted optimum in both types is W_F+sqrt(130)+sqrt(373)+sqrt(389)≈99.06263526, strictly higher (ratio≈1.16262919).

Exact integer-orientation/squared-distance check.js confirms all cut metric comparisons, 2^11 forced-subset masks and exact 10^−9 radical-interval cost isolation; no floating tolerance. Scope: the bridge cut is feasible but does not arise from any unrestricted optimum of this stock. The stronger question of preserving the bridge cuts of a specifically unrestricted-optimal graph in the length-minimum plane graph remains separate and is not refuted here.