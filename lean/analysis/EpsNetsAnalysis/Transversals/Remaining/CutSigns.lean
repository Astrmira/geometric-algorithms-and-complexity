module

public import EpsNetsAnalysis.Transversals.Remaining.SinkPayment

@[expose] public section
namespace EpsNets3D.Transversals.Choice
open Finset Stars
open scoped Classical
noncomputable section

abbrev Masks (h : ℕ) := Option (Fin h) → Bool

variable {I : Type} {h : ℕ} {u v w : I}

def bit (code : I → Fin h → Bool) (v : I) : Option (Fin h) → Bool
  | none => true
  | some j => code v j

def flipAt (i : Option (Fin h)) (m : Masks h) (j : Option (Fin h)) :=
  if j=i then !(m j) else m j

theorem cancel (i : Option (Fin h)) (F : Masks h → ℤ)
    (s : ∀ m, F (flipAt i m) = -F m) : ∑ m, F m = 0 := by
  have k : Function.Involutive (flipAt i) := by
    intro m; ext j; unfold flipAt; split <;> simp
  have e := Fintype.sum_bijective _ k.bijective F (fun m => -F m)
    (fun x => by rw [s,neg_neg])
  rw [sum_neg_distrib] at e
  omega

def sign (code : I → Fin h → Bool) (m : Masks h) (v : I) : ℤ :=
  ∏ j, if bit code v j && m j then -1 else 1

theorem sign_bit (code : I → Fin h → Bool) (m : Masks h) (v : I) :
    sign code m v = -1 ∨ sign code m v = 1 := by
  unfold sign
  have k : ∀ S : Finset (Option (Fin h)),
      (∏ j ∈ S, (if bit code v j && m j then -1 else 1 : ℤ)) = -1 ∨
      (∏ j ∈ S, (if bit code v j && m j then -1 else 1 : ℤ)) = 1 := by
    intro S
    induction S using Finset.induction_on with
    | empty => simp
    | @insert a S ha ih =>
      rw [prod_insert ha]
      rcases ih with t|t <;> rw [t] <;> split <;> simp
  exact k _

theorem flip_product (code : I → Fin h → Bool) (m : Masks h) (v : I) (i : Option (Fin h)) :
    sign code (flipAt i m) v = if bit code v i then -sign code m v else sign code m v := by
  let f := fun (y : Masks h) (j : Option (Fin h)) => (if bit code v j && y j then -1 else 1 : ℤ)
  have eq : ∏ j ∈ univ.erase i, f (flipAt i m) j = ∏ j ∈ univ.erase i, f m j := by
    refine prod_congr rfl fun j mj => ?_
    simp [f,flipAt,(mem_erase.mp mj).1]
  change (∏ j, f (flipAt i m) j) =
    if bit code v i then -(∏ j, f m j) else ∏ j, f m j
  rw [← mul_prod_erase _ _ (mem_univ i),eq,← mul_prod_erase _ (f m) (mem_univ i)]
  have e : f (flipAt i m) i = if bit code v i then -f m i else f m i := by
    unfold f flipAt
    cases bit code v i <;> cases m i <;> simp
  rw [e]
  split <;> simp

theorem single_zero (code : I → Fin h → Bool) (v : I) :
    ∑ m, sign code m v = 0 :=
  cancel none _ (fun m => by simp [flip_product,bit])

theorem triple_zero (code : I → Fin h → Bool) (u v w : I) :
    ∑ m, sign code m u * sign code m v * sign code m w = 0 :=
  cancel none _ (fun m => by simp [flip_product,bit])

theorem pair_zero {code : I → Fin h → Bool} (inj : Function.Injective code) (e : u ≠ v) :
    ∑ m, sign code m u * sign code m v = 0 := by
  obtain ⟨i,t⟩ := Function.ne_iff.mp (inj.ne e)
  apply cancel (some i)
  intro m
  rw [flip_product,flip_product,bit,bit]
  cases a : code u i <;> cases b : code v i <;> simp_all

end
end EpsNets3D.Transversals.Choice
