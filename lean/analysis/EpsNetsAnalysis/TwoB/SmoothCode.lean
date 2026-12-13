module

public import EpsNetsAnalysis.TwoB.SmoothPattern

@[expose] public section

namespace EpsNets3D.TwoB.Patch
noncomputable section
open scoped Classical
open Finset


open Upper Filter Topology
open scoped ContDiff

abbrev Code := Σ n : ℕ, Σ m : ℕ, (Fin m → Fin n → Bool)

def Code.table (T : Code) (j : Fin T.2.1) (i : Fin T.1) : Prop := T.2.2 j i

def usable (T : Code) :=
  ∃ (Q : Fin T.1 → Pt) (C : Fin T.2.1 → CubicPoly), T.table = pattern Q C

def radius (k : ℕ) := 1/((k:ℝ)+1)

theorem radius_pos (k : ℕ) : 0 < radius k := by unfold radius; positivity

def visit (T : Code) (k : ℕ) (F : ℝ → ℝ) :=
  usable T → represented T.table 1 1 (1-radius k) (1+radius k) (radius k) (radius k) F

theorem visit_local (T : Code) (k : ℕ) (b : ℝ) (z : 0 < b) :
    ∃ a, 0 < a ∧ a < b ∧ localProperty (visit T k) a b := by
  by_cases h : usable T
  · obtain ⟨Q,C,e⟩ := h
    have r := radius_pos k
    obtain ⟨a,p,q,g,c,d,u⟩ := one_pattern (l := 1-radius k) (h := 1+radius k)
      Q C zero_lt_one zero_lt_one (by linarith) (by linarith) r b z
    refine ⟨a,p,q,g,c,d,?_⟩
    filter_upwards [u] with t w
    intro F m _
    rw [e]
    exact w F m
  refine ⟨b/2,by positivity,by linarith,fun _ => 0,contDiff_const,fun _ _ => rfl,?_⟩
  exact Eventually.of_forall (fun _ _ _ w => (h w).elim)

def flat (F : ℝ → ℝ) := ContDiff ℝ ∞ F ∧ ∀ t ≤ 0, F t = 0

theorem visit_all :
    ∃ F : ℝ → ℝ, flat F ∧ ∀ T k, visit T k F := by
  let x : Code := ⟨0,0,fun _ _ => false⟩
  let _ : Nonempty Code := ⟨x⟩
  obtain ⟨e,v⟩ := exists_surjective_nat (Code × ℕ)
  obtain ⟨F,c,p,w⟩ := assemble (fun n => visit (e n).1 (e n).2)
    (fun n => visit_local _ _)
  refine ⟨F,⟨c,p⟩,fun T k => ?_⟩
  obtain ⟨n,h⟩ := v (T,k)
  simpa only [h] using w n

variable {I J : Type} [Fintype I] [Fintype J]

def coded (Q : I → Pt) (C : J → CubicPoly) : Code :=
  ⟨Fintype.card I,Fintype.card J,fun j i =>
    decide (pattern Q C ((Fintype.equivFin J).symm j) ((Fintype.equivFin I).symm i))⟩

theorem coded_usable (Q : I → Pt) (C : J → CubicPoly) : usable (coded Q C) := by
  refine ⟨Q ∘ (Fintype.equivFin I).symm,C ∘ (Fintype.equivFin J).symm,?_⟩
  funext j i
  simp only [Code.table,coded,decide_eq_true_eq]
  rfl

theorem coded_visit (Q : I → Pt) (C : J → CubicPoly) {k : ℕ} {F : ℝ → ℝ}
    (v : visit (coded Q C) k F) :
    represented (pattern Q C) 1 1 (1-radius k) (1+radius k) (radius k) (radius k) F := by
  obtain ⟨p,D,w,q,h⟩ := v (coded_usable Q C)
  let i := Fintype.equivFin I
  let j := Fintype.equivFin J
  refine ⟨p ∘ i,D ∘ j,?_,fun x => q (i x),fun x y => ?_⟩
  · intro x
    obtain ⟨m,a,b,pa,pb,z⟩ := w (i x)
    exact ⟨m,a,b,pa,pb,fun y e => z _ (i.injective.ne e)⟩
  have m := h (i x) (j y)
  simp only [Code.table,coded,decide_eq_true_eq,i,j,Equiv.symm_apply_apply] at m
  exact m

end
end EpsNets3D.TwoB.Patch
