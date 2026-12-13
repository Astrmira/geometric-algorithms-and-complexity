module

public import EpsNetsAnalysis.Transversals.Orbit.Continuity
public import EpsNetsAnalysis.Transversals.Orbit.Entries
public import EpsNetsAnalysis.Transversals.Tiers.Table

@[expose] public section

namespace EpsNets3D.Transversals.Orbit
noncomputable section
open scoped Classical
open Finset


open Nav Filter Topology Polynomial
variable {r d m n : ℕ} {p : ℝ[X]} {δ x y : ℝ} {S : Finset (Fin m)} {i j : Fin m}

open Tier
variable {A B : Target (Fin m) r}

theorem eventual_sign {f g : ℝ → Space d} {P : Prop}
    (a : ContinuousAt f 0) (b : ContinuousAt g 0) (s : sign P (f 0) (g 0)) :
    ∀ᶠ δ in 𝓝 (0:ℝ), sign P (f δ) (g δ) := by
  have c : ContinuousAt (fun z => 2*inner ℝ (f z) (g z)) 0 := continuousAt_const.mul (a.inner b)
  unfold sign at *
  by_cases h : P
  · simp only [h,↓reduceIte] at s ⊢
    exact (a.norm.pow 2).eventually_lt c s
  simp only [h,↓reduceIte] at s ⊢
  exact c.eventually_lt (a.norm.pow 2) s

def position (m r : ℕ) (δ : ℝ) : Site (Fin m) r → Space (2*r)
  | .inl i => source (2*r) δ i.val
  | .inr T => target (2*r) (product T.val) δ

theorem min_degree (A : Target (Fin m) r) : 2 ≤ (product A.val).natDegree := by
  rw [degree]
  have := A.property
  omega

theorem max_degree (A : Target (Fin m) r) : (product A.val).natDegree ≤ 2*r := by
  rw [degree]
  have := A.property
  omega

theorem column (A : Target (Fin m) r) :
    ContinuousAt (target (2*r) (product A.val)) 0 :=
  c_target (monic A.val) (min_degree A) (max_degree A)

theorem stable (o : 0 < r) (i j : Site (Fin m) r) :
    ∀ᶠ δ in 𝓝 (0:ℝ), 0 < δ → sign (Table (Fin m) r i j)
      (position m r δ i) (position m r δ j) := by
  have a : 0 < 2*r := by omega
  rcases i with i|i <;> rcases j with j|j
  · suffices h : ∀ᶠ δ in 𝓝 (0:ℝ), sign True (source (2*r) δ i.val) (source (2*r) δ j.val) from
      h.mono fun _ t _ => t
    apply eventual_sign (c_source a _) (c_source a _)
    rw [sign,ite_eq_left trivial,source,source,base_zero,base_zero]
    exact edge_self (pole_ne (center_ne a))
  · have b : ∀ᶠ δ in 𝓝 (0:ℝ), 0 < denom (2*r) (product j.val) δ :=
      continuousAt_const.eventually_lt (c_denom _ _).continuousAt
        (by rw [den_one (monic _) (min_degree j) (max_degree j)];exact zero_lt_one)
    have c : ∀ᶠ δ in 𝓝 (0:ℝ), base (2*r) δ i.val ≠ 0 :=
      (c_base _ _).continuousAt.eventually_ne (by rw [base_zero];exact center_ne a)
    filter_upwards [b,c] with δ h k
    intro t
    exact select (by rw [←degree];exact max_degree j) h t i k
  · have h := eventual_sign (column i) (c_source a j.val)
      (no_back (monic _) (min_degree i) (max_degree i) _)
    exact h.mono fun _ t _ => t
  have h := eventual_sign (column i) (column j)
    (within (monic _) (monic _) (min_degree i) (max_degree i) (min_degree j) (max_degree j))
  simp only [degree,show 2*i.val.card=2*j.val.card ↔ i.val.card=j.val.card by omega] at h
  exact h.mono fun _ t _ => t

theorem geometric (o : 0 < r) (m : ℕ) :
    ∃ δ : ℝ, 0 < δ ∧ Signs (Table (Fin m) r) (position m r δ) := by
  have h := eventually_all.mpr (fun i => eventually_all.mpr fun j => stable (m:=m) o i j)
  obtain ⟨δ,v,g⟩ := Metric.eventually_nhds_iff.mp h
  have t : 0 < δ/2 := by positivity
  have b : dist (δ/2) (0:ℝ) < δ := by rw [Real.dist_eq,sub_zero,abs_of_pos t];linarith
  exact ⟨_,t,fun i j => g b i j t⟩

end
end EpsNets3D.Transversals.Orbit
