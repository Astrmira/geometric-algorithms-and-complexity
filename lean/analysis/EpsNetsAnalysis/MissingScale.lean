module

public import EpsNetsAnalysis.TestIntegral

@[expose] public section

namespace EpsNets3D.Substitution
noncomputable section
open scoped Classical
open Finset

open BinaryGrid


open MeasureTheory

def eps (j : ℕ) : ℝ := 1/2^j

theorem eps_pos (j : ℕ) : 0 < eps j := by unfold eps; positivity

theorem eps_anti : Antitone eps := fun _ _ h => one_div_le_one_div_of_le
  (by positivity) (pow_le_pow_right₀ (by norm_num) h)

theorem slice_sub (i j : ℕ) : Set.Ioc (eps i) (eps j) ⊆ Set.Ioc (0:ℝ) 1 :=
  Set.Ioc_subset_Ioc (eps_pos _).le (by simpa [eps] using eps_anti (Nat.zero_le j))

theorem dyadic_integral {f : ℝ → ℝ} (hf : IntegrableOn f (Set.Ioc 0 1) volume)
    (pos : ∀ x, 0 ≤ f x) {b : ℝ} (hb : 0 < b) (k : ℕ)
    (all : ∀ x ∈ Set.Ioc (eps (k+k)) (eps k), b*lg (1/x)/x ≤ f x) :
    b*k*k/2 ≤ ∫ x in Set.Ioc (0:ℝ) 1, f x := by
  have local' (j : ℕ) (hj : j < k) :
      b*k/2 ≤ ∫ x in Set.Ioc (eps (k+j+1)) (eps (k+j)), f x := by
    have h (x : ℝ) (hx : x ∈ Set.Ioc (eps (k+j+1)) (eps (k+j))) :
        b*k*2^(k+j) ≤ f x := by
      have hx' : x ∈ Set.Ioc (eps (k+k)) (eps k) :=
        ⟨(eps_anti (show k+j+1 ≤ k+k by omega)).trans_lt hx.1,
          hx.2.trans (eps_anti (by omega))⟩
      have hp := (eps_pos _).trans hx.1
      have u : 2^(k+j) ≤ (1:ℝ)/x := by
        rw [le_div_iff₀ hp,mul_comm]
        exact (le_div_iff₀ (by positivity)).mp hx.2
      have v := lg_mono (by positivity)
        ((pow_le_pow_right₀ (by norm_num : (1:ℝ) ≤ 2) (Nat.le_add_right k j)).trans u)
      rw [lg_pow] at v
      apply le_trans _ (all x hx')
      rw [div_eq_mul_one_div (b * _)]
      exact mul_le_mul (mul_le_mul_of_nonneg_left v hb.le) u (by positivity)
        (mul_nonneg hb.le ((Nat.cast_nonneg k).trans v))
    have t := setIntegral_mono_on (integrableOn_const measure_Ioc_lt_top.ne)
      (hf.mono_set (slice_sub _ _)) measurableSet_Ioc h
    rw [setIntegral_const,Real.volume_real_Ioc_of_le (eps_anti (Nat.le_succ _)),smul_eq_mul] at t
    refine le_trans (le_of_eq ?_) t
    unfold eps
    rw [pow_succ]
    field_simp
    ring
  have sum (j : ℕ) (hj : j ≤ k) :
      b*k*j/2 ≤ ∫ x in Set.Ioc (eps (k+j)) (eps k), f x := by
    induction j with
    | zero => simp
    | succ j ih =>
      have dis : Disjoint (Set.Ioc (eps (k+j+1)) (eps (k+j))) (Set.Ioc (eps (k+j)) (eps k)) :=
        Set.disjoint_left.mpr (fun _ h h' => h'.1.not_ge h.2)
      rw [← Nat.add_assoc,← Set.Ioc_union_Ioc_eq_Ioc (eps_anti (Nat.le_succ (k+j)))
        (eps_anti (Nat.le_add_right k j)),setIntegral_union dis measurableSet_Ioc
        (hf.mono_set (slice_sub _ _)) (hf.mono_set (slice_sub _ _))]
      push_cast
      linarith only [local' j hj,ih (by omega)]
  exact (sum k le_rfl).trans (setIntegral_mono_set hf (ae_of_all _ pos) (ae_of_all _ (slice_sub _ _)))


theorem quartic (k : ℕ) (hk : 4 ≤ k) : 4*(k+1)*k ≤ (4:ℕ)^k := by
  induction k, hk using Nat.le_induction with
  | base => decide
  | succ k h ih =>
    rw [pow_succ]
    nlinarith only [ih,h]

/-- 对任意选定的正系数，充分大的递归树必在有效阈值区间内漏掉至少一个尺度。 -/
theorem missing_scale (a b : ℝ) (ha : 0 < a) (hb : 0 < b) :
    ∃ N : ℕ, ∀ {α : Type} {P : Finset α} {T : Finset (Finset α)}, N ≤ P.card →
      Internal P T → ∃ ε : ℝ, 0 < ε ∧ a*lg P.card/P.card ≤ ε ∧ ε ≤ 1/4 ∧
        certSize P T ε < b*lg (1/ε)/ε := by
  obtain ⟨m,hm⟩ := exists_nat_gt (max 4 (max a (32/b)))
  refine ⟨16^m,?_⟩
  intro α P T big tree
  have hp : 0 < P.card := lt_of_lt_of_le (by positivity) big
  have x : (16:ℝ)^m ≤ P.card := by exact_mod_cast big
  obtain ⟨k,lo,hi⟩ := exists_nat_pow_near (x := (P.card:ℝ)) (y := (16:ℝ))
    ((one_le_pow₀ (by norm_num : (1:ℝ) ≤ 16)).trans x) (by norm_num)
  have mk : m ≤ k := by
    by_contra! l
    exact hi.not_ge ((pow_le_pow_right₀ (by norm_num : (1:ℝ) ≤ 16) l).trans x)
  have hh := hm.trans_le (Nat.cast_le (α := ℝ) |>.mpr mk)
  obtain ⟨h4,hb'⟩ := max_lt_iff.mp hh
  obtain ⟨ak,bk⟩ := max_lt_iff.mp hb'
  rw [div_lt_iff₀ hb] at bk
  have hk : 4 ≤ k := by exact_mod_cast h4.le
  have up := lg_mono (Nat.cast_pos.mpr hp) hi.le
  rw [show (16:ℝ) = 2^4 by norm_num,← pow_mul,lg_pow] at up
  push_cast at up
  have low : a*lg P.card/P.card ≤ eps (k+k) := by
    have e : a*lg P.card ≤ 4^k := by
      apply le_trans (mul_le_mul_of_nonneg_left up ha.le)
      have u : 4*((k:ℝ)+1)*k ≤ 4^k := by exact_mod_cast quartic k hk
      linarith only [mul_le_mul_of_nonneg_right ak.le (show 0 ≤ 4*((k:ℝ)+1) by positivity),u]
    unfold eps
    rw [div_le_div_iff₀ (by positivity) (by positivity),one_mul]
    apply le_trans (mul_le_mul_of_nonneg_right e (by positivity))
    rwa [← two_mul, pow_mul,← mul_pow,show (4:ℝ)*2^2 = 16 by norm_num]
  have top : eps k ≤ 1/4 := by
    exact one_div_le_one_div_of_le (by norm_num) (by
      simpa [show (4:ℝ) = 2^2 by norm_num] using pow_le_pow_right₀ (by norm_num : (1:ℝ) ≤ 2) (show 2 ≤ k by omega))
  by_contra! no
  have all (y) (hy : y ∈ Set.Ioc (eps (k+k)) (eps k)) :=
    no y ((eps_pos _).trans hy.1) (low.trans hy.1.le) (hy.2.trans top)
  have u := (dyadic_integral (cert_integrable (card_pos.mp hp) T)
    (fun _ => Nat.cast_nonneg _) hb k all).trans (tree.integral_bound (card_pos.mp hp))
  linarith only [u,up,h4,mul_lt_mul_of_pos_right bk (show 0 < (k:ℝ) by linarith)]

end
end EpsNets3D.Substitution
