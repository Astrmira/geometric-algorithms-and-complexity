module

public import EpsNetsAnalysis.Transversals.Remaining.NeighborCount
public import EpsNetsAnalysis.Transversals.Remaining.DemandGap

@[expose] public section
namespace EpsNets3D.Transversals.Parametric
open Finset
open scoped Classical
noncomputable section

-- 编码层只需保护短名单，单源情形取一个根和零个编码坐标。
structure Cage (R k : ℕ) (J T : Type) [Fintype J] where
  root : Fin R → Vec J
  tag : T → Vec J
  cap : ℤ
  nonneg : 0 ≤ cap
  root_le : ∀ i, sq (root i) ≤ cap
  tag_le : ∀ t, sq (tag t) ≤ cap
  order : ∀ i j u, delta i j < delta u j → diff (root i) (root j) < diff (root u) (root j)
  protect : ∀ i (S : Finset (Fin R)), S.card ≤ k →
    ∃ t, ∀ u, i ≠ u → u ∈ S ∨ delta i u ≤ 2 →
      diff (root i) (tag t) < diff (root u) (tag t)

abbrev Core (n k : ℕ) (T : Type) := Fin n ⊕ (Check n k × Fin (k+1) × T)
abbrev Sites (R n k : ℕ) (T : Type) := Fin R ⊕ Core n k T

structure Layout (R n k h : ℕ) (J T : Type) [Fintype J] where
  input : Input n k
  copies : Copies k h
  cage : Cage R k J T

variable {R n k h : ℕ} {J T : Type} [Fintype J] (L : Layout R n k h J T)

def Layout.core : Core n k T → Vec (Axis h)
  | .inl v => vertex L.input h v
  | .inr (t,j,_) => demand L.input L.copies t j

def Layout.tail : Core n k T → Vec J
  | .inl _ => 0
  | .inr (_,_,t) => L.cage.tag t

def Layout.factor := 4*L.cage.cap+1

def Layout.raw : Sites R n k T → Vec (Axis h ⊕ J)
  | .inl i => join 0 (L.cage.root i)
  | .inr v => join (times L.factor (L.core v)) (L.tail v)

theorem Layout.nonzero (v : Core n k T) : 0 < sq (L.core v) := by
  rcases v with u|⟨t,j,z⟩
  · exact (vertex_size L.input h u).1
  exact demand_pos _ _ _ _

theorem Layout.tail_small (v : Core n k T) : sq (L.tail v) ≤ L.cage.cap := by
  rcases v with u|⟨t,j,z⟩
  · rw [tail,sq_nil];exact L.cage.nonneg
  exact L.cage.tag_le _

theorem Layout.large : 4*L.cage.cap < L.factor^2 := by
  unfold Layout.factor
  nlinarith [L.cage.nonneg,_root_.sq_nonneg L.cage.cap]

theorem Layout.dist_root (i : Fin R) (x : Core n k T) :
    diff (L.raw (.inl i)) (L.raw (.inr x)) =
    L.factor^2*sq (L.core x) + diff (L.cage.root i) (L.tail x) := by
  rw [raw,raw,join_diff,expand,sq_nil,times_sq,zero_inner]
  ring

theorem Layout.dist_internal (i j : Fin R) :
    diff (L.raw (.inl i)) (L.raw (.inl j)) = diff (L.cage.root i) (L.cage.root j) := by
  rw [raw,raw,join_diff,diff_zero,zero_add]

theorem Layout.dist_core (x y : Core n k T) :
    diff (L.raw (.inr x)) (L.raw (.inr y)) =
    L.factor^2*diff (L.core x) (L.core y) + diff (L.tail x) (L.tail y) := by
  rw [raw,raw,join_diff,times_diff]

variable [Fintype T]

def Layout.place := untie L.raw

theorem axis_size (h : ℕ) (J : Type) [Fintype J] : Fintype.card ((Axis h ⊕ J) ⊕ Unit) = 11+8*h+Fintype.card J := by
  rw [Fintype.card_sum,Fintype.card_sum,Fintype.card_unit,axis_count]
  omega

end
end EpsNets3D.Transversals.Parametric
