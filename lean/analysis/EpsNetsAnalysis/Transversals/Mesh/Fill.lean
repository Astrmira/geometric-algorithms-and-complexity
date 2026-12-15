module

public import EpsNetsAnalysis.Transversals.Mesh.Degree

@[expose] public section

namespace EpsNets3D.Transversals.Treetop
noncomputable section
open scoped Classical
open Finset

open EpsNets3D.Branch

namespace Mesh
open Polynomial

variable {I : Type}


variable [Fintype I] {P Q : I → Pt}

def budget (n : ℕ) := (n^4+n^5)*10+1

/-- 在任意仿射直线上同时避开所有退化的四元组和五元组。 -/
theorem forbidden (h : General P) (Q : I → Pt) :
    ∃ S : Finset ℝ, S.card < budget (Fintype.card I) ∧ ∀ t, t ∉ S → General (move P Q t) := by
  have step (e : Test I) : ∃ S : Finset ℝ, S.card ≤ 10 ∧
      ∀ t, t ∉ S → passed (move P Q t) e := by
    cases e with
    | inl q => exact avoid4 P Q q (h.1 q)
    | inr q => exact avoid5 P Q q (h.2 q)
  choose S hs he using step
  refine ⟨univ.biUnion S,?_,?_⟩
  · have d : (univ.biUnion S).card ≤ ∑ _ : Test I, 10 :=
      card_biUnion_le.trans (sum_le_sum fun e _ => hs e)
    simpa [budget,Test,Quad,Five,Fintype.card_fun] using Nat.lt_succ_of_le d
  intro t ht
  have a (e : Test I) := he e t (fun l => ht (mem_biUnion.mpr ⟨e,mem_univ _,l⟩))
  exact ⟨fun q => a (.inl q),fun q => a (.inr q)⟩

def co (p : Pt) : Fin 3 → ℝ := ![p.1,p.2.1,p.2.2]

def addAt (P : I → Pt) (a : I × Fin 3) (i : I) : Pt :=
  (if (i,0) = a then (P i).1+1 else (P i).1,
   if (i,1) = a then (P i).2.1+1 else (P i).2.1,
   if (i,2) = a then (P i).2.2+1 else (P i).2.2)

omit [Fintype I] in
theorem coord_move (P : I → Pt) (a b : I × Fin 3) (t : ℝ) :
    co (move P (addAt P a) t b.1) b.2 = co (P b.1) b.2 + if b = a then t else 0 := by
  rcases b with ⟨i,j⟩
  fin_cases j <;> simp [co,move,addAt] <;> split <;> ring

def Rounded (R P : I → Pt) (a : I × Fin 3) :=
  ∃ z : ℤ, co (P a.1) a.2 = z ∧
    |co (P a.1) a.2-co (R a.1) a.2| ≤ (budget (Fintype.card I):ℝ)

theorem replace_one (R : I → Pt) (a : I × Fin 3) (h : General P) :
    ∃ Q : I → Pt, General Q ∧ Rounded R Q a ∧
      ∀ b, b ≠ a → co (Q b.1) b.2 = co (P b.1) b.2 := by
  let x := co (R a.1) a.2
  let y := co (P a.1) a.2
  let r := budget (Fintype.card I)
  let shift (i : ℕ) := (⌊x⌋:ℝ)+i-y
  obtain ⟨S,hS,he⟩ := forbidden h (addAt P a)
  have inj : Function.Injective shift := by
    intro i j hij
    simpa [shift] using hij
  have b : S.card < ((range r).image shift).card := by
    rw [card_image_of_injective _ inj,card_range]
    exact hS
  obtain ⟨t,ht,hz⟩ := exists_mem_notMem_of_card_lt_card b
  obtain ⟨i,hi,rfl⟩ := mem_image.mp ht
  refine ⟨_,he _ hz,⟨⌊x⌋+i,?_,?_⟩,?_⟩
  · rw [coord_move,ite_eq_left rfl]
    simp [shift,y]
  · rw [coord_move,ite_eq_left rfl]
    change |y+shift i-x| ≤ (r:ℝ)
    have a₁ : (i:ℝ) < r := by exact_mod_cast mem_range.mp hi
    have a₂ : (1:ℝ) ≤ r := by exact_mod_cast (show 1 ≤ r by unfold r budget;omega)
    unfold shift
    exact abs_le.mpr ⟨by linarith [Int.lt_floor_add_one x, Nat.cast_nonneg (α:=ℝ) i],
      by linarith [Int.floor_le x]⟩
  intro b hb
  rw [coord_move,ite_eq_right hb,add_zero]

theorem fill (R : I → Pt) (s : Finset (I × Fin 3)) :
    ∃ P : I → Pt, General P ∧ ∀ a ∈ s, Rounded R P a := by
  induction s using Finset.induction_on with
  | empty =>
    let P : I → Pt := fun i => ((Fintype.equivFin I i).val,0,0)
    have hi : Function.Injective P := by
      intro i j hij
      apply (Fintype.equivFin I).injective
      exact Fin.ext (by simpa [P] using congrArg Prod.fst hij)
    obtain ⟨Q,_,hg,_⟩ := general_position hi
    exact ⟨Q,hg,by simp⟩
  | @insert a s h ih =>
    obtain ⟨P,hP,g⟩ := ih
    obtain ⟨Q,hQ,e,f⟩ := replace_one R a hP
    refine ⟨Q,hQ,?_⟩
    intro b hb
    rcases mem_insert.mp hb with rfl|l
    · exact e
    unfold Rounded
    rw [f b (by rintro rfl;exact h l)]
    exact g b l

theorem budget_le {n : ℕ} (h : 2 ≤ n) : budget n ≤ n^10 := by
  have l := Nat.pow_le_pow_right (show 0 < n by omega) (show 4 ≤ 5 by decide)
  have e := Nat.pow_le_pow_left h 5
  have f := Nat.mul_le_mul_left (n^5) e
  rw [show n^10 = n^5*n^5 by ring]
  unfold budget
  omega

end Mesh

end
end EpsNets3D.Transversals.Treetop
