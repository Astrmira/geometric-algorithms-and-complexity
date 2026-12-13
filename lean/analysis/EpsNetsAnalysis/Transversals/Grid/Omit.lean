module

public import EpsNetsAnalysis.Transversals.Grid.Width
public import EpsNetsAnalysis.Transversals.Grid.Joint

@[expose] public section

namespace EpsNets3D.Transversals.Grid
noncomputable section
open scoped Classical
open Finset


open BinaryGrid Substitution
variable {α ρ : Type} {R : ρ → α → Prop} {N k d : ℕ} {t : ℝ}

/-- 同一个样本同时达到所有整数门槛的遗漏上界。 -/
theorem simultaneous (h : 64 ≤ N) (rep : ∀ d, 1 ≤ d → ∃ x, Represents R d x) :
    ∃ P : Finset α, P.card = N ∧ ∀ k : ℕ, ∀ U, StrongNetAtLeast R ((k:ℝ)/N) P U →
      N ≤ U.card+(k-1)*width N := by
  obtain ⟨d,p,g,_⟩ := depth _ (width_min h).1
  obtain ⟨L,e,n⟩ := exists_subset_card_eq (enough h g)
  obtain ⟨x,r⟩ := rep _ p
  have sub : L ⊆ left d (width N) := e.trans (filter_subset _ _)
  have v : (L.image x).card = N :=
    (card_image_of_injOn (r.inj.mono (sub.trans (filter_subset _ _)))).trans n
  refine ⟨_,v,?_⟩
  intro k U a
  have eq : (k:ℝ)/N = k/(L.image x).card := by rw [v]
  rw [eq] at a
  exact n.ge.trans (integer_lower r g sub a)

theorem omission (h : 64 ≤ N) (b : 0 < k)
    (rep : ∀ d, 1 ≤ d → ∃ x, Represents R d x) :
    N - H R N k ≤ (k-1)*width N := by
  obtain ⟨P,e,v⟩ := simultaneous h rep
  have p : 0 < N := by omega
  obtain ⟨U,g,l⟩ := least R (by positivity : 0 < (k:ℝ)/N) (P := P)
    (card_pos.mp (by omega))
  have c : U.card ≤ H R N k := le_csSup (fixed_bdd R p b) ⟨P,e,l.symm⟩
  have := v k U g
  omega

open Filter Topology

theorem lg_growth : Tendsto lg atTop atTop :=
  Real.tendsto_log_atTop.atTop_div_const (Real.log_pos (by norm_num))

theorem lg_ratio : Tendsto (fun x : ℝ => lg x/x) atTop (𝓝 0) := by
  have a : Tendsto (fun x : ℝ => Real.log x / x) atTop (𝓝 0) :=
    Real.isLittleO_log_id_atTop.tendsto_div_nhds_zero
  simpa only [lg,div_right_comm _ (Real.log 2) _,zero_div] using a.div_const (Real.log 2)

theorem slack_ratio : Tendsto (fun x : ℝ => slack x / lg x) atTop (𝓝 1) := by
  have h := (tendsto_const_nhds (x := (1:ℝ))).sub (lg_ratio.comp lg_growth)
  have h' := h.sub ((tendsto_const_nhds (x := (3:ℝ))).div_atTop lg_growth)
  simp only [sub_zero] at h'
  apply h'.congr'
  filter_upwards [lg_growth.eventually (eventually_gt_atTop 0)] with x u
  simp only [slack,sub_div,div_self u.ne',Function.comp_apply]

theorem width_ratio : Tendsto (fun n : ℕ => (width n:ℝ)*lg n/n) atTop (𝓝 2) := by
  have a : Tendsto (fun n : ℕ => (n:ℝ)) atTop atTop := tendsto_natCast_atTop_atTop
  have l : Tendsto (fun n : ℕ => 2/(slack n/lg n)) atTop (𝓝 2) := by
    simpa [Pi.div_def,Function.comp_def] using! (tendsto_const_nhds (x := (2:ℝ))).div (slack_ratio.comp a) one_ne_zero
  have u : Tendsto (fun n : ℕ => 2/(slack n/lg n)+lg n/n) atTop (𝓝 2) := by
    simpa [Function.comp_def] using l.add (lg_ratio.comp a)
  have bounds : ∀ᶠ n : ℕ in atTop,
      2/(slack n/lg n) ≤ (width n:ℝ)*lg n/n ∧
      (width n:ℝ)*lg n/n ≤ 2/(slack n/lg n)+lg n/n := by
    filter_upwards [a.eventually (eventually_ge_atTop 64)] with n hn
    have np : 0 < (n:ℝ) := by linarith
    have p := slack_pos hn
    have v : 0 < lg n := by linarith [log_four (show 4 ≤ (n:ℝ) by linarith)]
    have y : 2/(slack n/lg n) = (2*(n:ℝ)/slack n)*lg n/n := by field_simp
    rw [y,←add_div,←add_one_mul]
    exact ⟨div_le_div_of_nonneg_right (mul_le_mul_of_nonneg_right (Nat.le_ceil _) v.le) np.le,
      div_le_div_of_nonneg_right (mul_le_mul_of_nonneg_right
        (Nat.ceil_lt_add_one (by positivity)).le v.le) np.le⟩
  exact tendsto_of_tendsto_of_tendsto_of_le_of_le' l u (bounds.mono fun _ t => t.1) (bounds.mono fun _ t => t.2)

theorem omission_three (rep : ∀ d, 1 ≤ d → ∃ x, Represents R d x)
    {δ : ℝ} (p : 0 < δ) :
    ∀ᶠ n : ℕ in atTop, ((n-H R n 3:ℕ):ℝ)*lg n/n < 4+δ := by
  filter_upwards [eventually_ge_atTop 64,
    width_ratio.eventually (gt_mem_nhds (show 2 < 2+δ/2 by linarith))] with n h e
  have np : (0:ℝ) < n := by exact_mod_cast (show 0 < n by omega)
  have l : 0 ≤ lg n := by
    linarith [log_four (show 4 ≤ (n:ℝ) by exact_mod_cast (show 4 ≤ n by omega))]
  have v : ((n-H R n 3:ℕ):ℝ) ≤ 2*width n := by
    exact_mod_cast omission h (show 0 < 3 by decide) rep
  apply lt_of_le_of_lt (div_le_div_of_nonneg_right (mul_le_mul_of_nonneg_right v l) np.le)
  rw [mul_assoc,mul_div_assoc]
  linarith

end
end EpsNets3D.Transversals.Grid
