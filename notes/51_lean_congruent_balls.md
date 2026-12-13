# 单位球下界的 Lean 4 证明与复核范围

研究笔记 51，2026-12-12。对应[笔记 49](49_congruent_balls_tangent_to_a_line.md)的单位球结论。采用项目已有的四元树，在实数上独立证明单对数下界。新模块仅导入原来的 [DualBalls](../lean/analysis/EpsNetsAnalysis/DualBalls.lean)，不改动已有证明及审计清单。

## 1. 已经核验的定理

在 [CongruentBalls.lean](../lean/analysis/EpsNetsAnalysis/CongruentBalls.lean) 中，范围参数是满足以下条件的三维开球 $B$
$$
                B.rSq=1,\qquad B.cy^2+B.cz^2=1,\qquad (0,1,0)\in B .
$$
第二个条件结合第一个条件给出球面与第一坐标轴相切。谓词直接调用项目的三维实数平方距离定义。令 $\mathcal U_0$ 表示这一受限制的球族。

对所有实数 $0<\varepsilon\le1/3$，存在非空有限集 $P\subset\mathbb R^3$，使所有取自 $P$ 的强 $\varepsilon$-网 $S$ 都满足
$$
                    \varepsilon |S|\ge\frac{\ln(1/\varepsilon)}{48}.
$$

* `EpsNets3D.Congruent.tangent_unit_lower_bound_strict` 使用 $|B\cap P|>\varepsilon|P|$。
* `EpsNets3D.Congruent.tangent_unit_lower_bound` 使用 $|B\cap P|\ge\varepsilon|P|$。

两条定理均已编译并检查公理依赖，只有 `propext`、`Classical.choice` 和 `Quot.sound`。证明对所有允许的实数门槛和任意树深成立。取所有三维单位球或所有三维开球时，网必须命中上述子族的每个重球，结论立即保留。

## 2. 与二进整数构造的关系

[笔记 49](49_congruent_balls_tangent_to_a_line.md)采用二进表和整数复乘，给出更强的 $(1/8)\log_2(1/\varepsilon)$ 系数、任意球心聚集程度和整数位数界。Lean 版本复用[现有的四元树组合引理](../lean/analysis/EpsNetsAnalysis/DualEllipses.lean#L646)和[树节点迹的单射性](../lean/analysis/EpsNetsAnalysis/DualBalls.lean#L172)，验证几何实现、严格门槛、通常门槛和上述自然对数常数。两种坐标公式分别给出同阶结果。

* 对收缩参数 $0<q\le1/64$，把字 $w$ 写成 $\sum_{j=1}^n w_j q^j$。匹配前缀的余尾至多 $4q^{k+1}$，不匹配时差至少 $3q^k/4$。
* 纵向取 $q=1/64$，把实数地址 $a$ 映到单位圆上的 $((1-a^2)/(1+a^2),2a/(1+a^2))$。两个方向点积距一的差在地址差平方的一倍与两倍之间。
* 横向收缩取 $T^2$，其中 $T=(q^n)^2/256$。若横纵前缀长分别是 $k,l$，置 $\theta=(T^2)^k T$，$s=(q^l)^2$。把标签沿横向偏移 $\theta(1-s/4)$，纵向采用标签方向乘 $\theta^2/2$。平方距离展开后，球的判别与两个前缀同时匹配等价。
* 对 $4^m\le1/(3\varepsilon)<4^{m+1}$，用 $m+2$ 层、$(m+2)4^m$ 个标签。组合引理的整数门槛取 $\lfloor(m+2)/3\rfloor+1$，强网至少要取一半。由 $1/\varepsilon<4^{m+2}$ 与 $\ln4\le2$ 得系数 $1/48$。

## 3. 复核命令

仓库固定的工具链为 Lean 4.36.0。进入 `lean/analysis` 后运行

~~~sh
lake exe cache get
lake build EpsNetsAnalysis.CongruentBalls
lake env lean checks/Congruent.lean
~~~

[审计文件](../lean/analysis/checks/Congruent.lean)打印完整定理类型及公理依赖。本次按仓库锁文件固定所有依赖，在临时检出中编译后比对新增源文件与审计文件的 SHA-256，均与仓库内文件逐字节相同。这里不需要重跑其他无关的论文检查。
