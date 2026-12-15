module

public import EpsNetsAnalysis.Transversals.Proof19.PermUnion

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Limited
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I : Type} [Fintype I] {q n a : ℕ} {U V W D : Finset I}

abbrev Table (I : Type) := Fin 3 → Perm I

structure Escapes (F : Table I) (q : ℕ) : Prop where
  fixed : ∀ i, F 0 i = i
  leave : ∀ U D : Finset I, 32*q ≤ U.card → U.card ≤ 1025*q → D.card ≤ 2*q →
    ∃ j i, i ∈ U ∧ F j i ∉ U ∪ D

theorem tables (n : Fintype.card I = 2050*q) (p : 0 < q) : ∃ F : Table I, Escapes F q := by
  let A := Icc (32*q) (1025*q)
  have e : Sample.chance (fun w : Pair I => ∃ a ∈ A, failure q a w) < 1 := by
    apply lt_of_le_of_lt (Sample.union A (failure q))
    apply lt_of_le_of_lt (sum_le_sum (fun a h => single n p (mem_Icc.mp h).1 (mem_Icc.mp h).2))
    rw [sum_const,nsmul_eq_mul,mul_one_div,div_lt_one (by positivity)]
    exact terms p
  obtain ⟨w,g⟩ := Sample.avoid e
  let F : Table I := ![Equiv.refl I,w false,w true]
  refine ⟨F,fun _ => rfl,?_⟩
  intro U D l r b
  obtain ⟨W,h,_,z⟩ := exists_subsuperset_card_eq (subset_univ D) b (by rw [card_univ];omega)
  by_contra! t
  apply g
  refine ⟨U.card,mem_Icc.mpr ⟨l,r⟩,(U,W),?_,?_⟩
  · exact mem_product.mpr ⟨mem_powersetCard.mpr ⟨subset_univ _,rfl⟩,
      mem_powersetCard.mpr ⟨subset_univ _,z⟩⟩
  intro i y m
  obtain ⟨x,u,rfl⟩ := mem_image.mp m
  cases i
  · exact union_subset_union (Subset.refl _) h (t 1 x u)
  exact union_subset_union (Subset.refl _) h (t 2 x u)

end
end EpsNets3D.Transversals.Hard.Limited
