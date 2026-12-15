module

public import EpsNetsAnalysis.Transversals.LocalSample.Count

@[expose] public section

namespace EpsNets3D.Transversals.LocalSample
noncomputable section
open scoped Classical
open Finset

open Prob Shallow Real
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {d m n : ℕ} {A : I → Test d} {s t u K δ : ℝ} {U : Finset I} {H : Finset (Finset I)}


omit [Fintype I] in
theorem repair (D : 4 ≤ d) (A : I → Test d)
    {l k : ℕ} (a : 0 < l) (b : 0 < k) (e : U.card=k*l) :
    ∃ V : Finset I, (V.card:ℝ) ≤ upper d k ∧
      ∀ S, Strict A S → l ≤ (S ∩ U).card → ∃ i ∈ V, i ∈ S := by
  have p : U.Nonempty := card_pos.mp (e.symm ▸ Nat.mul_pos b a)
  obtain ⟨V,_,c,h⟩ := strong D (show (1:ℝ) ≤ k by exact_mod_cast b)
    (flat U p) (A ∘ Subtype.val)
  refine ⟨V.image Subtype.val,(Nat.cast_le.mpr card_image_le).trans c,?_⟩
  intro S w t
  have v : 1/(k:ℝ) ≤ mass (flat U p) (panel Subtype.val S) := by
    have eq : (panel (fun i : U => i.val) S).image Subtype.val = S ∩ U := by
      ext
      simp [panel_in,and_comm]
    have eq' : mass (flat U p) (panel Subtype.val S) = ((S ∩ U).card:ℝ)/U.card := by
      rw [←eq,card_image_of_injective _ Subtype.val_injective]
      simp only [mass,flat,sum_const,nsmul_eq_mul,div_eq_mul_inv]
    rw [eq',e,Nat.cast_mul,le_div_iff₀ (by positivity)]
    rw [←mul_assoc,one_div,inv_mul_cancel₀ (by positivity),one_mul]
    exact_mod_cast t
  obtain ⟨i,u,m⟩ := h _ (panel_strict Subtype.val w) v
  exact ⟨i.val,mem_image_of_mem _ u,panel_in.mp m⟩

omit [DecidableEq I] in
theorem mass_uniform [Nonempty I] (U : Finset I) :
    mass (Law.uniform I) U = (U.card:ℝ)/Fintype.card I := by
  simp only [mass,Law.uniform,sum_const,nsmul_eq_mul,div_eq_mul_inv]

omit [DecidableEq J] [Fintype J] [DecidableEq I] in
theorem expected_count (P : Law I) (B : Finset J) (fail : J → I → Prop)
    (w : ∀ j ∈ B, P.pr (fail j) ≤ s) :
    ∃ x : I, ((B.filter fun j => fail j x).card:ℝ) ≤ B.card*s := by
  apply P.avg_exists
  have e (x) : ((B.filter fun j => fail j x).card:ℝ) =
      ∑ j ∈ B, if fail j x then (1:ℝ) else 0 := by
    rw [←sum_filter,sum_const,nsmul_eq_mul,mul_one]
  simp_rw [e]
  rw [Law.avg_sum _ B (fun j x => if fail j x then 1 else 0)]
  apply (sum_le_sum (s:=B) (fun j a => w j a)).trans
  rw [sum_const,nsmul_eq_mul]


end
end EpsNets3D.Transversals.LocalSample
