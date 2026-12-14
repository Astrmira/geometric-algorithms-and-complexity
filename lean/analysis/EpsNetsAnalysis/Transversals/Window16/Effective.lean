module

public import EpsNetsAnalysis.Transversals.Shared.Limit

@[expose] public section

namespace EpsNets3D.Transversals.Window16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Filter Topology

variable {d D N k n r m h s j C T : ℕ} {w a x y z ξ δ γ A : ℝ}


structure Fits (D N : ℕ) (a w : ℝ) : Prop where
  budget : a ≤ log w
  angles : a ≤ log (kappa D)
  size : D/2*a ≤ log N

theorem efficient (T : ℕ) (g : 1 ≤ T) (l : 0 < A) (m : exp (2*A) ≤ T)
    (u : T ≤ d) (p : (T:ℝ) ≤ w) (v : T/2*A ≤ log N) :
    ∃ D a,T ≤ D ∧ D ≤ d ∧ A ≤ a ∧ Fits D N a w ∧ base d N w = D/2*a := by
  let f (D : ℕ) := log (min (kappa D) w)
  have h (D : ℕ) (c : T ≤ D) : 2*A ≤ f D ∧ f D ≤ log w ∧ f D ≤ log (kappa D) := by
    have q : exp (2*A) ≤ min (kappa D) w :=
      m.trans (le_min ((Nat.cast_le.mpr c).trans (axes D)) p)
    have b := (exp_pos _).trans_le q
    exact ⟨(le_log_iff_exp_le b).mpr q,log_le_log b (min_le_right ..),log_le_log b (min_le_left ..)⟩
  by_cases c : log N ≤ d/2 * f d
  · have b : ∃ i : ℕ,T ≤ i ∧ log N ≤ i/2*f i := ⟨d,u,c⟩
    let i := Nat.find b
    have l₀ : T ≤ i := (Nat.find_spec b).1
    have l₁ : i ≤ d := Nat.find_min' b ⟨u,c⟩
    have t : 0 < (i:ℝ)/2 := half_pos (Nat.cast_pos.mpr (lt_of_lt_of_le g l₀))
    let y := log N/((i:ℝ)/2)
    have e : (i:ℝ)/2*y=log N := mul_div_cancel₀ _ t.ne'
    have z : y ≤ f i := (le_of_mul_le_mul_left (e.le.trans (Nat.find_spec b).2) t)
    have a : A ≤ y := by
      apply le_of_mul_le_mul_left _ t
      rw [e]
      by_cases q : i=T
      · rwa [q]
      have r : T ≤ i-1 := by omega
      have s : (↑(i-1:ℕ):ℝ)/2*f (i-1) < log N :=
        lt_of_not_ge fun k => Nat.find_min b (show i-1 < i by omega) ⟨r,k⟩
      have w : (i:ℝ) ≤ 2*((i-1:ℕ):ℝ) := by exact_mod_cast (show i ≤ 2*(i-1) by omega)
      have j := mul_le_mul_of_nonneg_left (h _ r).1 (show (0:ℝ) ≤ (↑(i-1:ℕ):ℝ)/2 by positivity)
      linarith only [s,j,mul_le_mul_of_nonneg_right w l.le]
    exact ⟨i,y,l₀,l₁,a,⟨z.trans (h _ l₀).2.1,z.trans (h _ l₀).2.2,e.le⟩,
      (min_eq_right c).trans e.symm⟩
  have t := (h _ u)
  have a : A ≤ f d := by linarith only [l,t.1]
  exact ⟨d,f d,u,le_rfl,a,⟨t.2.1,t.2.2,(not_le.mp c).le⟩,min_eq_left (not_le.mp c).le⟩

theorem threshold (T : ℕ) (l : 0 < A) :
    ∃ R : ℝ,8 ≤ R ∧ ∀ {d N : ℕ} {w : ℝ}, R ≤ d → R ≤ N → R ≤ w →
      ∃ D a,T ≤ D ∧ D ≤ d ∧ A ≤ a ∧ Fits D N a w ∧ base d N w = D/2*a := by
  obtain ⟨m,p⟩ := exists_nat_gt (max (T:ℝ) (exp (2*A)))
  have q : T ≤ m := Nat.cast_le.mp ((le_max_left ..).trans p.le)
  have e : exp (2*A) ≤ m := (le_max_right ..).trans p.le
  have b : 1 ≤ m := Nat.cast_pos.mp ((exp_pos _).trans_le e)
  refine ⟨max 8 (max (m:ℝ) (exp (m/2*A))),le_max_left ..,?_⟩
  intro d N w u g y
  have a := (le_max_left ..).trans (le_max_right 8 (max (m:ℝ) (exp (m/2*A))))
  have c := (le_max_right ..).trans ((le_max_right 8 (max (m:ℝ) (exp (m/2*A)))).trans g)
  obtain ⟨D,t,o,s,v,k,j⟩ := efficient m b l e (Nat.cast_le.mp (a.trans u)) (a.trans y)
    ((le_log_iff_exp_le ((exp_pos _).trans_le c)).mpr c)
  exact ⟨D,t,q.trans o,s,v,k,j⟩

end
end EpsNets3D.Transversals.Window16
