module

public import EpsNetsAnalysis.Transversals.Remaining.Palette

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

variable {R D Q k h : ℕ} (A : Palette R D Q)

abbrev Picks (h D : ℕ) := Fin h → Fin D

def Palette.survive (h : ℕ) (i j : Fin R) : Finset (Picks h D) :=
  univ.filter fun u => ∀ a, A.color i (u a) = A.color j (u a)

theorem Palette.few_survive (h : ℕ) (i j : Fin R) (ne : i ≠ j) :
    (A.survive h i j).card ≤ (D/2)^h := by
  let H := univ.filter fun d => A.color i d = A.color j d
  let f : ↥(A.survive h i j) → (Fin h → ↥H) := fun u a =>
    ⟨u.val a,mem_filter.mpr ⟨mem_univ _,(mem_filter.mp u.property).2 a⟩⟩
  have inj : Function.Injective f := by
    intro u v e
    exact Subtype.ext (funext fun a => congrArg Subtype.val (congrFun e a))
  have b := Fintype.card_le_of_injective f inj
  rw [Fintype.card_coe,Fintype.card_fun,Fintype.card_coe,Fintype.card_fin] at b
  exact b.trans (Nat.pow_le_pow_left (A.few i j ne) _)

theorem spread (a : 0 < h) (b : k+1 ≤ 2^h) (A : Palette R (8*h) Q)
    (i : Fin R) (S : Finset (Fin R)) (p : S.card ≤ k) :
    ∃ w : Picks h (8*h), ∀ u, i ≠ u → u ∈ S ∨ delta i u ≤ 2 →
      ∃ j, A.color i (w j) ≠ A.color u (w j) := by
  have b1 := card_biUnion_le_card_mul (S.erase i) (A.survive h i) ((8*h/2)^h)
    (fun j m => A.few_survive h i j (mem_erase.mp m).1.symm)
  have b2 : (S.erase i).card < 2^h := (card_le_card (erase_subset i S)).trans_lt (by omega)
  have b3 := Nat.mul_lt_mul_of_pos_right b2 (pow_pos (by omega : 0 < (8*h/2)) h)
  rw [← mul_pow,show 2*(8*h/2)=8*h by omega] at b3
  have z : ¬ (univ : Finset (Picks h (8*h))) ⊆ (S.erase i).biUnion (A.survive h i) := by
    intro t
    have u := (card_le_card t).trans_lt (b1.trans_lt b3)
    simp [Picks] at u
  obtain ⟨w,_,e⟩ := not_subset.mp z
  refine ⟨w,?_⟩
  intro u ne m
  rcases m with m|m
  · by_contra! eq
    exact e (mem_biUnion.mpr ⟨u,mem_erase.mpr ⟨ne.symm,m⟩,
      mem_filter.mpr ⟨mem_univ _,eq⟩⟩)
  exact ⟨⟨0,a⟩,A.near i u ne m _⟩

end
end EpsNets3D.Transversals.Parametric
