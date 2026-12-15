module

public import EpsNetsAnalysis.Transversals.Proof19.SignTwist

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Signs
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Code Real
variable {A I J P : Type} [Fintype A] [Fintype I] [Fintype J] [Fintype P] {L k h : ℕ}

theorem tail [DecidableEq A] {s : Finset A} (a : 0 < k) (b : s.card ≤ k*L) (u : 400*k*h ≤ L) :
    Sample.chance (fun w => (L:ℤ) ≤ 10*total s w) ≤ 1/(2:ℝ)^h := by
  have v : 1 ≤ (k:ℝ) := by exact_mod_cast a
  refine (exceed s (by positivity : (0:ℝ)<1/(20*k)) (by rw [div_le_one (by positivity)];linarith)).trans ?_
  refine (exp_le_exp.mpr (length_bound a b u)).trans ?_
  rw [show -(h:ℝ) = h * (-1:ℝ) by ring,exp_nat_mul,←one_div_pow]
  exact pow_le_pow_left₀ (exp_pos _).le Sample.exp_neg_one _

theorem one_test {i : I} {s : Finset I} (z : i ∉ s) (b : Bool)
    (p : 0 < k) (r : s.card ≤ k) (u : 400*k*h ≤ L) :
    Sample.chance (fun w : Matrix I L =>
      (L:ℤ) ≤ 10*(sgn b * ∑ j ∈ s, corr w i j)) ≤ 1/(2:ℝ)^h := by
  have g : (s ×ˢ (univ:Finset (Fin L))).card ≤ k*L := by
    simpa using Nat.mul_le_mul_right L r
  apply le_trans _ (tail p g u)
  unfold Sample.chance avg
  apply le_of_eq
  congr 1
  let e : Matrix I L ≃ Matrix I L := ⟨twist i b,twist i b,involutive i b,involutive i b⟩
  refine Fintype.sum_equiv e _ _ ?_
  intro w
  simp only [show e w = twist i b w from rfl,convert w i b s z]
  split_ifs <;> rfl

end
end EpsNets3D.Transversals.Hard.Signs
