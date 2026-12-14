module

public import EpsNetsAnalysis.Transversals.FiniteLaw.Joint
public import EpsNetsAnalysis.Transversals.Navigation.Core
public import EpsNetsAnalysis.Transversals.Shallow.Strong

@[expose] public section

namespace EpsNets3D.Transversals.Shared
noncomputable section
open scoped Classical
open Finset

open Prob Nav Shallow Real

variable {I V J Ω : Type} [DecidableEq I] [Fintype I] [Fintype V] [Fintype J] [DecidableEq Ω] [Fintype Ω]
  {d m : ℕ} {t K F p : ℝ} {R : I → J → Prop} {w : I → ℝ} {row : J → V} {A : V → Finset I}


def large (d : ℕ) (t : ℝ) (H : Finset (Finset Ω)) (x : Word Ω (batch d t)) :=
  ∀ S ∈ H, beta d t ≤ ((panel x S).card:ℝ)

def penalty (d : ℕ) (t : ℝ) (H : Finset (Finset Ω)) (x : Word Ω (batch d t)) :=
  if large d t H x then 0 else t

theorem room (d : ℕ) (T : 1 ≤ t) :
    t*(2^18 * t * ell t^3)^d ≤ exp (delta t^2*batch d t/(16*t)) := by
  have p : 0 < t := by linarith
  have l := ell_pos T
  have a : log t ≤ ell t := log_le_log p (by linarith : t ≤ 4*t)
  have b : 2*log 2 ≤ ell t := by
    rw [←log_four_eq];exact log_le_log (by norm_num) (by linarith : 4 ≤ 4*t)
  have c : log (2^18*t*ell t^3) ≤ 13*ell t := by
    rw [log_mul (by positivity) (by positivity),log_mul (by norm_num) p.ne',log_pow,log_pow]
    push_cast
    linarith [log_le_sub_one_of_pos l]
  have z : 64*((d:ℝ)+1)*ell t ≤ delta t^2 * batch d t / (16*t) := by
    rw [le_div_iff₀ (by positivity)]
    apply le_trans _ (mul_le_mul_of_nonneg_left (batch_low _ _) (sq_nonneg _))
    apply le_of_eq
    unfold delta
    field_simp
    ring
  rw [← log_le_log_iff (by positivity) (exp_pos _),log_exp,
    log_mul p.ne' (by positivity),log_pow]
  exact (add_le_add a (mul_le_mul_of_nonneg_left c (Nat.cast_nonneg d))).trans
    ((show ell t + d * (13 * ell t) ≤ 64*((d:ℝ)+1)*ell t from
      by nlinarith [mul_nonneg (Nat.cast_nonneg d) l.le]).trans z)

variable {H : Finset (Finset Ω)} {B : Ω → Test d}

set_option maxHeartbeats 550000 in
theorem expected_penalty (D : 4 ≤ d) (T : 1 ≤ t) (P : Law Ω)
    (h : ∀ S ∈ H, Strict B S ∧ 1/t ≤ mass P S) :
    (iid (batch d t) P).avg (penalty d t H) ≤ 1 := by
  by_cases hn : H.Nonempty
  · let m := batch d t
    let s := delta t/8
    let E := exp (delta t^2*m/(16*t))
    let Q := iid m P
    let J := (2^18 * t * ell t^3)^d
    have l := (delta_bounds T).1
    have r : delta t ≤ 1 := by linarith [(delta_bounds T).2]
    have p : 0 < t := by linarith
    have found (x : Word Ω m) : ∃ S ∈ H,
        ¬large d t H x → ((panel x S).card:ℝ) < beta d t := by
      by_cases e : large d t H x
      · exact ⟨_,hn.choose_spec,fun q => (q e).elim⟩
      unfold large at e
      push Not at e
      obtain ⟨S,v,g⟩ := e
      exact ⟨S,v,fun _ => g⟩
    choose f mem low using found
    let g (z : Pair Ω m) := value s (f z.1) z
    have w (x : Word Ω m) :
        E * penalty d t H x ≤ t * Q.avg (fun y => g (x,y)) := by
      by_cases a : large d t H x
      · rw [penalty,ite_eq_left a,mul_zero]
        exact mul_nonneg p.le (sum_nonneg fun i _ =>
          mul_nonneg (Q.nonneg i) (exp_pos _).le)
      rw [penalty,ite_eq_right a,mul_comm E]
      exact mul_le_mul_of_nonneg_left (mean_fails (s:=s) (δ:=delta t) (t:=t) P x (f x) rfl l r p
        (h _ (mem x)).2 (low x a)) p.le
    have u : (Shallow.both P m).avg g ≤ J := by
      rw [symmetrize]
      exact Law.avg_mono _ fun z => (expected_pool (s:=s) (by unfold s;positivity)
        (by unfold s;linarith) H f mem z).trans (growth_pool (A:=B) D T H (fun S a => (h S a).1) z)
    rw [Shallow.both_avg] at u
    have y := Q.avg_le w
    rw [Law.avg_mul,Law.avg_mul] at y
    apply le_of_mul_le_mul_left _ (show 0 < E from exp_pos _)
    rw [mul_one]
    exact y.trans ((mul_le_mul_of_nonneg_left u p.le).trans (room d T))
  have e := not_nonempty_iff_eq_empty.mp hn
  subst H
  apply Law.avg_mono
  intro x
  simp [penalty,large]

end
end EpsNets3D.Transversals.Shared
