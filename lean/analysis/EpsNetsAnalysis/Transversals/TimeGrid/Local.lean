module

public import EpsNetsAnalysis.Transversals.Raffle.Trials
public import EpsNetsAnalysis.Transversals.Raffle.Hits
public import EpsNetsAnalysis.Transversals.Shallow.Strong

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}

variable {A Y Z : Finset I} {f : I → ℕ} {R : I → ℕ → ℕ → ℝ}
  {w h z e : ℝ} {x y : I}

open Raffle Prob Shallow
variable [Fintype I] [DecidableEq I] {d : ℕ} {P : I → Test d}
  {S : J → Finset I} {U : Finset J} {C q : ℝ}


theorem upper_coarse (a : 1 ≤ w) (b : log w ≤ D) (c : 1 ≤ (D:ℝ)) :
    upper d w ≤ w * (400*d*D) := by
  have p : 0 < w := by linarith
  have u : log (log (4*w)) ≤ 2 + D := by
    have t : 0 < log (4*w) := log_pos (by linarith)
    apply (log_le_sub_one_of_pos t).trans
    rw [log_mul (by norm_num) p.ne',show (4:ℝ)=2^2 by norm_num,log_pow]
    push_cast
    linarith [log_two_lt_d9]
  have e : ((d/2:ℕ):ℝ)-1 ≤ d := by
    linarith [(Nat.cast_le.mpr (Nat.div_le_self d 2) : ((d/2:ℕ):ℝ) ≤ d)]
  unfold upper
  apply mul_le_mul_of_nonneg_left _ p.le
  have y := (mul_le_mul_of_nonneg_right e (log_nonneg a)).trans
    (mul_le_mul_of_nonneg_left b (Nat.cast_nonneg d))
  linarith only [y,mul_le_mul_of_nonneg_left u (Nat.cast_nonneg d),
    mul_le_mul_of_nonneg_left c (Nat.cast_nonneg d),
    (Nat.cast_nonneg d : 0 ≤ (d:ℝ))]

/-- 对一批局部例外点按其实际个数抽样，门槛小于一时直接保留全体。 -/
theorem exceptional_net (dim : 4 ≤ d) (a : 1 ≤ (D:ℝ)) (b : log X.card ≤ D)
    (v : ∀ j ∈ U, Strict P (S j)) (e : 0 < w) :
    Raffle.Linear S (U.filter fun j => w ≤ ((S j ∩ X).card:ℝ)) w (400*d*D*X.card) := by
  have t : 0 ≤ 400*(d:ℝ)*D*X.card := by positivity
  by_cases k : w ≤ X.card
  · have p : 0 < (X.card:ℝ) := e.trans_le k
    by_cases z : 1 ≤ w
    · have g := card_pos.mp (Nat.cast_pos.mp p)
      have h : 1 ≤ X.card/w := (one_le_div e).mpr k
      have f : log (X.card/w) ≤ D :=
        (log_le_log (by positivity) (div_le_self p.le z)).trans b
      obtain ⟨V,_,l,y⟩ := strong dim h (onSet X g) P
      refine ⟨V,?_,?_⟩
      · apply (mul_le_mul_of_nonneg_left (l.trans (upper_coarse h f a)) e.le).trans
        rw [←mul_assoc,mul_div_cancel₀ _ e.ne',mul_comm]
      intro j m
      obtain ⟨j₀,j₁⟩ := mem_filter.mp m
      apply y _ (v j j₀)
      rw [one_div,inv_div]
      apply (div_le_div_of_nonneg_right j₁ p.le).trans
      rw [← uniform_on g (inter_subset_right (s₁ := S j))]
      exact sum_le_sum_of_subset_of_nonneg inter_subset_left fun i _ _ => (onSet X g).nonneg i
    refine ⟨X,mul_le_mul_of_nonneg_right ?_ (Nat.cast_nonneg _),?_⟩
    · have m : 4 ≤ (d:ℝ) := by exact_mod_cast dim
      nlinarith
    intro j m
    obtain ⟨i,r⟩ := card_pos.mp (Nat.cast_pos.mp (e.trans_le (mem_filter.mp m).2))
    exact ⟨i,(mem_inter.mp r).2,(mem_inter.mp r).1⟩
  refine ⟨∅,by simpa using t,?_⟩
  intro j m
  exact False.elim (k ((mem_filter.mp m).2.trans (Nat.cast_le.mpr
    (card_le_card inter_subset_right))))

end
end EpsNets3D.Transversals.TimeGrid
