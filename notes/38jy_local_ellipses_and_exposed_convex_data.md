# 38jy　同一枚椭圆附近的反例与严格凸位置

## 1　局部定理

固定 \(u,v>0,\ 0<l<u/v<h\)。以原点为中心、水平与竖直半轴分别为 \(\sqrt2\,u,\sqrt2\,v\) 的椭圆记为 \(E_0\)。取它的边界点 \(p_0=(u,v)\)。任意给定 \(\rho>0\)，只许查询满足以下条件的轴平行椭圆 \(E\)，中心记为 \((m,n)\)，半轴为 \(a,b>0\)。
\[
 \max\{|m|,|n|,|a-\sqrt2\,u|,|b-\sqrt2\,v|\}<\rho,
 \qquad l<a/b<h,\qquad 0\in\operatorname{int}E.                  \tag{1}
\]

**定理 1。** 对每个 \(0<\varepsilon<1\)，存在非空有限 \(P\subset\mathbb R^2\)，使得

* 每个 \(p\in P\) 都满足 \(\|p-p_0\|_\infty<\rho\)，而且有一个两系数严格为正的线性函数在 \(P\) 上只在 \(p\) 处取最大值。
* 对每个 \(N\subseteq P\)，若 \(1\,600\,000\,\varepsilon |N|\le\alpha(1/\varepsilon)\)，则存在满足 (1) 的椭圆 \(E\)，使得
\[
        |P\cap\operatorname{int}E|>\varepsilon|P|,
        \qquad P\cap\partial E=\varnothing,\qquad
        N\cap\overline E=\varnothing.                             \tag{2}
\]

因此所有点都是凸包顶点，按横坐标排序后纵坐标严格递减。下界对开闭判定同时成立。结合 [38jv](38jv_formal_sharp_bound_in_every_fixed_ellipse_bucket.md)，即使把点和四个查询参数都限制在上述小邻域，最坏的最小原始网大小仍为 \(\Theta_{l,h}(\varepsilon^{-1}\alpha(1/\varepsilon))\)，常数不依赖 \(u,v,\rho\)。可以在每个门槛下分别指定任意小的正 \(\rho\)。平移全体数据与查询，可把共同内点移到任意预定位置。

定理对应 [CircleLower.lean](../lean/analysis/EpsNetsAnalysis/TwoB/CircleLower.lean) 的 `Patch.local_failure` 和 `Patch.local_lower`。证明沿用 [38jn §§2–5](38jn_formal_proof_and_second_moment_for_full_2b.md) 的三次式反例，以下给出另一条从三次式到真实椭圆的证明。这一步只需解出圆上的四个函数。

## 2　完整有限表的局部实现

以 \(I,J\) 为有限的行、列指标集。给每行 \((x_i,y_i)\)，每列 \(c(x)=c_0+c_1x+c_2x^2+c_3x^3\)。用 \(y_i<c(x_i)\) 定义一张二值表，允许非成员取等号。

**引理 2。** 每张这样的表都能用满足 (1) 的真实椭圆和满足定理 1 第一条的点集逐项严格实现。数据行的映射是单射，即使原来有相同的行。属于表的真项落在椭圆内部，假项落在闭椭圆外部。

先把所有纵标同时提高一个充分小的正量，严格真项不变，而原假项都有严格余量。再给各行不同的编号 \(\lambda_i\)，把横标换成 \(x_i+\lambda_i z\)。当 \(z>0\) 足够小时，全部符号不变且横标两两不同。下文沿用 \(x_i,y_i\) 表示处理后的坐标。表中若没有真项，第一次提高没有上限要求。若需要横标为正，还可以平移全部横标并相应平移多项式的自变量。

写 \(D(s)=1+s^2\)，令
\[
 X(s)=\frac{1+2s-s^2}{D(s)},\qquad
 Y(s)=\frac{1-2s-s^2}{D(s)} .
\]
有 \(X^2+Y^2=2\)，且 \(X(0)=Y(0)=1\)。由 \(X-Y=4s/D,\ X+Y+2=4/D\) 可以恢复 \(s\)。

对每一列 \(c\)，两个参数 \(t,r>0\) 和归一化平面坐标 \((z,w)\)，置
\[
\begin{aligned}
 H_t(z,w)
   &= t^3c_0+t^2c_1(z-w)/4+tc_2(2-z-w)/4
                          +c_3(z-w-z^2+1)/8,\\
 T_{t,r}(z,w)&=z^2+w^2-2-2rH_t(z,w).
\end{aligned}                                                     \tag{3}
\]
这里 \(t\) 控制圆上的横向跨度，\(r\) 控制偏离圆的幅度。令 \(s=tx\)。代入得到精确等式
\[
 H_t(X(s),Y(s))=t^3 B_t(x),\qquad
 B_t(x)=c_0+\frac{c_1x+c_2x^2}{D(s)}
                   +\frac{c_3x^3}{D(s)^2}.                       \tag{4}
\]
特别地，三次项用到了 \(X-Y-X^2+1=8s^3/D^2\)。它对平面坐标只需一项平方，没有交叉项。

对数据行 \((x,y)\) 取实际位置
\[
                  p_{t,r}=(uX(tx),\ v(Y(tx)+rt^3 y)).            \tag{5}
\]
记 \(L=-t^2c_1/4-tc_2/4-c_3/8\)，这是 \(H_t\) 中 \(w\) 的系数。由 (4) 可直接计算
\[
 \begin{aligned}
 T_{t,r}(X(tx),Y(tx)+rt^3y)
      &=2rt^3\, Z_{t,r}(x,y),\\
 Z_{t,r}(x,y)
      &=Y(tx)y+rt^3y^2/2-B_t(x)-ryL .
 \end{aligned}                                                     \tag{6}
\]
右边的 \(Z_{t,r}\) 在 \((t,r)=(0,0)\) 也有定义，且 \(Z_{0,0}=y-c(x)\)。由严格余量，先取充分小的 \(t>0\) 使各项 \(Z_{t,0}\) 符号正确，再固定 \(t\) 取充分小的 \(r>0\) 使各项 \(Z_{t,r}\) 符号正确。两次取小都对全表同时成立。见 [CircleBasis.lean](../lean/analysis/EpsNetsAnalysis/TwoB/CircleBasis.lean) 中 `trace_basis` 与 `read_test`。

## 3　椭圆参数与支撑线

在 (3) 配方。设
\[
 \begin{aligned}
 A &=1+rc_3/4,\qquad
 M=r(t^2c_1/4-tc_2/4+c_3/8)/A,\qquad W=rL,\\
 G &=AM^2+W^2+2+2r(t^3c_0+tc_2/2+c_3/8).
 \end{aligned}
\]
则 \(T_{t,r}=A(z-M)^2+(w-W)^2-G\)。在固定 \(t\) 下，\(r\to0^+\) 时 \((A,M,W,G)\to(1,0,0,2)\)。所以 \(A,G>0\)，在实际坐标中取
\[
             (m,n)=(uM,vW),\qquad
             (a,b)=(u\sqrt{G/A},v\sqrt G).
\]
四个参数及轴比满足 (1)，且 \(T_{t,r}(0,0)\to-2\) 确保原点在内部。对 (5) 处的实际点，归一化半径平方减 1 恰等于 (6) 的 \(2rt^3 Z_{t,r}/G\)，符号严格保留。见 [CircleEllipse.lean](../lean/analysis/EpsNetsAnalysis/TwoB/CircleEllipse.lean) 中 `transfer` 和 `near_draw`。

令 \(X_i=X(tx_i),Y_i=Y(tx_i)\)。先选 \(t>0\) 使两者为正且 \(p_{t,0}\) 在指定邻域内。由于横标互异，圆上位置不同。对每个 \(i\) 取线性函数
\[
                    f_i(z,w)=X_i z/u+Y_i w/v .
\]
当 \(r=0\) 时，它在第 \(i\) 行取值 2，在第 \(j\ne i\) 行取值为
\[
            X_i X_j+Y_iY_j
             =2-\tfrac12\big((X_i-X_j)^2+(Y_i-Y_j)^2\big)<2 .
\]
对这个已经固定的 \(t\)，充分小的 \(r>0\) 保持全部严格次序及邻域条件。这一步要求的 \(r\) 可依赖 \(t\)，没有使用与横向间距无关的统一余量。每行有唯一最大值也确保了行单射。

[CirclePosition.lean](../lean/analysis/EpsNetsAnalysis/TwoB/CirclePosition.lean) 和 [CircleTable.lean](../lean/analysis/EpsNetsAnalysis/TwoB/CircleTable.lean) 的 `Patch.patch_limit` 证明的是
\[
             \text{对全部充分小的 }t>0,\quad
             \text{对全部充分小的 }r>0,\quad
             \text{上述性质同时成立} .
\]
`Patch.strict_cubics` 处理开始时的取等与重复行，`Patch.table` 给出引理 2。

## 4　从有限表到原始网

先取 [CircleHard.lean](../lean/analysis/EpsNetsAnalysis/TwoB/CircleHard.lean) 的 `Patch.hard`。它在三次式阶段就构成了一张有限表，并指定非空行集 \(S\)。对每个 \(R\subseteq S\)，若 \(1\,600\,000\,\varepsilon|R|\le\alpha(1/\varepsilon)\)，就有一列在 \(S\) 上有超过 \(\varepsilon|S|\) 个真项，且在 \(R\) 上均为假。大参数分支使用 [38jn](38jn_formal_proof_and_second_moment_for_full_2b.md) 的 `hard_size` 和分离副本，小参数分支使用单点列。

对整张表应用引理 2，再取 \(P\) 为 \(S\) 的像。给定 \(N\subseteq P\)，把它拉回成 \(R\subseteq S\)。单射保证 \(|R|=|N|,\ |P|=|S|\)。相应的列在所有数据行上严格无触边，在 \(N\) 上严格为外点，且有严格够重的内点，给出 (2)。因此每个门槛都用**同一个输入点集**排除全部预算内候选网，甚至可在选择网之前就列出一个有限见证族。

这里的两种几何实现共用三次式构造和抽样引理。引理 2 的证明不需要调用 [38jn §6](38jn_formal_proof_and_second_moment_for_full_2b.md) 中的近圆嵌入定理。将每个门槛的点都限制在同一条光滑弧上的加强见 [38jz](38jz_one_smooth_arc_for_all_thresholds.md)。若只允许一条固定的轴比，(1) 中严格夹住 \(u/v\) 的条件失效，此时的正确结论见 [38jw](38jw_single_ratio_and_exact_finite_extrema.md)。若允许在输入外选网点，原点即可命中整个见证族。

## 5　可直接复读的整数表

[核验程序](../experiments/ellipse_evidence/verify_local_integer_tables.py) 将上述局部代换实现为整数计算。取 \(L\in\mathbb N_{>0}\)，设 \(u=1+1/(2L),\ v=1,\ l=1,\ h=1+1/L,\ \rho=1/(8L)\)。输入为 [38jl](38jl_recursive_realization_by_full_cubics.md) 的严格有理数递归表，点的横坐标 \(x_i\) 已严格递增。程序同时保留活动行与冻结行，按全部行检查符号。

在 (3)–(6) 里直接令 \(t=r=2^{-k}\)，用公共尺度 \(T=t^{-6}\) 乘所有点、中心和正半轴，再分别向下取整。平方半轴为正有理数 \(q\) 时用
\[
             \lfloor T\sqrt q\rfloor
                =\left\lfloor\sqrt{\lfloor T^2 q\rfloor}\right\rfloor .
\]
右侧是整数平方根。固定 \(L\) 与整张表后，逐次增大 \(k\) 必能通过检验，理由如下。

* (6) 中 \(Z_{t,r}\) 是分母在原点非零的有理函数，沿 \(r=t\) 仍趋于 \(y-c(x)\)。在标准化椭圆方程中，未取整的每个值减 1 为 \(t^4(y-c(x))+o(t^4)\)。取整后除回 \(T\)，坐标和半轴误差均不超过 \(t^6\)。正半轴始终靠近固定的正数，故每个方程的误差是 \(O(t^6)\)，不改变严格符号。邻域、轴比和公共内点由连续性保持。
* 设取整后第 \(i\) 个点为 \((a_i,b_i)\)。由 \(X(s)=1+2s-2s^2+O(s^3)\) 和 \(Y(s)=1-2s-2s^2+O(s^3)\)，相邻横坐标严格递增，纵坐标严格递减，且
\[
       \frac{b_i-b_{i+1}}{a_{i+1}-a_i}
        =\frac{1+2t(x_i+x_{i+1})+O(t^2)}{u}.
\]
  因 \(x_{i+2}>x_i\)，这些正比值严格递增。内点处从相邻两比值之间任选 \(m>0\)，函数 \(m a+b\) 恰在该点取唯一最大值。端点取小于第一比值或大于最后比值的正数。单点时任意正系数均可。

在仓库根目录可直接读[附带的证书](../experiments/ellipse_evidence/local_integer_d2_m2_w1_L1000000.json)。证书用十六进制存整数，`scale` 是 \(T\)，`points` 是点，`ellipses` 依次保存中心两坐标和两条半轴。除回 \(T\) 后检验邻域。判断内外无需除法，直接用 [38jx §1](38jx_integral_certificates_and_arbitrarily_narrow_buckets.md) 的整数式。预期成员由组合递归生成，读入时不再构造三次式。

```powershell
python -X utf8 experiments/ellipse_evidence/verify_local_integer_tables.py --read experiments/ellipse_evidence/local_integer_d2_m2_w1_L1000000.json
python -X utf8 experiments/ellipse_evidence/verify_local_integer_tables.py --case 3 2 2 --L 1000000
```

附带实例有 12 个严格暴露点和 8 枚轴比互异的椭圆。八组参数 \((d,m,\text{切长})\) 分别为 \((1,5,1),(4,1,1),(2,2,1),(2,3,2),(3,2,1),(3,2,2),(2,4,3),(4,2,2)\)，共核对 \(8484\) 个整数内外判定。最大的整数尺度有 \(416905\) 个二进制位，建议对较大实例选用 `gmpy2`。证书的作用是检查几何实现，未在例子中进行渐近下界所需的半抽样。定理 1 的证明和 Lean 证明均不依赖这些有限实例。
