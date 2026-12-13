# 91　一族二次判别可以整体转成单位球

给有限组行 $(g,U,a,T)$ 和列 $(y,V,z,W)$，$U,V\in\mathbb R^m$。若判别是
$$
          F=2g^2 y^2+g z + U\cdot V+a y+T+W<0,                      \tag{1}
$$
则全表能用 $\mathbb R^{m+3}$ 的单位球实现。各异行给出各异点。所有点可任意靠近原点，球心可任意靠近最后一个负单位向量 $-e$，因此球有公共点。若输入参数和所需邻域半径都是 $b$ 位有理数，固定维时只需 $O(b)$ 位有理数。

## 公式

先对全部 $W$ 统一加一个足够小的正数，使有限表无等号，等号原本判为外。取同一个小正数 $h$，令
$$
 \begin{gathered}
 q=1+h^2y^2,\quad K=h^2T-g^2,\quad
 D=h^2W-(h^4 z^2+\|V\|^2)/4,\quad M=1+h^{10}D/2,\\
 P=(h^5g,\ h^7 U,\ h^{11}a/4,\ h^{10} K/2),\\
 C=(-h^7z/2,\ -h^5 V/2,\ -2hy M/q,\ -(1-h^2y^2)M/q).
 \end{gathered}
$$
后两项用有理圆参数，故 $\|C\|^2-1=h^{12}W+h^{20}D^2/4$。展开得
$$
 \begin{aligned}
 \frac{\|P-C\|^2-1}{h^{12}}
   &= W+g z+U\cdot V+h^2\|U\|^2+h^{10}a^2/16+h^8(K^2+D^2)/4\\
   &\quad +\frac{2g^2 y^2+a y+(1-h^2y^2)T}{q}
     +\frac{h^8 D\left(h^2 a y+(1-h^2y^2)K\right)}{2q}.
 \end{aligned}
$$
右边在零处正好等于 (1) 的 $F$。$P$ 的前几项先恢复 $g,U,a$，末项再恢复 $T$。固定维下先把 $F$ 清分母，再对右式乘 $q$ 后清分母，每个多项式都只有固定次数和 $O(b)$ 位整数系数。两次小参数都取 $2^{-O(b)}$ 即可，距离余量和点间距至少 $2^{-O(b)}$。如需统一分母，在更细的二进网格上分别圆整点和球心，保持半径一。

## 条带与指定列表

平面点 $(X,Y)$ 与任意开条带 $(Y-\mu X-\nu)^2<w^2$，取 $m=1$ 及
$$
       (g,U,a,T)=(X/2,-Y,-XY,Y^2/2),\quad
       (y,V,z,W)=(\mu,\nu,2\mu\nu,(\nu^2-w^2)/2).
$$
$F$ 为条带判别的一半。有限条带可先作统一可逆有理线性换坐标避免竖直情形。例如法向量为 $b$ 位有理数时，取超过所有有限禁用斜率的 $2^{O(b)}$ 作剪切参数，仍只需同阶位数（用半宽平方）。所以**任意有限平面条带表可转到四维单位球**。指定列表的命中数、对偶覆盖数也都保留。把 [75](75_strips_and_four_dimensional_scales.md) 的有限条带构造转过去，已得到一组四维点对所有门槛的结果。固定点列见 [93](93_fixed_sequence_unit_balls.md)。

[Lean](../lean/analysis/EpsNetsAnalysis/QuadraticUnit.lean) 在任意 $m$ 上证明了 (1) 的整体转换及条带推论，含原表的等号、严格输出、单射和任意小邻域。在 `lean/analysis` 运行 `lake build EpsNetsAnalysis.QuadraticUnit` 及 `lake env lean checks/QuadraticUnit.lean`，两项审计仅含标准三项。位数估计由清分母给出。
