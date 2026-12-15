module

public import EpsNetsAnalysis.Transversals.Proof19.GapModel

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Rate
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Grid Tower Build
variable {I J K V : Type} [Fintype I] [Fintype J] [Fintype K] [Fintype V]
  {R : I → J → Prop} {N b k e m t n q r d : ℕ} {α β : ℝ}

open Sample
def density (k : ℕ) := densityFactor 2 k
def repeatCount (k : ℕ) := 10*k*(density k + 2)^2
def baseSize (k t : ℕ) := Sample.size 2 k t
def rows (k t : ℕ) := Sample.count 2 k t
def clones (k t : ℕ) := repeatCount k * baseSize k t
def total (k t : ℕ) := baseSize k t + rows k t + 1 + clones k t

theorem vertices (k t : ℕ) :
    total k t = Fintype.card (Node (Fin (baseSize k t)) (Fin (rows k t)) (Fin (clones k t))) := by
  simp [Node,Block,Core,total]

theorem base_big (k t : ℕ) : 32*k*t ≤ baseSize k t := by
  unfold baseSize Sample.size Sample.scale
  apply Nat.mul_le_mul_right
  nlinarith [Nat.zero_le (k*allowance k (densityFactor 2 k)^4)]

theorem tower_budget (v : 0 < t) (z : k = q+1) :
    10*q*Fintype.card (Block (Fin (baseSize k t)) (Fin (rows k t)))^2 ≤
      Fintype.card (Fin (clones k t))*Fintype.card (Fin (baseSize k t)) := by
  have h : 0 < k := by omega
  have p : 1 ≤ baseSize k t := lt_of_lt_of_le (by positivity) (base_big k t)
  simp only [Block,Core,Fintype.card_sum,Fintype.card_unit,Fintype.card_fin]
  have y : baseSize k t + rows k t + 1 ≤ (density k + 2)*baseSize k t := by
    rw [show rows k t = density k * baseSize k t from rfl,add_mul]
    omega
  apply le_trans (Nat.mul_le_mul (Nat.mul_le_mul_left 10 (by omega : q ≤ k)) (Nat.pow_le_pow_left y 2))
  unfold clones repeatCount
  exact le_of_eq (by ring)

end
end EpsNets3D.Transversals.Hard.Rate
