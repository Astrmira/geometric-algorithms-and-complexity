module

public import EpsNetsAnalysis.Transversals.Heights.Rank

@[expose] public section

namespace EpsNets3D.Transversals.Heights
noncomputable section
open scoped Classical
open Finset

variable {E : Type} [AddCommGroup E] [Module ℝ E] [FiniteDimensional ℝ E]
    {v : Row → E} {c : E} {u z : Row → ℝ} {S : Row → Prop}

theorem Signs.add_pos (a : Signs S u) (b : Signs S z) (x y : ℝ) (hx : 0 < x) (hy : 0 < y) :
    Signs S (fun i => x*u i+y*z i) := by
  intro i
  exact ⟨fun h => _root_.add_pos (mul_pos hx ((a i).1 h)) (mul_pos hy ((b i).1 h)),
    fun h => add_neg (mul_neg_of_pos_of_neg hx ((a i).2 h))
      (mul_neg_of_pos_of_neg hy ((b i).2 h))⟩

def Toggle (v : Row → E) (c : E) : Prop :=
  ∀ S, Rare S → ∃ f g : E →ₗ[ℝ] ℝ,
    Signs S (fun i => f (v i)) ∧ Signs S (fun i => g (v i)) ∧ 0 < f c ∧ g c < 0

omit [FiniteDimensional ℝ E] in
theorem Toggle.erase (h : Toggle v c) (m : Rare S) :
    ∃ f : E →ₗ[ℝ] ℝ, Signs S (fun i => f (v i)) ∧ f c = 0 := by
  obtain ⟨f,g,a,b,t,s⟩ := h S m
  refine ⟨(-g c) • f + f c • g,?_,?_⟩
  · exact a.add_pos b _ _ (neg_pos.mpr s) t
  simp [smul_eq_mul,mul_comm]

theorem rank_ker {f : E →ₗ[ℝ] ℝ} (h : f ≠ 0) :
    Module.finrank ℝ (LinearMap.ker f) < Module.finrank ℝ E :=
  Submodule.finrank_lt (fun z => h (LinearMap.ker_eq_top.mp z))

theorem marker (d : Module.finrank ℝ E ≤ 5) (h : Toggle v c) : False := by
  obtain ⟨f,_,_,_,t,_⟩ := h (fun _ => False) (by simp [Rare])
  have r := rank_ker (f:=f) (by intro e; rw [e] at t;exact lt_irrefl _ t)
  let w (i : Row) : LinearMap.ker f :=
    ⟨v i - (f (v i) / f c) • c, LinearMap.mem_ker.mpr (by
      rw [map_sub,map_smul,smul_eq_mul,div_mul_cancel₀ _ t.ne',sub_self])⟩
  refine rank_obstruction (v:=w) ?_ (by omega)
  intro S m
  obtain ⟨g,a,b⟩ := h.erase m
  refine ⟨g.comp (LinearMap.ker f).subtype,?_⟩
  have p : (fun i => (g.comp (LinearMap.ker f).subtype) (w i)) = (fun i => g (v i)) := by
    funext i
    change g (v i - (f (v i)/f c) • c) = _
    simp [b]
  rw [p]
  exact a

end
end EpsNets3D.Transversals.Heights
