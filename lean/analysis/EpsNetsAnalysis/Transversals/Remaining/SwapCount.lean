module

public import EpsNetsAnalysis.Transversals.Progress.Carry

@[expose] public section
namespace EpsNets3D.Transversals.CheckRows
open Finset
open scoped Classical
noncomputable section

abbrev Perm (I : Type) := Equiv.Perm I
variable {I : Type} [Fintype I] {t : ℕ}

def allowed (U W : Finset I) :=
  univ.filter (fun π : Perm I => ∀ x ∈ U, π x ∈ W)

theorem in_allowed (U W : Finset I) (π : Perm I) :
    π ∈ allowed U W ↔ ∀ x ∈ U, π x ∈ W := by simp [allowed]

-- 多指定一个像，用交换把可选位置注入到原有置换和一个合法像。
theorem swap_count (U W : Finset I) (x : I) (nx : x ∉ U) :
    (allowed (insert x U) W).card * (Fintype.card I - U.card) ≤
    (allowed U W).card * W.card := by
  let f := fun (z : Perm I × I) => ((Equiv.swap x z.2).trans z.1,z.1 x)
  have inj : Function.Injective f := by
    rintro ⟨π,y⟩ ⟨ρ,z⟩ eq
    have a : (Equiv.swap x y).trans π = (Equiv.swap x z).trans ρ := congrArg Prod.fst eq
    have b : π x = ρ x := congrArg Prod.snd eq
    have g : y = z := by
      apply ((Equiv.swap x z).trans ρ).injective
      conv_lhs => rw [← a]
      simp [b]
    subst z
    have l : π = ρ := by
      ext i
      have m := DFunLike.congr_fun a (Equiv.swap x y i)
      simpa using m
    rw [l]
  rw [← card_compl,← card_product,← card_product]
  apply card_le_card_of_injOn f _ inj.injOn
  rintro ⟨π,y⟩ h
  obtain ⟨p,m⟩ := mem_product.mp h
  have ny := mem_compl.mp m
  have b := (in_allowed _ _ _).mp p
  refine mem_product.mpr ⟨(in_allowed ..).mpr ?_,b _ (mem_insert_self ..)⟩
  intro i u
  change π (Equiv.swap x y i) ∈ W
  rw [Equiv.swap_apply_of_ne_of_ne (show i ≠ x by rintro rfl; contradiction)
    (show i ≠ y by rintro rfl; contradiction)]
  exact b _ (mem_insert_of_mem u)

theorem avoid_count (n : Fintype.card I = 50*t) (ht : 0 < t)
    (U W : Finset I) (u : U.card ≤ t) (w : W.card ≤ 26*t) :
    (allowed U W).card * 49^U.card ≤ Fintype.card (Perm I) * 26^U.card := by
  induction U using Finset.induction_on with
  | empty => simpa only [card_empty,pow_zero,mul_one] using card_le_univ (allowed ∅ W)
  | @insert x U nx ih =>
    rw [card_insert_of_notMem nx] at u ⊢
    have c := swap_count U W x nx
    have a : (allowed (insert x U) W).card * 49 ≤ (allowed U W).card * 26 := by
      apply Nat.le_of_mul_le_mul_right _ ht
      rw [mul_assoc,mul_assoc]
      exact (Nat.mul_le_mul_left _ (show 49*t ≤ Fintype.card I-U.card by omega)).trans
        (c.trans (Nat.mul_le_mul_left _ w))
    have q := ih (by omega)
    rw [pow_succ,pow_succ]
    calc
      _ = ((allowed (insert x U) W).card * 49) * 49^U.card := by ring
      _ ≤ ((allowed U W).card * 26) * 49^U.card := Nat.mul_le_mul_right _ a
      _ = ((allowed U W).card * 49^U.card) * 26 := by ring
      _ ≤ _ := by rw [← mul_assoc]; exact Nat.mul_le_mul_right _ q

end
end EpsNets3D.Transversals.CheckRows
