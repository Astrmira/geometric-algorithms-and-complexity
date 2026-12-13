module

public import EpsNetsAnalysis.Transversals.Probability.Projection
public import EpsNetsAnalysis.Transversals.Probability.Count

@[expose] public section

namespace EpsNets3D.Transversals.Prob
noncomputable section
open scoped Classical
open Finset


open Parity

def scale (n : ℕ) := Real.sqrt ((n:ℝ)^3)
theorem scale_sq (n : ℕ) : scale n ^ 2 = (n:ℝ)^3 := Real.sq_sqrt (by positivity)
theorem scale_pos {n : ℕ} (h : 0 < n) : 0 < scale n := by unfold scale;positivity

theorem scale_le {n : ℕ} (h : 0 < n) (j k : ℕ) (t : 3*j ≤ 2*k) : scale n ^ j ≤ (n:ℝ)^k := by
  apply le_of_sq_le_sq _ (by positivity)
  rw [← pow_mul,mul_comm j 2,pow_mul,scale_sq,← pow_mul,← pow_mul,mul_comm k 2]
  exact pow_le_pow_right₀ (by exact_mod_cast h) t

theorem le_scale {n : ℕ} (h : 0 < n) (j k : ℕ) (t : 2*k ≤ 3*j) : (n:ℝ)^k ≤ scale n ^ j := by
  have := scale_pos h
  apply le_of_sq_le_sq _ (by positivity)
  rw [← pow_mul,mul_comm k 2,← pow_mul,mul_comm j 2,pow_mul (scale n),scale_sq,← pow_mul]
  exact pow_le_pow_right₀ (by exact_mod_cast h) t

def boundCoeff (k : ℕ) : ℝ := ((k:ℝ) + 1) * 2^(2^k : ℕ)
namespace Experiment

variable {I : Type} [Fintype I] [DecidableEq I] (M : Experiment I)

theorem surviving {F : Finset (Triple I)} (nz : M.mean F ≠ 0) :
    2*(sitesOf F).card ≤ 3*F.card := by
  have low (i) (h : i ∈ sitesOf F) : 2 ≤ deg F i := by
    have p : 0 < deg F i := degree_pos _ h
    have n : deg F i ≠ 1 := fun d => nz (M.leaf_zero h d)
    omega
  have eq := sum_le_sum low
  rw [sum_const,smul_eq_mul,mul_comm,incidence] at eq
  exact eq

theorem mean_bound (F : Finset (Triple I)) : |M.mean F| ≤ M.q^F.card := by
  rw [mean,planted,Law.mix_avg]
  apply Law.avg_abs
  intro x
  rw [M.given_stat,abs_mul,abs_of_nonneg (pow_nonneg M.pos _),abs_prod]
  apply mul_le_of_le_one_right (pow_nonneg M.pos _)
  exact prod_le_one₀ (fun _ _ => abs_nonneg _) fun i _ => by
    rw [abs_pow]
    exact pow_le_one₀ (abs_nonneg _) (M.a.eta_bound _)

theorem power_bound (h : 0 < M.q) (u : M.q < 1) (F : Finset (Triple I)) :
    M.power F ≤ (M.q/(1-M.q))^F.card := by
  have := M.v_pos h u
  have hv : 0 < 1-M.q := sub_pos.mpr u
  calc
    _ ≤ (M.q^F.card)^2 / M.v^F.card := by
      apply div_le_div_of_nonneg_right _ (by positivity)
      exact (sq_abs _).ge.trans (pow_le_pow_left₀ (abs_nonneg _) (M.mean_bound F) 2)
    _ = _ := by
      unfold v
      rw [div_pow,mul_pow]
      field_simp

theorem degree_bound (n : 0 < Fintype.card I) (h : 0 < M.q) (u : M.q < 1)
    (Y : Finset (Finset (Triple I))) (j : ℕ) (same : ∀ F ∈ Y, F.card = j) :
    (∑ F ∈ Y, M.power F) ≤
      boundCoeff (3*j/2) * (scale (Fintype.card I) * (M.q/(1-M.q)))^j := by
  let k := 3*j/2
  let Z := Y.filter fun F => M.mean F ≠ 0
  have eq : (∑ F ∈ Y, M.power F) = ∑ F ∈ Z, M.power F := by
    symm
    apply sum_subset (filter_subset _ _)
    intro F hf hz
    have e : M.mean F = 0 := Classical.byContradiction (fun v => hz (mem_filter.mpr ⟨hf,v⟩))
    simp [power,e]
  have low (F) (hf : F ∈ Z) : (sitesOf F \ ∅).card ≤ k := by
    obtain ⟨a,e⟩ := mem_filter.mp hf
    have v := M.surviving e
    rw [same F a] at v
    rw [sdiff_empty]
    unfold k;omega
  have count : (Z.card:ℝ) ≤ boundCoeff k * scale (Fintype.card I)^j := by
    have lim := support_count n Z ∅ k low
    rw [card_empty,zero_add] at lim
    have lim' : (Z.card:ℝ) ≤ ((k:ℝ)+1) * (Fintype.card I:ℝ)^k * 2^(2^k:ℕ) := by
      exact_mod_cast lim
    unfold boundCoeff
    exact lim'.trans ((le_of_eq (by ring :
      ((k:ℝ)+1)*(Fintype.card I:ℝ)^k * 2^(2^k:ℕ) =
      ((k:ℝ)+1)*2^(2^k:ℕ)*(Fintype.card I:ℝ)^k)).trans
        (mul_le_mul_of_nonneg_left (le_scale n j k (by unfold k;omega)) (by positivity)))
  have single (F) (hf : F ∈ Z) : M.power F ≤ (M.q/(1-M.q))^j := by
    exact (M.power_bound h u F).trans_eq (by rw [same F (mem_filter.mp hf).1])
  rw [eq]
  apply le_trans (sum_le_sum single)
  rw [sum_const,nsmul_eq_mul,mul_pow,← mul_assoc]
  have := sub_pos.mpr u
  exact mul_le_mul_of_nonneg_right count (by positivity)

end Experiment

end
end EpsNets3D.Transversals.Prob
