module

public import Mathlib.Algebra.Order.Archimedean.Real.Basic
public import Mathlib.Data.ZMod.Basic
public import Mathlib.Data.Finset.Powerset
public import Mathlib.Algebra.BigOperators.Group.Finset.Basic
public import Mathlib.Data.Fintype.Powerset
public import Mathlib.Tactic.Linarith
public import Mathlib.Tactic.Ring
public import Mathlib.Tactic.Tauto

@[expose] public section

namespace EpsNets3D.Transversals.Parity
noncomputable section
open scoped Classical
open Finset

/-- 边以行号索引，允许不同行采用同一组顶点。 -/
structure Hyper (I E : Type) where
  row : E → Finset I
  three : ∀ e, (row e).card = 3

def vertices {I E} (H : Hyper I E) (F : Finset E) := F.biUnion H.row

def Expands {I E} (H : Hyper I E) (s : ℕ) :=
  ∀ F : Finset E, F.card ≤ s → 19*F.card ≤ 10*(vertices H F).card

def region {I E} (H : Hyper I E) (A : Finset I) (F : Finset E) := A ∪ vertices H F

/-- 将最大化目标乘十，在整数上比较。 -/
def score {I E} (H : Hyper I E) (A : Finset I) (F : Finset E) : ℤ :=
  17*(F.card:ℤ)-10*((vertices H F \ A).card:ℤ)

structure Maximal {I E} (H : Hyper I E) (s : ℕ) (A : Finset I) (F : Finset E) : Prop where
  cap : F.card ≤ s
  best : ∀ G : Finset E, G.card ≤ s → score H A G ≤ score H A F
  tie : ∀ G : Finset E, G.card ≤ s → score H A F ≤ score H A G → G.card ≤ F.card

variable {I E : Type} {H : Hyper I E} {s R : ℕ} {A B J : Finset I} {F G : Finset E}

theorem max_exists [Fintype E] (H : Hyper I E) (s : ℕ) (A : Finset I) :
    ∃ F, Maximal H s A F := by
  let U := univ.filter fun F : Finset E => F.card ≤ s
  obtain ⟨F,hf,top⟩ := exists_max_image U (score H A) ⟨∅,by simp [U]⟩
  let V := U.filter fun G => score H A F ≤ score H A G
  obtain ⟨G,hg,tie⟩ := exists_max_image V card ⟨F,mem_filter.mpr ⟨hf,le_rfl⟩⟩
  obtain ⟨gu,ge⟩ := mem_filter.mp hg
  exact ⟨G,(mem_filter.mp gu).2,fun K hk => (top K (mem_filter.mpr ⟨mem_univ _,hk⟩)).trans ge,
    fun K hk e => tie K (mem_filter.mpr ⟨mem_filter.mpr ⟨mem_univ _,hk⟩,ge.trans e⟩)⟩

theorem Maximal.small (m : Maximal H s A F) (x : Expands H s) : F.card ≤ 5*A.card := by
  have exp := x F m.cap
  have emp := m.best ∅ (by simp)
  simp [score,vertices] at emp
  have cut : (vertices H F).card ≤ (vertices H F \ A).card + A.card :=
    (card_le_card (show vertices H F ⊆ (vertices H F \ A) ∪ A from fun i hi =>
      mem_union.mpr (or_iff_not_imp_right.mpr fun h => mem_sdiff.mpr ⟨hi,h⟩))).trans
        (card_union_le _ _)
  unfold vertices at *
  omega

theorem sub_row {e : E} (H : Hyper I E) (h : e ∈ F) : H.row e ⊆ vertices H F :=
  fun _ a => mem_biUnion.mpr ⟨e,h,a⟩

theorem seed_in (H : Hyper I E) (A : Finset I) (F : Finset E) : A ⊆ region H A F :=
  subset_union_left

theorem row_in (H : Hyper I E) (A : Finset I) {e} (h : e ∈ F) : H.row e ⊆ region H A F :=
  (sub_row H h).trans subset_union_right

theorem score_gain (H : Hyper I E) (A : Finset I) (d : Disjoint F G) :
    score H A (F ∪ G) = score H A F + 17*(G.card:ℤ) -
      10*((vertices H G \ region H A F).card:ℤ) := by
  have eq : vertices H (F ∪ G) \ A =
      (vertices H F \ A) ∪ (vertices H G \ region H A F) := by
    ext i
    simp only [vertices,region,union_biUnion,mem_sdiff,mem_union]
    tauto
  have ds : Disjoint (vertices H F \ A) (vertices H G \ region H A F) :=
    disjoint_left.mpr fun _ h e => (mem_sdiff.mp e).2
      (mem_union_right _ (mem_sdiff.mp h).1)
  rw [score,score,eq,card_union_of_disjoint d,card_union_of_disjoint ds]
  push_cast
  ring

theorem Maximal.more (m : Maximal H s A F) (d : Disjoint F G) (ne : G.Nonempty)
    (room : F.card+G.card ≤ s) :
    17*G.card < 10*(vertices H G \ region H A F).card := by
  have room' : (F ∪ G).card ≤ s := by rwa [card_union_of_disjoint d]
  have small : score H A (F ∪ G) < score H A F := by
    apply lt_of_not_ge
    intro e
    have b := m.tie _ room' e
    rw [card_union_of_disjoint d] at b
    have := card_pos.mpr ne
    omega
  rw [score_gain H A d] at small
  omega

theorem Maximal.subset (m : Maximal H s A F) (n : Maximal H s B G)
    (h : B ⊆ region H A F) (room : F.card + G.card ≤ s) : G ⊆ F := by
  by_contra e
  obtain ⟨i,ig,ni⟩ := not_subset.mp e
  let D := G \ F
  have ne : D.Nonempty := ⟨i,mem_sdiff.mpr ⟨ig,ni⟩⟩
  have dis : Disjoint F D := disjoint_left.mpr fun _ a c => (mem_sdiff.mp c).2 a
  have m1 := m.more dis ne ((Nat.add_le_add_left (card_le_card sdiff_subset) _).trans room)
  let W := G ∩ F
  have sub : W ⊆ G := inter_subset_left
  have dw : Disjoint W D := dis.mono_left inter_subset_right
  have union : W ∪ D = G := by ext; simp [W,D]
  have m2 := n.best W ((card_le_card sub).trans n.cap)
  have eq := score_gain H B dw
  rw [union] at eq
  have c : region H B W ⊆ region H A F := by
    apply union_subset h
    intro i a
    obtain ⟨j,u,v⟩ := mem_biUnion.mp a
    exact row_in H A (mem_inter.mp u).2 v
  have q := card_le_card (show vertices H D \ region H A F ⊆ vertices H D \ region H B W from
    fun _ a => mem_sdiff.mpr ⟨(mem_sdiff.mp a).1,fun u => (mem_sdiff.mp a).2 (c u)⟩)
  omega

theorem Maximal.incl (m : Maximal H s A F) (n : Maximal H s B G)
    (h : B ⊆ region H A F) (room : F.card + G.card ≤ s) :
    region H B G ⊆ region H A F := by
  apply union_subset h
  intro i u
  obtain ⟨e,a,v⟩ := mem_biUnion.mp u
  exact row_in H A (m.subset n h room a) v

theorem Maximal.outside (m : Maximal H s A F) (cap : F.card < s) {e} (h : e ∉ F) :
    2 ≤ (H.row e \ region H A F).card := by
  have v := m.more (G := {e}) (by simp [h]) (singleton_nonempty _) (by simpa using cap)
  simp [vertices] at v
  omega

end
end EpsNets3D.Transversals.Parity
