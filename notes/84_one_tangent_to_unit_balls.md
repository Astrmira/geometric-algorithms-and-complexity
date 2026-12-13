# 84　一条公共切线的轴平行椭圆可以整体转成单位球

有限个平面点，查询为轴平行开椭圆，共切于直线 $x=0$，切点任意。存在同一张关联表的三维单位球实现。点映射单射，所有球心可任意接近 $(0,0,-1)$，从而有公共内点。每个椭圆对应一个球，强网问题与转置后的指定列表覆盖同时保留。原数据和查询均为 $B$ 位有理数时，固定球心邻域只需 $O(B)$ 位。

[Lean 定理 one_tangent](../lean/analysis/EpsNetsAnalysis/TangentTransfer.lean) 已验证整个有限表，包括数据恰在边界和切点上的情形。形式化覆盖单射、半径一和公共点。位数在下文单独估计。

## 公式

查询写作 $F=(y-t)^2+\alpha x^2-2\gamma x<0$，$\alpha>0$。若有等号，先把 $\gamma$ 换成 $(1-z)\gamma$，$t$ 换成 $t+z^2$。原等号处若 $x\ne0$，增量首项 $2z\gamma x>0$；若 $x=0$ 则增量为 $z^4$。取统一的充分小正数 $z$ 即可使全部判别严格。

取 $h>0$，点与球心分别为 $P=hV/S$、$C=W/b$，其中
$$
 \begin{aligned}
 V&=(x,h^3y,h^5y^2-h/2),& S&=\|V\|^2=x^2+h^2/4+h^{10}y^4,\\
 W&=(2\gamma h^5,2th^2,-1-\alpha h^6),& b&=1+2h^4t^2 .
 \end{aligned}
$$
点变换是对 $V/h$ 做单位球反演，故单射。展开得
$$
 \frac{b^2 S}{2h^6}\bigl(\|P-C\|^2-1\bigr)=
 b\left[F+\alpha h^2(h^4y^2+h^8y^4-1/4)\right]
 +2h^2 S\left(h^2\gamma^2+\alpha^2h^4/4-t^4-\alpha h^2t^2\right).
$$
右侧在 $h=0$ 处为 $F$。同一个充分小的 $h$ 保留全部符号。关键是 $F$ 的常数项为 $t^2$，正好抵消球幂的低阶项。

有理输入时两次选择小参数都只需对定次多项式清分母。系数为 $O(B)$ 位整数，首个非零系数绝对值至少一。先取 $z=2^{-cB}$ 后，所有新参数仍为 $O(B)$ 位，再取 $h=2^{-c'B}$ 即可，常数可与点数、查询数无关。若需要统一网格，严格球幂余量和点间距也至少为 $2^{-O(B)}$，可将点与球心舍入到更细的同阶二进网格，保持半径一。

## 用回低门槛

[80](80_two_arms.md) 的测试取 $\alpha=(B/A)^2,\ \gamma=B^2/A,\ t=B$（此处 $A,B$ 是半轴）。因此固定 $k=r-1\ge2$ 时，**单位球也只需 $O_k(N^{\lceil k/2\rceil/k}\log N)$ 位**即可实现漏选数 $O_k(N^{1-1/k})$。三点门槛降至 $O(\sqrt N\log N)$。这里不附加球面共切轴的条件。

[程序](../experiments/three_point_balls/crossed_paths.py) 直接检查 1,356 次单切线的严格判别。80 的五张表再查 100,980 次单位球幂，连同原椭圆和变半径提升共 302,940 次。形式化在 `lean/analysis` 运行 `lake build EpsNetsAnalysis.TangentTransfer` 与 `lake env lean checks/TangentTransfer.lean`。
