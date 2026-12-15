module

public import EpsNetsAnalysis.Transversals.Proof19.RatioTransfer

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Reduce
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower Build
variable {I J L K U V : Type} {R : I → J → Prop} {k n d : ℕ} {C B : ℝ}
variable [Fintype I] [Fintype J] [Nonempty I] [Nonempty J]

def pads (C B : ℝ) (k : ℕ) := 2^k + ⌈3*C/(B-C)⌉₊

theorem padding (f : C < B) (k : ℕ) :
    0 < pads C B k ∧ 2^k ≤ pads C B k ∧ 3*C ≤ (B-C)*(pads C B k:ℝ) := by
  unfold pads
  refine ⟨by positivity,by omega,?_⟩
  rw [mul_comm (B-C),←div_le_iff₀ (by linarith)]
  exact (Nat.le_ceil _).trans (by push_cast;linarith [show (0:ℝ) ≤ 2^k by positivity])

def Factor (R : I → J → Prop) (Q : U → V → Prop) (C B : ℝ) : Prop :=
  ∀ A, Cover Q A → (A.card:ℝ) ≤ C*opt Q → ∃ S, Cover R S ∧ (S.card:ℝ) ≤ B*opt R

abbrev bundle (L I J : Type) [Fintype L] [Fintype I] [Fintype J] :=
  Fin (Fintype.card (Block (L×I) (L×J))^2)

abbrev instanceType (L I J : Type) [Fintype L] [Fintype I] [Fintype J] :=
  Node (L×I) (L×J) (bundle L I J)

omit [Nonempty I] [Nonempty J] in
theorem length_formula (L : Type) [Fintype L] :
    Fintype.card (instanceType L I J) =
      (Fintype.card L * (Fintype.card I + Fintype.card J)+1) +
      (Fintype.card L * (Fintype.card I + Fintype.card J)+1)^2 := by
  simp [instanceType,bundle,Node,Block,Core,mul_add]

theorem range_bound (L : Type) [Fintype L] (w : 2^k ≤ Fintype.card L) :
    k ≤ bits (Fintype.card (instanceType L I J)) := by
  have a : Fintype.card L ≤ Fintype.card (instanceType L I J) := by
    rw [length_formula]
    have := Nat.le_mul_of_pos_right (Fintype.card L)
      (by positivity : 0 < Fintype.card I + Fintype.card J)
    omega
  exact ((Nat.pow_lt_pow_iff_right (by decide : 1 < 2)).mp (w.trans_lt (a.trans_lt (above _)))).le

end
end EpsNets3D.Transversals.Hard.Reduce
