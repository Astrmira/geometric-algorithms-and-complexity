module

public import EpsNetsAnalysis.Transversals.Remaining.AnchorLimit

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

variable {w : I → E} {q : ℝ} {t : ℕ} {h : 0 < t} {j : ℕ} {f g : ℝ → ℝ}

def bonus (w : I → E) (p : Law I) (q : ℝ) (h : 0 < t) (j : ℕ) (f : ℝ → ℝ) :=
  trials w p q h fun D => D.coin p j f

theorem bonus_scale (w : I → E) (p : Law I) (q : ℝ) (h : 0 < t) (j : ℕ) (a : ℝ) (f : ℝ → ℝ) :
    bonus w p q h j (fun x => a * f x) = a * bonus w p q h j f := by
  simp only [bonus,Trial.coin,Trial.term,mul_left_comm (flag _) a,Law.avg_mul,trials_scale]

theorem bonus_add (w : I → E) (p : Law I) (q : ℝ) (h : 0 < t) (j : ℕ) (f g : ℝ → ℝ) :
    bonus w p q h j (fun x => f x + g x) = bonus w p q h j f + bonus w p q h j g := by
  simp only [bonus,Trial.coin,Trial.term,mul_add,Law.avg_add,trials_add]

theorem bonus_nn (u : ∀ z ∈ Set.Icc (0:ℝ) 1, 0 ≤ f z) : 0 ≤ bonus w p q h j f := by
  unfold bonus
  rw [← trials_const w p q h 0]
  apply trials_le
  intro D _
  unfold Trial.coin
  rw [← Law.avg_const (iid p (Fin j)) 0]
  exact Law.avg_le _ fun _ => mul_nonneg (flag_nn _) (u _ (either_mass p _))

theorem bonus_high (e : SeenBy R w) (l : Rich R p q)
    (u : ∀ z ∈ Set.Icc (0:ℝ) 1, 0 ≤ f z)
    (m : ∀ z ∈ Set.Icc (0:ℝ) 1, q ≤ z → f q ≤ f z) :
    usefulMass R p t * f q ≤ bonus w p q h 0 f := by
  have empty (y : Fin 0 → I) : support y = ∅ := by ext; simp [seen]
  unfold usefulMass
  rw [← sample_product]
  unfold bonus trials
  rw [← Law.avg_right]
  refine Law.avg_le _ fun x => ?_
  rw [← fresh_avg,← Law.avg_right]
  refine p.avg_le fun i => ?_
  let D := setupTrial w p q h x i
  change fresh R (support x) i * f q ≤ D.coin p 0 f
  unfold Trial.coin
  simp only [empty,Law.avg_const,Trial.term]
  by_cases r : i ∈ useful R (support x)
  · have a : D.binds ∅ ∧ q ≤ D.fraction p ∅ := ref_good e l h x r
    simp only [fresh,ite_eq_left r,flag,ite_eq_left a.1,one_mul]
    exact m (D.fraction p ∅) (either_mass p _) a.2
  simp only [fresh,ite_eq_right r,zero_mul]
  exact mul_nonneg (flag_nn _) (u _ (either_mass p _))

theorem bonus_expansion (w : I → E) (p : Law I) (q : ℝ) (h : 0 < t) (r : ℕ) :
    trials w p q h (fun D => D.race p (r+2)) =
      bonus w p q h 0 (fun z => z^(r+2)) + (r+2:ℝ) * bonus w p q h 1 (fun z => z^(r+1)) +
      ((r+2:ℝ)*(r+1)/2) * bonus w p q h 2 (fun z => z^r) := by
  simp only [bonus,Trial.three_means,trials_add,trials_scale]

end
end EpsNets3D.Transversals.Records
