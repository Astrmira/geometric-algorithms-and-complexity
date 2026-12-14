module

public import EpsNetsAnalysis.Transversals.Raffle.Covers
public import EpsNetsAnalysis.Transversals.TreePack.Packing

@[expose] public section

namespace EpsNets3D.Transversals.Raffle
noncomputable section
open scoped Classical
open Finset

open Prob Shallow LocalSample Real
variable {I J C κ : Type} [Fintype I] [DecidableEq I]
  {d m p k s n : ℕ} {P : I → Test d} {X T : Finset I} {H : Finset (Finset I)}
  {w t u K : ℝ} {B A : Finset J} {F G : J → Finset I} {l : J → ℕ}


open Ordered TreePack

/-- 一个组的所有标记位于同一棵树，每条查询沿一条路径。 -/
structure Tree [LinearOrder κ] (f : I → κ) (E F G : J → Finset I)
    (A : Finset J) (T : Finset I) (s : ℕ) : Prop where
  paths : Paths f E
  inside : ∀ i ∈ A,F i ⊆ E i ∧ F i ⊆ T ∧ F i ⊆ G i
  short : ∀ i ∈ A,∀ j ∈ A,i ≠ j → ¬Alt f (common E T i j) (F i) (F j) s

variable [LinearOrder κ] {f : I → κ} {E : J → Finset I}

omit [Fintype I] in
theorem Tree.restrict (h : Tree f E F G A T s) (b : B ⊆ A) :
    Tree f E F G B T s :=
  ⟨h.paths,fun i m => h.inside i (b m),fun i m j n => h.short i (b m) j (b n)⟩

theorem Tree.bound [DecidableEq J] (h : Tree f E F G A T s) (a : 0 < n) (v : T.card ≤ 2^p)
    (y : ∀ i ∈ A,4^(s+3)*n ≤ (F i).card) :
    ∃ R : Finset (Finset I), R.card*n ≤ price (s+2) p*T.card ∧
      (∀ S ∈ R,S.card=4^(s+3)*n ∧ S ⊆ T) ∧
      ∀ i ∈ A,∃ S ∈ R,n ≤ (G i ∩ S).card := by
  choose Q c d using fun i : A => start f (y i.val i.property)
  obtain ⟨B,j,m⟩ := maximal (F:=Q) (l:=n) fun i => (c i).symm ▸
    (Nat.le_mul_of_pos_left _ (show 0 < 4^(s+3) by positivity))
  have t (i : A) : Q i ⊆ T := (d i).sub.trans (h.inside i i.property).2.1
  have path : Paths (rank f) (fun i : A => E i.val) := by
    intro i j x y b l e g
    exact h.paths b l (rank_le e) g
  have cap : B.card*n ≤ price (s+2) p*T.card := by
    refine TreePack.packing (s:=s+1) path a
      (fun i _ => (d i).sub.trans (h.inside i i.property).1) j v ?_ ?_
    · intro i _
      rw [inter_eq_left.mpr (t i),c i]
    · intro i _ k _ e u
      exact h.short i i.property k k.property (fun w => e (Subtype.ext w)) (u.start (d i) (d k))
  refine ⟨B.image Q,(Nat.mul_le_mul_right n card_image_le).trans cap,?_,?_⟩
  · intro S u
    obtain ⟨i,_,rfl⟩ := mem_image.mp u
    exact ⟨c i,t i⟩
  intro i b
  obtain ⟨k,r,g⟩ := m ⟨i,b⟩
  rw [inter_comm] at g
  exact ⟨Q k,mem_image_of_mem _ r,g.trans (card_le_card (inter_subset_inter
    ((d ⟨i,b⟩).sub.trans (h.inside i b).2.2) (Subset.refl _)))⟩

end
end EpsNets3D.Transversals.Raffle
