# 38jx　从真实椭圆到纯整数反例证书

## 1　只用整数表述的反例

对中心 \((u,v)\in\mathbb Z^2\)、半轴 \(a,b\in\mathbb Z_{>0}\) 的椭圆 \(E\) 与点 \(p=(x,y)\in\mathbb Z^2\)，定义
\[
   \sigma_E(p)=b^2(x-u)^2+a^2(y-v)^2-a^2b^2 .
\]
这等于 \(a^2b^2(R_E(p)-1)\)，其中 \(R_E\) 为归一化半径平方。因此严格负号表示内点，严格正号表示外点。

**定理 1。** 对每个 \(C\in\mathbb N\)，存在 \(T\in\mathbb N\)，使每个整数 \(t\ge T\) 和每个整数 \(L\ge1\) 都有非空有限整数点集 \(X\) 及非空有限整数椭圆族 \(D\)，满足

1. 每个 \(E\in D\) 都有 \(0<b<a\)、\(L(a-b)<b\)，且 \(\sigma_E(0,0)<0\)。
2. 对所有 \(p\in X,\ E\in D\)，\(\sigma_E(p)\ne0\)。
3. 每个 \(E\in D\) 都满足 \(t|\{p\in X:\sigma_E(p)<0\}|>|X|\)。
4. 对每个 \(N\subseteq X\)，若 \(|N|\le Ct\)，则某个 \(E\in D\) 对所有 \(p\in N\) 均有 \(\sigma_E(p)>0\)。

见 [GridHard.lean](../lean/analysis/EpsNetsAnalysis/TwoB/GridHard.lean) 的 `Hard` 与 `integer_counterexamples`。取 \(\varepsilon=1/t\)。轴比落在 \((1,1+1/L)\) 内，\(L\) 可在 \(t\) 之后任选。故即便事先规定一串随门槛缩小的正桶宽，也挡不住该下界。取整数 \(C\) 向上覆盖任意给定实常数即可排除线性界。共同内点单独就能命中整个见证族。若 \(Ct\ge1\)，条件 4 也保证了这个共同内点不在 \(X\) 中。

用 [38jn](38jn_formal_proof_and_second_moment_for_full_2b.md) 的层号，充分条件是
\[
                 t>1,\qquad t>A_{1\,600\,000 C+1}(3).           \tag{1}
\]
这个起点非常大。定理不声称如此大的起点是必要的，也不给出坐标比特长度或高效生成算法。

## 2　更强的定量结果与精确最值

对每个 \(0<l<h<\infty,\ 0<\varepsilon<1\)，下面两种选择可分别做到。

* **要求公共内点。** 所有点、中心、半轴都取整数，轴比严格在 \((l,h)\) 内，全部椭圆严格含原点，对输入无触边，只保留严格重椭圆。任何命中这个有限族的原始网都满足
  \[
             \varepsilon |N|>\alpha(1/\varepsilon)/1\,600\,000 .
  \]
  见 [GridCertificate.lean](../lean/analysis/EpsNetsAnalysis/TwoB/GridCertificate.lean) 的 `integer_anchored_lower`。代入 \(l=1,\ h=1+1/L,\ \varepsilon=1/t\)，由 (1) 得 \(\alpha(t)>1\,600\,000 C\)，故成立定理 1。要得到倒数门槛以外的结果，直接应用本条。
* **要求精确达到原问题最坏值。** 采用非严格重门槛。存在全整数点集与全整数重椭圆有限族，轴比仍严格在 \((l,h)\) 内且无触边，其最小原始网大小**恰等于** [38jw](38jw_single_ratio_and_exact_finite_extrema.md) 的 \(F_{l,h}(\varepsilon)\)。这里不要求共内点。形式证明见 [GridExact.lean](../lean/analysis/EpsNetsAnalysis/TwoB/GridExact.lean) 的 `integer_exact`。反过来，任一非空整数输入上的全部合法整数开椭圆，也有大小至多该最坏值的网，见 `integer_fits`。

两种说法都允许用开或闭边界读同一份严格证书。第二条的精确性是逐门槛的结论，不能由第一条的阶估计直接推出。

## 3　保存整张表的证明

**先处理边界，再选择网格。** 对一个非空有限点集 \(P\) 及任一允许的混合查询族，考虑它们在 \(P^+=P\cup\{(0,0)\}\) 上诱导的不同迹。至多有 \(2^{|P^+|}\) 个，每个取一名代表。对每一列先把两条半轴按同一倍率改变，保持所有判定且消去触边。再把该列的轴比稍微向桶的中点移动。由 [38jw §4](38jw_single_ratio_and_exact_finite_extrema.md) 知全部真假项可保持。若原先要求原点为内点，这一条也在表中。得到的列对两个桶端点都有严格余量。

对每个实数坐标或半轴 \(x\) 令
\[
      I_\delta(x)=\lfloor x/\delta\rfloor,\qquad
      x_\delta=\delta I_\delta(x),\qquad \delta>0.
\]
因为 \(x-\delta<x_\delta\le x\)，有 \(x_\delta\to x\)。原点保持不动。对有限个不同点，每对选一个不同的坐标，充分细的同一网格保持所有这些不同关系。因此把点逐坐标换成整数 \(I_\delta\) 后仍为单射。半轴正性及两端的轴比严格不等式也同时保持。

记对所有数据逐坐标取 \(I_\delta\) 后的整数椭圆和点为 \(E',p'\)。则
\[
        \delta^4\sigma_{E'}(p')\ \longrightarrow\
             a^2b^2(R_E(p)-1).
\]
这只用到四次齐次式的连续性。右侧对每对都非零，故充分小的同一个 \(\delta>0\) 保持所有符号，负坐标也适用。[GridRound.lean](../lean/analysis/EpsNetsAnalysis/TwoB/GridRound.lean) 中 `point_inj`、`good_lim`、`sign_lim` 分别证明上述三个步骤。**椭圆仍是轴平行真椭圆，半轴本身是正整数。**

由 [GridTable.lean](../lean/analysis/EpsNetsAnalysis/TwoB/GridTable.lean) 的 `all_traces`，所得有限整数表在点的双射下与原族的迹集合完全相同。每个原迹都对应一个整数迹，每个选入表的整数迹也都来自原迹。此处的反向保证只针对选入有限表的列，不能推断变换后的点集不再产生其他合法椭圆迹。

**最后才限制为重列。** 原点若不在输入内，只以它检验几何关系，计算列重和选择网点时均用原来的 \(P\)。令 \(X\) 为 \(P\) 的整数像，按门槛保留重列。对任意 \(N\subseteq X\)，单射使原像大小不变，各列在 \(X\) 上的载荷也完全保留。若原像太小，原表中的某列严格避开它且达到相应重门槛，那么整数表中对应列仍被保留，并在 \(N\) 上处处严格为正。这给出 `Copy.certificate`。

对第一条，输入取自 38jn，原点处的负号由 `Copy.origin` 保证。对第二条，取 38jw 中达到最坏值的实数输入。所有小于最坏值的网均失败。另一方面把任意正整数半轴、整数中心和整数点直接解释为实数，`Valid.identity` 证明整数符号对应原开椭圆。最坏值的定义给出一张至多该大小的网。上下相合得到精确相等。

## 4　可直接复核的十五点例子

取以下五个点、五个圆心，半径统一为 \(249\)。

| 编号 | 点 | 圆心 |
|---|---|---|
| 0 | \((320,0)\) | \((70,0)\) |
| 1 | \((312,56)\) | \((72,-14)\) |
| 2 | \((312,-56)\) | \((72,14)\) |
| 3 | \((280,120)\) | \((80,-30)\) |
| 4 | \((280,-120)\) | \((80,30)\) |

保留原组，再将其分别绕原点旋转 \(90^\circ\)、\(180^\circ\) 得另外两组。对全部点和圆心作线性变换 \((x,y)\mapsto((2L+1)x,2Ly)\)，半轴取 \(249(2L+1)\) 和 \(498L\)。任意正整数 \(L\) 都有 \(1<a/b=1+1/(2L)<1+1/L\)。

代入可知每个圆严格含原点，且恰好选中本组中除同编号点之外的四点。变换后 \(\sigma\) 同乘正因子 \((2L+1)^2(2L)^2\)。在 \(\varepsilon=1/4\) 时，\(4>15/4\)，所有列都严格重。每组只取一点时漏掉该点同编号的列，任取两个不同点便可命中本组所有列。故最小网大小恰为 \(6\)，共有 \(\binom52^3=1000\) 张最优网。这里的最优值仅指这些给定的十五列。

[GridExample.lean](../lean/analysis/EpsNetsAnalysis/TwoB/GridExample.lean) 的 `demo` 对所有 \(L\ge1\) 证明上述证书条件和最优大小。核对基本符号时用内核规约。独立的 [Python 整数核验](../experiments/ellipse_evidence/verify_integer_2b.py) 枚举所有大小不超过 6 的子集，另行验证最优网计数。在仓库根目录执行

```powershell
python -X utf8 experiments/ellipse_evidence/verify_integer_2b.py --L 1000000 --show
```

这个例子中所有椭圆有相同轴比，故符合零宽情形的线性上界。它只展示证书的判读和 \(C=1,t=4\) 的有限实例，**任意 \(C\)** 的结论依赖第 1–3 节的一般证明。完整形式化的构建、定义和公理核对、证明项重放命令见 [38jn §7](38jn_formal_proof_and_second_moment_for_full_2b.md)。
