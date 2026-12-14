module

public import EpsNetsAnalysis.Transversals.Shared.Active

@[expose] public section

namespace EpsNets3D.Transversals.Shared
noncomputable section
open scoped Classical
open Finset

open Prob Nav Shallow Real

variable {I V J Ω : Type} [DecidableEq I] [Fintype I] [Fintype V] [Fintype J] [DecidableEq Ω] [Fintype Ω]
  {d m : ℕ} {t K F p : ℝ} {R : I → J → Prop} {w : I → ℝ} {row : J → V} {A : V → Finset I}


def factor (d : ℕ) (t : ℝ) :=
  ((d:ℝ)/2)*log t+80*d*(1+log (log (4*t)))+8

theorem factor_mono (d : ℕ) {s : ℝ} (T : 1 ≤ t) (h : t ≤ s) : factor d t ≤ factor d s := by
  have a := zero_lt_one.trans_le T
  exact add_le_add_left (add_le_add
    (mul_le_mul_of_nonneg_left (log_le_log a h) (by positivity))
    (mul_le_mul_of_nonneg_left (add_le_add_right (log_le_log (ell_pos T)
      (log_le_log (by positivity : 0 < 4*t) (by linarith : 4*t ≤ 4*s))) _) (by positivity))) _

theorem half_floor (d : ℕ) : ((d/2:ℕ):ℝ) ≤ (d:ℝ)/2 := by
  rw [le_div_iff₀ (by norm_num)]
  exact_mod_cast (show d/2*2 ≤ d by omega)

theorem upper_le (d : ℕ) (T : 1 ≤ t) : upper d t ≤ factor d t*t := by
  rw [upper,mul_comm t]
  apply mul_le_mul_of_nonneg_right _ (zero_le_one.trans T)
  unfold factor
  linarith only [mul_le_mul_of_nonneg_right (half_floor d) (log_nonneg T),log_nonneg T]

theorem rate (D : 4 ≤ d) (T : 1 ≤ t) :
    (batch d t:ℝ)*prob d t/t + 4 ≤ factor d t := by
  have a : 0 < t := by linarith
  have b : (0:ℝ) < batch d t := by exact_mod_cast Nat.zero_lt_of_lt (batch_big d T)
  have c : 0 < 1-delta t := by linarith [(delta_bounds T).2]
  have u : (batch d t:ℝ)*prob d t/t ≤ cut d t/(1-delta t) + log t/(1-delta t) := by
    apply (div_le_div_of_nonneg_right
      (mul_le_mul_of_nonneg_left (prob_le d t) b.le) a.le).trans
    rw [price,beta,←add_div]
    exact le_of_eq (by field_simp)
  have e : log t/(1-delta t) ≤ log t+5 := by
    rw [div_le_iff₀ c]
    linarith only [delta_log T,(delta_bounds T).2]
  have w := cut_bound D T
  rw [upper,mul_div_assoc] at w
  have l : cut d t/(1-delta t)+1 ≤
      (((d/2:ℕ):ℝ)-1)*log t + 80*d*(1+log (log (4*t))) := by
    apply le_of_mul_le_mul_left _ a
    rw [mul_add,mul_one]
    exact w
  unfold factor
  linarith only [l,u,e,mul_le_mul_of_nonneg_right (half_floor d) (log_nonneg T)]

omit [Fintype J] in
theorem combine {Z : Type} [Fintype Z] (P : Law Z) (S : Z → Finset I)
    (h : Solvable R) (a : Feasible R w) (u : Double A)
    (c : ∀ v,P.avg (fun z => cost R row v (S z)) ≤ 2 * star A w v)
    (l : P.avg (fun z => ((S z).card:ℝ)) ≤ p * ∑ i,w i) :
    (opt R:ℝ) ≤ (p+4) * ∑ i,w i := by
  have b := P.avg_le fun z => complete h row (S z)
  rw [Law.avg_const,Law.avg_add,Law.avg_sum P univ (fun v z => cost R row v (S z))] at b
  have k := sum_le_sum (s:=univ) (fun v _ => c v)
  rw [←mul_sum] at k
  linarith only [b,k,l,u.sum a.lo]

/-- 每个变量至多参与两组需求。多组同时使用同一抽样，实现一次计费。 -/
theorem shared_rounding (D : 4 ≤ d) (L : 1 ≤ K) (h : Solvable R)
    (u : Double A) (g : linked R row A) (r : Function.Surjective row)
    (b : cheap R row K) (c : localTests R row d) :
    (opt R:ℝ) ≤ factor d (4*K)*lp R := by
  obtain ⟨w,a,e⟩ := h.optimal
  obtain ⟨Ω,Fr,P,f,k⟩ := coloring (u.light w K) L (light_bound A w L) a.lo a.hi
  have T : 1 ≤ 4*K := by linarith
  let Q := iid (batch d (4*K)) P
  let Y := draws (Fin (batch d (4*K))) (bounds D T)
  rw [←e]
  refine le_trans ?_ (mul_le_mul_of_nonneg_right (rate D T) (sum_nonneg (fun i _ => a.lo i)))
  refine combine (row:=row) (Q.both Y) (fun z => kept f z.1 z.2) h a u ?_ ?_
  · intro v
    rw [Law.both_avg]
    exact per_row k D T (by linarith) a g r b c v
  rw [Law.both_avg]
  exact kept_expected k (by linarith) (bounds D T) _

end
end EpsNets3D.Transversals.Shared
