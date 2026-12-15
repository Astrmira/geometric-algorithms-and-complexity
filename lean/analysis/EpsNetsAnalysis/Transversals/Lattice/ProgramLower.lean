module

public import EpsNetsAnalysis.Transversals.Lattice.Program

@[expose] public section

namespace EpsNets3D.Transversals.Lattice
noncomputable section
open scoped Classical
open Finset Real

open Physical Cell NetGraph Incidence
variable {V E I J : Type} [Fintype V] [Fintype E] [Fintype I]

theorem cover_allRows {lab : V → ℕ → J} {line : E → Cell J} {x : J → ℝ} :
    Covered (allRows lab line) x ↔ (∀ v, Covered (Chart.coreH.mapped (lab v)).rows x) ∧
      ∀ e, Covered (line e).rows x := by
  have aux {K : Type} [Fintype K] (f : K → Finset (Finset J)) :
      Covered (univ.biUnion f) x ↔ ∀ v, Covered (f v) x := by
    constructor
    · exact fun h v r m => h r (mem_biUnion.mpr ⟨v,mem_univ _,m⟩)
    intro h r m
    obtain ⟨v,_,a⟩ := mem_biUnion.mp m
    exact h v r a
  exact forall_mem_union.trans (and_congr (aux _) (aux _))

namespace Layout

variable {D : Incidence V E} {P : I → ℤ × ℤ} (A : Layout D P)

/-- 对每个实际无向列使用一次容量界。 -/
theorem fractional_price (x : I × I → ℝ) (pos : ∀ j, 0 ≤ x j) :
    (∑ v, (Chart.coreH.mapped (A.lab v)).value x) +
      ∑ e, (x (A.side e false) + (A.line e).value x + x (A.side e true)) ≤ ∑ j, x j := by
  have h := sum_le_sum (s := univ) (fun j _ => mul_le_mul_of_nonneg_right (A.capacity j) (pos j))
  simp only [add_mul,sum_mul,one_mul] at h
  rw [sum_add_distrib, sum_comm, sum_comm (s := (univ : Finset (I × I)))] at h
  simpa only [sum_add_distrib, eval_unit, Cell.value] using h

def offset : ℝ := (Fintype.card V : ℝ)*23 + (∑ e, ((A.k e:ℝ)+1)) -
  (Fintype.card V : ℝ)/2

/-- 顶点的节省取实际付费与 23 之差，各入射端口都至少为该值。 -/
theorem residual_lower (cub : D.cubic) {x : I × I → ℝ}
    (pos : ∀ j, 0 ≤ x j) (cov : Covered (allRows A.lab A.line) x) :
    A.offset ≤ ∑ j, x j := by
  obtain ⟨hv,he⟩ := cover_allRows.mp cov
  let p (v) := (Chart.coreH.mapped (A.lab v)).value x
  let z (v) := 23 - p v
  have ep (e : E) (d : Bool) : z (D.endAt e d) ≤ x (A.side e d) := by
    obtain ⟨j,hj,t⟩ := (A.ends (D.endAt e d) e d).mpr rfl
    have val := Chart.lower Chart.checkedH (fun k => x (A.lab (D.endAt e d) k))
      (fun _ => pos _) (Chart.coreH.cover_mapped _ pos (hv _)) hj
    have base : Chart.coreH.base = 23 := rfl
    rw [base, ← Chart.eval_mapped,A.links _ _ hj,t] at val
    change ((23:ℕ):ℝ) ≤ p (D.endAt e d) + x (A.side e d) at val
    unfold z
    push_cast at val
    linarith
  refine le_trans ?_ (A.fractional_price x pos)
  refine D.fractional_lower cub z p _ _ (fun v => by unfold z; linarith) ?_
  intro e
  have q := Track.lower ((A.routes e).read_real pos (he e))
  rw [A.odd] at q
  refine le_trans ?_ q.odd_wire
  exact add_le_add le_rfl (max_le_max le_rfl
    (sub_le_sub (add_le_add (ep e false) (ep e true)) le_rfl))

theorem program_lower (cub : D.cubic) {c : ℝ} (h : c ∈ costs (distP P)) :
    (cost (forced (distP P)) : ℝ) + A.offset ≤ c := by
  obtain ⟨w,hw,rfl⟩ := h
  obtain ⟨x,pos,cov,g⟩ := A.reduction.split_cost hw
  exact (add_le_add le_rfl (A.residual_lower cub pos cov)).trans_eq g

end Layout

end
end EpsNets3D.Transversals.Lattice
