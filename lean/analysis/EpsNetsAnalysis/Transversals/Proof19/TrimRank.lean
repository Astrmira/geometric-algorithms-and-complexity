module

public import EpsNetsAnalysis.Transversals.Proof19.TrimArcs

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Tower
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Send
variable {I U J : Type} {t : ℕ} {E : Exp I} {R : I → J → Prop} {a : U → I}

variable [Fintype U] [Fintype I]

theorem DropOK.moment (h : DropOK R a) (w : Relax R t true E) :
    Relax (trimmed R a) t true (push (trim a) E) := by
  have p := trim_simple a
  have z := p.state w.toState
  refine ⟨z,?_,z.bounds,?_⟩
  · intro j f d u k
    have e : pull (trim a) (demand (req (trimmed R a) j)) = demand (req R j) := by
      rw [h.eq j,demand,demand,line,line,sum_image h.1.injOn,map_sub,map_sum,map_one]
      simp only [trim_bit]
    rw [pushed,map_mul,e,map_pow]
    exact w.cover j (p.degree u) k
  intro _ j f d u k
  have e : pull (trim a) (miss (req (trimmed R a) j)) = miss (req R j) := by
    rw [h.eq j,miss,miss,prod_image h.1.injOn,map_prod]
    simp only [lit,map_sub,map_one,trim_bit]
  rw [pushed,map_mul,e]
  apply w.clauses rfl j (p.degree u)
  rwa [h.eq j,card_image_of_injective _ h.1]

theorem DropOK.cheaper (h : DropOK R a) (v : 0 < t) (w : Relax R t true E) :
    push (trim a) E cost ≤ E cost := by
  have r := line_le w.toState (subset_univ (univ.image a)) (Low.one 0) v
  rw [one_pow,mul_one,mul_one,line,line,sum_image h.1.injOn,map_sum] at r
  rw [push_cost]
  simp only [trim_bit]
  rw [cost_sum]
  exact r

theorem positive (v : 0 < t) (w : Relax R t true E) (j : J) : 0 < E cost := by
  have r := line_le w.toState (subset_univ (req R j)) (Low.one 0) v
  have b := w.cover j (Low.one 0) v
  rw [one_pow,mul_one,demand,map_sub,w.unit,sub_nonneg] at b
  rw [one_pow,mul_one,mul_one,show line (univ : Finset I) = cost from cost_sum.symm] at r
  exact lt_of_lt_of_le zero_lt_one (b.trans r)

end
end EpsNets3D.Transversals.Hard.Tower
