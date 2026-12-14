module

public import EpsNetsAnalysis.Transversals.Oct16.Direction
public import EpsNetsAnalysis.Transversals.Dyadic16.Heavy

@[expose] public section

namespace EpsNets3D.Transversals.Oct16
noncomputable section
open scoped Classical
open Finset

open Real Nav BinaryGrid Grid Embedding16 Fusion16
variable {k b d n i j : ℕ} {I J A : Type} {x y z u v t w : ℝ}

open Dyadic16

abbrev Row (b k : ℕ) := Fin b × Dir × Dyadic16.Piece k true
abbrev Data (b k : ℕ) := Start k × (Fin b → Dir × Fin (2^k))
def word (a : Data b k) : Word b := fun i => (a.2 i).1

def cellOf (p : 1 ≤ k) (a : Data b k) (i : Fin b) : Square k :=
  ⟨(2*(a.1:ℕ),((a.2 i).2:ℕ)),mem_cells.mpr ⟨by
    have h := Nat.mul_lt_mul_of_pos_left a.1.isLt (by decide : 0 < 2)
    rwa [half p] at h,(a.2 i).2.isLt⟩⟩

def takes (p : 1 ≤ k) (i : Row b k) (a : Data b k) :=
  word a i.1 = i.2.1 ∧ hit k (cellOf p a i.1).val i.2.2.val

abbrev Query (b : ℕ) {k : ℕ} (p : 1 ≤ k) := Keep (takes (b:=b) p) (8*2^k)
abbrev Site (b : ℕ) {k : ℕ} (p : 1 ≤ k) := Row b k ⊕ Query b p

theorem row_count (b : ℕ) (p : 1 ≤ k) :
    Fintype.card (Row b k) = 2*b*(k+1)*2^k := by
  rw [Fintype.card_prod,Fintype.card_prod,Fintype.card_fin,Fintype.card_fin]
  have e := other_size p
  calc
    _ = 2*b*(4*Fintype.card (Dyadic16.Piece k true)) := by ring
    _ = _ := by rw [e];ring

theorem limit_size (b : ℕ) (p : 1 ≤ k) :
    Fintype.card (Site b p) ≤ 2*b*(k+1)*2^k+2^(k-1)*(8*2^k)^b := by
  have g := Fintype.card_le_of_injective (Subtype.val : Query b p → Data b k) Subtype.val_injective
  have c : Fintype.card (Data b k) = 2^(k-1)*(8*2^k)^b := by
    simp [Data,Start,Dir]
  rw [Fintype.card_sum]
  exact Nat.add_le_add (row_count b p).le (g.trans_eq c)

theorem count_le (p : 1 ≤ k) (a : Data b k) :
    Dyadic16.count (takes p) a ≤ b*k := by
  let S := univ.filter (fun i : Row b k => takes p i a)
  let f (i : Row b k) := (i.1,i.2.2.val.1)
  have u : Set.InjOn f S := by
    rintro ⟨i,e,x⟩ si ⟨j,d,y⟩ sj v
    obtain ⟨l,r⟩ := Prod.mk.inj v
    change i = j at l
    subst j
    obtain ⟨m,h⟩ := (mem_filter.mp si).2
    obtain ⟨n,g⟩ := (mem_filter.mp sj).2
    have c : e=d := m.symm.trans n
    have t := at_level (r:=x) (v:=y) (cellOf p a i) h g r
    rw [c,t]
  have w : S.image f ⊆ univ ×ˢ Icc 1 k := by
    apply image_subset_iff.mpr
    intro i _
    exact mem_product.mpr ⟨mem_univ _,mem_Icc.mpr ⟨drop i.2.2,(mem_labels.mp (full i.2.2)).1⟩⟩
  have y := card_le_card w
  rw [card_image_iff.mpr u,card_product,card_univ,Fintype.card_fin,Nat.card_Icc] at y
  simpa [S,Dyadic16.count] using y

def seen (S : Finset (Row b k)) (i : Fin b) (e : Dir) (r : Dyadic16.Piece k true) :=
  (i,e,r) ∈ S

def generated (p : 1 ≤ k) (S : Finset (Row b k)) (u : Start k) (e : Word b) : Data b k :=
  (u,fun i => (e i,⟨(avoid p (seen S i (e i)) u).val.2,
    (mem_cells.mp (avoid p (seen S i (e i)) u).property).2⟩))

theorem generated_cell (p : 1 ≤ k) (S : Finset (Row b k)) (u : Start k) (e : Word b) (i : Fin b) :
    cellOf p (generated p S u e) i = avoid p (seen S i (e i)) u :=
  Subtype.ext (Prod.ext (start_even p _ u).symm rfl)

theorem collected (p : 1 ≤ k) (S : Finset (Row b k)) (u : Start k) (e : Word b) (i : Row b k) :
    takes p i (generated p S u e) ↔ e i.1=i.2.1 ∧
      hit k (avoid p (seen S i.1 i.2.1) u).val i.2.2.val := by
  rw [takes,generated_cell]
  change e i.1=i.2.1 ∧ _ ↔ _
  by_cases h : e i.1=i.2.1 <;> simp [h]

theorem skipped (p : 1 ≤ k) (S : Finset (Row b k)) (u : Start k) (e : Word b)
    (i : Row b k) (a : i ∈ S) : ¬takes p i (generated p S u e) :=
  fun h => misses p (seen S i.1 _) _ u a ((collected p S u e i).mp h).2

end
end EpsNets3D.Transversals.Oct16
