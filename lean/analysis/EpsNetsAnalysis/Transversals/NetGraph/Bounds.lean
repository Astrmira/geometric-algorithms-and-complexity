module

public import EpsNetsAnalysis.Transversals.NetGraph.Ratio

@[expose] public section

namespace EpsNets3D.Transversals.NetGraph
noncomputable section
open scoped Classical
open Finset

variable {I : Type} {u v t : I} {d : I → I → ℝ}

variable [Fintype I] {P : I → ℂ} {G : Graph I} {S : Finset I}


/-- 所有行的表长，增广路循环中实际可供选择的候选数，以及斜率候选数。
这些都是有限搜索域的计数，不依赖坐标大小。 -/
theorem domains (P : I → ℂ) :
    let n := Fintype.card I
    let D := metric P
    let A := available D
    (∀ i, (plans D i).card ≤ (n+1)^4) ∧
    (∀ i, (minimal D i).card ≤ (n+1)^4) ∧
    (∀ (M : Matching A) i, (compatible M i).card ≤ (n+1)^4) ∧
    (∑ r ∈ range n, (Matching.run A r).moves.card) ≤ n^3 * (n+1)^5 ∧
    (slopes P).card ≤ n^2+1 := by
  let n := Fintype.card I
  let D := metric P
  let A := available D
  have s (i : I) : (plans D i).card ≤ (n+1)^4 :=
    (card_filter_le ..).trans (subsets_le I 4)
  have m (i : I) : (minimal D i).card ≤ (n+1)^4 :=
    (card_filter_le ..).trans (s i)
  refine ⟨s,m,fun _ i => (card_filter_le ..).trans (m i),?_,?_⟩
  · have e : (∑ r ∈ range n, (Matching.run A r).moves.card) ≤
        ∑ _r ∈ range n, n^2 * (n+1)^5 :=
      sum_le_sum fun _ _ => (card_filter_le ..).trans (Matching.menu_le I)
    rw [sum_const,card_range,smul_eq_mul] at e
    exact e.trans_eq (by unfold n;ring)
  · exact (card_filter_le ..).trans_eq (card_range _)

/-- 有界搜索形式，端点还包括严格导航、任意比较图的费用界及统一的扫描上限。 -/
theorem plane (h : Function.Injective P) :
    let n := Fintype.card I
    let A := available (metric P)
    good (metric P) (solve h) ∧
    (∀ Q : Graph I, good (metric P) Q → 17 * cost (solve h) ≤ 27 * cost Q) ∧
    (subsets I 4).card ≤ (n+1)^4 ∧
    n * (Matching.menu I).card ≤ n^3*(n+1)^5 ∧
    slopeIndex h ≤ n^2 ∧
    (Matching.run A n).Local := by
  refine ⟨feasible h,fun _ => ratio h,subsets_le I 4,?_,(slope_chosen h).1,Matching.local_output _⟩
  exact (Nat.mul_le_mul_left _ (Matching.menu_le I)).trans_eq (by ring)

end
end EpsNets3D.Transversals.NetGraph
