module

public import EpsNetsAnalysis.TwoB.DualTable

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


/-- 每行恰由两个标签命中，而且不重复任何无序对。 -/
structure PairTable (n : ℕ) where
  X : Type
  V : Type
  [fx : Fintype X]
  [fv : Fintype V]
  E : X → Finset V
  size : Fintype.card V ≤ n
  many : n * invAck n ≤ 16 * Fintype.card X
  two : ∀ x, (E x).card = 2
  diff : Function.Injective E
  polynomial : ∃ (Q : X → ℝ × ℝ) (C : V → CubicPoly), Function.Injective C ∧
    (∀ i, (C i).c3 < 0) ∧ ∀ x i, (Q x).2 < (C i).eval (Q x).1 ↔ i ∈ E x
  ellipse : ∀ lo hi : ℝ, 0 < lo → lo < hi →
    ∃ (P : X → ℝ × ℝ) (F : V → Bucket lo hi), Function.Injective F ∧
      ∀ x i, inside (F i) (P x) ↔ i ∈ E x

attribute [instance] PairTable.fx PairTable.fv

variable {J : Type} {D : Layout J} {k n r : ℕ}

def pair (D : Layout J) (p : Fin k × Full D 2) :=
  (row D p.2.val).image (fun i => (p.1,i))

theorem pair_mem (a b : Fin k) (x : Full D 2) (i : D.Item) :
    (b,i) ∈ pair D (a,x) ↔ a = b ∧ D.hit x.val i := by
  simp [pair,and_comm]

theorem pair_size (p : Fin k × Full D 2) : (pair D p).card = 2 := by
  unfold pair
  rw [card_image_of_injective _ (fun _ _ e => congrArg Prod.snd e)]
  exact p.2.property

theorem Counts.pair_inj (c : Counts D r 2) :
    Function.Injective (fun p : Fin k × Full D 2 => pair D p) := by
  rintro ⟨a,x⟩ ⟨b,y⟩ e
  obtain ⟨i,j,ne,eq⟩ := card_eq_two.mp x.property
  have ei : i ∈ row D x.val := by rw [eq]; simp
  have ej : j ∈ row D x.val := by rw [eq]; simp
  have hi := (pair_mem a a x i).mpr ⟨rfl,(in_row _ _).mp ei⟩
  have hj := (pair_mem a a x j).mpr ⟨rfl,(in_row _ _).mp ej⟩
  change pair D (a,x) = pair D (b,y) at e
  rw [e,pair_mem] at hi hj
  exact Prod.ext hi.1.symm (Subtype.ext
    (c.row_lin ne ((in_row _ _).mp ei) ((in_row _ _).mp ej) hi.2 hj.2))


theorem Counts.pair_total [Fintype J] (c : Counts D r 2)
    (w : Fintype.card J = 16) (p : PortBound r 16 (Fintype.card D.Port)) (hr : 5 ≤ r) :
    Fintype.card D.Item ≤ ack (r+3) 3 ∧ r*Fintype.card D.Item ≤ 4*Fintype.card (Full D 2) := by
  refine ⟨?_,c.full_inc w⟩
  have f : Fintype.card D.Port ≤ ack r (4*16) := by simpa [PortBound,show r ≠ 0 by omega] using p
  have x : 4*16 ≤ ack r 4 :=
    le_trans (by have q := Nat.pow_le_pow_right (by decide : 0 < 2) hr; omega) (ack4_ge r)
  have v : Fintype.card D.Port ≤ ack (r+1) 4 := by
    rw [ack_four]
    exact f.trans (ack_mono _ x)
  rw [Fintype.card_congr D.owner,Fintype.card_prod,w,ack_three (r+2)]
  rw [mul_comm _ 16]
  exact le_trans (Nat.mul_le_mul (by decide : 16 ≤ 32) v) (ack32 r)

theorem many_pairs (n : ℕ) (hn : 10 ≤ invAck n) : Nonempty (PairTable n) := by
  let r := invAck n - 5
  have hr : 5 ≤ r := by unfold r; omega
  have hl : r+3+1 < invAck n := by unfold r; omega
  have b : ack (r+3) 3 < n := by exact_mod_cast (invAck_gt.mp hl)
  obtain ⟨L,l,κ,η,G,h,H⟩ := schedule_exists 15
  obtain ⟨D,c,p,⟨T⟩⟩ := recursive_cubics r 15 (show 0 < 2 by decide)
    _ (Fintype.card_fin _) _ _ _ _ _ h H
  have w : Fintype.card (Fin (15+1)) = 16 := by simp
  obtain ⟨t,u⟩ := c.pair_total w p hr
  have lp : 0 < Fintype.card D.Item := by
    rw [Fintype.card_congr D.owner,Fintype.card_prod,w]
    exact Nat.mul_pos (by have := c.two; omega) (by decide)
  let k := n / Fintype.card D.Item
  have hp : 1 ≤ k := (Nat.le_div_iff_mul_le lp).mpr (by rw [one_mul]; omega)
  have v : n ≤ 2*(k*Fintype.card D.Item) := by
    have b1 : n < Fintype.card D.Item * (k+1) := Nat.lt_mul_div_succ n lp
    nlinarith [Nat.mul_le_mul_right (Fintype.card D.Item) hp]
  refine ⟨⟨Fin k × Full D 2,Fin k × D.Item, pair D,?_,?_,pair_size,c.pair_inj,?_,?_⟩⟩
  · rw [Fintype.card_prod,Fintype.card_fin]
    exact Nat.div_mul_le_self _ _
  · rw [Fintype.card_prod,Fintype.card_fin]
    have q : invAck n ≤ 2*r := by unfold r; omega
    linarith only [Nat.mul_le_mul v q,Nat.mul_le_mul_left k u]
  · obtain ⟨P,C,_,inj,deg,g⟩ := T.replicatePoly h H c (by omega) k
    refine ⟨fun p => P (p.1,p.2.val),C,inj,deg,?_⟩
    rintro ⟨a,x⟩ ⟨d,i⟩
    exact (g a d x.val i).trans (pair_mem a d x i).symm
  · intro lo hi hl hh
    obtain ⟨P,F,_,inj,g⟩ := T.replicate h H c (by omega) hl hh k
    refine ⟨fun p => P (p.1,p.2.val),F,inj,?_⟩
    rintro ⟨a,x⟩ ⟨d,i⟩
    exact (g a d x.val i).trans (pair_mem a d x i).symm

end
end EpsNets3D.TwoB
