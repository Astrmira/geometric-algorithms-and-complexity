module

public import EpsNetsAnalysis.Transversals.Tiers.Rows

@[expose] public section

namespace EpsNets3D.Transversals.Tier
noncomputable section
open scoped Classical
open Finset


open Nav Moment EpsNets3D.Transversals.Uniform
variable {I : Type} {r k m n q : ℕ} {a b c p t u v x y z : ℝ} {i j : I}

variable [Fintype I] {w : Site I r → ℝ} {Y : Site I r → Site I r → ℝ}
  {S : Finset I} {T : Target I r}

def Pair (v b x y a : ℝ) : Prop :=
  (v-1)*(v*(1-y)-(b-1)*x) ≤ a ∧ (v-1)*(v*(1-y)-b*x+y) ≤ -(b-1)*a

theorem combine (f : SA (Table I r) w Y) (a : 1 ≤ q) (b : q ≤ r) (o : 1 ≤ n)
    (l : n+q=Fintype.card I) :
    Pair (Fintype.card I) n (core w) (layer w q) (rest Y) := by
  have h := sum_le_sum (s:=(univ:Finset I)) (fun i _ => row_inc f a b l i)
  have g := sum_le_sum (s:=(univ:Finset I)) (fun i _ => row_exc f a b o l i)
  simp only [←mul_sum,sum_sub_distrib,sum_const,card_univ,nsmul_eq_mul] at h g
  have v : (1:ℝ) ≤ Fintype.card I := by exact_mod_cast (show 1 ≤ Fintype.card I by omega)
  have j := mul_le_mul_of_nonneg_left (link f (by omega) q) (sub_nonneg.mpr v)
  unfold cross at j
  unfold core at g
  unfold Pair core rest
  exact ⟨by linarith only [h,g],by linarith only [g,j]⟩

theorem crossover (c : 3 ≤ u) (d : u+1 ≤ v) (e : v+3 ≤ 2*u ∨ (v=4 ∧ u=3)) :
    v+1 ≤ crossing u ∧ 0 ≤ v*u*(2*u-v-3)+3*v+1 := by
  unfold crossing
  rcases e with e|⟨rfl,rfl⟩
  · constructor
    · nlinarith
    have h : 0 ≤ v := by linarith
    have := mul_nonneg (mul_nonneg h (by linarith : 0 ≤ u)) (by linarith : 0 ≤ 2*u-v-3)
    linarith
  norm_num

set_option maxHeartbeats 700000 in
theorem pair_cost (c : 3 ≤ u) (d : u+1 ≤ v) (e : v+3 ≤ 2*u ∨ (v=4 ∧ u=3))
    (h : Pair v (u-1) x z a) (g : Pair v u x y a) (l : 0 ≤ y) (m : z+y ≤ t) :
    u*(v+1)/crossing u ≤ x+t := by
  have w : 0 < v-1 := by linarith
  have o : 0 < v := by linarith
  have s := cross_pos (show 2 ≤ u by linarith)
  have b : 0 ≤ (u-1)*(v+1)-crossing u := by unfold crossing;nlinarith
  have p := mul_nonneg (mul_nonneg w.le (crossover c d e).2) l
  have j := mul_le_mul_of_nonneg_left g.2 (by linarith : 0 ≤ v+1)
  have k := mul_le_mul_of_nonneg_left g.1 b
  have r := mul_le_mul_of_nonneg_left h.1 s.le
  apply le_trans _ (add_le_add_right m x)
  rw [div_le_iff₀ s]
  apply le_of_mul_le_mul_left _ (mul_pos w o)
  unfold crossing at *
  linarith only [p,j,k,r]

end
end EpsNets3D.Transversals.Tier
