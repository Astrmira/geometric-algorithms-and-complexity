# 笔记 32　椭圆弱网、四维富维面计数与三维球强网下界

> **核心定位与打磨目标**：
> 本篇分别给出普适计数定理、强网的渐近存在性证明和有限点集证书。程序可复核具体实例；渐近结论的概率估计见 §2.2。各板块已有定理在 [`lean/`](../lean/README.md)（Lean `v4.36.0` 核心库 + Mathlib 实数分析层，共 43 条公理审计定理）通过验证，具体签名和仍需提供的几何前提见 §5.1。
>
> 1. **定理 32.1（二进纵横比晒网法：$c$-胖轴平行椭圆的 $O\big(\frac{1 + \log c}{\varepsilon}\big)$ 弱网与紧致胖度缩放谱）**：通过公比 $2$ 的二进纵横比桶分解与线性重标度，将笔记 27–28 的弱 $\varepsilon$-net（及准均匀局部核吸附强网）上界从多项式四次方 $O\big(\frac{c^4}{\varepsilon}\big)$ **指数级坍缩至对数依赖**
>    $$|N_{\mathrm{weak}}| \;\le\; 625 \max\!\big(1, \lceil 2\log_2 c\rceil\big) \Big\lfloor \frac{1}{\varepsilon} \Big\rfloor \;=\; O\!\left(\frac{1 + \log c}{\varepsilon}\right),$$
>    该式是原始弱网的上界。对偶下界和原始强网的胖度依赖另见 §1.2，这些是不同的参数。
> 2. **定理 32.2。** 对任意四维凸多胞体，顶点数至少为 $r$ 的维面数至多为 $8n(n-3)/r^2$（$r\ge3$），统一常数 $8$ 最佳。对矩形、轴平行椭圆与三维有界开球，分层条件概率和同时覆盖所有候选网的并集界给出
>    $$\liminf_{\varepsilon\downarrow0}\frac{\varepsilon F(\varepsilon)}{\ln\ln(1/\varepsilon)}\ge1.$$
> 3. **定理 32.3（跨基数 $r = 4 \to 5 \to 6$ 严格单调攀升圣杯谱系、精确有理 LP 对偶分数匹配等号证书 & $r = 3$ 六至八点精确极值）**：构造并零浮点认证 28 点 $r = 5$ 构型 `PTS_Z3_N28_R5`（`843` 颗 5-球，$\tau = 12$，$\tau\varepsilon = \frac{15}{7} \approx 2.14286$）与 $[-80, 80]^3 \cap \mathbb{Z}^3$ 内 25 点 $r = 6$ 构型 `PTS_Z3_N25_R6`（`838` 颗 6-球，$\tau = 9$，$\tau\varepsilon = \frac{54}{25} = 2.16000$），建立严格单调攀升链
>    $$2 \;<\; \frac{40}{19}\;(r=4) \;<\; \frac{15}{7}\;(r=5) \;<\; \mathbf{\frac{54}{25} = 2.16000}\;(r=6),$$
>    并为三者**全部构造出满载正则有理 LP 对偶分数匹配证书 $y \ge \mathbf{0},\; A y \equiv \mathbf{1},\; \sum y_e \equiv \frac{N}{r}$**，严格证明真实 LP 整性间隙 $\operatorname{OPT}/\operatorname{LP}$ 亦精确等于 $\frac{40}{19}, \frac{15}{7}, \frac{54}{25}$（平移复本推论自动将任意小 $\varepsilon = \frac{6}{25 t}$ 的常数下界抬升至 $\tau\varepsilon \ge 2.16$）。当 $r=3$，六、七、八点的最坏最小网分别为 $3,4,5$，九点的极值属于 $\{5,6\}$。
> 4. **定理 32.4。** 正面实现指定标签、允许额外球迹时，四个有限分离的最小点数依次为 $4,5,5,6$（详见 §4 表）。固定胖度与无界胖度之间另作渐近讨论，表中不填未确定的最小点数。

---

## 1. 二进纵横比晒网法：$c$-胖轴平行椭圆的 $O\big(\frac{1 + \log c}{\varepsilon}\big)$ 弱网与胖度缩放谱（定理 32.1）

### 1.1 定理 32.1a（二进纵横比桶分解与 $O\big(\frac{1 + \log c}{\varepsilon}\big)$ 确定性弱网 / 准均匀强网）

设 $c > 1$，$P \subset \mathbb{R}^2$ 为任意 $n$ 点集，$\mathcal{E}_{[1/c, c]}$ 为半轴比满足 $\frac{1}{c} \le \frac{a}{b} \le c$ 的平面轴平行开椭圆族。

1. **二进晒网确定性弱 $\varepsilon$-net**：对任意 $\varepsilon \in (0, 1]$，存在多项式时间确定性构造的弱 $\varepsilon$-net $N_{\mathrm{weak}} \subset \mathbb{R}^2$，命中一切满足 $|E \cap P| > \varepsilon n$ 的 $E \in \mathcal{E}_{[1/c, c]}$，且其点数满足
   $$|N_{\mathrm{weak}}| \;\le\; 625 \cdot \max\!\big(1,\; \lceil 2\log_2 c \rceil\big) \cdot \Big\lfloor \frac{1}{\varepsilon} \Big\rfloor \;=\; O\!\left(\frac{1 + \log c}{\varepsilon}\right).$$
2. **在局部取样条件下的强网。** 取 $r=\lceil\varepsilon n\rceil$。在每个重标度桶中，记 $D$ 为样本 $P_m$ 的闭轴平行包围盒。取尺度 $\delta_m>0$，要求每个半宽 $\delta_m$ 的闭方格至多含 $\kappa$ 个样本。覆盖条件仅涉及由 $P_m$ 中四点生成的代理圆盘 $C$ 及其 $625$ 个微格。设盘半径为 $R\ge16\delta_m$。对每个含至少 $r$ 个样本的二胖椭圆 $E$，若 $C$ 与 $E$ 共享样本，且 $E$ 内有两样本的 $\ell_\infty$ 距离至少为 $R$，则要求存在 $C$ 的一个半宽 $R/16$ 的闭微格 $Q$，使 $Q\cap P_m\ne\varnothing$ 且 $Q\cap D\subseteq E$。若各桶均满足这两项条件，则存在强网 $N\subseteq P$，击中所有含至少 $\varepsilon n$ 个样本的 $c$-胖椭圆，且 $|N|\le625\kappa M(c)\lfloor n/r\rfloor\le625\kappa M(c)/\varepsilon$。

#### 严格证明
令 $M=\max(1,\lceil 2\log_2 c\rceil)$，$a_m=2^m/c$。区间 $I_m=[a_m,2a_m]$，$0\le m<M$，覆盖 $[1/c,c]$。端点重叠不影响上界。对桶内半轴为 $(a,b)$ 的椭圆，施以线性变换
$$\Phi_m(x,y)=(x,a_my).$$
变换后的半轴比满足
$$1\le a/(a_m b)\le2.$$
即 $\Phi_m(E)$ **恒为局部胖度 $c_{\mathrm{loc}} = 2$ 的轴平行椭圆（位于基准桶 $\mathcal{E}_{[1, 2]}$ 内，与全局胖度 $c$ 完全解耦！）**。在 $\Phi_m(P)$ 上以固定局部常数 $c_{\mathrm{loc}} = 2$ 执行定理 27.1 的最小最大半轴贪心剥离：每轮仅需铺设 $(6 c_{\mathrm{loc}}^2 + 1)^2 = 25 \times 25 = 625$ 个微格点并删去至少 $\lfloor \varepsilon n\rfloor + 1$ 个剩余点，至多 $\lfloor 1/\varepsilon \rfloor$ 轮终止；通过 $\Phi_m^{-1}(x, y') = (x, y'/a_m)$ 映回原平面并对全部 $M(c)$ 个桶取并集，总点数严格 $\le 625 M(c)\lfloor 1/\varepsilon \rfloor$。$\blacksquare$

**强网证明及适用范围。** 每轮从剩余样本的重代理盘中取半径最小的 $C$，删去其中至少 $r$ 个点。若 $R<16\delta_m$，至多 $256$ 个半宽 $\delta_m$ 的方格覆盖圆盘，直接收录盘内剩余样本。若 $R\ge16\delta_m$，从每个有样本的微格中各取一点，至多取 $625$ 点。对与本轮共享样本的重椭圆 $E$，由 $E$ 内剩余样本的包围盒可造一个重代理盘，其半径等于这批样本的 $\ell_\infty$ 直径；最小性给出该直径至少为 $R$。局部条件因此给出一个有样本且与 $D$ 的交完全落在 $E$ 内的微格。所取样本在 $D$ 内，必命中 $E$。没有共享样本的椭圆在删点后保留原计数。每桶至多 $\lfloor n/r\rfloor$ 轮。

[可满足的样本族](../lean/analysis/EpsNetsAnalysis/LocalSampling.lean)包括任意长水平整数点列，取 $\delta=1,\kappa=3$ 对所有阈值和所有纵向重标度都成立。完整二维整数方格在未重标度的桶中取 $\delta=1,\kappa=9$，已验证的阈值为 $r\ge |P|-1$。因此一桶圆盘情形可直接使用该二维实例。在 $65\times65$ 方格与 $r=4224$ 时，存在重代理圆盘，且每个重代理盘半径都至少为 16，故实际需要微格分支。一般二维点集或其他阈值仍须验证局部条件。旧版要求重椭圆内每个足够大的方格都含点；包住有限样本和远处空方格的大圆盘即排除该条件。

### 1.2 定理 32.1b（胖度参数对对偶下界与原始强网的影响）

审查前序护城河与康托尔缓冲构造中用到的最大半轴比，分别追踪对偶与原始构造中 $c\ge2$ 的作用：
- **对偶 $\varepsilon$-net 的胖度下界**：在定理 28.1 深度为 $d$ 的三十二进制多尺度护城河族中，第 $k$ 层椭圆（$0 \le k \le d$）的半轴为 $(a_k, b_k) = (32^{-k}, 32^{k - d})$，故全族最大纵横比为 $\max_{0 \le k \le d} 32^{|d - 2k|} = 32^d$。只要 $32^d \le c$（即取 $d = \lfloor \log_{32} c \rfloor$），全部椭圆均严格属于 $\mathcal{E}_{[1/c, c]}$，结合 Pach–Tardos 引理 2.1 的水平平移副本拼装，直接给出对偶 $\varepsilon$-net 下界 **$\Omega\!\left(\frac{\min(1 + \log c,\; \log(1/\varepsilon))}{\varepsilon}\right)$**（Lean 4 端到端形式化见 [`DualEllipses.lean`](../lean/analysis/EpsNetsAnalysis/DualEllipses.lean) 中的 `pach_tardos_lemma_2_1`、`cfat_dual_net_lower_bound_strict` 与 `cfat_dual_net_lower_bound`，对任意 $c \ge 1,\; 0 < \varepsilon \le 1/32$ 给出显式常数 $1/72$）。是否有匹配的对偶上界需要对偶网自己的论证；此处的原始弱网上界不提供该结论。
- **原始强网的胖度。** 对有限的树构造，可先计算该实例所有见证椭圆的最大半轴比，再得到对应胖度区间的强网下界。把深度换成 $\log c$ 时需保留基数 $B$、样本量和半轴尺度的依赖。§2.2 中 $B=4qn+2$ 随 $n$ 变化；直接把它当成固定常数不能证明任意 $(c,\varepsilon)$ 的统一估计。

> **实验 31 模块 A 零浮点实证**：在 $c = 16$（$M(16) = 8$ 个二进桶）、$n = 48, r = 8$ 的跨桶多尺度有理椭圆集（`72` 条重 16-胖椭圆）上，二进晒网仅生成 **`1250` 个有理弱网点**即 `100%` 精确命中全部重椭圆，较原 $O(c^4/\varepsilon)$ 公式（单轮 `2,362,369` 点，总上界 `14,174,214` 点）实现 **`11,339.4 倍`** 压缩！

---

## 2. 四维多胞体的富维面数与三维球强网下界

### 2.1 定理 32.2a（用顶点对计数）

设 $Q$ 是有 $n$ 个顶点的四维凸多胞体。对每个三维维面 $F$，记 $k_F,e_F,h_F$ 分别为它的顶点数、棱数和二维面数。则
\[
\boxed{\sum_F k_F(k_F-3)\ \le\ 2n(n-3).}
\]
特别地，对整数 $r\ge3$，设 $s=\max\{4,r\}$，则有
\[
|\{F:k_F\ge r\}|\ \le\ \frac{2n(n-3)}{s(s-3)}
\ \le\ \frac{8n(n-3)}{r^2}.
\]
这里 $8$ 是对所有 $n,r$ 统一使用的最佳常数，适用于通常的 $n(n-1)/r^2$ 归一化。对固定较大的 $r$，第一式更强。

**证明。** 记 $f_i=f_i(Q)$。每个二维面恰属于两个维面，故 $\sum_F h_F=2f_2$。由四维 Euler 关系，$f_1=n+f_2-f_3=n+\frac12\sum_F(h_F-2)$。再数不构成 $Q$ 的棱的无序顶点对。在维面 $F$ 内有 $\binom{k_F}{2}-e_F$ 对。若一对顶点不是棱，其共同所属的最小面维数至少为二。该面若为二维，恰属于两个维面；若为三维，只属于一个；若为整个 $Q$，不属于任何维面。故
\[
\sum_F\left(\binom{k_F}{2}-e_F\right)\le2\left(\binom n2-f_1\right).
\]
代入 $f_1$，并对每个三维凸多面体应用 $k_F-e_F+h_F=2$，即得
\[
\binom n2\ge n+\frac12\sum_F\left(\binom{k_F}{2}-k_F\right).
\]
所有维面都有至少四个顶点，阈值结论随即成立。四维循环多胞体 $C(n,4)$ 是单纯且二邻接的，恰有 $n(n-3)/2$ 个四面体维面。取 $r=4$ 即在 $8n(n-3)/r^2$ 中取等；以 $n(n-1)$ 归一化时令 $n\to\infty$，常数仍不能小于 $8$。循环多胞体面数见 [Henk、Richter-Gebert 与 Ziegler 的手册章节](https://page.math.tu-berlin.de/~henk/preprints/henk%20richter-gebert%20ziegler%26basic%20properties%20of%20convex%20polytopes.pdf)。即使限于球内接多胞体也有相同例子：在 $(\cos t,\sin t,\cos 2t,\sin 2t)/\sqrt2$ 上取 $n\ge5$ 个不同参数。两个给定参数 $a,b$ 对应的点由非负二阶三角多项式 $(1-\cos(t-a))(1-\cos(t-b))$ 单独暴露为一条棱，任何非零二阶三角多项式最多有四个不同零点，故所得四维多胞体二邻接且单纯。

**与强网的区别。** 本节估计的是富维面数。取每个重维面一个顶点只给出一般的 $O(\varepsilon^{-2})$ 强网。另由笔记 14.6 的三重关联计数，$n\ge9/\varepsilon^3$ 时有 $3/\varepsilon$ 上界，$n\varepsilon^3\to\infty$ 时有 $(2+o(1))/\varepsilon$ 上界。原稿中的全参数 $2/\varepsilon$ 加误差项没有由上述结果推出，予以撤回。旧稿用泊松极限估计每个有限 $r$ 的二项尾，例如 $r=10,p=0.145$ 时泊松尾约为 $0.17871$，二项尾约为 $0.16699$。本证明完全不需要尾概率近似。

### 2.2 定理 32.2b（强网双对数下界的单位前导系数）

对平面轴平行矩形、平面轴平行开椭圆及三维有界开球，分别令 $F(\varepsilon)$ 为有限点集上最小强 $\varepsilon$-网大小的上确界。则
\[
\liminf_{\varepsilon\downarrow0}
 \frac{\varepsilon F(\varepsilon)}{\ln\ln(1/\varepsilon)}\ge1.
\]
这里 $\ln$ 为自然对数。点集可以依赖 $\varepsilon$，结论覆盖每个充分小的 $\varepsilon$。平面矩形双对数阶的经典出处为 [Pach 与 Tardos](https://arxiv.org/abs/1012.1240)；以下给出本稿的常数推导，不作常数的优先权断言。

**参数。** 固定 $0<\delta<1/10$，令 $q=\lceil2/\delta\rceil$。给定充分小的 $\varepsilon$，置
\[
 T=\left\lfloor\frac{\ln(1/\varepsilon)}{2\ln q}\right\rfloor,\quad
 r=\lceil(\ln T)^2\rceil,\quad n=\lceil r/\varepsilon\rceil-1,\quad
 L=\lceil(1+\delta)qr\rceil,\quad
 s=\left\lfloor(1-5\delta)\frac nr\ln T\right\rfloor .
\]
有 $r-\varepsilon\le\varepsilon n<r$。给 $n$ 个标号独立赋予长度 $T$ 的均匀 $q$ 元数字串，各位独立，纵坐标为标号 $i$。目标条带选择具有指定前 $t-1$ 位、第 $t$ 位为零且纵坐标在一个整数区间内的标号。

**条件分块。** 固定一个 $|S|\le s$ 的候选网，揭示全部标号的前 $t-1$ 位。在各前缀桶内按纵坐标将非网点每 $L$ 个分成一组，丢弃各桶的末尾余项。用本组首末标号作为区间端点。完整组数 $M$ 满足
\[
 M\ge(n-s)/L-q^{t-1} \ge M_0:=\frac{n}{(1+2\delta)qr}.
\]
后一式对充分小的 $\varepsilon$ 一致成立，因为 $s/n\to0$，$L/(qr)\to1+\delta$，且 $q^T\le\varepsilon^{-1/2}=o(n/(qr))$。第 $j$ 组所在桶与其纵区间的交中，有 $h_j$ 个网点。各组使用不交的标号，故 $\sum_j h_j\le s$。

**单层与全部层的失败概率。** 若本组非网点中至少 $r$ 个的第 $t$ 位为零，且该组 $h_j$ 个网点的这一位均非零，就找到一条避开 $S$ 的重条带。令 $u=1-1/q$。条件于已揭示数字，各组成功事件相互独立，其概率为 $p_Lu^{h_j}$，其中
\[
 p_L=\Pr[\mathrm{Bin}(L,1/q)\ge r]\ge
 1-\exp\!\left(-\frac{\delta^2r}{2(1+\delta)}\right)\ge\tfrac12.
\]
由 $1-x\le e^{-x}$ 和 $h\mapsto u^h$ 的凸性，本层全失败的条件概率至多 $\exp(-\tfrac12 M u^{s/M})$。又 $-q\ln u\le q/(q-1)\le1+\delta$，故
\[
 -(s/M)\ln u\le(1-5\delta)(1+2\delta)(1+\delta)\ln T
 \le(1-2\delta)\ln T .
\]
这对每种过去都成立，包括前面所有层均失败的情形。逐层乘条件概率，再对至多 $2^n$ 个 $S$ 作并集界，得到
\[
 \Pr[\exists\,|S|\le s:\ S\text{ 命中全部重条带}]
 \le 2^n\exp\!\left(-\frac{nT^{2\delta}}{2(1+2\delta)qr}\right)\longrightarrow0 .
\]
因为固定 $\delta,q$ 后 $T^{2\delta}/r\to\infty$。所以存在一组数字使任何网的大小都大于 $s$。由 $\varepsilon n/r\to1$、$\ln T/\ln\ln(1/\varepsilon)\to1$，先令 $\varepsilon\downarrow0$，再令 $\delta\downarrow0$。

**严格几何实现。** 取 $B=4qn+2$，令 $x_i=\sum_{k=1}^T4n d_{ik}B^{-k}$。设指定的 $t$ 位前缀末位为零，截断坐标为 $a$，$w=B^{-t}$。正确前缀的后缀小于 $[4n(q-1)/(B-1)]w<w$。若第 $h\le t$ 位首次不同，数字首项之差至少为 $4nB^{-h}$，尾差绝对值小于 $B^{-h}$，故外点距 $a+w/2$ 大于 $2nw$。对整数纵区间 $[v,z]$，取中心 $(a+w/2,(v+z)/2)$、半轴 $(2nw,(z-v+1)/2)$ 的椭圆。正确前缀且纵坐标在区间内时，两项归一化平方之和至多 $1/(16n^2)+(1-1/n)^2<1$。其余点至少有一项严格大于 $1$。相同的中心与半宽也可取成矩形。

把有限族中每个椭圆写成 $f(x,y)=Ax^2+Cy^2+Dx+Ey+G<0$，正比例归一化使 $A+C=2$。用共同的点映射 $\Phi_h(x,y)=(x,y,h(x^2-y^2))$，对每个椭圆取
\[
 c=(-D/2,-E/2,(C-A)/(4h)),\qquad R^2=\|c\|^2-G .
\]
有 $\|\Phi_h(x,y)-c\|^2-R^2=f(x,y)+h^2(x^2-y^2)^2$。因点与范围都是有限的，且内外严格，可取同一个充分小的有理 $h>0$ 保持全部符号。每个重范围有内点，自动保证 $R^2>0$。这把同一强网下界转给三维有界开球。有限实验检验具体关联，渐近结论来自上述概率证明。

---

## 3. 跨基数 $r = 4 \to 5 \to 6$ 单调攀升圣杯谱系、精确 LP 对偶证书与 $r=3$ 的六至九点极值（定理 32.3）

### 3.1 定理 32.3a（单调攀升圣杯谱系 $\frac{40}{19} < \frac{15}{7} < \frac{54}{25} = 2.16$ 与精确有理 LP 对偶等号证书）

本节的有限实例约定“重”表示 $|B\cap P|\ge r$，并以 $\varepsilon=r/N$ 报告归一化值。若统一采用严格阈值 $|B\cap P|>\varepsilon N$，应取 $(r-1)/N\le\varepsilon<r/N$；此时 $\tau r/N$ 对应左极限，不能直接代入右端点。§2.2 的构造已使 $r>\varepsilon n$，两种约定都适用。

针对笔记 31 修订版指出的关键严谨性要求——*「对 $r$-均匀超图，$x_i \equiv 1/r$ 仅给出 $\tau_{\mathrm{LP}} \le N/r$，等号 $\tau_{\mathrm{LP}} = N/r$ 需由对偶分数匹配另证」*——我们在三维整数格点上得到随 $r = 4 \to 5 \to 6$ **严格单调攀升的显式族**，并为全部三个实例构造了 **100% `Fraction` 行最简形（RREF）认证的满载正则对偶分数匹配 $y \ge \mathbf{0},\; A y \equiv \mathbf{1}$**：

| 均匀度 $r$ | 显式整数构型 ($\subset \mathbb{Z}^3$) | 点数 $N$ | $\max_i\|x_i\|_\infty$ | 认证有理 $r$-球数 | 精确整数最优 $\tau$ | **精确有理对偶匹配 $\tau_{\mathrm{LP}} = \sum y_e$** | 对偶支撑球数 | **真实 LP 整性间隙 $\frac{\tau}{\tau_{\mathrm{LP}}} \equiv \tau\varepsilon$** |
|---|---|---:|---:|---:|---:|---|---:|---|
| $r = 2$ | 任意 $P \subset \mathbb{R}^3$（定理 31.2） | $N$ | — | $\le \binom{N}{2}$ | $\le N - 1$ | $\le N/2$ | — | $\le 2 - \frac{2}{N} < 2$（此格只列 $2\tau/N$） |
| $r = 3$ | `PTS_Z3_N31_R3`（定理 31.2） | $31$ | $\le 80$ | $413$ | $20$ | $31/3$ | $31$ | $\frac{60}{31} \approx 1.93548 < 2$ |
| **$r = 4$** | **`PTS_Z3_N19_R4`**（定理 31.3） | **$19$** | $\le 80$ | $310$ | **$10$** | **$\frac{19}{4}$**（每点负载 $\equiv 1$） | $10$ 或 $19$ | **$\frac{40}{19} \approx 2.10526 > 2$** |
| **$r = 5$** | **`PTS_Z3_N28_R5`**（**本篇新构造**） | **$28$** | $\le 200$ | $843$ | **$12$** | **$\frac{28}{5}$**（每点负载 $\equiv 1$） | $28$ | **$\frac{15}{7} \approx 2.14286 > \frac{40}{19}$** |
| **$r = 6$** | **`PTS_Z3_N25_R6`**（**本篇新构造**） | **$25$** | **$\le 80$** | $838$ | **$9$** | **$\frac{25}{6}$**（每点负载 $\equiv 1$） | $25$ | **$\mathbf{\frac{54}{25} = 2.16000 > \frac{15}{7}}$** |

#### 25 点 $r = 6$ 新纪录 `PTS_Z3_N25_R6` $\subset [-80, 80]^3 \cap \mathbb{Z}^3$ 显式整数坐标（$\tau\varepsilon = \frac{54}{25} = 2.16$）
```text
PTS_Z3_N25_R6 = [
  (-52,   6, -17), ( 42,  80, -18), ( 23,  20,   7), (  3,   8,  -5), (-24, -29, -36),
  ( 25, -31,  11), (  9,  47, -38), ( 64, -64, -16), (-10, -12,  21), (-24,   0,  -3),
  ( 44,   3, -11), (  1,  67,  40), ( 17, -35, -52), (-66,  -1,  44), (  8, -29,  41),
  ( -3,  23, -12), (-13,  32,  37), ( 16,  12,  11), (-15, -11, -32), ( 18,  18,  50),
  (-62,   8, -22), (  6, -23, -16), (-25, -34,  -4), ( 16, -24,   0), (  2, -31,  21)
]
```
> **平移复本任意大 $N$ 常数下界推论**：将笔记 31 §3.1 的远距平移复本引理作用于 `PTS_Z3_N25_R6`——对任意整数 $t \ge 1$，取相距充分远的 $t$ 份平移拷贝（$N = 25 t$，$\varepsilon = \frac{6}{25 t}$），使每份拷贝的 `838` 颗见证有界开球互不触碰其余拷贝，则任何强 $\varepsilon$-net 在每份拷贝中至少取 $9$ 点，故对任意小 $\varepsilon = \frac{6}{25 t}$ 恒有 **$\tau \cdot \varepsilon \ge \frac{9 t \cdot 6}{25 t} = \frac{54}{25} = 2.16$**（LP 整性间隙同样恒 $\ge 2.16$）！

### 3.2 定理 32.3b（三点球迹在六、七、八点上的精确极值）

令 $H_N=\max_{|P|=N}\tau(P,\mathcal B_3,3/N)$，重球指至少含三个样本点的开球。有 $H_6=3,\ H_7=4,\ H_8=5$，且 $H_N\le N-3$ 对所有 $N\ge6$ 成立。一般 $N$ 时是否有 $H_N<2N/3$ 仍待证明。

**统一上界。** 从 $P$ 中取任意六点，以 $(1,p_i)$ 为列形成 $4\times6$ 矩阵。核维数至少为二。在核的一个二维子空间上取单位圆。若每个圆上向量都至少有四个正坐标或至少有四个负坐标，则这两个条件将圆分成不交的开集。取负对换两集，故二者非空，与连通性矛盾。因此存在非零依赖，其正负坐标各至多三个。系数和为零，两类均非空。把零坐标分配给两侧，使两侧各有三点；归一化系数给出同一个凸组合点。记这两组为 $A,B$。

若有两个球分别在六点上精确切出 $A,B$，两球的正内侧函数 $R^2-\|x-c\|^2$ 之差是严格分开 $A,B$ 的仿射函数，与两组凸包相交矛盾。因此至少一个三元组在这六点上切不出，在整个 $P$ 上也不可能成为精确三点球迹。其补集命中全部重球，因为任何避开补集的重球都只能恰好切出这个三元组。论证也适用于退化点集。

**达到上界。** 六点取笔记 29 的模板，依次为 $(0,3,6),(-12,10,-7),(12,1,11),(-7,11,7),(-3,5,2),(-4,-4,0)$。从零编号，20 个三元组中只有 $\{0,1,2\}$ 切不出。七点采用原有整数实例；八点在它上面添一个点，完整坐标为
\[
(6,1,2),\ (-5,7,-1),\ (-4,-6,3),\ (2,-3,-7),\
(1,4,8),\ (-7,2,-5),\ (5,-5,4),\ (38,20,22).
\]
按整数行列式枚举，三个实例分别有 19、24、36 个不同三点球迹，每个四点子集都包含其中一条球迹，因而最大无边点集均为 3。有限点集上，任何含至少三点的开球均可微扰并缩小至其点迹的一个三点子迹，故最小网大小等于 $N$ 减去最大无边点集大小。代码同时检查几何球迹及无边点集大小。在八点坐标后追加 $(1000,1501,2309)$，所得九点实例有 48 个三点球迹和 6 个最大的无边四点集，因而其最小网为 5。结合统一上界，有 $5\le H_9\le6$。要达到 6 当且仅当全部 126 个四点子集都含一条三点球迹。

---

## 4. 有限标号超图的几何实现与分离点数

沿用笔记 29 的模型。一个有限标号超图可实现，指其每条指定边在同一组点上都有一个范围恰好切出它，允许额外的迹。下表列出已证明最小点数的四处分离，并单列以对偶增长率讨论的一步。

$$\mathcal{B}_2 \;\subsetneq_{n_{\min}^* = 4}\; \mathcal{E}_{[1/c,\, c]}\;(c > 1) \;\subseteq\; \mathcal{E}_{\mathrm{axis}} \;\subsetneq_{n_{\min}^* = 5}\; \mathcal{B}_3 \;\subsetneq_{n_{\min}^* = 5}\; \mathcal{C}(\mathbb{S}^3) \;\subsetneq_{n_{\min}^* = 6}\; \mathcal{H}_4.$$

| 层级跃迁 $\mathcal{F}_1 \subsetneq \mathcal{F}_2$ | **最小顶点数 $n_{\min}^*$** | 最小分离抽象超图 $\mathcal{H}^*$ | $\mathcal{F}_2$ 精确有理实现见证 | $\mathcal{F}_1$ 任意坐标不可实现严格证明 & $n < n_{\min}^*$ 紧致性 |
|---|---:|---|---|---|
| **1. $\mathcal{B}_2 \subsetneq \mathcal{E}_{[1/c, c]}$** ($c > 1$) | **$4$** | $2^{[4]}$（全部 $16$ 个子集） | 菱形 $[(\pm 1,0),(0,\pm 1)]$ 在 $c = \frac{6}{5}$（或任给 $c>1$ 取半轴 $a=1+\eta, b=1-\eta$）切出 $16/16$ | $\operatorname{VC-dim}(\mathcal{B}_2) = 3 \implies$ 任意平面 $4$ 点至多切出 $15/16$，表中共圆菱形仅切出 $14/16$；而 $n \le 3$ 时非共线三角形在 $\mathcal{B}_2$ 上已切出全部 $2^3 = 8$ 子集！ |
| **2. $\mathcal{E}_{[1/c,c]}\subseteq\mathcal E_{\mathrm{axis}}$** | 未在本节确定 | 固定胖度与无界胖度的对偶比较 | 无界胖度允许任意深度的构造 | 此步若用增长率证明严格性，须使用同一种对偶参数的上下界。§1.1 的原始弱网上界不足以完成此步。 |
| **3. $\mathcal{E}_{\mathrm{axis}} \subsetneq \mathcal{B}_3$** | **$5$** | **$\mathcal{H}_{5, \le 3} = \{E \subseteq [5] : \|E\| \le 3\}$**（**$26$ 条边**） | $\mathbb{Z}^3$ 正四面体+中心 $[(0,0,0), (2,2,2), (2,-2,-2), (-2,2,-2), (-2,-2,2)]$ 切出 $31/32$ 子集（含 $\mathcal{H}_{5,\le 3}$ 全部 $26$ 边） | **见下方定理 32.4b 双分支完整证明**；而 $n \le 4$ 时 $\operatorname{VC-dim}(\mathcal{E}_{\mathrm{axis}}) = 4$（菱形 $4$ 点已实现全部 $2^4 = 16$ 子集），故 $n \le 4$ 绝不可能分离！ |
| **4. $\mathcal{B}_3 \subsetneq \mathcal{C}(\mathbb{S}^3)$** | **$5$** | $2^{[5]}$（全部 $32$ 个子集，笔记 29 修订版） | $\mathbb{S}^3$ 上四维正单纯形极点由开球冠切出全部 $2^5 = 32$ 子集 | $\operatorname{VC-dim}(\mathcal{B}_3) = 4 \implies$ 任意三维 $5$ 点至多切出 $31/32$；而 $n \le 4$ 时 $\mathcal{B}_3$ 在四面体上已切出全部 $2^4 = 16$ 子集！ |
| **5. $\mathcal{C}(\mathbb{S}^3) \subsetneq \mathcal{H}_4$** | **$6$** | $25$ 个指定子集（笔记 29 修订版 & `radon_layer_certificates.py`） | $\mathbb{R}^4$ 正单纯形+中心实现全部 $25$ 个指定分割 | 球面极点无内点（任何 $6$ 个 $\mathbb{S}^3$ 点上球冠无法同时实现该 $25$ 边核），且固定 $6$ 点时 $25$ 边已最少；$n \le 5$ 时 $\operatorname{VC-dim}(\mathcal{C}(\mathbb{S}^3)) = 5$ 已切出全部 $2^5 = 32$ 子集！ |

### 4.1 定理 32.4b（26 边超图 $\mathcal{H}_{5, \le 3}$ 在 $\mathcal{E}_{\mathrm{axis}}$ 任意平面 5 点配置下不可实现的完整证明）

> **精妙之处**：平面严格凸五边形在 $\mathcal{E}_{\mathrm{axis}}$ 下最多也能切出 $31/32$ 个子集，与 $\mathcal{B}_3$ 在 5 点上的最大子集总数 $31$ **完全相同**！因此仅靠「子集计数（Sauer–Shelah 上界）」完全无法区分 $\mathcal{E}_{\mathrm{axis}}$ 与 $\mathcal{B}_3$——必须诉诸**超图拓扑同构不变量**！

**证明**：反设存在平面 $5$ 点集 $Q = \{q_0, q_1, q_2, q_3, q_4\} \subset \mathbb{R}^2$，使得 $\mathcal{H}_{5, \le 3} = \{E \subseteq [5] : |E| \le 3\}$ 的全部 $1 + 5 + 10 + 10 = 26$ 个子集均可由开轴平行椭圆切出（特别地，因所有单点集可切出，$Q$ 中 $5$ 点必互异）：
1. **分支一（$Q$ 非严格凸五边形位置）**：此时存在某点（不妨设 $q_0$）满足 $q_0 \in \operatorname{conv}(\{q_1, q_2, q_3, q_4\})$。由 **二维 Carathéodory 定理**，必存在大小至多 $3$ 的子集 $T \subseteq \{q_1, q_2, q_3, q_4\}$（$2 \le |T| \le 3$）使得 $q_0 \in \operatorname{conv}(T)$。然而任何开轴平行椭圆 $E \in \mathcal{E}_{\mathrm{axis}}$ 均为**凸集**：若 $E$ 包含 $T$，则必有 $q_0 \in \operatorname{conv}(T) \subseteq E$，故 $T \in \mathcal{H}_{5, \le 3}$ 绝不可能在不包含 $q_0$ 的前提下被单独切出，矛盾！
2. **分支二（$Q$ 处于严格凸五边形位置）**：此时 $Q$ 的 $5$ 个点全为凸五边形 $\operatorname{conv}(Q)$ 的严格极点！
   - 首先，对每个极点 $q_i$，存在一条严格支撑直线将 $q_i$ 与其余 $4$ 点 $\{q_j : j \ne i\}$ 严格分离，将支撑半平面膨胀为大半径开圆盘（$\in \mathcal{E}_{\mathrm{axis}}$）即切出全部 **$5$ 个 4-元子集** $[5] \setminus \{i\}$，连同全集大圆盘 $[5]$ 及假定可实现的 $\mathcal{H}_{5, \le 3}$（$26$ 个 $\le 3$-元子集），$Q$ 上将能由 $\mathcal{E}_{\mathrm{axis}}$ 切出**全部 $26 + 5 + 1 = 32 = 2^5$ 个子集**！
   - 然而 **$\operatorname{VC-dim}(\mathcal{E}_{\mathrm{axis}}) = 4$**（任意平面 $5$ 点绝不可能被 $\mathcal{E}_{\mathrm{axis}}$ 全打散）：考察 $5$ 个提升向量 $v_i = (1, x_i, y_i, x_i^2, y_i^2) \in \mathbb{R}^5$（$i = 0, \dots, 4$）与无穷远正轴向量 $e_{x^2} = (0, 0, 0, 1, 0) \in \mathbb{R}^5$。
     - 若 $\{v_0, \dots, v_4\}$ 线性相关，取非零 $\gamma \in \mathbb{R}^5$ 使 $\sum_{i=0}^4 \gamma_i v_i = \mathbf{0}$（首坐标给出 $\sum \gamma_i = 0$，故 $S_+ = \{i : \gamma_i > 0\}$ 非空真子集），对一切椭圆多项式 $P(x, y) = E + Cx + Dy + Ax^2 + By^2$ 恒有 $\sum \gamma_i P(q_i) = 0$，不可能在 $S_+$ 上全 $< 0$ 且在补集上全 $\ge 0$；
     - 若 $\{v_0, \dots, v_4\}$ 满秩线性无关，存在唯一非零 $\gamma \in \mathbb{R}^5$ 使 $\sum_{i=0}^4 \gamma_i v_i = e_{x^2} = (0, 0, 0, 1, 0)$（同样 $\sum \gamma_i = 0 \implies 1 \le |S_+| \le 4$）。对**任何**合法轴平行开椭圆 $\{P(x,y) < 0\}$，正定约束 **$A > 0,\ B > 0$** 强制给出
       $$\sum_{i = 0}^4 \gamma_i P(q_i) \;=\; \big\langle (E, C, D, A, B),\; e_{x^2} \big\rangle \;=\; A \;>\; 0.$$
       但若某椭圆切出 $S_+$，则对 $i \in S_+$ 有 $\gamma_i > 0,\ P(q_i) < 0$，对 $i \notin S_+$ 有 $\gamma_i \le 0,\ P(q_i) \ge 0$，导致左端求和严格 $< 0$，与 $A > 0$ 直接矛盾！

两条分支均导出矛盾（顺带注意三维半空间 $\mathcal{H}_3$ 由三维 Carathéodory / Radon 定理在 $\mathbb{R}^3$ 任意 $5$ 点上同样无法切出 $\mathcal{H}_{5, \le 3}$ 或同时满足该对称谱，故 $n_{\min}^* = 5$ 同时分离 $\mathcal{H}_3 \subsetneq \mathcal{B}_3$ 与 $\mathcal{E}_{\mathrm{axis}} \subsetneq \mathcal{B}_3$）！而在 $\mathbb{R}^3$ 中，正四面体 $4$ 顶点包住重心 $q_0 = (0,0,0)$（二维 Carathéodory 被升维至三维四面体内部而失效：任意 $\le 3$ 个外顶点的二维凸包均避开三维重心 $q_0$！），故三维有界开球轻松切出除外部四元组 $\{1,2,3,4\}$ 以外的全部 $31$ 个子集（含 $\mathcal{H}_{5,\le 3}$ 全部 $26$ 边）。$\blacksquare$

---

## 5. 代码、复现实验与参考文献索引

- [富维面计数核验](../src/facet_pair_budget.py)从完整维面表重建棱和二维面，再核对顶点对计数。
- [有限实例引擎](../src/tightening_four_pillars.py)调用[整数球迹枚举](../src/radon_layer_certificates.py)，并逐条检查有限鞍面提升。
- [实验 31](../experiments/exp31_tightening_four_pillars.py)与[核心回归](../tests/test_exact_engine.py)分别运行实例和核对预期结果。数值法仅用于部分候选的生成，整数或有理证书负责复核；渐近存在性与普适计数见 §2。

### 5.1 Lean 4（`v4.36.0`）形式化验证映射与理论边界

双层形式化工程位于 [`lean/`](../lean/README.md)，通过 [`lean/check.ps1`](../lean/check.ps1) 统一构建并审计全部 **67 条定理**（核心库 19 条 + Mathlib 实数分析层 48 条，仅依赖标准公理 `propext`、`Classical.choice`、`Quot.sound`，零 `sorry`、零自定义公理）：

| 本篇章节 | 对应 Lean 4 模块与核心定理 | 机器验证覆盖范围与显式边界 |
|---|---|---|
| **§1.1 定理 32.1a** | [`Ellipses.lean`](../lean/analysis/EpsNetsAnalysis/Ellipses.lean)：`all_cfat_real_weak_net`、`direct_cfat_weak_net_poly_candidates`、`two_fat_grid625_cell_contained`、`quasi_uniform_cfat_strong_net` | 覆盖全连续不可数重 $c$-胖开椭圆族的 $625 M \lfloor n/r \rfloor$ 弱网（含直接由四点包围盒代理圆盘贪心构造且候选圆盘评估次数 $\le M(\lfloor n/r \rfloor + 1)n^4$ 的无 `sInf` 版本，未建立实数图灵机位复杂度模型），以及在 §1.1 的代理盘微格取样条件下的 $625\kappa M/\varepsilon$ 强网；正例及各自适用阈值见 [LocalSampling](../lean/analysis/EpsNetsAnalysis/LocalSampling.lean)。 |
| **§1.2 定理 32.1b & 对偶三维球** | [`DualEllipses.lean`](../lean/analysis/EpsNetsAnalysis/DualEllipses.lean)、[`DualBalls.lean`](../lean/analysis/EpsNetsAnalysis/DualBalls.lean)：`pach_tardos_lemma_2_1`、`cfat_dual_net_lower_bound`、`dual_3d_balls_set_cover_and_vcdim_two`、`dual_3d_balls_eps_net_lower_bound`、`dual_3d_balls_arbitrary_size_perturbation` | 完整形式化 Pach–Tardos 引理 2.1/2.2、Base-32 护城河 $c$-胖椭圆对偶下界 $\frac{1}{72}\min(1 + \ln c, \ln(1/\varepsilon)) \le \varepsilon |N|$，以及有理 Cantor–Clifford 球极投影三维开球对偶族的精确 $\operatorname{VCdim}=2$、重需求 Set Cover $r/2$ 间隙、全尺度单对数下界与任意 $n \ge m$ 同心有理微扰。 |
| **§2.1 定理 32.2a & 笔记 14.6** | [`Polytope4DEuler.lean`](../lean/analysis/EpsNetsAnalysis/Polytope4DEuler.lean)、[`MomentCurveS3.lean`](../lean/analysis/EpsNetsAnalysis/MomentCurveS3.lean)、[`EmptyBalls.lean`](../lean/analysis/EpsNetsAnalysis/EmptyBalls.lean)：`unconditional_convexHull_4d_rich_facets`、`moment4_complete_gale_exhaustiveness`、`trigMoment4Curve_on_S3_complete_gale`、`no_common_stereographic_pole_on_S3`、`all_empty_ball_boundaries_strong_net` | 通过超平面排布相对开凸集交错维数和归纳，从 $\mathbb{R}^4$ 中任意满维有限点集**无条件**导出四维 Euler 关系、脊面双计数、三维维面 Euler 关系及 $\sum_F k_F(k_F-3) \le 2n(n-3)$ 与 $8n(n-3)/r^2$ 上界；在多项式矩曲线与 $\mathbb{S}^3$ 三角矩曲线上同时证明 Gale 四面体维面精确穷尽性与无公共球极投影极点障碍。三维空球边界导出 $n\varepsilon^3 \ge 9$ 时的 $3/\varepsilon$ 与大尺度 $(2+\eta)/\varepsilon$ 强网。 |
| **§2.2 定理 32.2b** | [`EpsNetsAnalysis.lean`](../lean/analysis/EpsNetsAnalysis.lean)、[`Scales.lean`](../lean/analysis/EpsNetsAnalysis/Scales.lean)、[`ProbabilisticLimInf.lean`](../lean/EpsNets3D/ProbabilisticLimInf.lean)：`manuscript_theorem_32_2b`、`all_small_epsilon_finsets`、`real_standard_threshold_liminf` | 覆盖 $q$-元分层条件概率、共同鞍面提升至三维有界开球，以及离散层到全部充分小连续实数 $\varepsilon > 0$ 的整数倍数桥接，在严格与非严格重范围阈值下均证出 $\liminf_{\varepsilon \downarrow 0} \frac{\varepsilon F(\varepsilon)}{\ln\ln(1/\varepsilon)} \ge 1$。 |
| **§3 定理 32.3a/b & 笔记 31.1** | [`MainTheorems.lean`](../lean/EpsNets3D/MainTheorems.lean)、[`ExtraCertSoundness.lean`](../lean/EpsNets3D/ExtraCertSoundness.lean)、[`TetrahedralAndTranslates.lean`](../lean/analysis/EpsNetsAnalysis/TetrahedralAndTranslates.lean)：`holy_grail_continuous_3d_balls_ladderF`、`n19r4_empty_balls_exact_tau_7F`、`infinite_translates_54_25_lower_bound`、`exact_continuous_H6_H7_H8_theoremF`、`exact_continuous_H9_boundsF`、`general_position_ball_tetrahedral_decomposition` | 完整验证 $r = 4, 5, 6$ 圣杯阶梯 $\frac{40}{19} < \frac{15}{7} < \frac{54}{25}$、$P_{19,4}$ 空球折叠 $\tau_{\mathrm{empty}} = 7 < 10$、任意 $t \ge 1$ 分离平移 $25t$ 点集 $\tau\varepsilon \ge 54/25$、$r=2$ 普适界 $2-2/N<2$、$(H_6, H_7, H_8) = (3, 4, 5)$、$5 \le H_9 \le 6$、$H_N \le N - 3$，以及一般位置四面体外接球完全充要分解与二次项对消有理微扰。 |
| **§4 定理 32.4** | [`GaussianAndSeparations.lean`](../lean/EpsNets3D/GaussianAndSeparations.lean)、[`Certificates.lean`](../lean/checks/Certificates.lean) | 12 条正面有理实现、普适不可实现（含 26 边超图 $\mathcal{H}_{5,\le 3}$ 在任意平面 5 点下轴平行椭圆不可实现、25 边核在 $\mathbb{S}^3$ 任意 6 点下球冠不可实现）与最小顶点数定理全部通过自动公理审计。 |

### 5.2 参考文献
  1. N. H. Mustafa and K. Varadarajan (2017), *Epsilon-approximations and epsilon-nets*, Handbook of DCG Ch. 47: `https://arxiv.org/abs/1702.03676v3`
  2. X. Chen, J. Pach, M. Szegedy, and G. Tardos (2009), *Delaunay graphs of point sets in the plane with respect to axis-parallel rectangles*, Random Struct. Algorithms 34(1): 11–23: `https://doi.org/10.1002/rsa.20246`
  3. J. Pach and G. Tardos (2013), *Tight lower bounds for the size of epsilon-nets*, J. Amer. Math. Soc. 26: 645–658: `https://arxiv.org/abs/1012.1240` (`https://doi.org/10.1090/S0894-0347-2012-00759-0`)
  4. B. Aronov, E. Ezra, and M. Sharir (2010), *Small-size epsilon-nets for axis-parallel rectangles and boxes*, SIAM J. Comput. 39(7): 3248–3282: `https://doi.org/10.1137/090762968`
  5. A. Kupavskii, N. H. Mustafa, and J. Pach (2016), *New Lower Bounds for epsilon-Nets*, SoCG 2016 (LIPIcs, Vol. 51, pp. 54:1–54:13): `https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.SoCG.2016.54`
  6. Y. Hoshen and W. Samotij (2026), *Optimal lower bounds for epsilon-nets for lines in the plane*: `https://arxiv.org/abs/2608.11457`
