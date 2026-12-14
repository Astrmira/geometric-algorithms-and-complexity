module

public import EpsNetsAnalysis.Transversals.LocalSample.Repair
public import EpsNetsAnalysis.Transversals.LocalSample.Trials

@[expose] public section

namespace EpsNets3D.Transversals.LocalSample
noncomputable section
open scoped Classical
open Finset

open Prob Shallow Real
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {d m n : ℕ} {A : I → Test d} {s t u K δ : ℝ} {U : Finset I} {H : Finset (Finset I)}


variable {l k : ℕ} [Nonempty I]

omit [Fintype J] [DecidableEq J] in
theorem few (D : 4 ≤ d) (a : 0 < l) (b : 0 < k) (w : 1 ≤ t)
    (hi : ∀ S ∈ H,Strict A S) (B : Finset J) (T : J → Finset I) (v : ∀ i,(T i).card=k*l)
    (cap : (B.card:ℝ)*l ≤ t*Fintype.card I)
    (len : budget d k t * (Fintype.card I:ℝ)/l ≤ m) :
    ∃ (x : Word I m) (Z : Finset J), (Z.card:ℝ) ≤ (Fintype.card I:ℝ)/l ∧
      ∀ j ∈ B, j ∉ Z → ∀ S ∈ H,l ≤ (S ∩ T j).card → ∃ i, x i ∈ S := by
  let P := Law.uniform I
  let s := (l:ℝ)/Fintype.card I
  let bad := fun j => Miss (m:=m) P (H.image fun S => S ∩ T j) s
  have ci : 0 < (Fintype.card I:ℝ) := by positivity
  have f (j) (_ : j ∈ B) : (iid m P).pr (bad j) ≤ 1/t := by
    apply trials P (by omega : 0 < d) hi (by unfold s;positivity) (show (1:ℝ) ≤ k by exact_mod_cast b)
      _ w
    · unfold s
      rw [←mul_div_assoc,le_div_iff₀ ci]
      exact (div_le_iff₀ (by positivity)).mp len
    unfold P s
    rw [mass_uniform,v,Nat.cast_mul,mul_div_assoc]
  obtain ⟨x,c⟩ := expected_count (iid m P) B bad f
  refine ⟨x,B.filter (fun j => bad j x),c.trans ?_,?_⟩
  · rw [←mul_div_assoc,mul_one,div_le_div_iff₀ (by linarith) (by positivity),mul_comm _ t]
    exact cap
  intro j y n S p z
  by_contra! no
  apply n
  refine mem_filter.mpr ⟨y,_,mem_image_of_mem _ p,?_,?_⟩
  · unfold P s
    rw [mass_uniform]
    exact div_le_div_of_nonneg_right (Nat.cast_le.mpr z) ci.le
  apply eq_empty_iff_forall_notMem.mpr
  exact fun i r => no i (mem_inter.mp (panel_in.mp r)).1


end
end EpsNets3D.Transversals.LocalSample
