module

public import EpsNetsAnalysis.Transversals.Clones.Scale

@[expose] public section

namespace EpsNets3D.Transversals.Clone
noncomputable section
open scoped Classical
open Finset


open Nav Moment
variable {I : Type} [Fintype I] {a b c p q d m : ℝ} {i j : I}

variable {x y z ρ : ℝ}
open Filter Topology

def StrictTable (x : V I → Space 2) : Prop :=
  ∀ u v, if Table I u v then 0 < margin (x u) (x v) else margin (x u) (x v) < 0

variable {f : I → ℚ}

omit [Fintype I] in
theorem StrictTable.eq {x : V I → Space 2} (c : StrictTable x) : Eucl x = Table I := by
  funext i j
  have e := c i j
  by_cases a : Table I i j
  · rw [ite_eq_left a] at e
    exact propext (iff_of_true (sub_pos.mp e) a)
  rw [ite_eq_right a] at e
  exact propext (iff_of_false (sub_neg.mp e).not_gt a)

omit [Fintype I] in
theorem signs (e : Function.Injective f) (g : ∀ i j, Close ρ (f i) (f j)) (u v : V I) :
    ∀ᶠ d : ℝ in 𝓝 1, d < 1 →
      if Table I u v then 0 < margin (scaled f d u) (scaled f d v)
      else margin (scaled f d u) (scaled f d v) < 0 := by
  have c : ContinuousAt (fun d => margin (scaled f d u) (scaled f d v)) 1 :=
    ((continuousAt_const.mul ((continuous_scaled f u).continuousAt.inner
      (continuous_scaled f v).continuousAt)).sub ((continuous_scaled f u).continuousAt.norm.pow 2))
  by_cases a : Table I u v
  · simp only [a,↓reduceIte]
    have l : 0 < margin (scaled f 1 u) (scaled f 1 v) := by
      rw [scaled_one,margin,sub_pos]
      exact (show Eucl (node f) u v from by rw [entry e g];exact a)
    exact (continuousAt_const.eventually_lt c l).mono fun _ b _ => b
  simp only [a,↓reduceIte]
  by_cases b : Off u v
  · exact Eventually.of_forall fun _ d => off_neg f (fun i => (g i i).pos) u v b d
  have k : margin (scaled f 1 u) (scaled f 1 v) < 0 := by
    rw [scaled_one]
    rcases u with ⟨r,i⟩;rcases v with ⟨s,j⟩
    cases r <;> cases s <;> simp [Table,Off] at a b
    · exact (b a).elim
    exact sub_neg.mpr (g i j).back
  exact (c.eventually_lt continuousAt_const k).mono fun _ b _ => b

theorem scale (e : Function.Injective f) (g : ∀ i j, Close ρ (f i) (f j)) (r : 1 < ρ) :
    ∃ d : ℚ, 0 < d ∧ d < 1 ∧ StrictTable (scaled f d) ∧ Annulus ρ (scaled f d) := by
  have o : ∀ᶠ d : ℝ in 𝓝 1, d < 1 → StrictTable (scaled f d) := by
    have a := eventually_all.mpr (fun i => eventually_all.mpr fun j => signs e g i j)
    exact a.mono fun _ b v i j => b i j v
  have y := annulus r g
  have b : ∀ᶠ d : ℝ in 𝓝 1, Annulus ρ (scaled f d) := by
    unfold Annulus
    refine eventually_all.mpr fun i => eventually_all.mpr fun j => ?_
    exact (continuous_scaled f i).continuousAt.norm.eventually_lt
      (continuousAt_const.mul (continuous_scaled f j).continuousAt.norm)
      (by rw [scaled_one];exact y _ _)
  obtain ⟨δ,w,t⟩ := Metric.eventually_nhds_iff.mp (o.and b)
  obtain ⟨d,l,h⟩ := exists_rat_btwn (show max 0 (1-δ) < (1:ℝ) by
    rw [max_lt_iff];constructor <;> linarith)
  rw [max_lt_iff] at l
  have j := t (y:=d) (by rw [Real.dist_eq,abs_lt];constructor <;> linarith [l.2])
  exact ⟨d,by exact_mod_cast l.1,by exact_mod_cast h,j.1 h,j.2⟩

end
end EpsNets3D.Transversals.Clone
