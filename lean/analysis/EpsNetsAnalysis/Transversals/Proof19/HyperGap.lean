module

public import EpsNetsAnalysis.Transversals.Proof19.BudgetDecision

@[expose] public section
namespace EpsNets3D.Transversals.Hard
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I J F : Type} [Fintype I] [Fintype J] {R : I → J → Prop} {k t d : ℕ}
  [Field F] [Fintype F] {ε : ℝ}

/-- 直接给出一个可行伪期望，不依赖松弛最优值是否取到。 -/
def Witness (R : I → J → Prop) (t : ℕ) (α : ℝ) : Prop :=
  ∃ E, Relax R t true E ∧ 0 < E cost ∧ α * E cost < opt R

omit [Fintype J] in
theorem Witness.weaken {a b : ℝ} (h : Witness R t b) (p : a ≤ b) : Witness R t a := by
  obtain ⟨E,e,z,r⟩ := h
  exact ⟨E,e,z,lt_of_le_of_lt (mul_le_mul_of_nonneg_right p z.le) r⟩

theorem hyper_gap (z : k = Fintype.card F + 1) (v : 0 < t)
    (a : 0 < d) (b : 2 * (Fintype.card F : ℝ) < ε*d) :
    ∃ f : Guard.Sites (Fin (Sample.size d k t)) (Fin (Sample.count d k t)) →
        ℝ × Space (2*k+1),
      Hyp.Configuration f ∧ Witness (Guard.tests f) t (Fintype.card F-ε) := by
  have p : 0 < k := by omega
  have n := Sample.size_pos a p v
  let : NeZero (Sample.size d k t) := ⟨n.ne'⟩
  obtain ⟨H,E,h,u,w,_,e⟩ := Sample.finite_gap a v z
  have r : ∀ j, (req (table H) j).card ≤ k := by
    intro j
    rw [row_req,arity];omega
  have l : Function.Injective (req (table H)) := by
    simpa only [funext (row_req H)] using h
  obtain ⟨f,y⟩ := Curve.hyperbolic r l
  obtain ⟨o,G,g,x⟩ := Guard.carried (Sample.solvable H) y w
  refine ⟨f,y.toConfiguration,G,g,?_,?_⟩
  · rw [x,e];positivity
  have s : d*Fintype.card F ≤ Sample.size d k t :=
    le_trans (by nlinarith) (Sample.size_lower a v)
  rw [x,e,o,Nat.cast_add,Nat.cast_one]
  exact Curve.with_guard (by positivity) (by positivity) b (by exact_mod_cast s)
    (by exact_mod_cast u)

end
end EpsNets3D.Transversals.Hard
