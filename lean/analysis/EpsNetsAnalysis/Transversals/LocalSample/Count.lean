module

public import EpsNetsAnalysis.Transversals.Shallow.Lifts
public import EpsNetsAnalysis.Transversals.FiniteLaw.Joint

@[expose] public section

namespace EpsNets3D.Transversals.LocalSample
noncomputable section
open scoped Classical
open Finset

open Prob Shallow Real
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {d m n : ℕ} {A : I → Test d} {s t u K δ : ℝ} {U : Finset I} {H : Finset (Finset I)}


theorem all_traces (D : 0 < d) (h : ∀ S ∈ H,Strict A S) :
    (H.card:ℝ) ≤ (64*(1+(Fintype.card I:ℝ)/d))^d := by
  by_cases n : d < Fintype.card I
  · have r := Shallow.shallow n D n.le le_rfl (fun S a => And.intro (h S a) (card_le_univ _))
    rw [mul_assoc,←pow_add,Nat.add_sub_of_le (Nat.div_le_self d 2),←mul_pow] at r
    apply r.trans
    exact pow_le_pow_left₀ (by positivity) (by linarith) _
  have v : H.card ≤ 2^Fintype.card I := by
    simpa using (card_le_univ H)
  apply (Nat.cast_le (α:=ℝ) |>.mpr v).trans
  rw [Nat.cast_pow,Nat.cast_ofNat]
  exact (pow_le_pow_right₀ (by norm_num : (1:ℝ) ≤ 2) (not_lt.mp n)).trans
    (pow_le_pow_left₀ (by norm_num)
      (by linarith only [show 0 ≤ (Fintype.card I:ℝ)/d by positivity]) _)

omit [Fintype I] in
theorem local_count (D : 0 < d) (x : J → I) (U : Finset I) (h : ∀ S ∈ H,Strict A S) :
    ((H.image fun S => panel x (S ∩ U)).card:ℝ) ≤ (64*(1+(panel x U).card/(d:ℝ)))^d := by
  let V := panel x U
  let f := fun i : V => x i.val
  let g := fun S : Finset V => S.image Subtype.val
  have e : (H.image fun S => panel x (S ∩ U)) = (H.image (panel f)).image g := by
    rw [image_image]
    apply image_congr
    intro S _
    ext i
    rw [panel_in,mem_inter]
    constructor
    · intro t
      have v : i ∈ V := panel_in.mpr t.2
      exact mem_image.mpr ⟨⟨i,v⟩,panel_in.mpr t.1,rfl⟩
    intro t
    obtain ⟨i,v,rfl⟩ := mem_image.mp t
    have a : f i ∈ S := panel_in.mp v
    exact ⟨a,panel_in.mp i.property⟩
  rw [e]
  have a : ∀ T ∈ H.image (panel f),Strict (A ∘ f) T := by
    intro S u
    obtain ⟨i,v,rfl⟩ := mem_image.mp u
    exact panel_strict f (h i v)
  have v := all_traces D a
  rw [Fintype.card_coe] at v
  exact (Nat.cast_le.mpr card_image_le).trans v

end
end EpsNets3D.Transversals.LocalSample
