module

public import EpsNetsAnalysis.Transversals.NoSimplex.Facets

@[expose] public section

namespace EpsNets3D.Transversals.NoSimplex
noncomputable section
open scoped Classical
open Finset

open Polyhedral Copies LiftFive Module
variable {I J : Type} [Fintype I] {A : Rail I} {n r : ℕ} {G : Grid A n}
  {Z : I → Form (Aux r)} {s : Finset I} {i j : I} {l m : Fin n}
  {S : Finset (Fin n × I)}

variable {U : Additions G Z → Form (Space r)} {T : Finset (Sites G Z)} {ε : ℝ}


def missing (T : Finset (Sites G Z)) (l : Fin n) : Finset I :=
  univ.filter fun i => Sum.inl (l,i) ∉ T

theorem scarce (u : Good G Z U) (z : Spread (joint A.P Z) (5+r)) (k : A.k=5+r+1)
    (e : DenseLines A δ) (a : Hits (joined G Z U) T) (l : Fin n) :
    ((missing T l).card:ℝ) < δ*DHJ.size I := by
  by_contra! p
  obtain ⟨s,h,m⟩ := e (missing T l) p
  obtain ⟨j,t,v⟩ := a _ ⟨_,join_design u z k h l⟩
  obtain ⟨⟨o,i⟩,f,rfl⟩ := mem_image.mp t
  obtain ⟨rfl,b⟩ := slice_mem.mp f
  exact (mem_filter.mp (m b)).2 v

theorem total_missing (T : Finset (Sites G Z)) :
    n*Fintype.card I ≤ T.card+∑ l,(missing T l).card := by
  let W := fun l : Fin n => slice l (missing T l)
  have b : (univ : Finset (Fin n × I)) ⊆ left T ∪ univ.biUnion W := by
    rintro ⟨l,i⟩ _
    by_cases g : Sum.inl (l,i) ∈ T
    · exact mem_union_left _ (mem_left.mpr g)
    exact mem_union_right _ (mem_biUnion.mpr ⟨l,mem_univ _,slice_mem.mpr
      ⟨rfl,mem_filter.mpr ⟨mem_univ _,g⟩⟩⟩)
  have z := (card_le_card b).trans (card_union_le _ _)
  rw [card_univ,Fintype.card_prod,Fintype.card_fin] at z
  apply z.trans
  have e := total_card T
  exact Nat.add_le_add (by omega)
    (by simpa [W] using (card_biUnion_le (s:=univ) (t:=W)))

theorem per_copy (u : Good G Z U) (z : Spread (joint A.P Z) (5+r)) (k : A.k=5+r+1)
    (e : DenseLines A δ) (a : Hits (joined G Z U) T) :
    (1-δ)*((n:ℝ)*DHJ.size I) ≤ T.card := by
  have h : (n:ℝ)*DHJ.size I ≤ T.card+∑ l,((missing T l).card:ℝ) := by
    unfold DHJ.size
    exact_mod_cast total_missing T
  have g := sum_le_sum (s:=univ) fun l _ => (scarce u z k e a l).le
  rw [sum_const,card_univ,Fintype.card_fin,nsmul_eq_mul] at g
  linarith only [g,h]

end
end EpsNets3D.Transversals.NoSimplex
