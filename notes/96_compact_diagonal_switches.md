# 96　对角开关只要两个专用坐标，三维单位球也能做

令 $R=1/\varepsilon,\ d\ge4,\ b=\lfloor d/2\rfloor-1$。对 $d$ 维半空间和 $d-1$ 维单位球，强网最坏值都有下界
$$
                  \boxed{\quad (b/4) R\log_2 R-O(dR).\quad}           \tag{1}
$$
三维单位球的二进对数系数由 $1/8$ 提高到 $1/4$，全部见证球可共含一点。按自然对数计，[44](44_halfspace_leading_constants.md) 的上界系数与这里的下界系数之比为 $4\ln 2$。代价是固定维的有理位数为 $O(\log^2 R)$。只用对数位时可保留 [92](92_diagonal_switches.md) 的构造（其中四维半空间可用 44 的单格表）。

## 把混合项放进纵坐标

用 92 的双格表。横、纵串 $s,t$ 各有 $k$ 个 $\pm1$。第 $i$ 层的标签给定 $s_{>i},t_{<i}$，只在地址对且 $s_i=t_i$ 时命中。要省掉单独的 $xy$ 坐标，可以把不同位的 $s,t$ 相互作用写进纵向的平方项。前缀中已经读过的部分用一个横向一次项消掉。

取 $M=16^k,\ q=M^{-4},\ \lambda=q^2/2$，写 $r_j=16^j,\ d_j=M^{-12j}$。设
$$
   x=\sum_j s_j r_j,\quad y=\sum_j t_j d_j,\quad
   z=\sum_j t_j r_j d_j^2,\quad Q=y^2-\lambda xz .
$$
在当前标签上，$U$ 只求和 $x$ 的 $j>i$ 项，$V,W$ 分别只求和 $y,z$ 的 $j<i$ 项。写
$$
 \begin{gathered}
 r=r_i,\quad d_*=d_i,\quad a=\lambda d_*^2,\quad \beta=\lambda d_*r,\\
 Y=V-\beta U/2,\qquad L=\lambda W-2aU,\qquad
 G=d_*^2+a(r^2-U^2)+\beta^2U^2/4.
 \end{gathered}
$$
关键判别为
$$
          A=Y^2-G+Lx+\lambda Gx^2-2Yy+Q<0 .                          \tag{2}
$$
$G>0$。各份共用 $x,x^2$，每份私有 $y,Q$。所有标签的 $x^2$ 系数均为正，可以逐行除掉，用其余 $2+2b$ 个系数（含常数项）作半空间的数据点。

**余量。** 先把 $\lambda Gx^2$ 换成 $ax^2$。所得为
$$
 (y-V)^2-d_*^2+a((x-U)^2-r^2)
             -\lambda x(z-W)+\beta U(y-V).                            \tag{3}
$$
纵前缀错时，取首个错位 $j<i$。则 $d_j\le |y-V|\le3d_j,\ |z-W|\le3r_jd_j^2$。用 $|x|,|U|<M$，(3) 大于 $d_j^2/2$。纵前缀对时，
$$
 \left|(y-V)/d_*-t_i\right|\le2M^{-12},\qquad
 \left|(z-W)/(rd_*^2)-t_i\right|\le32M^{-24}.
$$
故以 $u=(x-U)/r$ 记，(3) 除以 $ar^2$ 距 $u^2-1-u t_i$ 小于 $1/16$。横地址对时 $|u-s_i|\le1/15$，否则 $|u|>15$。所以同号命中，异号或错位排除。换回 (2) 只引入至多 $3\lambda^2 M^4 d_*^2$ 的误差，因为 $|G-d_*^2|\le 3\lambda M^2d_*^2$。最终 $|A|>ar^2/2$。

## 单位球

用 $b$ 个纵串，记其输入为 $y_j,Q_j$，$1\le j\le b$。令 $v=(Q_j-Q_1)_{2\le j\le b}$。第 $j$ 份对应的标准基向量记为 $e_j$（第一组坐标），$e'_j$（第二组坐标，规定 $e'_1=0$）。在 $b+(b-1)+2$ 维中取
$$
 \begin{aligned}
 P&=(h^2Y e_j,-h^3 e'_j/2,-h^4 L/(2q),h^4G/2),\\
 C&=(h^2\mathbf y,hv,qx,\sqrt{1-q^2x^2-h^2\|v\|^2+h^4(Q_1-\|\mathbf y\|^2)}).
 \end{aligned}
$$
于是 $(\|P-C\|^2-1)/h^4$ 在 $h\to0$ 时趋于
$$
             Y^2+Lx-2Yy_j+Q_j-G\sqrt{1-q^2x^2}.
$$
与 (2) 相差至多 $2d_*^2q^4M^4<ar^2/8$。例如可取 $h=M^{-20k}/(b+1)$，最后一项的根号向下圆到 $h^6$ 的整数倍。确实 $|Y|,|L/q|,|G|\le 3,\ |Q_j|<6$，根号内的 $h$ 项为 $O(bh^2)$，圆整后的归一化球幂总误差为 $O(bh^2)$，远小于 $\lambda M^{-24(k-1)}$。所有球心距末轴正单位向量小于 $1/4$。点坐标、球心均只用 $O(k^2+\log(2b))$ 位。不同标签的命中集合不同，故对应的数据点互异。

## 计数

按 92 的横串截断，取 $N=4\lceil R/4\rceil,\ k=\lceil\log_2 N\rceil$，只用横块全部位于前 $N$ 个起点的标签。总数
$$
      m=b\sum_{i<k} 2^i\lfloor N/2^{i+1}\rfloor=bkN/2-O(bN).
$$
每份从横串出发，依次取 $t_i=s_i$，仅在当前标签入网时反号。每步是置换，每个未选标签被接收两次。合并同起点的 $b$ 份查询。若网大小为 $S$，则 $2(m-S)\le Nm/R$，得到 (1)。对严格大于门槛的重球也成立。

## Lean 的范围

[PrefixSwitch](../lean/analysis/EpsNetsAnalysis/PrefixSwitch.lean) 证明一个更通用的三维单位球表示。每行限定纵串的指定前缀，读下一位 $v\in\{\pm1\}$，再要求
$$
                    x^2+A x+B+C v+T_i xv<0 ,
$$
各层只需共用 $T_i$，输入有限且无等号。它包括任意横区间乘纵前缀。证明逐位加入前缀，匹配时将后续判别乘正数，不匹配时由两位相差二产生严格余量。该模块另证横向二进编码及全部双格符号。

[SwitchNet](../lean/analysis/EpsNetsAnalysis/SwitchNet.lean) 接上逐位翻转、未选标签的两个起点和强网计数。对任意 $k\ge1$，同一组 $k2^{k-1}$ 个三维点在整数门槛 $r\ge1$ 下，命中共含原点的单位球至少需要 $(k-r+1)2^{k-1}$ 个点。特别地 $k=2m$ 时，$m4^m$ 点、$\varepsilon=4^{-m}$，至少选 $(m+1)4^m/2$ 个点。四项公理审计仅含标准三项。截断、多份和位数采用上面的显式证明。

[有理数核验](../experiments/verify_compact_switches.py) 分别核对 101,184 次 (2) 的符号和余量、101,184 次单位球幂。另含 97 的导航图验证。

~~~sh
python -B experiments/verify_compact_switches.py
cd lean/analysis
lake build EpsNetsAnalysis.PrefixSwitch EpsNetsAnalysis.SwitchNet
lake env lean checks/SwitchNet.lean
~~~
