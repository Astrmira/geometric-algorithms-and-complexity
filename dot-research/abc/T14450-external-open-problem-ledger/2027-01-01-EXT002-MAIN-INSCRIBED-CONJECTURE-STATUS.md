# EXT-002 — Dobbins–Lee 四维横截比：主仓库已记录原猜想的构造性解决（状态更正）

本条追加更正此前 [2027-01-01-C6-DOBBINS-LEE-PARTIAL.md](2027-01-01-C6-DOBBINS-LEE-PARTIAL.md) 中“原猜想仍开放”的状态。T14485 的固定 Clifford torus 2/3 下界仍是独立子类结果；它不是本项目目前的最强下界。

**原题。** Dobbins–Lee, *Polytopes with large transversal ratio*, [arXiv:2603.16298v1](https://arxiv.org/html/2603.16298v1), Question 1.3 与 Conjecture 1.4：四维单纯多胞体及单纯三维球面的刻面横截比上确界均为 1。

**主仓库已陈述的更强定理。** 在已同步的 [main 5923ad…，第 13 章](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/5923ad76fcaf05273d6e60757fc1bdda7e180c0134c83179e41428e6eeaee9b8/paper/geometric-transversals/chapters/13-facets.tex) 的 Theorem (thm:tetra)，对所有充分大的 n 构造三维一般位置整数点集，坐标 O(log n) 位，其 Delaunay 四面体独立数至多 (1+o(1)) n sqrt(ln ln n/(2 ln n))；逆立体投影得到内接单纯四维多胞体同一上界。正文明确指出 answers the inscribed case of Conjecture 1.4。构造使用首分歧层标记点对、严格空球、统一有理精度及逆立体投影，而非近 Veronese 降维。单纯四维多胞体的边界是单纯三维球面，所以该定理推出两个上确界均为 1，且内接情形亦解决。

**状态。** 主仓库已有完整书面证明的记录；本次根复查了原题、主仓库证明正文和量词匹配。这里不是一次新独立证明或外部同行评议，更不宣称文献优先性或外界已接受。仓库当前 C6 真正剩余的强问题是能否达到多项式独立数 O(N^{1−δ})，以及其他更强几何要求。

**相关的最新障碍。** [T15140](../T15140-C6-five-line-Veronese-projection-first-order-obstruction/)、[T15160](../T15160-C6-continuous-near-Veronese-affine-projection-no-go/)、[T15200](../T15200-C6-singular-quadratic-projection-bounded-line-color/) 仅排除特定 Veronese/二次特征线接触降维架构，不触及本章的独立实际空球构造。上述包内关于“一般外部猜想仍开放”的状态表述以本更正为准；其证明内容不变。
