module

public import EpsNetsAnalysis.Transversals.Proof17.Blocks

@[expose] public section
namespace EpsNets3D.Transversals.Records.Large
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open MeasureTheory Real
variable {μ : Measure ℝ} [IsProbabilityMeasure μ] {s x l q : ℝ} {f g : ℝ → ℝ} {m n t : ℕ}
variable {j D lo hi : ℕ} {L : List (ℕ × ℕ)} {z : ℝ}

def Valid (lo hi : ℕ) (L : List (ℕ × ℕ)) := ∀ i ∈ L, lo < i.1 ∧ i.1 < hi

theorem properties (D : ℕ) (v : Valid lo hi L) (h : hi ≤ 40) :
    (∀ x, 0 ≤ panel D L x) ∧
    (∀ x, x ≤ (lo:ℝ)/40 → panel D L x = 0) ∧
    (∀ x, (hi:ℝ)/40 ≤ x → panel D L x = 0) ∧
    zeroth (panel D L) 1 = (L.map (price D)).sum ∧
    first (panel D L) 1 = (L.map fun i => price D i * (i.1:ℝ)/40).sum := by
  induction L with
  | nil => simp [panel,zeroth,first]
  | cons i L ih =>
    have e := v i (by simp)
    have l : 1 ≤ i.1 := by omega
    have o : (lo:ℝ)+1 ≤ i.1 := by exact_mod_cast e.1
    have r : (i.1:ℝ)+1 ≤ hi := by exact_mod_cast e.2
    obtain ⟨g,u,w,f,b⟩ := ih (fun _ a => v _ (List.mem_cons_of_mem _ a))
    have c : Continuous (fun x => price D i * canopy 40 i.1 x) :=
      continuous_const.mul (canopy_ct ..)
    obtain ⟨d,j⟩ := area_full l (by omega)
    simp only [panel,List.map_cons,List.sum_cons]
    refine ⟨fun x => add_nonneg (mul_nonneg (by unfold price;positivity) ?_) (g x),
      fun x p => ?_,fun x p => ?_,?_,?_⟩
    · rcases le_total 0 x with a|a
      · exact (canopy_values (by decide : 0 < 40) l a).1
      rw [outside_left _ (by linarith [Nat.cast_nonneg (α:=ℝ) lo])]
    · rw [outside_left _ (by linarith),u _ p];ring
    · rw [outside_right _ l (by linarith),w _ p];ring
    · rw [zeroth_add c (panel_ct ..),zeroth_scale,d,f,mul_one]
    · rw [first_add c (panel_ct ..),first_scale,j,b];ring

theorem window_of (D : ℕ) (v : Valid lo hi L) (h : hi ≤ 40) {A : ℝ}
    (b : (L.map (price D)).sum ≤ A)
    (a : (L.map (price D)).sum - (L.map fun i => price D i * (i.1:ℝ)/40).sum = 1) :
    Window ((lo:ℝ)/40) ((hi:ℝ)/40) (panel D L) ∧ zeroth (panel D L) 1 ≤ A := by
  obtain ⟨k,r,t,u,w⟩ := properties D v h
  exact ⟨⟨panel_ct ..,k,r,t,by rw [wedge,u,w,one_mul,a]⟩,u.trans_le b⟩

end
end EpsNets3D.Transversals.Records.Large
