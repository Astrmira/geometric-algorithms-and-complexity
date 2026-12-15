module

public import EpsNetsAnalysis.Transversals.Proof19.HyperGap

@[expose] public section
namespace EpsNets3D.Transversals.Hard
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code
variable {I J F : Type} [Fintype I] [Fintype J] {R : I → J → Prop} {k t d : ℕ}
  [Field F] [Fintype F] {ε : ℝ}

/-- 所有正整数阶数均可取。N 不包括固定源点。 -/
def HypGap (k t N : ℕ) (α : ℝ) : Prop :=
  ∃ (I J : Type) (_ : Fintype I) (_ : Fintype J)
    (f : Guard.Sites I J → ℝ × Space (2*k+1)),
    Fintype.card (Guard.Sites I J) = N ∧
    Hyp.Configuration f ∧ Witness (Guard.tests f) t α

theorem hyper_family (z : k = Fintype.card F + 1) (e : 0 < ε) :
    ∃ C : ℕ, ∀ t : ℕ, 0 < t → ∃ N, t ≤ N ∧ N ≤ C*t ∧
      HypGap k t N (Fintype.card F - ε) := by
  obtain ⟨d,h⟩ := exists_nat_gt (2*(Fintype.card F:ℝ)/ε)
  have b : 2 * (Fintype.card F : ℝ) < ε*d := by
    rw [div_lt_iff₀ e] at h;rw [mul_comm ε];exact h
  have a : 0 < d := Nat.cast_pos (α:=ℝ) |>.mp
    (pos_of_mul_pos_right (by linarith [Fintype.card_pos (α:=F)] : 0 < ε*d) e.le)
  refine ⟨Sample.scale d k + Sample.densityFactor d k * Sample.scale d k + 1,?_⟩
  intro t v
  obtain ⟨f,u,w⟩ := hyper_gap z v a b
  have g := Sample.size_pos a (show 0 < k by omega) (by decide : 0 < 1)
  rw [Sample.size,mul_one] at g
  refine ⟨Sample.size d k t + 1 + Sample.count d k t,?_,?_,_,_,_,_,f,?_,u,w⟩
  · have := Nat.le_mul_of_pos_left t g
    unfold Sample.size;omega
  · simp only [Sample.count,Sample.size,add_mul,one_mul,mul_assoc]
    omega
  simp [Guard.Sites,Hyp.Candidate]

end
end EpsNets3D.Transversals.Hard
