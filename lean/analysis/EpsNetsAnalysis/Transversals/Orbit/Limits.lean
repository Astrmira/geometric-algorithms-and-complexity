module

public import EpsNetsAnalysis.Transversals.Orbit.Rational

@[expose] public section

namespace EpsNets3D.Transversals.Orbit
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology Polynomial
variable {r d m n : ℕ} {p : ℝ[X]} {δ x y : ℝ} {S : Finset (Fin m)} {i j : Fin m}

open Tier
variable {A B : Target (Fin m) r}

open Moment

theorem semidefinite (o : 2 ≤ r) (c : 2*r+1 ≤ m) :
    ∃ f : Site (Fin m) r → Space (2*r), Exact f ∧ opt (Eucl f) = r+1 ∧
      sa (Eucl f) = (m-r+1:ℝ)*(m+1)/Uniform.crossing (m-r+1) ∧
      sdp (Eucl f) = (m-r+1:ℝ)*(m+1)/Uniform.crossing (m-r+1) := by
  obtain ⟨f,h⟩ := rational (show 0 < r by omega) m
  have v : r < Fintype.card (Fin m) := by rw [Fintype.card_fin];omega
  have k := sharp_moments o (I:=Fin m) (k:=m-r+1)
    (by rw [Fintype.card_fin];omega) (by omega)
  rw [Fintype.card_fin,Nat.cast_add,Nat.cast_one,Nat.cast_sub (by omega : r ≤ m)] at k
  refine ⟨f,h,?_⟩
  rw [h.strict.table]
  exact ⟨integral v,k⟩

theorem ratio (o : 2 ≤ r) (c : 2*r+1 ≤ m) :
    ∃ f : Site (Fin m) r → Space (2*r), Exact f ∧
      ((r:ℝ)+1)*(m-r)/(m+1) ≤ sGap (Eucl f) ∧ sGap (Eucl f) ≤ gap (Eucl f) := by
  obtain ⟨f,h,t,_,g⟩ := semidefinite o c
  have : NeZero m := ⟨by omega⟩
  refine ⟨f,h,?_,sGap_le h.nz.solvable⟩
  rw [sGap,t,g,Nat.cast_add,Nat.cast_one,div_div_eq_mul_div]
  have a : (r:ℝ) < m := by exact_mod_cast (show r < m by omega)
  have d : 0 < (m:ℝ)-r+1 := by linarith
  rw [div_le_div_iff₀ (by positivity) (by positivity),Uniform.crossing]
  nlinarith [mul_nonneg (show (0:ℝ) ≤ r+1 by positivity) (show (0:ℝ) ≤ m+1 by positivity)]

theorem large_gap (o : 2 ≤ r) (a : x < (r:ℝ)+1) :
    ∃ (m : ℕ) (f : Site (Fin m) r → Space (2*r)), Exact f ∧
      x < sGap (Eucl f) ∧ sGap (Eucl f) ≤ gap (Eucl f) := by
  have h := (Uniform.shifted_limit (-(r:ℝ)) 1 (r+1)).eventually (lt_mem_nhds a)
  obtain ⟨m,k,v⟩ := (h.and (eventually_ge_atTop (2*r+1))).exists
  obtain ⟨f,t,l,g⟩ := ratio o v
  exact ⟨_,f,t,lt_of_lt_of_le (by simpa only [sub_eq_add_neg] using k) l,g⟩

end
end EpsNets3D.Transversals.Orbit
